// js/ui_speaking.js
// View 5: Speaking Lab — Kể chuyện thực tế (Storytelling) & Trình bày quan điểm cá nhân (Opinion)
// Tích hợp Sơ đồ ý Mermaid.js + Ghi âm sóng âm + Đo tốc độ WPM & phát hiện cụm từ mục tiêu + Kiểm tra ngữ pháp

window.SophiaViews = window.SophiaViews || {};

window.SophiaViews.speaking = {
  filterMode: 'all', // 'all' | 'story' | 'opinion'
  selectedPromptId: 'sp-story-1',
  prepTimer: null,
  prepLeft: 0,
  speakTimer: null,
  speakSeconds: 0,
  lastAudioUrl: null,
  lastTranscript: '',
  lastAnalysis: null,
  lastGrammar: null,

  render(container) {
    const prompts = window.SOPHIA_DATA.speakingPrompts.filter(
      (p) => this.filterMode === 'all' || p.mode === this.filterMode
    );
    const current =
      prompts.find((p) => p.id === this.selectedPromptId) || prompts[0] || window.SOPHIA_DATA.speakingPrompts[0];
    this.selectedPromptId = current.id;
    const logs = window.SophiaStore.state.speakingLogs || [];

    container.innerHTML = `
      <div class="grid-sidebar">
        <!-- Prompt List Sidebar -->
        <aside class="card">
          <h3 class="card-title" style="margin-bottom:0.65rem;">Chủ đề Speaking Thực Tế</h3>
          <div class="segmented-row" style="grid-template-columns:repeat(3,1fr);margin-bottom:0.85rem;">
            <button type="button" class="seg-btn ${this.filterMode === 'all' ? 'active' : ''}" onclick="SophiaViews.speaking.setFilter('all')">Tất cả</button>
            <button type="button" class="seg-btn ${this.filterMode === 'story' ? 'active' : ''}" onclick="SophiaViews.speaking.setFilter('story')">Kể chuyện</button>
            <button type="button" class="seg-btn ${this.filterMode === 'opinion' ? 'active' : ''}" onclick="SophiaViews.speaking.setFilter('opinion')">Quan điểm</button>
          </div>

          <div>
            ${prompts.map((p) => `
              <button type="button" class="track-pill ${p.id === current.id ? 'active' : ''}" onclick="SophiaViews.speaking.selectPrompt('${p.id}')">
                <span class="badge ${p.mode === 'story' ? 'badge-indigo' : 'badge-coral'}">${p.mode === 'story' ? '📖 Kể chuyện' : '⚖️ Quan điểm'}</span>
                <div style="font-weight:700;font-size:0.88rem;margin-top:0.35rem;">${p.title}</div>
                <div style="font-size:0.78rem;color:var(--text-muted);">${p.viLabel}</div>
              </button>
            `).join('')}
          </div>
        </aside>

        <!-- Main Speaking Workspace -->
        <div style="display:flex;flex-direction:column;gap:1.1rem;">
          <section class="card">
            <div class="card-header">
              <div>
                <span class="badge ${current.mode === 'story' ? 'badge-indigo' : 'badge-coral'}">
                  ${current.mode === 'story' ? 'Storytelling 4 Nhịp' : 'Opinion PREP Framework'} • Mục tiêu ~${current.targetSeconds}s
                </span>
                <h2 class="card-title" style="font-size:1.22rem;margin-top:0.4rem;">“${current.prompt}”</h2>
                <p class="card-desc">${current.viLabel}</p>
              </div>
              <button type="button" class="btn-outline" onclick="SophiaSpeech.speak('${this.escapeJs(current.prompt)}')">
                <i data-lucide="volume-2"></i> Nghe câu hỏi
              </button>
            </div>

            <div class="grid-2">
              <!-- Scaffold Steps -->
              <div>
                <div class="tiny-label">Khung sườn 4 bước (Nói theo từng ý — không dịch từng chữ)</div>
                <div style="display:flex;flex-direction:column;gap:0.5rem;">
                  ${current.scaffolds.map((sc) => `
                    <div style="padding:0.65rem 0.8rem;border-radius:10px;background:var(--bg-subtle);">
                      <div style="font-weight:800;font-size:0.84rem;color:var(--indigo);">${sc.step}</div>
                      <div style="font-size:0.81rem;color:var(--text-muted);margin-top:0.15rem;">${sc.prompt}</div>
                    </div>
                  `).join('')}
                </div>

                <div class="tiny-label" style="margin-top:0.85rem;">Cụm từ gợi ý (Hãy thử cài 2–3 cụm vào bài nói):</div>
                <div style="display:flex;flex-wrap:wrap;gap:0.35rem;">
                  ${current.targetChunks.map((ch) => `
                    <button type="button" class="dict-pill-tag" onclick="SophiaSpeech.speak('${this.escapeJs(ch)}')">🔊 ${ch}</button>
                  `).join('')}
                </div>
              </div>

              <!-- Mermaid Idea Web -->
              <div>
                <div class="tiny-label">Sơ đồ ý tiếng Anh (Tư duy trực tiếp bằng từ khóa)</div>
                <div class="mermaid-wrap" id="speaking-mermaid-wrap">
                  <div class="mermaid" id="speaking-mermaid-el">${current.mermaidCode}</div>
                </div>
              </div>
            </div>
          </section>

          <!-- Recorder & Fluency Analyzer -->
          <section class="card">
            <div class="card-header">
              <div>
                <h3 class="card-title">Phòng Thu &amp; Đo Độ Trôi Chảy (Fluency Lab)</h3>
                <p class="card-desc">Chuẩn bị ${current.prepSeconds}s bằng từ khóa trên sơ đồ, rồi bấm Ghi âm nói tự do 60–90 giây</p>
              </div>
              <div style="display:flex;align-items:center;gap:0.6rem;">
                <span class="badge-amber" id="sp-prep-badge" style="display:none;">Chuẩn bị: 15s</span>
                <span class="badge-coral" id="sp-clock" style="font-family:var(--font-mono);font-size:0.85rem;">⏱️ ${this.formatSec(this.speakSeconds)}</span>
              </div>
            </div>

            <div style="display:flex;gap:0.55rem;flex-wrap:wrap;margin-bottom:0.8rem;">
              <button type="button" class="btn-outline" onclick="SophiaViews.speaking.startPrep(${current.prepSeconds})">
                <i data-lucide="hourglass"></i> Đếm ngược chuẩn bị (${current.prepSeconds}s)
              </button>
              <button type="button" class="btn-primary" id="btn-sp-record" onclick="SophiaViews.speaking.toggleRecord()">
                <i data-lucide="mic"></i> Bắt đầu nói &amp; Ghi âm
              </button>
              ${this.lastAudioUrl ? `<audio controls src="${this.lastAudioUrl}" style="height:36px;"></audio>` : ''}
            </div>

            <canvas id="sp-waveform" class="waveform-canvas" width="760" height="68"></canvas>

            <div style="margin-top:0.85rem;">
              <label class="tiny-label" for="sp-transcript">Nội dung bài nói (Tự động nhận diện giọng nói hoặc gõ/chỉnh sửa trước khi chấm)</label>
              <textarea id="sp-transcript" placeholder="Nội dung Sophia nói sẽ hiện ở đây... Bạn cũng có thể dán hoặc gõ bài nói để hệ thống đo WPM và bắt lỗi ngữ pháp!">${this.escapeHtml(this.lastTranscript)}</textarea>
            </div>

            <div style="display:flex;gap:0.55rem;flex-wrap:wrap;margin-top:0.7rem;">
              <button type="button" class="btn-teal" onclick="SophiaViews.speaking.analyzeAndSave()">
                <i data-lucide="bar-chart-3"></i> Phân tích độ trôi chảy &amp; Lưu bài nói
              </button>
            </div>

            ${this.lastAnalysis ? this.renderAnalysisBox() : ''}
          </section>

          <!-- Recent Speaking Logs -->
          ${logs.length ? `
            <section class="card">
              <h3 class="card-title" style="margin-bottom:0.65rem;">Nhật ký bài nói gần đây (${logs.length})</h3>
              <div style="display:flex;flex-direction:column;gap:0.5rem;">
                ${logs.slice(0, 4).map((l) => `
                  <div style="padding:0.7rem 0.85rem;border-radius:10px;background:var(--bg-subtle);font-size:0.84rem;">
                    <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:0.4rem;">
                      <strong>${l.title}</strong>
                      <span class="badge-teal">${l.wpm} WPM • ${l.durationSec}s • ${l.date}</span>
                    </div>
                    <div style="color:var(--text-muted);margin-top:0.25rem;">“${l.transcript}”</div>
                  </div>
                `).join('')}
              </div>
            </section>
          ` : ''}
        </div>
      </div>
    `;

    this.renderMermaid();
  },

  renderAnalysisBox() {
    const a = this.lastAnalysis;
    const g = this.lastGrammar;
    return `
      <div style="margin-top:1rem;padding:1rem;border-radius:12px;background:var(--bg-subtle);">
        <div class="grid-3" style="margin-bottom:0.75rem;">
          <div class="card" style="padding:0.75rem;">
            <div class="tiny-label">Tốc độ nói</div>
            <div style="font-size:1.3rem;font-weight:800;color:var(--coral-dark);">${a.wpm} WPM</div>
            <div style="font-size:0.75rem;color:var(--text-muted);">${a.wordCount} từ / ${a.durationSec}s</div>
          </div>
          <div class="card" style="padding:0.75rem;">
            <div class="tiny-label">Cụm từ đã áp dụng</div>
            <div style="font-size:1.3rem;font-weight:800;color:var(--teal-dark);">${a.matchedChunks.length} cụm</div>
            <div style="font-size:0.75rem;color:var(--text-muted);">${a.matchedChunks.join(', ') || 'Chưa bắt được cụm mục tiêu'}</div>
          </div>
          <div class="card" style="padding:0.75rem;">
            <div class="tiny-label">Từ đệm (Filler words)</div>
            <div style="font-size:1.3rem;font-weight:800;color:var(--indigo);">${a.fillerCount} lần</div>
            <div style="font-size:0.75rem;color:var(--text-muted);">um, uh, like, you know</div>
          </div>
        </div>
        <div style="font-size:0.86rem;font-weight:600;color:var(--teal-dark);margin-bottom:0.55rem;">💡 ${a.paceFeedback}</div>

        ${g ? `
          <div style="border-top:1px solid var(--border);padding-top:0.65rem;margin-top:0.5rem;">
            <strong style="font-size:0.86rem;">Gợi ý sửa lỗi &amp; Nâng cấp câu:</strong>
            ${(!g.vnFindings.length && !g.ltMatches.length)
              ? '<div style="font-size:0.84rem;color:var(--teal-dark);margin-top:0.25rem;">✓ Diễn đạt rất tự nhiên, chưa phát hiện lỗi ngữ pháp hay lỗi dịch Việt-Anh!</div>'
              : `
                <ul style="padding-left:1.1rem;font-size:0.82rem;margin-top:0.35rem;display:flex;flex-direction:column;gap:0.35rem;">
                  ${g.vnFindings.map((f) => `<li><strong style="color:var(--amber);">[${f.category}]</strong> "${f.excerpt}" → <strong>${f.suggestion}</strong> (${f.message})</li>`).join('')}
                  ${g.ltMatches.slice(0, 5).map((m) => `<li><strong style="color:var(--danger);">[Ngữ pháp]</strong> "${m.excerpt}" → <strong>${m.replacements.join(' / ') || 'Kiểm tra lại'}</strong> (${m.message})</li>`).join('')}
                </ul>
              `
            }
          </div>
        ` : ''}
      </div>
    `;
  },

  async renderMermaid() {
    if (typeof mermaid === 'undefined') return;
    const el = document.getElementById('speaking-mermaid-el');
    if (!el) return;
    try {
      mermaid.initialize({ startOnLoad: false, theme: 'base', themeVariables: { primaryColor: '#FDF0EC', primaryBorderColor: '#D95D39', primaryTextColor: '#18202C' } });
      await mermaid.run({ nodes: [el] });
    } catch (e) {
      // Fallback readable display if Mermaid fails
    }
  },

  escapeJs(s) {
    return String(s || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  },

  escapeHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  },

  formatSec(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  },

  setFilter(mode) {
    this.filterMode = mode;
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  selectPrompt(id) {
    clearInterval(this.prepTimer);
    clearInterval(this.speakTimer);
    this.selectedPromptId = id;
    this.speakSeconds = 0;
    this.lastTranscript = '';
    this.lastAnalysis = null;
    this.lastGrammar = null;
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  startPrep(seconds) {
    clearInterval(this.prepTimer);
    this.prepLeft = seconds;
    const badge = document.getElementById('sp-prep-badge');
    if (badge) {
      badge.style.display = 'inline-flex';
      badge.textContent = `Chuẩn bị: ${this.prepLeft}s`;
    }
    this.prepTimer = setInterval(() => {
      this.prepLeft -= 1;
      if (badge) badge.textContent = this.prepLeft > 0 ? `Chuẩn bị: ${this.prepLeft}s` : 'Hết giờ chuẩn bị — Nói ngay!';
      if (this.prepLeft <= 0) {
        clearInterval(this.prepTimer);
        window.SophiaApp.showToast('Hết giờ chuẩn bị! Bấm Ghi âm và nói bằng sơ đồ từ khóa nhé.');
      }
    }, 1000);
  },

  async toggleRecord() {
    clearInterval(this.prepTimer);
    const btn = document.getElementById('btn-sp-record');
    const canvas = document.getElementById('sp-waveform');
    const ta = document.getElementById('sp-transcript');
    const clock = document.getElementById('sp-clock');

    if (window.SophiaSpeech.isRecording) {
      clearInterval(this.speakTimer);
      const res = await window.SophiaSpeech.stopRecording();
      this.lastAudioUrl = res.blobUrl;
      this.speakSeconds = res.durationSec;
      if (res.transcript) this.lastTranscript = res.transcript;
      if (ta && res.transcript) ta.value = res.transcript;
      await this.analyzeAndSave();
    } else {
      this.speakSeconds = 0;
      if (clock) clock.textContent = '⏱️ 00:00';
      await window.SophiaSpeech.startRecording({
        canvasEl: canvas,
        onTranscript: (txt) => {
          this.lastTranscript = txt;
          if (ta) ta.value = txt;
        },
        onStateChange: (rec) => {
          if (rec) {
            this.speakTimer = setInterval(() => {
              this.speakSeconds += 1;
              if (clock) clock.textContent = `⏱️ ${this.formatSec(this.speakSeconds)}`;
            }, 1000);
          }
          if (btn) btn.innerHTML = rec ? '<i data-lucide="square"></i> Dừng ghi âm' : '<i data-lucide="mic"></i> Bắt đầu nói &amp; Ghi âm';
          window.SophiaApp.refreshIcons();
        },
        onError: () => {
          window.SophiaApp.showToast('Không truy cập được Mic. Bạn vẫn có thể gõ/dán bài nói vào ô bên dưới để phân tích!');
        }
      });
    }
  },

  async analyzeAndSave() {
    const prompt = window.SOPHIA_DATA.speakingPrompts.find((p) => p.id === this.selectedPromptId);
    const ta = document.getElementById('sp-transcript');
    this.lastTranscript = (ta ? ta.value : this.lastTranscript).trim();
    if (!this.lastTranscript) {
      window.SophiaApp.showToast('Hãy ghi âm hoặc nhập nội dung bài nói trước khi phân tích nhé!');
      return;
    }

    const dur = Math.max(10, this.speakSeconds || Math.round(this.lastTranscript.split(/\s+/).length * 0.55));
    this.lastAnalysis = window.SophiaSpeech.analyzeFluency(this.lastTranscript, dur, prompt?.targetChunks || []);
    this.lastGrammar = await window.SophiaOpenAPIs.checkGrammarAndNaturalness(this.lastTranscript);

    window.SophiaStore.addSpeakingLog({
      promptId: prompt.id,
      title: prompt.title,
      mode: prompt.mode,
      transcript: this.lastTranscript,
      wpm: this.lastAnalysis.wpm,
      durationSec: dur,
      fillers: this.lastAnalysis.fillerCount,
      matchedChunks: this.lastAnalysis.matchedChunks
    });

    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
    window.SophiaApp.showToast('Đã phân tích & lưu bài nói (+25 XP)!');
  }
};
