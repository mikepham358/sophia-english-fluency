// js/ui_reflex.js
// View 6: Luyện phản xạ qua tình huống hội thoại ngẫu nhiên (3s Reflex Spinner) & Nhập vai đa lượt có Plot Twist

window.SophiaViews = window.SophiaViews || {};

window.SophiaViews.reflex = {
  currentReflexIdx: 0,
  countdownVal: 3,
  countdownTimer: null,
  showReflexAnswer: false,
  userReflexInput: '',
  reflexGrammar: null,

  // Roleplay state
  selectedRoleplayId: 'rp-1',
  turnIdx: 0,
  chatHistory: [],
  roleplayDone: false,
  rpMicActive: false,

  render(container) {
    const reflexList = window.SOPHIA_DATA.reflexPrompts;
    const rx = reflexList[this.currentReflexIdx % reflexList.length];
    const roleplays = window.SOPHIA_DATA.roleplays;
    const rp = roleplays.find((r) => r.id === this.selectedRoleplayId) || roleplays[0];
    if (!this.chatHistory.length && rp.turns[0]) {
      this.chatHistory = [{ who: 'partner', text: rp.turns[0].partnerLine, mood: rp.turns[0].partnerMood }];
    }

    const activeTurn = !this.roleplayDone ? rp.turns[this.turnIdx] : null;
    const doneRx = window.SophiaStore.state.completedReflexIds;
    const doneRp = window.SophiaStore.state.completedRoleplayIds;

    container.innerHTML = `
      <div class="grid-2" style="align-items:start;">
        <!-- LEFT: 3-Second Impromptu Situation Spinner -->
        <section class="card">
          <div class="card-header">
            <div>
              <span class="badge-coral">Phản xạ ngẫu nhiên • ${doneRx.length}/${reflexList.length} tình huống</span>
              <h2 class="card-title" style="margin-top:0.3rem;">1. Vòng Quay Phản Xạ 3 Giây ("Beat the Translation Trap")</h2>
              <p class="card-desc">Nghe tình huống bất ngờ → Bật ra câu mở đầu trong 3 giây trước khi não kịp dịch Tiếng Việt!</p>
            </div>
            <div class="countdown-ring" id="rx-ring">${this.countdownVal}s</div>
          </div>

          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.9rem;">
            <button type="button" class="btn-primary" onclick="SophiaViews.reflex.spinRandomSituation()">
              <i data-lucide="shuffle"></i> Quay tình huống ngẫu nhiên + Đếm 3s
            </button>
            <button type="button" class="btn-outline" onclick="SophiaSpeech.speak('${this.escapeJs(rx.situation)}')">
              <i data-lucide="volume-2"></i> Nghe lại
            </button>
          </div>

          <div style="padding:1rem;border-radius:12px;background:var(--bg-subtle);border-left:4px solid var(--coral);">
            <span class="badge-amber">${rx.category}</span>
            <div style="font-size:1.05rem;font-weight:800;margin-top:0.4rem;">${rx.situation}</div>
            <div style="font-size:0.84rem;color:var(--text-muted);margin-top:0.35rem;">🎯 Mục tiêu: ${rx.viContext}</div>
          </div>

          <div style="margin-top:0.85rem;">
            <div class="tiny-label">Cụm từ cứu nguy gợi ý (bấm để nghe):</div>
            <div style="display:flex;flex-wrap:wrap;gap:0.35rem;">
              ${rx.suggestedChunks.map((ch) => `
                <button type="button" class="dict-pill-tag" onclick="SophiaSpeech.speak('${this.escapeJs(ch)}')">🔊 ${ch}</button>
              `).join('')}
            </div>
          </div>

          <div style="margin-top:0.85rem;">
            <label class="tiny-label" for="rx-reply-input">Câu phản xạ của Sophia (nói qua Mic hoặc gõ nhanh):</label>
            <textarea id="rx-reply-input" placeholder="Trả lời trực tiếp bằng tiếng Anh...">${this.escapeHtml(this.userReflexInput)}</textarea>
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.55rem;">
              <button type="button" class="btn-outline" id="btn-rx-mic" onclick="SophiaViews.reflex.speakReflexReply()">
                <i data-lucide="mic"></i> Trả lời bằng Micro
              </button>
              <button type="button" class="btn-teal" onclick="SophiaViews.reflex.checkReflexReply('${rx.id}')">
                <i data-lucide="check-circle"></i> Chấm &amp; Hiện gợi ý mẫu
              </button>
            </div>
          </div>

          ${this.showReflexAnswer ? `
            <div style="margin-top:0.9rem;padding:0.85rem;border-radius:11px;background:var(--teal-soft);">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <strong style="font-size:0.84rem;color:var(--teal-dark);">Cách trả lời tự nhiên gợi ý:</strong>
                <button type="button" class="btn-ghost-sm" style="padding:0.2rem 0.5rem;font-size:0.75rem;" onclick="SophiaSpeech.speak('${this.escapeJs(rx.sampleReply)}')">🔊 Nghe mẫu</button>
              </div>
              <div style="font-size:0.92rem;font-weight:700;margin-top:0.3rem;">“${rx.sampleReply}”</div>
              ${this.renderReflexGrammar()}
            </div>
          ` : ''}
        </section>

        <!-- RIGHT: Multi-Turn Interactive Roleplay with Plot Twists -->
        <section class="card">
          <div class="card-header">
            <div>
              <span class="badge-indigo">Hội thoại đa lượt • ${doneRp.length}/${roleplays.length} kịch bản</span>
              <h2 class="card-title" style="margin-top:0.3rem;">2. Nhập Vai Hội Thoại Có Tình Huống Bất Ngờ</h2>
              <p class="card-desc">Luyện giữ mạch hội thoại 3 lượt liên tiếp kèm cú rẽ hướng đột ngột (Plot Twist)</p>
            </div>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:0.35rem;margin-bottom:0.85rem;">
            ${roleplays.map((r) => `
              <button type="button" class="topic-chip ${r.id === rp.id ? 'active' : ''}" onclick="SophiaViews.reflex.selectRoleplay('${r.id}')">
                ${doneRp.includes(r.id) ? '✓ ' : ''}${r.viTitle}
              </button>
            `).join('')}
          </div>

          <div style="padding:0.7rem 0.9rem;border-radius:10px;background:var(--bg-subtle);margin-bottom:0.85rem;display:flex;justify-content:space-between;align-items:center;">
            <div>
              <strong style="font-size:0.9rem;">${rp.title}</strong>
              <div style="font-size:0.78rem;color:var(--text-muted);">Bạn đối thoại: ${rp.partnerName} • ${rp.level}</div>
            </div>
            <button type="button" class="btn-ghost-sm" onclick="SophiaViews.reflex.resetRoleplay()">Chơi lại</button>
          </div>

          <!-- Chat Thread -->
          <div style="max-height:310px;overflow-y:auto;padding-right:0.25rem;margin-bottom:0.85rem;">
            ${this.chatHistory.map((msg) => `
              <div class="chat-bubble ${msg.who}">
                <div style="font-size:0.73rem;font-weight:700;color:var(--text-soft);margin-bottom:0.2rem;">
                  ${msg.who === 'partner' ? `${rp.partnerName} (${msg.mood || ''})` : 'Sophia (Bạn)'}
                </div>
                <div style="font-size:0.9rem;font-weight:${msg.who === 'partner' ? '600' : '500'};">${msg.text}</div>
                ${msg.who === 'partner' ? `
                  <button type="button" style="font-size:0.75rem;color:var(--coral-dark);margin-top:0.25rem;" onclick="SophiaSpeech.speak('${this.escapeJs(msg.text)}')">🔊 Nghe lại câu này</button>
                ` : ''}
              </div>
            `).join('')}
          </div>

          ${activeTurn ? `
            <div>
              ${activeTurn.isTwist ? `<div class="twist-banner">${activeTurn.twistBanner}</div>` : ''}
              <div style="padding:0.75rem;border-radius:10px;background:var(--indigo-soft);font-size:0.83rem;color:var(--indigo);margin-bottom:0.7rem;">
                <strong>Nhiệm vụ lượt ${this.turnIdx + 1}/${rp.turns.length}:</strong> ${activeTurn.cueVi}
                <div style="margin-top:0.35rem;display:flex;flex-wrap:wrap;gap:0.3rem;">
                  ${activeTurn.hintChunks.map((h) => `<span class="badge-indigo">${h}</span>`).join('')}
                </div>
              </div>

              <div class="tiny-label">Nói hoặc gõ câu trả lời của Sophia:</div>
              <div class="input-row" style="margin-bottom:0.65rem;">
                <input type="text" id="rp-custom-input" placeholder="Gõ hoặc bấm Micro để trả lời..." onkeydown="if(event.key==='Enter') SophiaViews.reflex.submitRoleplayTurn()" />
                <button type="button" class="btn-outline" id="btn-rp-mic" onclick="SophiaViews.reflex.dictateRoleplay()">
                  <i data-lucide="mic"></i>
                </button>
                <button type="button" class="btn-primary" onclick="SophiaViews.reflex.submitRoleplayTurn()">Gửi</button>
              </div>

              <div class="tiny-label">Hoặc chọn nhanh hướng trả lời tự nhiên rồi đọc to theo:</div>
              <div style="display:flex;flex-direction:column;gap:0.4rem;">
                ${activeTurn.quickOptions.map((opt, oi) => `
                  <button type="button" class="track-pill" style="margin:0;padding:0.6rem 0.8rem;" onclick="SophiaViews.reflex.pickRoleplayOption(${oi})">
                    <span class="badge-teal">${opt.label}</span>
                    <div style="font-size:0.84rem;margin-top:0.25rem;">“${opt.text}”</div>
                  </button>
                `).join('')}
              </div>
            </div>
          ` : `
            <div style="padding:1rem;border-radius:12px;background:var(--teal-soft);color:var(--teal-dark);text-align:center;">
              <strong>🎉 Hoàn thành tình huống nhập vai! (+30 XP)</strong>
              <p style="font-size:0.84rem;margin-top:0.25rem;">Thử chọn kịch bản khác hoặc bật Micro để tự trả lời lại không cần xem gợi ý nhé!</p>
            </div>
          `}
        </section>
      </div>
    `;
  },

  renderReflexGrammar() {
    if (!this.reflexGrammar) return '';
    const { vnFindings, ltMatches } = this.reflexGrammar;
    if (!vnFindings.length && !ltMatches.length) {
      return `<div style="margin-top:0.5rem;font-size:0.82rem;color:#166534;">✓ Câu phản xạ của bạn rất ổn về ngữ pháp!</div>`;
    }
    return `
      <div style="margin-top:0.5rem;padding-top:0.5rem;border-top:1px dashed #99F6E4;font-size:0.8rem;">
        <strong>Điểm có thể nâng cấp trong câu bạn vừa nói:</strong>
        <ul style="padding-left:1rem;margin-top:0.2rem;">
          ${vnFindings.map((f) => `<li>"${f.excerpt}" → <strong>${f.suggestion}</strong></li>`).join('')}
          ${ltMatches.slice(0, 3).map((m) => `<li>"${m.excerpt}" → <strong>${m.replacements.join(' / ') || m.message}</strong></li>`).join('')}
        </ul>
      </div>
    `;
  },

  escapeJs(s) {
    return String(s || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  },

  escapeHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  },

  spinRandomSituation() {
    clearInterval(this.countdownTimer);
    const list = window.SOPHIA_DATA.reflexPrompts;
    let next = Math.floor(Math.random() * list.length);
    if (next === this.currentReflexIdx && list.length > 1) next = (next + 1) % list.length;
    this.currentReflexIdx = next;
    this.showReflexAnswer = false;
    this.userReflexInput = '';
    this.reflexGrammar = null;
    this.countdownVal = 3;

    const rx = list[this.currentReflexIdx];
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();

    window.SophiaSpeech.speak(rx.situation, {
      onEnd: () => {
        this.countdownVal = 3;
        this.countdownTimer = setInterval(() => {
          this.countdownVal -= 1;
          const ring = document.getElementById('rx-ring');
          if (ring) ring.textContent = this.countdownVal > 0 ? `${this.countdownVal}s` : 'GO!';
          if (this.countdownVal <= 0) {
            clearInterval(this.countdownTimer);
            window.SophiaApp.showToast('Bật câu đầu tiên ngay bằng tiếng Anh!');
          }
        }, 1000);
      }
    });
  },

  speakReflexReply() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      window.SophiaApp.showToast('Trình duyệt không hỗ trợ STT; bạn hãy gõ câu phản xạ vào ô nhé!');
      return;
    }
    const rec = new SpeechRec();
    rec.lang = window.SophiaSpeech.preferredAccent === 'UK' ? 'en-GB' : 'en-US';
    const btn = document.getElementById('btn-rx-mic');
    if (btn) btn.innerHTML = '<i data-lucide="radio"></i> Đang nghe...';
    rec.onresult = (ev) => {
      const txt = ev.results[0][0].transcript;
      this.userReflexInput = txt;
      const ta = document.getElementById('rx-reply-input');
      if (ta) ta.value = txt;
    };
    rec.onend = () => {
      if (btn) btn.innerHTML = '<i data-lucide="mic"></i> Trả lời bằng Micro';
      window.SophiaApp.refreshIcons();
    };
    rec.start();
  },

  async checkReflexReply(rxId) {
    const ta = document.getElementById('rx-reply-input');
    this.userReflexInput = (ta ? ta.value : this.userReflexInput).trim();
    if (this.userReflexInput) {
      this.reflexGrammar = await window.SophiaOpenAPIs.checkGrammarAndNaturalness(this.userReflexInput);
    }
    this.showReflexAnswer = true;
    window.SophiaStore.markReflexDone(rxId);
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  selectRoleplay(id) {
    this.selectedRoleplayId = id;
    this.resetRoleplay();
  },

  resetRoleplay() {
    const rp = window.SOPHIA_DATA.roleplays.find((r) => r.id === this.selectedRoleplayId) || window.SOPHIA_DATA.roleplays[0];
    this.turnIdx = 0;
    this.roleplayDone = false;
    this.chatHistory = [{ who: 'partner', text: rp.turns[0].partnerLine, mood: rp.turns[0].partnerMood }];
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
    window.SophiaSpeech.speak(rp.turns[0].partnerLine);
  },

  dictateRoleplay() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      window.SophiaApp.showToast('Trình duyệt không hỗ trợ STT; bạn hãy gõ vào ô nhé!');
      return;
    }
    const rec = new SpeechRec();
    rec.lang = window.SophiaSpeech.preferredAccent === 'UK' ? 'en-GB' : 'en-US';
    rec.onresult = (ev) => {
      const txt = ev.results[0][0].transcript;
      const inp = document.getElementById('rp-custom-input');
      if (inp) inp.value = txt;
    };
    rec.start();
  },

  pickRoleplayOption(optIdx) {
    const rp = window.SOPHIA_DATA.roleplays.find((r) => r.id === this.selectedRoleplayId);
    const turn = rp?.turns[this.turnIdx];
    const chosen = turn?.quickOptions[optIdx];
    if (!chosen) return;
    window.SophiaSpeech.speak(chosen.text, {
      onEnd: () => this.advanceRoleplay(chosen.text)
    });
  },

  submitRoleplayTurn() {
    const inp = document.getElementById('rp-custom-input');
    const txt = (inp ? inp.value : '').trim();
    if (!txt) return;
    this.advanceRoleplay(txt);
  },

  advanceRoleplay(sophiaText) {
    const rp = window.SOPHIA_DATA.roleplays.find((r) => r.id === this.selectedRoleplayId);
    if (!rp) return;
    this.chatHistory.push({ who: 'sophia', text: sophiaText });
    this.turnIdx += 1;

    if (this.turnIdx < rp.turns.length) {
      const nextTurn = rp.turns[this.turnIdx];
      this.chatHistory.push({ who: 'partner', text: nextTurn.partnerLine, mood: nextTurn.partnerMood });
      this.render(document.getElementById('main-content'));
      window.SophiaApp.refreshIcons();
      window.SophiaSpeech.speak(nextTurn.partnerLine);
    } else {
      this.chatHistory.push({ who: 'partner', text: rp.closingLine, mood: 'Wrapped up!' });
      this.roleplayDone = true;
      window.SophiaStore.markRoleplayDone(rp.id);
      this.render(document.getElementById('main-content'));
      window.SophiaApp.refreshIcons();
      window.SophiaSpeech.speak(rp.closingLine);
      if (typeof confetti === 'function') confetti({ particleCount: 40, spread: 50, origin: { y: 0.7 } });
    }
  }
};
