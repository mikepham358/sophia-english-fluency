// js/ui_reflex.js
// View 4: Phản xạ ngẫu nhiên 3 giây (tổng hợp toàn bộ 20 Units Collins A2) + Kiểm tra ngữ pháp & Lỗi dịch Việt–Anh

window.SophiaViews = window.SophiaViews || {};

window.SophiaViews.reflex = {
  deck: [],
  idx: 0,
  countdown: 3,
  timer: null,
  showModel: false,
  userReply: 'Because I very like this cafe, so I come here every day.',
  grammarRes: null,

  buildDeck() {
    if (this.deck.length) return this.deck;
    const out = [];
    (window.COLLINS_DATA.units || []).forEach((u) => {
      (u.getSpeaking?.turns || []).forEach((t, i) => {
        out.push({
          id: `rx-u${u.id}-${i}`,
          unitId: u.id,
          unitTitle: u.title,
          track: u.getSpeaking.track,
          prompt: t.cdLine,
          suggested: t.suggested,
          chunks: (u.keyChunks || []).slice(0, 3).map((c) => c.phrase)
        });
      });
    });
    this.deck = out;
    return out;
  },

  render(container) {
    const deck = this.buildDeck();
    const card = deck[this.idx % deck.length];

    container.innerHTML = `
      <div class="page-shell">
        <section class="surface-card">
          <div class="section-header">
            <div>
              <div class="eyebrow">Phản xạ tình huống ngẫu nhiên • 20 Units Collins A2</div>
              <h1 class="h1-title">Vòng Quay Phản Xạ 3 Giây (${deck.length} tình huống thực tế)</h1>
              <p class="body-muted">Bật ra câu trả lời đầu tiên trong 3 giây trước khi não kịp dịch tiếng Việt</p>
            </div>
            <div class="countdown-badge" id="rx-countdown">${this.countdown}s</div>
          </div>

          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.85rem;">
            <button type="button" class="btn-coral" onclick="SophiaViews.reflex.spin()">
              <i data-lucide="shuffle"></i> Quay tình huống ngẫu nhiên + Đếm 3s
            </button>
            <button type="button" class="btn-primary" onclick="SophiaSpeech.playCollinsTrack('${card.track}', 'Unit ${card.unitId}: Get Speaking')">
              <i data-lucide="headphones"></i> Nghe Track CD ${card.track}
            </button>
            <button type="button" class="btn-outline" onclick="SophiaApp.selectUnit(${card.unitId})">
              Mở Unit ${card.unitId}
            </button>
            <button type="button" class="btn-outline" onclick="SophiaViews.reflex.saveReflexToNotebook()">
              <i data-lucide="bookmark-plus"></i> Lưu Ngăn Phản xạ
            </button>
          </div>

          <div class="conv-block" style="background:var(--surface-muted);">
            <div style="font-size:0.75rem;font-weight:700;color:var(--primary);margin-bottom:0.25rem;">Unit ${card.unitId}: ${card.unitTitle}</div>
            <div style="font-size:1rem;font-weight:700;">${card.prompt}</div>
            <div style="margin-top:0.55rem;">
              ${card.chunks.map((ch) => `<button type="button" class="pill-tag" onclick="SophiaSpeech.speak('${this.escapeJs(ch)}')">🔊 ${ch}</button>`).join('')}
            </div>
          </div>

          <div style="margin-top:0.85rem;">
            <label class="field-label" for="rx-input">Câu phản xạ của Sophia (nói qua Micro hoặc gõ nhanh để kiểm tra lỗi)</label>
            <textarea id="rx-input" placeholder="Trả lời ngay bằng tiếng Anh...">${this.escapeHtml(this.userReply)}</textarea>
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.55rem;">
              <button type="button" class="btn-outline" onclick="SophiaViews.reflex.dictate()">
                <i data-lucide="mic"></i> Nói qua Micro
              </button>
              <button type="button" class="btn-emerald" onclick="SophiaViews.reflex.checkReply()">
                <i data-lucide="wand-2"></i> Phân tích lỗi &amp; Xem gợi ý sách
              </button>
              <button type="button" class="btn-outline" onclick="SophiaSpeech.speak(document.getElementById('rx-input').value)">
                <i data-lucide="volume-2"></i> Đọc lại câu này
              </button>
            </div>
          </div>

          ${this.showModel ? `
            <div class="better-box" style="margin-top:0.85rem;">
              💡 Gợi ý mẫu Collins (Unit ${card.unitId}): “${card.suggested}”
            </div>
          ` : ''}

          ${this.renderGrammarResult()}
        </section>
      </div>
    `;
  },

  renderGrammarResult() {
    if (!this.grammarRes) return '';
    const { vnFindings, ltMatches } = this.grammarRes;
    if (!vnFindings.length && !ltMatches.length) {
      return `<div class="callout-note" style="margin-top:0.75rem;">✓ Câu rất mượt, không phát hiện lỗi ngữ pháp hay lỗi dịch Việt–Anh!</div>`;
    }
    return `
      <div style="margin-top:0.75rem;display:flex;flex-direction:column;gap:0.4rem;">
        ${vnFindings.map((f) => `
          <div class="said-strike" style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
            <div><strong>[${f.category}]</strong> "${f.excerpt}" → <strong>${f.suggestion}</strong> (${f.message})</div>
            <button type="button" class="btn-outline btn-sm" onclick="SophiaViews.reflex.saveErr('${this.escapeJs(f.category)}','${this.escapeJs(f.excerpt)}','${this.escapeJs(f.suggestion)}','${this.escapeJs(f.message)}')">+ Lưu lỗi</button>
          </div>
        `).join('')}
        ${ltMatches.slice(0, 4).map((m) => `
          <div class="said-strike" style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
            <div><strong>[LanguageTool]</strong> "${m.excerpt}" → <strong>${m.replacements.join(' / ') || m.message}</strong></div>
            <button type="button" class="btn-outline btn-sm" onclick="SophiaViews.reflex.saveErr('Grammar','${this.escapeJs(m.excerpt)}','${this.escapeJs(m.replacements[0] || m.message)}','${this.escapeJs(m.message)}')">+ Lưu lỗi</button>
          </div>
        `).join('')}
      </div>
    `;
  },

  escapeJs(s) { return String(s || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'"); },
  escapeHtml(s) { return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); },

  spin() {
    clearInterval(this.timer);
    const deck = this.buildDeck();
    this.idx = Math.floor(Math.random() * deck.length);
    this.showModel = false;
    this.grammarRes = null;
    this.countdown = 3;
    const card = deck[this.idx];
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();

    const cleanPrompt = card.prompt.replace(/\[beep\]/gi, '').replace(/^\d+\.\s*/, '');
    window.SophiaSpeech.speak(cleanPrompt, {
      onEnd: () => {
        this.countdown = 3;
        this.timer = setInterval(() => {
          this.countdown -= 1;
          const el = document.getElementById('rx-countdown');
          if (el) el.textContent = this.countdown > 0 ? `${this.countdown}s` : 'GO!';
          if (this.countdown <= 0) clearInterval(this.timer);
        }, 1000);
      }
    });
  },

  dictate() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      window.SophiaApp.showToast('Trình duyệt không hỗ trợ STT; bạn hãy gõ trực tiếp vào ô nhé!');
      return;
    }
    const rec = new SR();
    rec.lang = 'en-GB';
    rec.onresult = (ev) => {
      const txt = ev.results[0][0].transcript;
      this.userReply = txt;
      const ta = document.getElementById('rx-input');
      if (ta) ta.value = txt;
    };
    rec.start();
  },

  async checkReply() {
    const ta = document.getElementById('rx-input');
    this.userReply = (ta?.value || '').trim();
    this.showModel = true;
    if (this.userReply) {
      this.grammarRes = await window.SophiaOpenAPIs.checkGrammarAndNaturalness(this.userReply);
    }
    window.SophiaStore.addXP(12);
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  saveReflexToNotebook() {
    const deck = this.buildDeck();
    const card = deck[this.idx % deck.length];
    if (!card) return;
    const ta = document.getElementById('rx-input');
    const customOpener = (ta?.value || '').trim();
    window.SophiaStore.addNotebookEntry('reflex', {
      unitId: card.unitId,
      situation: `Unit ${card.unitId}: ${card.prompt}`,
      opener3s: customOpener || card.suggested,
      rescuePhrase: card.chunks?.[0] || '',
      confidence: 1
    });
    window.SophiaApp.showToast('Đã lưu tình huống vào Sổ tay → Ngăn 4 (Phản xạ 3s) (+10 XP)!');
  },

  saveErr(cat, said, better, why) {
    window.SophiaStore.addMistake({ category: cat, said, better, why });
    window.SophiaApp.showToast('Đã lưu vào Sổ Nâng Cấp (+10 XP)!');
  }
};
