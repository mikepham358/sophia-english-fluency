// js/ui_unit.js
// View 1: Bài học Unit (Tương tác trọn vẹn 6 bước chuẩn giáo trình Collins Speaking A2)

window.SophiaViews = window.SophiaViews || {};

window.SophiaViews.unit = {
  showAnswers: {},
  orderSelection: [],
  drillInputs: {},
  drillResults: {},
  freeSentenceInput: '',
  freeSentenceCheck: null,
  lastRecUrl: null,
  lastRecTranscript: '',

  getActiveUnit() {
    const id = window.SophiaStore.state.activeUnitId || 1;
    return window.COLLINS_DATA.units.find((u) => u.id === id) || window.COLLINS_DATA.units[0];
  },

  render(container) {
    const unit = this.getActiveUnit();
    const sec = window.COLLINS_DATA.sections.find((s) => s.id === unit.section);
    const step = window.SophiaStore.state.activeUnitStep || 'conv';
    const state = window.SophiaStore.state;

    const steps = [
      { id: 'conv', label: '1. Hội thoại' },
      { id: 'accurately', label: '2. Nói chính xác' },
      { id: 'clearly', label: '3. Nói rõ ràng' },
      { id: 'appropriately', label: '4. Đúng ngữ cảnh' },
      { id: 'getspeaking', label: '5. Get Speaking' },
      { id: 'review', label: '6. My Review' }
    ];

    container.innerHTML = `
      <div class="page-shell">
        <!-- Unit Hero Header (Clean Mobbin hierarchy) -->
        <section class="surface-card">
          <div class="section-header" style="margin-bottom:0.65rem;">
            <div>
              <div class="eyebrow" style="color:${sec?.color || 'var(--primary)'};">${sec?.title || ''} • Trang sách ${unit.bookPages} (PDF ${unit.pdfPages})</div>
              <h1 class="h1-title" style="margin-top:0.2rem;">Unit ${unit.id}: ${unit.title}</h1>
              <p class="body-muted">${unit.viTitle}</p>
            </div>
            <div style="display:flex;gap:0.4rem;flex-shrink:0;">
              <button type="button" class="btn-outline btn-sm" ${unit.id <= 1 ? 'disabled style="opacity:0.4;"' : ''} onclick="SophiaApp.selectUnit(${unit.id - 1})">
                <i data-lucide="chevron-left"></i> Trước
              </button>
              <button type="button" class="btn-outline btn-sm" ${unit.id >= 20 ? 'disabled style="opacity:0.4;"' : ''} onclick="SophiaApp.selectUnit(${unit.id + 1})">
                Tiếp <i data-lucide="chevron-right"></i>
              </button>
            </div>
          </div>

          <div class="unit-stepper">
            ${steps.map((s) => `
              <button type="button" class="step-pill ${step === s.id ? 'active' : ''}" onclick="SophiaViews.unit.setStep('${s.id}')">${s.label}</button>
            `).join('')}
          </div>
        </section>

        <!-- Step Content -->
        ${this.renderStepContent(unit, step, state)}
      </div>
    `;

    if (step === 'review') this.renderProgressChart();
  },

  renderStepContent(unit, step, state) {
    if (step === 'conv') return this.renderConversationsStep(unit);
    if (step === 'accurately') return this.renderAccuratelyStep(unit);
    if (step === 'clearly') return this.renderClearlyStep(unit);
    if (step === 'appropriately') return this.renderAppropriatelyStep(unit);
    if (step === 'getspeaking') return this.renderGetSpeakingStep(unit);
    return this.renderReviewStep(unit, state);
  },

  highlightKeyPhrases(txt) {
    const escaped = String(txt || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return escaped.replace(/\*\*(.+?)\*\*/g, '<span class="key-phrase">$1</span>');
  },

  renderConversationsStep(unit) {
    const c = unit.conversations;
    const showComp = !!this.showAnswers[`comp-${unit.id}`];

    return `
      <section class="surface-card">
        <div class="section-header" style="margin-bottom:0.65rem;">
          <h2 class="h2-title">Getting Started</h2>
        </div>
        <ol style="padding-left:1.2rem;font-size:0.88rem;color:var(--ink-secondary);display:flex;flex-direction:column;gap:0.3rem;">
          ${unit.gettingStarted.map((q) => `<li>${q}</li>`).join('')}
        </ol>
      </section>

      <section class="surface-card">
        <div class="section-header">
          <div>
            <h2 class="h2-title">Conversations</h2>
            <p class="body-muted">${c.prompt}</p>
          </div>
          <button type="button" class="btn-primary" onclick="SophiaSpeech.playCollinsTrack('${c.track}', 'Unit ${unit.id}: Conversations')">
            <i data-lucide="headphones"></i> Nghe Track ${c.track}
          </button>
        </div>

        ${c.items.map((item) => `
          <div class="conv-block">
            <div class="conv-head">
              <span>${item.title}</span>
              <span style="font-size:0.74rem;color:var(--ink-tertiary);">${item.register}</span>
            </div>
            ${item.lines.map((ln) => `
              <div class="dialogue-line">
                <div class="speaker-label">${ln.speaker}:</div>
                <div>${this.highlightKeyPhrases(ln.text)}</div>
              </div>
            `).join('')}
          </div>
        `).join('')}

        ${(unit.tipsAndNotes || []).map((t) => `
          <div class="${t.type.toLowerCase().includes('tip') ? 'callout-tip' : 'callout-note'}" style="margin-top:0.75rem;">
            <strong>${t.type}</strong>
            <div style="margin-top:0.2rem;">${t.text}</div>
            ${t.viNote ? `<div style="margin-top:0.25rem;color:var(--ink-secondary);">🇻🇳 ${t.viNote}</div>` : ''}
          </div>
        `).join('')}

        <div style="margin-top:1rem;padding-top:0.85rem;border-top:1px solid var(--border);">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.5rem;">
            <strong style="font-size:0.88rem;">Kiểm tra đọc hiểu hội thoại</strong>
            <button type="button" class="btn-outline btn-sm" onclick="SophiaViews.unit.toggleAns('comp-${unit.id}')">
              ${showComp ? 'Ẩn đáp án' : 'Xem đáp án sách'}
            </button>
          </div>
          ${c.comprehension.map((cq) => `
            <div class="drill-row" style="display:flex;justify-content:space-between;gap:0.75rem;font-size:0.85rem;">
              <span>${cq.q}</span>
              ${showComp ? `<strong style="color:var(--emerald-hover);">${cq.a}</strong>` : '<span style="color:var(--ink-tertiary);">•••</span>'}
            </div>
          `).join('')}
          ${showComp && c.extraAnswer ? `<div style="font-size:0.82rem;color:var(--primary);margin-top:0.35rem;">${c.extraAnswer}</div>` : ''}
        </div>
      </section>
    `;
  },

  renderAccuratelyStep(unit) {
    const acc = unit.accurately;
    const drills = acc.drills || [];
    const showAll = !!this.showAnswers[`acc-${unit.id}`];

    return `
      <section class="surface-card">
        <div class="section-header">
          <div>
            <h2 class="h2-title">Saying it accurately</h2>
            <p class="body-muted">${acc.instruction}</p>
          </div>
          ${acc.track ? `
            <button type="button" class="btn-primary btn-sm" onclick="SophiaSpeech.playCollinsTrack('${acc.track}', 'Unit ${unit.id}: Saying it accurately')">
              <i data-lucide="headphones"></i> Track ${acc.track}
            </button>
          ` : ''}
        </div>

        ${drills.map((d, idx) => {
          const val = this.drillInputs[`${unit.id}-${idx}`] || '';
          const res = this.drillResults[`${unit.id}-${idx}`];
          return `
            <div class="drill-row">
              <div style="font-size:0.88rem;font-weight:600;margin-bottom:0.4rem;">${d.q}</div>
              <div class="input-row">
                <input type="text" id="acc-inp-${unit.id}-${idx}" value="${this.escapeAttr(val)}" placeholder="Nhập đáp án..." onkeydown="if(event.key==='Enter') SophiaViews.unit.checkDrill(${unit.id}, ${idx})" />
                <button type="button" class="btn-emerald btn-sm" onclick="SophiaViews.unit.checkDrill(${unit.id}, ${idx})">Kiểm tra</button>
              </div>
              ${res !== undefined ? `
                <div style="font-size:0.8rem;margin-top:0.35rem;color:${res ? 'var(--emerald-hover)' : 'var(--danger)'};font-weight:600;">
                  ${res ? '✓ Chính xác! (+8 XP)' : `Chưa khớp — Đáp án sách: "${d.answer}"`}
                </div>
              ` : (showAll ? `<div style="font-size:0.8rem;margin-top:0.3rem;color:var(--primary);">Đáp án: <strong>${d.answer}</strong></div>` : '')}
            </div>
          `;
        }).join('')}

        ${acc.orderingTask ? this.renderOrderingTask(unit, acc.orderingTask) : ''}

        <div style="margin-top:0.75rem;display:flex;justify-content:flex-end;">
          <button type="button" class="btn-outline btn-sm" onclick="SophiaViews.unit.toggleAns('acc-${unit.id}')">
            ${showAll ? 'Ẩn tất cả đáp án' : 'Hiện đáp án sách'}
          </button>
        </div>
      </section>

      <!-- Open LanguageTool Self-Sentence Practice -->
      <section class="surface-card">
        <h2 class="h2-title">Tự đặt câu áp dụng mẫu Unit ${unit.id}</h2>
        <p class="body-muted" style="margin-bottom:0.6rem;">Viết hoặc nói 1–2 câu tình huống thật của Sophia để kiểm tra ngay qua LanguageTool &amp; Bộ lọc Việt–Anh.</p>
        <textarea id="unit-free-sent" placeholder="Ví dụ: Actually, let me introduce you to my colleague...">${this.escapeHtml(this.freeSentenceInput)}</textarea>
        <div style="display:flex;gap:0.5rem;margin-top:0.55rem;flex-wrap:wrap;">
          <button type="button" class="btn-primary" onclick="SophiaViews.unit.checkFreeSentence()">
            <i data-lucide="wand-2"></i> Kiểm tra diễn đạt
          </button>
          <button type="button" class="btn-outline" onclick="SophiaSpeech.speak(document.getElementById('unit-free-sent').value)">
            <i data-lucide="volume-2"></i> Đọc to câu này
          </button>
          <button type="button" class="btn-emerald" onclick="SophiaViews.unit.saveToStructureNotebook(${unit.id})">
            <i data-lucide="bookmark-plus"></i> Lưu Ngăn Cấu trúc
          </button>
        </div>
        ${this.renderFreeSentenceResult()}
      </section>
    `;
  },

  renderOrderingTask(unit, task) {
    const showOrder = !!this.showAnswers[`ord-${unit.id}`];
    if (!this.orderSelection.length || this._orderUnitId !== unit.id) {
      this._orderUnitId = unit.id;
      this.orderSelection = task.correctOrder
        .map((line, i) => ({ line, sort: Math.sin(i * 7 + unit.id) }))
        .sort((a, b) => a.sort - b.sort)
        .map((x) => x.line);
    }
    return `
      <div style="margin-top:1rem;padding:0.9rem;border-radius:12px;border:1px solid var(--border);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.5rem;">
          <strong style="font-size:0.88rem;">${task.title}</strong>
          <button type="button" class="btn-outline btn-sm" onclick="SophiaViews.unit.toggleAns('ord-${unit.id}')">
            ${showOrder ? 'Ẩn thứ tự đúng' : 'Xem thứ tự chuẩn'}
          </button>
        </div>
        <div style="font-size:0.82rem;color:var(--ink-secondary);margin-bottom:0.5rem;">
          Các câu đang xáo trộn (đọc to và thử xếp thứ tự trước khi mở đáp án):
        </div>
        <ol style="padding-left:1.1rem;font-size:0.84rem;display:flex;flex-direction:column;gap:0.25rem;">
          ${(showOrder ? task.correctOrder : this.orderSelection).map((ln) => `<li style="${showOrder ? 'color:var(--emerald-hover);font-weight:600;' : ''}">${ln}</li>`).join('')}
        </ol>
      </div>
    `;
  },

  renderFreeSentenceResult() {
    if (!this.freeSentenceCheck) return '';
    const { vnFindings, ltMatches } = this.freeSentenceCheck;
    if (!vnFindings.length && !ltMatches.length) {
      return `<div class="callout-note" style="margin-top:0.65rem;">✓ Câu sạch và tự nhiên! Không phát hiện lỗi ngữ pháp hay lỗi dịch Việt–Anh.</div>`;
    }
    return `
      <div style="margin-top:0.65rem;display:flex;flex-direction:column;gap:0.4rem;">
        ${vnFindings.map((f) => `<div class="said-strike"><strong>[${f.category}]</strong> "${f.excerpt}" → <strong>${f.suggestion}</strong> (${f.message})</div>`).join('')}
        ${ltMatches.slice(0, 4).map((m) => `<div class="said-strike"><strong>[Ngữ pháp]</strong> "${m.excerpt}" → <strong>${m.replacements.join(' / ') || m.message}</strong></div>`).join('')}
      </div>
    `;
  },

  renderClearlyStep(unit) {
    const cl = unit.clearly;
    return `
      <section class="surface-card">
        <div class="section-header">
          <div>
            <h2 class="h2-title">Saying it clearly • Shadowing</h2>
            <p class="body-muted">${cl.focus}</p>
          </div>
          <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
            <button type="button" class="btn-primary" onclick="SophiaSpeech.playCollinsTrack('${cl.track}', 'Unit ${unit.id}: Saying it clearly')">
              <i data-lucide="headphones"></i> Nghe Track ${cl.track}
            </button>
            ${(cl.extraTracks || []).map((t) => `
              <button type="button" class="btn-outline btn-sm" onclick="SophiaSpeech.playCollinsTrack('${t}', 'Unit ${unit.id}: Track ${t}')">Track ${t}</button>
            `).join('')}
          </div>
        </div>

        ${cl.shadowingLines.map((ln) => `
          <div class="prosody-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:0.6rem;">
              <div style="font-size:0.98rem;">${this.formatProsody(ln.marked)}</div>
              <button type="button" class="icon-btn" onclick="SophiaSpeech.speak('${this.escapeJs(ln.text)}')" title="Đọc mẫu câu này">
                <i data-lucide="volume-2"></i>
              </button>
            </div>
            <div style="font-size:0.8rem;color:var(--ink-secondary);margin-top:0.25rem;">🇻🇳 ${ln.vi}</div>
          </div>
        `).join('')}

        <div style="margin-top:0.9rem;padding-top:0.85rem;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
          <span class="body-muted">Muốn thu âm sóng âm &amp; chấm từng từ chi tiết?</span>
          <button type="button" class="btn-coral btn-sm" onclick="SophiaApp.openShadowingForUnit(${unit.id})">
            <i data-lucide="mic"></i> Mở Phòng Thu Shadowing Unit ${unit.id}
          </button>
        </div>
      </section>
    `;
  },

  renderAppropriatelyStep(unit) {
    const ap = unit.appropriately;
    const showAp = !!this.showAnswers[`ap-${unit.id}`];
    return `
      <section class="surface-card">
        <div class="section-header">
          <div>
            <h2 class="h2-title">Saying it appropriately</h2>
            <p class="body-muted">${ap.focus}</p>
          </div>
          <div style="display:flex;gap:0.4rem;">
            ${(ap.tracks || []).map((t) => `
              <button type="button" class="btn-primary btn-sm" onclick="SophiaSpeech.playCollinsTrack('${t}', 'Unit ${unit.id}: Appropriately Track ${t}')">
                <i data-lucide="headphones"></i> Track ${t}
              </button>
            `).join('')}
          </div>
        </div>

        ${ap.items.map((it) => `
          <div class="drill-row">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:0.6rem;">
              <div style="font-size:0.9rem;">${this.highlightKeyPhrases(it.prompt)}</div>
              <button type="button" class="icon-btn" onclick="SophiaSpeech.speak('${this.escapeJs(it.prompt.replace(/\*\*/g, ''))}')">
                <i data-lucide="volume-2"></i>
              </button>
            </div>
            ${showAp ? `<div style="font-size:0.8rem;color:var(--emerald-hover);font-weight:700;margin-top:0.3rem;">✓ ${it.key}</div>` : ''}
          </div>
        `).join('')}

        <button type="button" class="btn-outline btn-sm" style="margin-top:0.5rem;" onclick="SophiaViews.unit.toggleAns('ap-${unit.id}')">
          ${showAp ? 'Ẩn đáp án sách' : 'Xem đáp án ngữ điệu / thái độ'}
        </button>
      </section>
    `;
  },

  renderGetSpeakingStep(unit) {
    const gs = unit.getSpeaking;
    const showGs = !!this.showAnswers[`gs-${unit.id}`];
    return `
      <section class="surface-card">
        <div class="section-header">
          <div>
            <h2 class="h2-title">Get Speaking • Thực hành cùng CD [beep]</h2>
            <p class="body-muted">${gs.instruction}</p>
          </div>
          <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
            <button type="button" class="btn-coral" onclick="SophiaSpeech.playCollinsTrack('${gs.track}', 'Unit ${unit.id}: Get speaking')">
              <i data-lucide="headphones"></i> Chạy Track ${gs.track}
            </button>
            ${(gs.extraTracks || []).map((t) => `
              <button type="button" class="btn-outline btn-sm" onclick="SophiaSpeech.playCollinsTrack('${t}', 'Unit ${unit.id}: Track ${t}')">Track ${t}</button>
            `).join('')}
          </div>
        </div>

        ${gs.turns.map((turn, idx) => `
          <div class="conv-block">
            <div style="font-weight:700;font-size:0.88rem;color:var(--ink);">Lượt ${idx + 1}: ${turn.cdLine}</div>
            ${showGs ? `
              <div class="better-box" style="margin-top:0.45rem;display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
                <span>💡 Gợi ý sách: “${turn.suggested}”</span>
                <button type="button" class="btn-outline btn-sm" onclick="SophiaSpeech.speak('${this.escapeJs(turn.suggested)}')">🔊</button>
              </div>
            ` : ''}
          </div>
        `).join('')}

        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.75rem;">
          <button type="button" class="btn-outline btn-sm" onclick="SophiaViews.unit.toggleAns('gs-${unit.id}')">
            ${showGs ? 'Ẩn gợi ý sách' : 'Xem gợi ý mẫu sách (Suggested Answers)'}
          </button>
          <button type="button" class="btn-primary btn-sm" id="btn-unit-gs-rec" onclick="SophiaViews.unit.toggleQuickRecord()">
            <i data-lucide="mic"></i> Thu âm thử trả lời
          </button>
          <button type="button" class="btn-emerald btn-sm" onclick="SophiaViews.unit.saveGetSpeakingToReflex(${unit.id})">
            <i data-lucide="bookmark-plus"></i> Lưu vào Ngăn Phản xạ
          </button>
          ${this.lastRecUrl ? `<audio controls src="${this.lastRecUrl}" style="height:32px;"></audio>` : ''}
        </div>
        <canvas id="unit-gs-wave" class="waveform-canvas" width="600" height="56" style="margin-top:0.65rem;display:${window.SophiaSpeech.isRecording ? 'block' : 'none'};"></canvas>
        ${this.lastRecTranscript ? `<div class="callout-note" style="margin-top:0.55rem;">🎙️ Bạn vừa nói: “${this.lastRecTranscript}”</div>` : ''}
      </section>
    `;
  },

  renderReviewStep(unit, state) {
    const canDo = unit.myReview || [];
    const stats = window.SophiaStore.getTotalCanDoStats();

    return `
      <section class="surface-card">
        <div class="section-header">
          <div>
            <h2 class="h2-title">My Review • Bảng tự đánh giá Can-Do Unit ${unit.id}</h2>
            <p class="body-muted">Đánh dấu sau khi Sophia đã có thể tự tin nói trôi chảy trong buổi 1-1</p>
          </div>
          <span class="badge-tag" style="font-size:0.8rem;font-weight:700;color:var(--emerald-hover);">Tổng toàn sách: ${stats.checked}/${stats.total}</span>
        </div>

        <div style="display:flex;flex-direction:column;gap:0.45rem;">
          ${canDo.map((stmt, idx) => {
            const checked = !!state.canDoChecked[`u${unit.id}-${idx}`];
            return `
              <label class="drill-row" style="display:flex;align-items:center;gap:0.65rem;cursor:pointer;margin:0;${checked ? 'background:var(--emerald-soft);' : ''}">
                <input type="checkbox" ${checked ? 'checked' : ''} onchange="SophiaViews.unit.toggleCanDo(${unit.id}, ${idx})" />
                <span style="font-size:0.88rem;font-weight:${checked ? '700' : '500'};">${stmt}</span>
              </label>
            `;
          }).join('')}
        </div>
      </section>

      <section class="surface-card">
        <h2 class="h2-title" style="margin-bottom:0.65rem;">Tiến độ 5 Phần Giáo Trình Collins A2</h2>
        <div style="height:210px;">
          <canvas id="collins-progress-chart"></canvas>
        </div>
      </section>
    `;
  },

  renderProgressChart() {
    const canvas = document.getElementById('collins-progress-chart');
    if (!canvas || typeof Chart === 'undefined') return;
    if (this._chart) this._chart.destroy();

    const sections = window.COLLINS_DATA.sections;
    const units = window.COLLINS_DATA.units;
    const checkedMap = window.SophiaStore.state.canDoChecked;

    const pcts = sections.map((sec) => {
      let tot = 0, chk = 0;
      sec.unitIds.forEach((uid) => {
        const u = units.find((x) => x.id === uid);
        (u?.myReview || []).forEach((_, i) => {
          tot += 1;
          if (checkedMap[`u${uid}-${i}`]) chk += 1;
        });
      });
      return tot ? Math.round((chk / tot) * 100) : 0;
    });

    this._chart = new Chart(canvas, {
      type: 'bar',
      data: {
        labels: sections.map((s) => `Section ${s.id}`),
        datasets: [{
          label: 'Hoàn thành Can-Do (%)',
          data: pcts,
          backgroundColor: sections.map((s) => s.color),
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: { y: { min: 0, max: 100, ticks: { callback: (v) => `${v}%` } } }
      }
    });
  },

  formatProsody(str) {
    const escaped = String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return escaped
      .replace(/\s\/\s/g, ' <span style="color:var(--emerald);font-weight:800;">/</span> ')
      .replace(/([a-zA-Z0-9']+_[a-zA-Z0-9']+)/g, '<span class="prosody-link">$1</span>')
      .replace(/\*\*(.+?)\*\*/g, '<span class="prosody-stress">$1</span>');
  },

  escapeJs(s) { return String(s || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'"); },
  escapeAttr(s) { return String(s || '').replace(/"/g, '&quot;'); },
  escapeHtml(s) { return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); },

  setStep(step) {
    window.SophiaStore.state.activeUnitStep = step;
    window.SophiaStore.save();
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  toggleAns(key) {
    this.showAnswers[key] = !this.showAnswers[key];
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  checkDrill(unitId, idx) {
    const unit = this.getActiveUnit();
    const d = unit.accurately.drills[idx];
    const inp = document.getElementById(`acc-inp-${unitId}-${idx}`);
    const val = (inp?.value || '').trim();
    this.drillInputs[`${unitId}-${idx}`] = val;
    const norm = (s) => s.toLowerCase().replace(/[’']/g, "'").replace(/[.?!,]/g, '').trim();
    const ok = norm(val) === norm(d.answer);
    this.drillResults[`${unitId}-${idx}`] = ok;
    if (ok) window.SophiaStore.markDrillSolved(`u${unitId}-${idx}`);
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  async checkFreeSentence() {
    const ta = document.getElementById('unit-free-sent');
    this.freeSentenceInput = (ta?.value || '').trim();
    if (!this.freeSentenceInput) return;
    this.freeSentenceCheck = await window.SophiaOpenAPIs.checkGrammarAndNaturalness(this.freeSentenceInput);
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  async toggleQuickRecord() {
    const btn = document.getElementById('btn-unit-gs-rec');
    const canvas = document.getElementById('unit-gs-wave');
    if (window.SophiaSpeech.isRecording) {
      const res = await window.SophiaSpeech.stopRecording();
      this.lastRecUrl = res.blobUrl;
      this.lastRecTranscript = res.transcript;
      this.render(document.getElementById('main-content'));
      window.SophiaApp.refreshIcons();
    } else {
      if (canvas) canvas.style.display = 'block';
      await window.SophiaSpeech.startRecording({
        canvasEl: canvas,
        onTranscript: (t) => { this.lastRecTranscript = t; },
        onStateChange: (rec) => {
          if (btn) btn.innerHTML = rec ? '<i data-lucide="square"></i> Dừng thu' : '<i data-lucide="mic"></i> Thu âm thử trả lời';
          window.SophiaApp.refreshIcons();
        },
        onError: () => window.SophiaApp.showToast('Chưa cấp quyền micro hoặc trình duyệt không hỗ trợ ghi âm.')
      });
    }
  },

  saveToStructureNotebook(unitId) {
    const ta = document.getElementById('unit-free-sent');
    const txt = (ta?.value || '').trim();
    if (!txt) {
      window.SophiaApp.showToast('Hãy gõ một câu tự đặt trước khi lưu vào Ngăn Cấu trúc nhé.');
      return;
    }
    const u = this.getActiveUnit();
    window.SophiaStore.addNotebookEntry('structures', {
      unitId,
      frame: `Mẫu tự đặt Unit ${unitId}: ${u.title}`,
      usageVi: u.viTitle,
      example: '',
      mySentence: txt
    });
    window.SophiaApp.showToast('Đã lưu vào Sổ tay → Ngăn 2 (Cấu trúc câu) (+10 XP)!');
  },

  saveGetSpeakingToReflex(unitId) {
    const u = this.getActiveUnit();
    const firstTurn = u.getSpeaking?.turns?.[0];
    if (!firstTurn) return;
    window.SophiaStore.addNotebookEntry('reflex', {
      unitId,
      situation: `Unit ${unitId} (${u.title}): ${firstTurn.cdLine}`,
      opener3s: firstTurn.suggested,
      rescuePhrase: u.keyChunks?.[0]?.phrase || '',
      confidence: 1
    });
    window.SophiaApp.showToast('Đã lưu tình huống vào Sổ tay → Ngăn 4 (Phản xạ 3s) (+10 XP)!');
  },

  toggleCanDo(unitId, idx) {
    window.SophiaStore.toggleCanDo(unitId, idx);
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
    if (window.SophiaStore.state.canDoChecked[`u${unitId}-${idx}`]) {
      window.SophiaApp.showToast('Đã ghi nhận Can-Do (+10 XP)!');
    }
  }
};
