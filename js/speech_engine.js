// js/speech_engine.js
// Động cơ Âm thanh Collins A2 (112 Audio Tracks audio/001.mp3..112.mp3) + Web Speech TTS + Mic Recorder & Word Diff

window.SophiaSpeech = {
  voices: [],
  preferredAccent: 'UK', // Collins A2 primarily British/International English
  speechRate: 1.0,

  // Collins MP3 Audio Dock Player
  trackAudio: new Audio(),
  currentTrackId: null,
  trackLoop: false,

  // Mic recording
  mediaRecorder: null,
  audioChunks: [],
  audioStream: null,
  audioCtx: null,
  analyser: null,
  animFrame: null,
  recognition: null,
  isRecording: false,
  recordStartTime: 0,
  currentTranscript: '',

  init() {
    if ('speechSynthesis' in window) {
      const load = () => { this.voices = window.speechSynthesis.getVoices() || []; };
      load();
      window.speechSynthesis.onvoiceschanged = load;
    }

    this.trackAudio.preload = 'metadata';
    this.trackAudio.addEventListener('timeupdate', () => this.updateDockProgress());
    this.trackAudio.addEventListener('play', () => this.updateDockPlayIcon(true));
    this.trackAudio.addEventListener('pause', () => this.updateDockPlayIcon(false));
    this.trackAudio.addEventListener('ended', () => {
      if (this.trackLoop) {
        this.trackAudio.currentTime = 0;
        this.trackAudio.play().catch(() => {});
      } else {
        this.updateDockPlayIcon(false);
      }
    });
  },

  playCollinsTrack(trackNum, label = '') {
    const padded = String(trackNum).padStart(3, '0');
    const src = `audio/${padded}.mp3`;
    const dock = document.getElementById('audio-dock');
    const badge = document.getElementById('dock-track-label');
    const title = document.getElementById('dock-track-title');

    if (dock) dock.style.display = 'flex';
    if (badge) badge.textContent = `Track ${padded}`;
    if (title) title.textContent = label || 'Collins Audio';

    if (this.currentTrackId !== padded) {
      this.currentTrackId = padded;
      this.trackAudio.src = src;
      this.trackAudio.playbackRate = Number(document.getElementById('dock-speed')?.value || 1);
    }
    this.trackAudio.play().catch(() => {
      window.SophiaApp?.showToast(`Không phát được file audio/${padded}.mp3`);
    });
  },

  toggleTrackPlay() {
    if (!this.trackAudio.src) return;
    if (this.trackAudio.paused) this.trackAudio.play().catch(() => {});
    else this.trackAudio.pause();
  },

  seekTrack(deltaSec) {
    if (!this.trackAudio.duration) return;
    this.trackAudio.currentTime = Math.max(0, Math.min(this.trackAudio.duration, this.trackAudio.currentTime + deltaSec));
  },

  scrubTrack(pct) {
    if (!this.trackAudio.duration) return;
    this.trackAudio.currentTime = (Number(pct) / 100) * this.trackAudio.duration;
  },

  setTrackSpeed(rate) {
    this.trackAudio.playbackRate = Number(rate) || 1;
  },

  toggleTrackLoop() {
    this.trackLoop = !this.trackLoop;
    document.getElementById('dock-loop-btn')?.classList.toggle('active', this.trackLoop);
  },

  closeDock() {
    this.trackAudio.pause();
    const dock = document.getElementById('audio-dock');
    if (dock) dock.style.display = 'none';
  },

  updateDockPlayIcon(isPlaying) {
    const btn = document.getElementById('dock-play-btn');
    if (!btn) return;
    btn.innerHTML = isPlaying ? '<i data-lucide="pause"></i>' : '<i data-lucide="play"></i>';
    window.SophiaApp?.refreshIcons();
  },

  updateDockProgress() {
    const seek = document.getElementById('dock-seek');
    const timeEl = document.getElementById('dock-time');
    const dur = this.trackAudio.duration || 0;
    const cur = this.trackAudio.currentTime || 0;
    if (seek && dur > 0) seek.value = Math.round((cur / dur) * 100);
    const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
    if (timeEl) timeEl.textContent = `${fmt(cur)} / ${fmt(dur)}`;
  },

  pickVoice(accent = this.preferredAccent) {
    if (!this.voices.length && 'speechSynthesis' in window) {
      this.voices = window.speechSynthesis.getVoices() || [];
    }
    const targetLang = accent === 'UK' ? 'en-GB' : 'en-US';
    const names = accent === 'UK'
      ? ['Daniel', 'Google UK English Female', 'Google UK English Male', 'Serena', 'Arthur']
      : ['Samantha', 'Google US English', 'Ava', 'Jenny', 'Alex'];
    for (const n of names) {
      const m = this.voices.find((v) => v.name.includes(n) && v.lang.startsWith('en'));
      if (m) return m;
    }
    return this.voices.find((v) => v.lang === targetLang) || this.voices.find((v) => v.lang.startsWith('en')) || null;
  },

  stopSpeaking() {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  },

  speak(text, opts = {}) {
    if (!('speechSynthesis' in window)) {
      if (opts.onEnd) opts.onEnd();
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const voice = this.pickVoice(opts.accent || this.preferredAccent);
    if (voice) { utter.voice = voice; utter.lang = voice.lang; }
    else utter.lang = (opts.accent || this.preferredAccent) === 'UK' ? 'en-GB' : 'en-US';
    utter.rate = opts.rate || this.speechRate || 0.95;

    let done = false;
    const finish = () => { if (!done) { done = true; if (opts.onEnd) opts.onEnd(); } };
    utter.onend = finish;
    utter.onerror = finish;
    window.speechSynthesis.speak(utter);
  },

  async startRecording({ canvasEl, onTranscript, onStateChange, onError }) {
    if (this.isRecording) return;
    this.currentTranscript = '';
    this.audioChunks = [];
    this.recordStartTime = Date.now();

    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRec) {
      try {
        this.recognition = new SpeechRec();
        this.recognition.lang = 'en-GB';
        this.recognition.continuous = true;
        this.recognition.interimResults = true;
        let finalStr = '';
        this.recognition.onresult = (event) => {
          let interim = '';
          for (let i = event.resultIndex; i < event.results.length; i++) {
            const t = event.results[i][0].transcript;
            if (event.results[i].isFinal) finalStr += (finalStr ? ' ' : '') + t.trim();
            else interim += t;
          }
          this.currentTranscript = (finalStr + (interim ? ' ' + interim : '')).trim();
          if (onTranscript) onTranscript(this.currentTranscript);
        };
        this.recognition.onerror = () => {};
        this.recognition.start();
      } catch (_) { this.recognition = null; }
    }

    if (navigator.mediaDevices?.getUserMedia) {
      try {
        this.audioStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        this.isRecording = true;
        if (onStateChange) onStateChange(true);
        const mime = MediaRecorder.isTypeSupported('audio/webm') ? 'audio/webm' : '';
        this.mediaRecorder = mime ? new MediaRecorder(this.audioStream, { mimeType: mime }) : new MediaRecorder(this.audioStream);
        this.mediaRecorder.ondataavailable = (e) => { if (e.data?.size > 0) this.audioChunks.push(e.data); };
        this.mediaRecorder.start(250);
        if (canvasEl) this.drawWaveform(canvasEl);
      } catch (err) {
        this.isRecording = false;
        if (this.recognition) try { this.recognition.stop(); } catch (_) {}
        if (onError) onError(err);
      }
    } else if (onError) {
      onError(new Error('Không hỗ trợ ghi âm micro.'));
    }
  },

  drawWaveform(canvas) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.audioCtx = new AC();
      const src = this.audioCtx.createMediaStreamSource(this.audioStream);
      this.analyser = this.audioCtx.createAnalyser();
      this.analyser.fftSize = 256;
      src.connect(this.analyser);
      const data = new Uint8Array(this.analyser.frequencyBinCount);
      const ctx = canvas.getContext('2d');

      const draw = () => {
        if (!this.isRecording || !this.analyser) return;
        this.animFrame = requestAnimationFrame(draw);
        this.analyser.getByteFrequencyData(data);
        const w = canvas.width, h = canvas.height;
        ctx.clearRect(0, 0, w, h);
        const bars = 36;
        const step = Math.floor(data.length / bars);
        const bw = Math.max(3, w / bars - 3);
        for (let i = 0; i < bars; i++) {
          const val = data[i * step] / 255;
          const bh = Math.max(4, val * (h - 8));
          ctx.fillStyle = val > 0.45 ? '#EA580C' : '#2563EB';
          ctx.fillRect(i * (bw + 3), (h - bh) / 2, bw, bh);
        }
      };
      draw();
    } catch (_) {}
  },

  stopRecording() {
    return new Promise((resolve) => {
      const durationSec = Math.max(1, Math.round((Date.now() - this.recordStartTime) / 1000));
      this.isRecording = false;
      if (this.animFrame) cancelAnimationFrame(this.animFrame);
      if (this.audioCtx) try { this.audioCtx.close(); } catch (_) {}
      if (this.recognition) try { this.recognition.stop(); } catch (_) {}

      const cleanStream = () => {
        if (this.audioStream) {
          this.audioStream.getTracks().forEach((t) => t.stop());
          this.audioStream = null;
        }
      };

      if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
        this.mediaRecorder.onstop = () => {
          const blob = new Blob(this.audioChunks, { type: this.mediaRecorder.mimeType || 'audio/webm' });
          const blobUrl = URL.createObjectURL(blob);
          cleanStream();
          resolve({ blobUrl, durationSec, transcript: this.currentTranscript });
        };
        this.mediaRecorder.stop();
      } else {
        cleanStream();
        resolve({ blobUrl: null, durationSec, transcript: this.currentTranscript });
      }
    });
  },

  diffWords(targetText, spokenText) {
    const clean = (s) => (s || '').toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9'\s]/g, ' ').split(/\s+/).filter(Boolean);
    const targets = targetText.split(/\s+/).filter(Boolean);
    const spoken = clean(spokenText);
    let sIdx = 0, matched = 0;
    const tokens = targets.map((raw) => {
      const norm = raw.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9']/g, '');
      let ok = false;
      for (let k = sIdx; k < Math.min(spoken.length, sIdx + 4); k++) {
        if (spoken[k] === norm) { ok = true; sIdx = k + 1; matched += 1; break; }
      }
      if (!ok && spoken.includes(norm)) { ok = true; matched += 1; }
      return { raw, matched: ok };
    });
    return { tokens, accuracy: targets.length ? Math.round((matched / targets.length) * 100) : 0, matched, total: targets.length };
  }
};
