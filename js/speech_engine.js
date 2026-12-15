// js/speech_engine.js
// Động cơ Âm thanh & Giọng nói: Web Speech TTS (US/UK, tốc độ, A-B Shadowing Loop),
// Web Audio API Mic Recorder + Sóng âm trực tiếp, SpeechRecognition STT và Bộ chấm đối chiếu từng từ

window.SophiaSpeech = {
  voices: [],
  preferredAccent: 'US', // 'US' | 'UK'
  speechRate: 1.0,
  sequenceStopFlag: false,
  sequenceTimer: null,

  // Recording state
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
      const loadVoices = () => {
        this.voices = window.speechSynthesis.getVoices() || [];
      };
      loadVoices();
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  },

  hasTTS() {
    return 'speechSynthesis' in window;
  },

  hasSTT() {
    return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  },

  pickVoice(accent = this.preferredAccent) {
    if (!this.voices.length && 'speechSynthesis' in window) {
      this.voices = window.speechSynthesis.getVoices() || [];
    }
    const targetLang = accent === 'UK' ? 'en-GB' : 'en-US';
    const preferredNames = accent === 'UK'
      ? ['Daniel', 'Google UK English Female', 'Google UK English Male', 'Serena', 'Arthur', 'Martha']
      : ['Samantha', 'Google US English', 'Ava', 'Allison', 'Alex', 'Jenny', 'Aria'];

    for (const name of preferredNames) {
      const match = this.voices.find((v) => v.name.includes(name) && v.lang.startsWith('en'));
      if (match) return match;
    }
    const langMatch = this.voices.find((v) => v.lang === targetLang);
    if (langMatch) return langMatch;
    return this.voices.find((v) => v.lang.startsWith('en')) || null;
  },

  stopSpeaking() {
    this.sequenceStopFlag = true;
    if (this.sequenceTimer) {
      clearTimeout(this.sequenceTimer);
      this.sequenceTimer = null;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  },

  speak(text, opts = {}) {
    if (!this.hasTTS()) {
      if (opts.onEnd) opts.onEnd();
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const voice = this.pickVoice(opts.accent || this.preferredAccent);
    if (voice) {
      utter.voice = voice;
      utter.lang = voice.lang;
    } else {
      utter.lang = (opts.accent || this.preferredAccent) === 'UK' ? 'en-GB' : 'en-US';
    }
    utter.rate = opts.rate || this.speechRate || 1.0;
    utter.pitch = 1.0;

    let ended = false;
    const finish = () => {
      if (ended) return;
      ended = true;
      if (opts.onEnd) opts.onEnd();
    };

    utter.onstart = () => {
      if (opts.onStart) opts.onStart();
    };
    utter.onend = finish;
    utter.onerror = finish;

    window.speechSynthesis.speak(utter);
  },

  playShadowingSequence(segments, opts = {}) {
    this.stopSpeaking();
    this.sequenceStopFlag = false;

    const rate = opts.rate || this.speechRate || 1.0;
    const gapMs = opts.gapMs ?? 1600;
    const loopSingleIdx = opts.loopSegmentIdx ?? null;
    const repeatLoop = !!opts.repeatLoop;

    let idx = opts.startIndex ?? (loopSingleIdx !== null ? loopSingleIdx : 0);

    const runNext = () => {
      if (this.sequenceStopFlag) return;
      if (idx >= segments.length) {
        if (repeatLoop) {
          idx = 0;
        } else {
          if (opts.onDone) opts.onDone();
          return;
        }
      }

      const seg = segments[idx];
      if (opts.onSegmentStart) opts.onSegmentStart(idx, seg);

      this.speak(seg.text, {
        rate,
        accent: opts.accent || this.preferredAccent,
        onEnd: () => {
          if (this.sequenceStopFlag) return;
          if (opts.onGapStart) opts.onGapStart(idx, gapMs);
          this.sequenceTimer = setTimeout(() => {
            if (this.sequenceStopFlag) return;
            if (loopSingleIdx !== null) {
              if (repeatLoop) {
                runNext();
              } else if (opts.onDone) {
                opts.onDone();
              }
            } else {
              idx += 1;
              runNext();
            }
          }, gapMs);
        }
      });
    };

    runNext();
  },

  async startRecording({ canvasEl, onTranscript, onStateChange, onError }) {
    if (this.isRecording) return;
    this.currentTranscript = '';
    this.audioChunks = [];
    this.recordStartTime = Date.now();

    // 1. Start Web Speech Recognition if available (runs alongside audio recording)
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRec) {
      try {
        this.recognition = new SpeechRec();
        this.recognition.lang = this.preferredAccent === 'UK' ? 'en-GB' : 'en-US';
        this.recognition.continuous = true;
        this.recognition.interimResults = true;

        let finalStr = '';
        this.recognition.onresult = (event) => {
          let interim = '';
          for (let i = event.resultIndex; i < event.results.length; i++) {
            const txt = event.results[i][0].transcript;
            if (event.results[i].isFinal) {
              finalStr += (finalStr ? ' ' : '') + txt.trim();
            } else {
              interim += txt;
            }
          }
          this.currentTranscript = (finalStr + (interim ? ' ' + interim : '')).trim();
          if (onTranscript) onTranscript(this.currentTranscript);
        };
        this.recognition.onerror = () => {
          // Graceful degradation if speech recognition fails in offline/unsupported context
        };
        this.recognition.start();
      } catch (e) {
        this.recognition = null;
      }
    }

    // 2. Start MediaRecorder + AnalyserNode waveform if mic permission granted
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        this.audioStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        this.isRecording = true;
        if (onStateChange) onStateChange(true);

        const mimeType = MediaRecorder.isTypeSupported('audio/webm') ? 'audio/webm' : '';
        this.mediaRecorder = mimeType
          ? new MediaRecorder(this.audioStream, { mimeType })
          : new MediaRecorder(this.audioStream);

        this.mediaRecorder.ondataavailable = (e) => {
          if (e.data && e.data.size > 0) this.audioChunks.push(e.data);
        };
        this.mediaRecorder.start(250);

        if (canvasEl) {
          this.drawWaveform(canvasEl);
        }
      } catch (err) {
        this.isRecording = false;
        if (this.recognition) {
          try { this.recognition.stop(); } catch (_) {}
        }
        if (onError) onError(err);
      }
    } else {
      if (onError) onError(new Error('Trình duyệt không hỗ trợ ghi âm micro trực tiếp.'));
    }
  },

  drawWaveform(canvas) {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      this.audioCtx = new AudioContextClass();
      const source = this.audioCtx.createMediaStreamSource(this.audioStream);
      this.analyser = this.audioCtx.createAnalyser();
      this.analyser.fftSize = 256;
      source.connect(this.analyser);

      const bufferLength = this.analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);
      const ctx = canvas.getContext('2d');

      const render = () => {
        if (!this.isRecording || !this.analyser) return;
        this.animFrame = requestAnimationFrame(render);
        this.analyser.getByteFrequencyData(dataArray);

        const w = canvas.width;
        const h = canvas.height;
        ctx.clearRect(0, 0, w, h);

        const barCount = 36;
        const step = Math.floor(bufferLength / barCount);
        const barWidth = Math.max(3, (w / barCount) - 3);

        for (let i = 0; i < barCount; i++) {
          const val = dataArray[i * step] / 255;
          const barH = Math.max(4, val * (h - 8));
          const x = i * (barWidth + 3);
          const y = (h - barH) / 2;
          ctx.fillStyle = val > 0.45 ? '#D95D39' : '#0F766E';
          ctx.beginPath();
          if (ctx.roundRect) {
            ctx.roundRect(x, y, barWidth, barH, 3);
          } else {
            ctx.rect(x, y, barWidth, barH);
          }
          ctx.fill();
        }
      };
      render();
    } catch (_) {}
  },

  stopRecording() {
    return new Promise((resolve) => {
      const durationSec = Math.max(1, Math.round((Date.now() - this.recordStartTime) / 1000));
      this.isRecording = false;

      if (this.animFrame) {
        cancelAnimationFrame(this.animFrame);
        this.animFrame = null;
      }
      if (this.audioCtx) {
        try { this.audioCtx.close(); } catch (_) {}
        this.audioCtx = null;
      }
      if (this.recognition) {
        try { this.recognition.stop(); } catch (_) {}
        this.recognition = null;
      }

      const cleanupStream = () => {
        if (this.audioStream) {
          this.audioStream.getTracks().forEach((t) => t.stop());
          this.audioStream = null;
        }
      };

      if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
        this.mediaRecorder.onstop = () => {
          const blob = new Blob(this.audioChunks, { type: this.mediaRecorder.mimeType || 'audio/webm' });
          const blobUrl = URL.createObjectURL(blob);
          cleanupStream();
          resolve({
            blobUrl,
            durationSec,
            transcript: this.currentTranscript
          });
        };
        this.mediaRecorder.stop();
      } else {
        cleanupStream();
        resolve({
          blobUrl: null,
          durationSec,
          transcript: this.currentTranscript
        });
      }
    });
  },

  // So sánh từng từ giữa văn bản mẫu Shadowing và bản Sophia nói ra
  diffWords(targetText, spokenText) {
    const clean = (s) =>
      (s || '')
        .toLowerCase()
        .replace(/[’']/g, "'")
        .replace(/[^a-z0-9'\s]/g, ' ')
        .split(/\s+/)
        .filter(Boolean);

    const targetWords = targetText.split(/\s+/).filter(Boolean);
    const spokenNorm = clean(spokenText);

    // Build frequency set / lookahead matching for smooth spoken alignment
    let sIdx = 0;
    let matchedCount = 0;
    const tokens = targetWords.map((rawWord) => {
      const norm = rawWord.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9']/g, '');
      let found = false;
      for (let look = sIdx; look < Math.min(spokenNorm.length, sIdx + 4); look++) {
        if (spokenNorm[look] === norm) {
          found = true;
          sIdx = look + 1;
          matchedCount += 1;
          break;
        }
      }
      if (!found && spokenNorm.includes(norm)) {
        // Check loose match without advancing pointer too far
        found = true;
        matchedCount += 1;
      }
      return { raw: rawWord, matched: found };
    });

    const accuracy = targetWords.length ? Math.round((matchedCount / targetWords.length) * 100) : 0;
    return { tokens, accuracy, matchedCount, total: targetWords.length };
  },

  // Phân tích độ trôi chảy cho Speaking Lab (WPM, filler words, cụm từ áp dụng được)
  analyzeFluency(transcript, durationSec, targetChunks = []) {
    const text = (transcript || '').trim();
    const words = text ? text.split(/\s+/).filter(Boolean) : [];
    const wordCount = words.length;
    const minutes = Math.max(0.15, durationSec / 60);
    const wpm = Math.round(wordCount / minutes);

    const lower = text.toLowerCase();
    const fillerPatterns = ['\\bum+\\b', '\\buh+\\b', '\\ber+\\b', '\\byou know\\b', '\\blike\\b'];
    let fillerCount = 0;
    fillerPatterns.forEach((pat) => {
      const m = lower.match(new RegExp(pat, 'g'));
      if (m) fillerCount += m.length;
    });

    const matchedChunks = targetChunks.filter((chunk) => {
      const core = chunk.toLowerCase().replace(/\+.*$/, '').replace(/\.\.\./g, '').trim();
      if (!core) return false;
      return lower.includes(core) || lower.includes(core.split(' ').slice(0, 2).join(' '));
    });

    let paceFeedback = 'Tốc độ lý tưởng (110–145 WPM): rõ ràng, dễ nghe và có nhịp nghỉ.';
    if (wordCount < 12) {
      paceFeedback = 'Bài nói còn hơi ngắn — thử dùng khung 4 bước để mở rộng thêm 1 ví dụ cá nhân nhé!';
    } else if (wpm < 95) {
      paceFeedback = 'Nhịp hơi chậm một chút — thử gắn các cụm từ nối để giảm khoảng dừng giữa câu.';
    } else if (wpm > 165) {
      paceFeedback = 'Nhịp khá nhanh! Thử chừa nhịp nghỉ nhẹ ở dấu phẩy để nhấn trọng âm rõ hơn.';
    }

    return {
      wordCount,
      durationSec,
      wpm,
      fillerCount,
      matchedChunks,
      paceFeedback
    };
  }
};
