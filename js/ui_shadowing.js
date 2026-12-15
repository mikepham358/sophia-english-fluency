// js/ui_shadowing.js
// View 2: Shadowing Studio sử dụng trực tiếp 112 MP3 bản xứ của Collins Speaking A2 (Units 1–20)

window.SophiaViews = window.SophiaViews || {};

window.SophiaViews.shadowing = {
  selectedLineIdx: 0,
  lastRecUrl: null,
  lastTranscript: '',
  lastDiff: null,

  render(container) {
    const units = window.COLLINS_DATA.units;
    const activeId = window.SophiaStore.state.activeUnitId || 1;
    const unit = units.find((u) => u.id === activeId) || units[0];
    const lines = unit.clearly.shadowingLines || [];
    const curLine = lines[this.selectedLineIdx] || lines[0];
    const isDone = window.SophiaStore.state.shadowingCompleted.includes(`u${unit.id}`);

    container.innerHTML = `
      <div class="page-shell">
        <section class="surface-card">
          <div class="section-header">
            <div>
              <div class="eyebrow">Audio bản xứ Collins (Track ${unit.clearly.track} &amp; Track ${unit.conversations.track})</div>
              <h1 class="h1-title">Shadowing: Unit ${unit.id} — ${unit.title}</h1>
              <p class="body-muted">${unit.clearly.focus}</p>
            </div>
            <button type="button" class="${isDone ? 'btn-emerald' : 'btn-outline'}" onclick="SophiaViews.shadowing.markDone(${unit.id})">
              <i data-lucide="check-circle-2"></i> ${isDone ? 'Đã luyện xong Unit này' : 'Đánh dấu hoàn thành'}
            </button>
          </div>

          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.9rem;">
            <button type="button" class="btn-primary" onclick="SophiaSpeech.playCollinsTrack('${unit.clearly.track}', 'Unit ${unit.id}: Saying it clearly')">
              <i data-lucide="headphones"></i> Phát Audio phát âm gốc (Track ${unit.clearly.track})
            </button>
            <button type="button" class="btn-outline" onclick="SophiaSpeech.playCollinsTrack('${unit.conversations.track}', 'Unit ${unit.id}: Conversations')">
              <i data-lucide="play-circle"></i> Nghe lại Hội thoại gốc (Track ${unit.conversations.track})
            </button>
          </div>

          <!-- Shadowing Lines -->
          ${lines.map((ln, idx) => `
            <div class="prosody-card" style="${idx === this.selectedLineIdx ? 'border-color:var(--primary);background:var(--primary-soft);' : ''}">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
                <div style="font-size:0.98rem;">${window.SophiaViews.unit.formatProsody(ln.marked)}</div>
                <div style="display:flex;gap:0.35rem;flex-shrink:0;">
                  <button type="button" class="icon-btn" onclick="SophiaSpeech.speak('${this.escapeJs(ln.text)}')" title="Đọc chậm tách nhịp">
                    <i data-lucide="volume-2"></i>
                  </button>
                  <button type="button" class="btn-outline btn-sm ${idx === this.selectedLineIdx ? 'active' : ''}" onclick="SophiaViews.shadowing.selectLine(${idx})">
                    Chọn câu ${idx + 1}
                  </button>
                </div>
              </div>
              <div style="font-size:0.8rem;color:var(--ink-secondary);margin-top:0.25rem;">🇻🇳 ${ln.vi}</div>
            </div>
          `).join('')}
        </section>

        <!-- Record & Compare Card -->
        <section class="surface-card">
          <div class="section-header">
            <div>
              <h2 class="h2-title">Thu âm &amp; Đối chiếu câu ${this.selectedLineIdx + 1}</h2>
              <p class="body-muted">“${curLine?.text || ''}”</p>
            </div>
          </div>

          <canvas id="sh-wave" class="waveform-canvas" width="680" height="64"></canvas>

          <div style="display:flex;gap:0.5rem;margin-top:0.75rem;flex-wrap:wrap;align-items:center;">
            <button type="button" class="btn-coral" id="btn-sh-rec" onclick="SophiaViews.shadowing.toggleRecord()">
              <i data-lucide="mic"></i> Ghi âm đuổi theo mẫu
            </button>
            ${this.lastRecUrl ? `<audio controls src="${this.lastRecUrl}" style="height:34px;"></audio>` : ''}
          </div>

          <div style="margin-top:0.75rem;">
            <label class="field-label" for="sh-stt">Văn bản nhận diện (hoặc gõ lại để đối chiếu từng từ)</label>
            <div class="input-row">
              <input type="text" id="sh-stt" value="${this.escapeAttr(this.lastTranscript)}" placeholder="Nói qua micro hoặc gõ lại câu vừa đọc..." />
              <button type="button" class="btn-emerald" onclick="SophiaViews.shadowing.runDiff()">So sánh</button>
            </div>
          </div>

          ${this.lastDiff ? `
            <div class="drill-row" style="margin-top:0.75rem;">
              <div style="font-size:0.84rem;font-weight:700;margin-bottom:0.35rem;">
                Độ khớp từng từ: <span style="color:var(--emerald-hover);">${this.lastDiff.accuracy}% (${this.lastDiff.matched}/${this.lastDiff.total})</span>
              </div>
              <div>
                ${this.lastDiff.tokens.map((t) => `<span class="diff-word ${t.matched ? 'ok' : 'miss'}">${t.raw}</span>`).join('')}
              </div>
            </div>
          ` : ''}
        </section>
      </div>
    `;
  },

  escapeJs(s) { return String(s || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'"); },
  escapeAttr(s) { return String(s || '').replace(/"/g, '&quot;'); },

  selectLine(idx) {
    this.selectedLineIdx = idx;
    this.lastDiff = null;
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  async toggleRecord() {
    const btn = document.getElementById('btn-sh-rec');
    const canvas = document.getElementById('sh-wave');
    const inp = document.getElementById('sh-stt');
    if (window.SophiaSpeech.isRecording) {
      const res = await window.SophiaSpeech.stopRecording();
      this.lastRecUrl = res.blobUrl;
      if (res.transcript) this.lastTranscript = res.transcript;
      if (inp && res.transcript) inp.value = res.transcript;
      this.runDiff();
    } else {
      await window.SophiaSpeech.startRecording({
        canvasEl: canvas,
        onTranscript: (t) => {
          this.lastTranscript = t;
          if (inp) inp.value = t;
        },
        onStateChange: (rec) => {
          if (btn) btn.innerHTML = rec ? '<i data-lucide="square"></i> Dừng &amp; Chấm' : '<i data-lucide="mic"></i> Ghi âm đuổi theo mẫu';
          window.SophiaApp.refreshIcons();
        },
        onError: () => window.SophiaApp.showToast('Hãy cấp quyền micro hoặc gõ câu vừa đọc để kiểm tra.')
      });
    }
  },

  runDiff() {
    const unit = window.COLLINS_DATA.units.find((u) => u.id === (window.SophiaStore.state.activeUnitId || 1)) || window.COLLINS_DATA.units[0];
    const line = unit.clearly.shadowingLines[this.selectedLineIdx];
    const inp = document.getElementById('sh-stt');
    const spoken = (inp ? inp.value : this.lastTranscript).trim();
    this.lastTranscript = spoken;
    if (!line || !spoken) {
      this.render(document.getElementById('main-content'));
      window.SophiaApp.refreshIcons();
      return;
    }
    this.lastDiff = window.SophiaSpeech.diffWords(line.text, spoken);
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  markDone(unitId) {
    window.SophiaStore.markShadowingDone(unitId);
    if (typeof confetti === 'function') confetti({ particleCount: 40, spread: 50, origin: { y: 0.7 } });
    window.SophiaApp.showToast(`Đã hoàn thành Shadowing Unit ${unitId} (+20 XP)!`);
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  }
};
