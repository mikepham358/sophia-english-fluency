// js/ui_shadowing.js
// View 2: Shadowing Nhịp điệu & Ngữ điệu (Prosody Studio, A-B Loop, Mic Record-Compare & Trích xuất Cụm từ)

window.SophiaViews = window.SophiaViews || {};

window.SophiaViews.shadowing = {
  selectedTrackId: 'shad-1',
  selectedSegIdx: 0,
  rate: 0.95,
  gapMs: 1500,
  loopSingle: false,
  showVi: true,
  activeSegIdx: -1,
  lastRecordingUrl: null,
  lastTranscript: '',
  lastDiff: null,

  formatProsody(str) {
    const escaped = String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
    return escaped
      .replace(/\s\/\s/g, ' <span class="prosody-pause">/</span> ')
      .replace(/\*\*(.+?)\*\*/g, '<span class="prosody-stress">$1</span>')
      .replace(/(↗|↘)/g, '<span class="prosody-tone">$1</span>');
  },

  render(container) {
    const tracks = window.SOPHIA_DATA.shadowingTracks;
    const track = tracks.find((t) => t.id === this.selectedTrackId) || tracks[0];
    const doneIds = window.SophiaStore.state.shadowingCompleted;
    const isDone = doneIds.includes(track.id);

    container.innerHTML = `
      <div class="grid-sidebar">
        <!-- Track Selector Sidebar -->
        <aside class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.75rem;">
            <h3 class="card-title">8 Bài Shadowing</h3>
            <span class="badge-teal">${doneIds.length}/${tracks.length} xong</span>
          </div>
          <p style="font-size:0.8rem;color:var(--text-muted);margin-bottom:0.85rem;">
            Nhấn nghe từng câu theo cụm ngắt nhịp <strong style="color:var(--teal);">/</strong> và trọng âm <strong style="color:var(--coral);">ĐẬM</strong>, sau đó bật Mic lặp lại và trích xuất cụm từ!
          </p>
          <div>
            ${tracks.map((t) => {
              const active = t.id === track.id;
              const finished = doneIds.includes(t.id);
              return `
                <button type="button" class="track-pill ${active ? 'active' : ''}" onclick="SophiaViews.shadowing.selectTrack('${t.id}')">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;">
                    <span class="badge-amber">${t.level}</span>
                    ${finished ? '<span class="badge-teal">✓ Đã luyện</span>' : ''}
                  </div>
                  <div style="font-weight:700;font-size:0.88rem;margin-top:0.3rem;">${t.title}</div>
                  <div style="font-size:0.78rem;color:var(--text-muted);">${t.viTitle}</div>
                </button>
              `;
            }).join('')}
          </div>
        </aside>

        <!-- Main Shadowing Workspace -->
        <div style="display:flex;flex-direction:column;gap:1.1rem;">
          <section class="card">
            <div class="card-header">
              <div>
                <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">
                  <span class="badge-coral">${track.level}</span>
                  <span class="badge-indigo">${track.accentSuggestion} • ~${track.targetWpm} WPM</span>
                </div>
                <h2 class="card-title" style="font-size:1.2rem;margin-top:0.4rem;">${track.title}</h2>
                <p class="card-desc">${track.context}</p>
              </div>
              <button type="button" class="${isDone ? 'btn-teal' : 'btn-outline'}" onclick="SophiaViews.shadowing.markDone('${track.id}')">
                <i data-lucide="check-circle-2"></i> ${isDone ? 'Đã hoàn thành' : 'Đánh dấu hoàn thành'}
              </button>
            </div>

            <!-- Controls Bar -->
            <div style="display:flex;flex-wrap:wrap;gap:0.65rem;align-items:center;padding:0.75rem;border-radius:12px;background:var(--bg-subtle);margin-bottom:1rem;">
              <button type="button" class="btn-primary" id="btn-shad-playall" onclick="SophiaViews.shadowing.playAll()">
                <i data-lucide="play"></i> Phát toàn bài (Có nhịp nghỉ lặp)
              </button>
              <button type="button" class="btn-outline" onclick="SophiaViews.shadowing.stopAudio()">
                <i data-lucide="square"></i> Dừng
              </button>

              <div style="display:flex;align-items:center;gap:0.3rem;margin-left:auto;flex-wrap:wrap;">
                <span class="tiny-label" style="margin:0;">Tốc độ:</span>
                ${[0.75, 0.85, 0.95, 1.1].map((r) => `
                  <button type="button" class="btn-outline ${this.rate === r ? 'active' : ''}" style="padding:0.32rem 0.58rem;font-size:0.76rem;" onclick="SophiaViews.shadowing.setRate(${r})">${r}x</button>
                `).join('')}
              </div>

              <div style="display:flex;align-items:center;gap:0.3rem;">
                <span class="tiny-label" style="margin:0;">Nghỉ lặp:</span>
                <select style="width:auto;padding:0.3rem 0.5rem;font-size:0.78rem;" onchange="SophiaViews.shadowing.setGap(this.value)">
                  <option value="800" ${this.gapMs === 800 ? 'selected' : ''}>0.8s (Nhanh)</option>
                  <option value="1500" ${this.gapMs === 1500 ? 'selected' : ''}>1.5s (Chuẩn)</option>
                  <option value="2500" ${this.gapMs === 2500 ? 'selected' : ''}>2.5s (Đủ lặp lại)</option>
                </select>
              </div>

              <label style="display:flex;align-items:center;gap:0.35rem;font-size:0.8rem;font-weight:600;cursor:pointer;">
                <input type="checkbox" ${this.showVi ? 'checked' : ''} onchange="SophiaViews.shadowing.toggleVi(this.checked)" />
                Hiện nghĩa Việt
              </label>
            </div>

            <!-- Segments List -->
            <div>
              ${track.segments.map((seg, idx) => {
                const isSelected = idx === this.selectedSegIdx;
                const isSpeaking = idx === this.activeSegIdx;
                return `
                  <div class="segment-card ${isSpeaking ? 'speaking' : ''}" id="shad-seg-${idx}">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.45rem;">
                      <span class="badge ${isSelected ? 'badge-coral' : 'badge-indigo'}">Câu ${idx + 1}/${track.segments.length}</span>
                      <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
                        <button type="button" class="btn-ghost-sm" onclick="SophiaViews.shadowing.playSegment(${idx}, false)">
                          <i data-lucide="volume-2"></i> Nghe 1 lần
                        </button>
                        <button type="button" class="btn-ghost-sm" onclick="SophiaViews.shadowing.playSegment(${idx}, true)">
                          <i data-lucide="repeat"></i> Lặp A-B câu này
                        </button>
                        <button type="button" class="btn-outline ${isSelected ? 'active' : ''}" onclick="SophiaViews.shadowing.selectSegment(${idx})">
                          Chọn để thu âm
                        </button>
                      </div>
                    </div>
                    <div class="prosody-line">${this.formatProsody(seg.prosody)}</div>
                    ${this.showVi ? `<div style="font-size:0.84rem;color:var(--text-muted);margin-top:0.35rem;">🇻🇳 ${seg.vi}</div>` : ''}
                    <div class="linking-tip">💡 <strong>Nối âm &amp; Ngữ điệu:</strong> ${seg.linkingTip}</div>
                  </div>
                `;
              }).join('')}
            </div>
          </section>

          <!-- Record & Compare Section -->
          <section class="grid-2">
            <div class="card">
              <div class="card-header">
                <div>
                  <h3 class="card-title">Ghi âm &amp; Đối chiếu Câu ${this.selectedSegIdx + 1}</h3>
                  <p class="card-desc">Nói đuổi theo âm mẫu (hoặc tự đọc lại) để kiểm tra phát âm từng từ</p>
                </div>
                <span class="badge-coral" id="shad-rec-badge" style="display:none;"><span class="recording-pulse"></span> Đang thu</span>
              </div>

              <div style="font-size:0.88rem;font-weight:600;padding:0.65rem 0.85rem;border-radius:10px;background:var(--bg-subtle);margin-bottom:0.75rem;">
                “${track.segments[this.selectedSegIdx]?.text || ''}”
              </div>

              <canvas id="shad-waveform" class="waveform-canvas" width="460" height="68"></canvas>

              <div style="display:flex;gap:0.55rem;margin-top:0.85rem;flex-wrap:wrap;">
                <button type="button" class="btn-primary" id="btn-shad-rec" onclick="SophiaViews.shadowing.toggleRecord()">
                  <i data-lucide="mic"></i> Bắt đầu ghi âm
                </button>
                ${this.lastRecordingUrl ? `
                  <audio controls src="${this.lastRecordingUrl}" style="height:36px;max-width:230px;"></audio>
                ` : ''}
              </div>

              <div style="margin-top:0.8rem;">
                <label class="tiny-label" for="shad-stt-input">Bản nhận diện giọng nói (hoặc gõ lại câu bạn vừa đọc nếu trình duyệt tắt STT)</label>
                <div class="input-row">
                  <input type="text" id="shad-stt-input" value="${this.escapeAttr(this.lastTranscript)}" placeholder="Chữ sẽ hiện tự động khi nói bằng Chrome/Edge..." />
                  <button type="button" class="btn-teal" onclick="SophiaViews.shadowing.runDiffCheck()">So sánh</button>
                </div>
              </div>

              ${this.lastDiff ? `
                <div style="margin-top:0.85rem;padding:0.8rem;border-radius:11px;background:var(--bg-subtle);">
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.4rem;">
                    <strong style="font-size:0.86rem;">Độ khớp từng từ:</strong>
                    <span class="badge ${this.lastDiff.accuracy >= 80 ? 'badge-teal' : 'badge-amber'}">${this.lastDiff.accuracy}% (${this.lastDiff.matchedCount}/${this.lastDiff.total} từ)</span>
                  </div>
                  <div>
                    ${this.lastDiff.tokens.map((tk) => `<span class="diff-word ${tk.matched ? 'ok' : 'miss'}">${tk.raw}</span>`).join('')}
                  </div>
                </div>
              ` : ''}
            </div>

            <!-- Extracted Chunks Card -->
            <div class="card">
              <div class="card-header">
                <div>
                  <h3 class="card-title">Lấy Cụm Từ Từ Bài Shadowing ("Steal Chunks!")</h3>
                  <p class="card-desc">Bí quyết: Đừng học vẹt cả đoạn — rút ra 4–5 cụm dùng được ngay khi trò chuyện</p>
                </div>
                <span class="badge-teal">Chống bí từ</span>
              </div>

              <div style="display:flex;flex-direction:column;gap:0.6rem;">
                ${track.extractedChunks.map((item) => {
                  const saved = window.SophiaStore.state.savedCustomChunks.some(
                    (c) => c.chunk.toLowerCase() === item.chunk.toLowerCase()
                  );
                  return `
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:0.6rem;padding:0.68rem 0.85rem;border-radius:10px;background:var(--bg-subtle);">
                      <div>
                        <div style="font-weight:800;color:var(--coral-dark);font-size:0.94rem;">${item.chunk}</div>
                        <div style="font-size:0.8rem;color:var(--text-muted);">${item.vi}</div>
                      </div>
                      <div style="display:flex;gap:0.35rem;">
                        <button type="button" class="btn-ghost-sm" onclick="SophiaSpeech.speak('${this.escapeJs(item.chunk)}')" title="Nghe phát âm">
                          <i data-lucide="volume-2"></i>
                        </button>
                        <button type="button" class="${saved ? 'btn-teal' : 'btn-outline'}" style="padding:0.36rem 0.65rem;font-size:0.78rem;" onclick="SophiaViews.shadowing.stealChunk('${this.escapeJs(item.chunk)}', '${this.escapeJs(item.vi)}')">
                          ${saved ? '✓ Đã lưu' : '+ Lưu cụm'}
                        </button>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>

              <div style="margin-top:0.9rem;padding:0.75rem;border-radius:10px;background:var(--indigo-soft);font-size:0.82rem;color:var(--indigo);">
                👉 Bước tiếp theo: Bấm qua tab <strong>Cụm từ &amp; Từ điển mở</strong> hoặc <strong>Kiến trúc câu</strong> để tự đặt 1 câu thật của bản thân với cụm vừa lưu!
              </div>
            </div>
          </section>
        </div>
      </div>
    `;
  },

  escapeAttr(s) {
    return String(s || '').replace(/"/g, '&quot;');
  },

  escapeJs(s) {
    return String(s || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  },

  selectTrack(id) {
    window.SophiaSpeech.stopSpeaking();
    this.selectedTrackId = id;
    this.selectedSegIdx = 0;
    this.activeSegIdx = -1;
    this.lastDiff = null;
    this.lastTranscript = '';
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  selectSegment(idx) {
    this.selectedSegIdx = idx;
    this.lastDiff = null;
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  setRate(r) {
    this.rate = r;
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  setGap(val) {
    this.gapMs = Number(val) || 1500;
  },

  toggleVi(checked) {
    this.showVi = checked;
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  stopAudio() {
    window.SophiaSpeech.stopSpeaking();
    this.activeSegIdx = -1;
    document.querySelectorAll('.segment-card').forEach((el) => el.classList.remove('speaking'));
  },

  highlightSegment(idx) {
    this.activeSegIdx = idx;
    document.querySelectorAll('.segment-card').forEach((el, i) => {
      el.classList.toggle('speaking', i === idx);
    });
  },

  playAll() {
    const track = window.SOPHIA_DATA.shadowingTracks.find((t) => t.id === this.selectedTrackId);
    if (!track) return;
    window.SophiaSpeech.playShadowingSequence(track.segments, {
      rate: this.rate,
      gapMs: this.gapMs,
      onSegmentStart: (idx) => this.highlightSegment(idx),
      onDone: () => {
        this.highlightSegment(-1);
        window.SophiaApp.showToast('Hoàn thành lượt nghe toàn bài! Hãy thử tự thu âm lại nhé.');
      }
    });
  },

  playSegment(idx, repeatLoop) {
    const track = window.SOPHIA_DATA.shadowingTracks.find((t) => t.id === this.selectedTrackId);
    if (!track) return;
    this.selectedSegIdx = idx;
    window.SophiaSpeech.playShadowingSequence(track.segments, {
      rate: this.rate,
      gapMs: this.gapMs,
      loopSegmentIdx: idx,
      repeatLoop,
      onSegmentStart: (i) => this.highlightSegment(i),
      onDone: () => this.highlightSegment(-1)
    });
  },

  async toggleRecord() {
    const btn = document.getElementById('btn-shad-rec');
    const badge = document.getElementById('shad-rec-badge');
    const canvas = document.getElementById('shad-waveform');
    const sttInput = document.getElementById('shad-stt-input');

    if (window.SophiaSpeech.isRecording) {
      const res = await window.SophiaSpeech.stopRecording();
      this.lastRecordingUrl = res.blobUrl;
      if (res.transcript) this.lastTranscript = res.transcript;
      if (sttInput && res.transcript) sttInput.value = res.transcript;
      this.runDiffCheck();
    } else {
      await window.SophiaSpeech.startRecording({
        canvasEl: canvas,
        onTranscript: (txt) => {
          this.lastTranscript = txt;
          if (sttInput) sttInput.value = txt;
        },
        onStateChange: (rec) => {
          if (btn) btn.innerHTML = rec ? '<i data-lucide="square"></i> Dừng &amp; So sánh' : '<i data-lucide="mic"></i> Bắt đầu ghi âm';
          if (badge) badge.style.display = rec ? 'inline-flex' : 'none';
          window.SophiaApp.refreshIcons();
        },
        onError: () => {
          window.SophiaApp.showToast('Không mở được Micro (hãy cấp quyền mic cho trình duyệt, hoặc gõ tay câu vừa đọc để kiểm tra!).');
        }
      });
    }
  },

  runDiffCheck() {
    const track = window.SOPHIA_DATA.shadowingTracks.find((t) => t.id === this.selectedTrackId);
    const seg = track?.segments[this.selectedSegIdx];
    const sttInput = document.getElementById('shad-stt-input');
    const spoken = (sttInput ? sttInput.value : this.lastTranscript).trim();
    this.lastTranscript = spoken;
    if (!seg || !spoken) {
      this.render(document.getElementById('main-content'));
      window.SophiaApp.refreshIcons();
      return;
    }
    this.lastDiff = window.SophiaSpeech.diffWords(seg.text, spoken);
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  stealChunk(chunk, vi) {
    const added = window.SophiaStore.saveCustomChunk(chunk, vi, '', 'Shadowing');
    if (added) {
      window.SophiaApp.showToast(`Đã lưu "${chunk}" vào Sổ cụm từ (+8 XP)!`);
    } else {
      window.SophiaApp.showToast(`"${chunk}" đã có trong Sổ cụm từ của bạn.`);
    }
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  markDone(trackId) {
    window.SophiaStore.markShadowingDone(trackId);
    if (typeof confetti === 'function') confetti({ particleCount: 45, spread: 55, origin: { y: 0.7 } });
    window.SophiaApp.showToast('Tuyệt vời! Đã hoàn thành bài Shadowing (+20 XP).');
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  }
};
