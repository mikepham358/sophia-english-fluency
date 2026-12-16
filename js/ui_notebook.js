// js/ui_notebook.js
// Sổ Tay Thông Minh 5 Ngăn của Sophia — phân chia chuẩn 5 trụ cột học sinh mong muốn:
// 1. Từ vựng & Cụm từ giao tiếp | 2. Cấu trúc câu & Diễn đạt | 3. Kể chuyện & Quan điểm
// 4. Tình huống Phản xạ nhanh | 5. Sửa lỗi & Nâng cấp diễn đạt

window.SophiaViews = window.SophiaViews || {};

window.SophiaViews.notebook = {
  searchQuery: '',
  unitFilter: 'all', // 'all' | 'current' | '1'..'20'
  mistakeCat: 'ALL',
  showAddForm: false,
  reviewMode: false,
  reviewIdx: 0,
  reviewRevealed: false,
  structChecks: {}, // { id: grammarResult }

  TABS: [
    { id: 'vocab', label: '1. Từ vựng & Cụm từ', desc: 'Lưu cụm từ theo chủ đề & tự đặt câu ví dụ thật để thoát "bí từ".' },
    { id: 'structures', label: '2. Cấu trúc câu', desc: 'Ghi nhớ khung câu mẫu, biến tấu câu mới và kiểm tra ngữ pháp ngay.' },
    { id: 'speaking', label: '3. Kể chuyện & Quan điểm', desc: 'Lập dàn ý 4 bước bằng từ khóa tiếng Anh (không viết đoạn tiếng Việt).' },
    { id: 'reflex', label: '4. Phản xạ 3s', desc: 'Tình huống hội thoại bất ngờ kèm câu bật đầu tiên & cụm cứu nguy.' },
    { id: 'mistakes', label: '5. Sửa lỗi & Nâng cấp', desc: 'Lưu mọi lỗi nói thực tế và cách diễn đạt tự nhiên hơn (đồng bộ Buổi học 1-1).' }
  ],

  getActiveTab() {
    return window.SophiaStore.state.activeNotebookTab || 'vocab';
  },

  render(container) {
    const tab = this.getActiveTab();
    const counts = window.SophiaStore.getNotebookCounts();
    const activeUnitId = window.SophiaStore.state.activeUnitId || 1;
    const meta = this.TABS.find((t) => t.id === tab) || this.TABS[0];

    container.innerHTML = `
      <div class="page-shell">
        <!-- Smart Notebook Header & 5 Compartments -->
        <section class="surface-card">
          <div class="section-header" style="margin-bottom:0.65rem;">
            <div>
              <div class="eyebrow">Sổ tay phân chia thông minh • ${counts.total} ghi chú</div>
              <h1 class="h1-title">Sổ Tay Học Tập 5 Ngăn của Sophia</h1>
              <p class="body-muted">${meta.desc}</p>
            </div>
            <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
              <button type="button" class="btn-coral btn-sm" onclick="SophiaViews.notebook.startReview()">
                <i data-lucide="zap"></i> Ôn nhanh ngăn này
              </button>
              <button type="button" class="btn-outline btn-sm" onclick="SophiaStore.exportExcelReport()">
                <i data-lucide="file-spreadsheet"></i> Xuất Excel 5 ngăn
              </button>
            </div>
          </div>

          <div class="nb-compartments" style="margin-bottom:0.85rem;">
            ${this.TABS.map((t) => `
              <button type="button" class="step-pill ${tab === t.id ? 'active' : ''}" onclick="SophiaViews.notebook.setTab('${t.id}')">
                <span>${t.label}</span>
                <span class="nb-count-pill">${counts[t.id] ?? 0}</span>
              </button>
            `).join('')}
          </div>

          <!-- Filter & Search Bar -->
          <div class="nb-filter-row">
            <input type="text" id="nb-search-input" value="${this.escapeAttr(this.searchQuery)}" placeholder="Tìm cụm từ, cấu trúc, chủ đề..." oninput="SophiaViews.notebook.setSearch(this.value)" />
            <select style="width:auto;min-width:170px;" onchange="SophiaViews.notebook.setUnitFilter(this.value)">
              <option value="all" ${this.unitFilter === 'all' ? 'selected' : ''}>Tất cả 20 Units</option>
              <option value="current" ${this.unitFilter === 'current' ? 'selected' : ''}>Unit đang học (Unit ${activeUnitId})</option>
              ${(window.COLLINS_DATA.units || []).map((u) => `
                <option value="${u.id}" ${this.unitFilter === String(u.id) ? 'selected' : ''}>Unit ${u.id}: ${u.title}</option>
              `).join('')}
            </select>
            <button type="button" class="btn-primary btn-sm" onclick="SophiaViews.notebook.toggleAddForm()">
              <i data-lucide="plus"></i> ${this.showAddForm ? 'Đóng form' : 'Thêm ghi chú'}
            </button>
          </div>
        </section>

        <!-- Active Recall Review Mode (if open) -->
        ${this.reviewMode ? this.renderReviewCard(tab) : ''}

        <!-- Add Note Form (if toggled open) -->
        ${this.showAddForm ? this.renderAddForm(tab, activeUnitId) : ''}

        <!-- Active Compartment Items -->
        <section>
          ${this.renderCompartmentBody(tab)}
        </section>
      </div>
    `;
  },

  filterItems(items, fields) {
    const activeUnitId = window.SophiaStore.state.activeUnitId || 1;
    const q = this.searchQuery.trim().toLowerCase();
    return (items || []).filter((item) => {
      if (this.unitFilter === 'current' && Number(item.unitId) !== activeUnitId) return false;
      if (this.unitFilter !== 'all' && this.unitFilter !== 'current' && Number(item.unitId) !== Number(this.unitFilter)) return false;
      if (!q) return true;
      return fields.some((f) => String(item[f] || '').toLowerCase().includes(q));
    });
  },

  renderCompartmentBody(tab) {
    const nb = window.SophiaStore.state.notebook;
    if (tab === 'vocab') return this.renderVocabCards(nb.vocab);
    if (tab === 'structures') return this.renderStructureCards(nb.structures);
    if (tab === 'speaking') return this.renderSpeakingCards(nb.speaking);
    if (tab === 'reflex') return this.renderReflexCards(nb.reflex);
    return this.renderMistakeCards(window.SophiaStore.state.mistakeLog || []);
  },

  // --- 1. Từ vựng & Cụm từ ---
  renderVocabCards(list) {
    const items = this.filterItems(list, ['phrase', 'viMeaning', 'topicTag', 'personalExample']);
    if (!items.length) return this.renderEmptyState('Chưa có cụm từ nào khớp bộ lọc. Hãy bấm "+ Thêm ghi chú" hoặc lưu từ bài Unit / Từ điển mở.');

    const masteryLabel = { new: 'Mới lưu', practicing: 'Đang luyện', ready: 'Phản xạ nhanh' };
    return `
      <div class="grid-2">
        ${items.map((v) => `
          <article class="surface-card" style="padding:1rem;${v.mastery === 'ready' ? 'border-color:#86EFAC;background:#F7FEF9;' : ''}">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.5rem;">
              <div>
                <div style="font-size:0.72rem;font-weight:700;color:var(--ink-tertiary);">Unit ${v.unitId} • ${this.escapeHtml(v.topicTag || 'Giao tiếp')}</div>
                <div style="font-size:1.02rem;font-weight:800;color:var(--primary);margin-top:0.15rem;">${this.escapeHtml(v.phrase)}</div>
                ${v.ipa ? `<div class="ipa-mono">${this.escapeHtml(v.ipa)}</div>` : ''}
              </div>
              <div style="display:flex;gap:0.3rem;">
                <button type="button" class="icon-btn" onclick="SophiaSpeech.speak('${this.escapeJs(v.phrase)}')" title="Nghe phát âm"><i data-lucide="volume-2"></i></button>
                <button type="button" class="icon-btn" onclick="SophiaViews.notebook.deleteItem('vocab','${v.id}')" title="Xóa"><i data-lucide="trash-2"></i></button>
              </div>
            </div>
            <div style="font-size:0.86rem;font-weight:600;margin-top:0.4rem;">🇻🇳 ${this.escapeHtml(v.viMeaning)}</div>
            <div style="margin-top:0.6rem;">
              <label class="field-label" style="font-size:0.72rem;">Câu ví dụ thật của Sophia (tự động lưu):</label>
              <div class="input-row">
                <input type="text" id="nb-voc-inp-${v.id}" value="${this.escapeAttr(v.personalExample || '')}" placeholder="Tự đặt 1 câu với cụm từ này..." oninput="SophiaViews.notebook.updateFieldSilent('vocab','${v.id}','personalExample',this.value)" />
                <button type="button" class="icon-btn" onclick="SophiaSpeech.speak(document.getElementById('nb-voc-inp-${v.id}')?.value || '')" title="Nghe câu của bạn"><i data-lucide="play"></i></button>
              </div>
            </div>
            <div style="margin-top:0.6rem;display:flex;justify-content:space-between;align-items:center;">
              <button type="button" class="btn-outline btn-sm ${v.mastery === 'ready' ? 'active' : ''}" onclick="SophiaViews.notebook.cycleMastery('${v.id}','${v.mastery || 'new'}')">
                Trạng thái: ${masteryLabel[v.mastery || 'new']} ↻
              </button>
              <button type="button" class="btn-outline btn-sm" onclick="SophiaApp.selectUnit(${v.unitId})">Mở Unit ${v.unitId}</button>
            </div>
          </article>
        `).join('')}
      </div>
    `;
  },

  // --- 2. Cấu trúc câu & Diễn đạt ý ---
  renderStructureCards(list) {
    const items = this.filterItems(list, ['frame', 'usageVi', 'example', 'mySentence']);
    if (!items.length) return this.renderEmptyState('Chưa có khung câu nào. Thêm mẫu cấu trúc mới hoặc lưu từ bước "Nói chính xác".');

    return `
      <div style="display:flex;flex-direction:column;gap:0.85rem;">
        ${items.map((s) => {
          const chk = this.structChecks[s.id];
          return `
            <article class="surface-card" style="padding:1rem;">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.5rem;">
                <div>
                  <div style="font-size:0.72rem;font-weight:700;color:var(--ink-tertiary);">Unit ${s.unitId} • Khung cấu trúc câu</div>
                  <div style="font-size:1.02rem;font-weight:800;color:var(--primary);margin-top:0.15rem;">${this.escapeHtml(s.frame)}</div>
                </div>
                <div style="display:flex;gap:0.3rem;">
                  <button type="button" class="icon-btn" onclick="SophiaSpeech.speak('${this.escapeJs(s.example)}')" title="Nghe ví dụ mẫu"><i data-lucide="volume-2"></i></button>
                  <button type="button" class="icon-btn" onclick="SophiaViews.notebook.deleteItem('structures','${s.id}')" title="Xóa"><i data-lucide="trash-2"></i></button>
                </div>
              </div>
              <div style="font-size:0.85rem;margin-top:0.35rem;">🇻🇳 ${this.escapeHtml(s.usageVi)}</div>
              ${s.example ? `<div class="callout-tip" style="margin-top:0.5rem;">Mẫu: “${this.escapeHtml(s.example)}”</div>` : ''}

              <div style="margin-top:0.65rem;">
                <label class="field-label" style="font-size:0.72rem;">Câu Sophia tự đặt theo khung này:</label>
                <div class="input-row">
                  <input type="text" id="nb-str-inp-${s.id}" value="${this.escapeAttr(s.mySentence || '')}" placeholder="Thử tự đặt 1 câu thật của bạn..." oninput="SophiaViews.notebook.updateFieldSilent('structures','${s.id}','mySentence',this.value)" />
                  <button type="button" class="btn-emerald btn-sm" onclick="SophiaViews.notebook.checkStructure('${s.id}')">Kiểm tra</button>
                  <button type="button" class="icon-btn" onclick="SophiaSpeech.speak(document.getElementById('nb-str-inp-${s.id}').value)" title="Đọc to câu của bạn"><i data-lucide="volume-2"></i></button>
                </div>
              </div>
              ${chk ? this.renderInlineCheck(chk) : ''}
            </article>
          `;
        }).join('')}
      </div>
    `;
  },

  renderInlineCheck(res) {
    const total = (res.vnFindings?.length || 0) + (res.ltMatches?.length || 0);
    if (!total) return `<div class="callout-note" style="margin-top:0.5rem;">✓ Câu chuẩn ngữ pháp và rất tự nhiên!</div>`;
    return `
      <div style="margin-top:0.5rem;display:flex;flex-direction:column;gap:0.3rem;">
        ${(res.vnFindings || []).map((f) => `<div class="said-strike">[${f.category}] "${f.excerpt}" → <strong>${f.suggestion}</strong></div>`).join('')}
        ${(res.ltMatches || []).slice(0, 3).map((m) => `<div class="said-strike">[LanguageTool] "${m.excerpt}" → <strong>${m.replacements.join(' / ') || m.message}</strong></div>`).join('')}
      </div>
    `;
  },

  // --- 3. Kể chuyện & Trình bày quan điểm ---
  renderSpeakingCards(list) {
    const items = this.filterItems(list, ['title', 'step1', 'step2', 'step3', 'step4', 'targetChunks']);
    if (!items.length) return this.renderEmptyState('Chưa có dàn ý Kể chuyện / Quan điểm nào.');

    return `
      <div style="display:flex;flex-direction:column;gap:0.85rem;">
        ${items.map((sp) => {
          const isStory = sp.mode === 'story';
          const labels = isStory
            ? ['1. Bối cảnh (Setting)', '2. Diễn biến / Sự cố', '3. Cảm xúc / Phản ứng', '4. Bài học chốt']
            : ['1. Lập trường (Point)', '2. Lý do chính', '3. Ví dụ thực tế', '4. Nhượng bộ & Chốt'];
          return `
            <article class="surface-card" style="padding:1rem;">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.5rem;">
                <div>
                  <div style="font-size:0.72rem;font-weight:700;color:${isStory ? 'var(--primary)' : 'var(--emerald)'};">
                    Unit ${sp.unitId} • ${isStory ? 'Kể chuyện (Storytelling)' : 'Quan điểm cá nhân (Opinion)'}
                  </div>
                  <div style="font-size:1.02rem;font-weight:800;margin-top:0.15rem;">${this.escapeHtml(sp.title)}</div>
                </div>
                <div style="display:flex;gap:0.3rem;">
                  <button type="button" class="btn-outline btn-sm" onclick="SophiaViews.notebook.copyOutline('${sp.id}')">Copy dàn ý</button>
                  <button type="button" class="icon-btn" onclick="SophiaViews.notebook.deleteItem('speaking','${sp.id}')" title="Xóa"><i data-lucide="trash-2"></i></button>
                </div>
              </div>

              <div class="grid-2" style="margin-top:0.65rem;gap:0.55rem;">
                ${['step1', 'step2', 'step3', 'step4'].map((k, i) => `
                  <div class="drill-row" style="margin:0;padding:0.55rem 0.7rem;">
                    <label class="field-label" style="font-size:0.72rem;">${labels[i]}</label>
                    <input type="text" value="${this.escapeAttr(sp[k] || '')}" placeholder="Từ khóa tiếng Anh..." oninput="SophiaViews.notebook.updateFieldSilent('speaking','${sp.id}','${k}',this.value)" />
                  </div>
                `).join('')}
              </div>

              ${sp.targetChunks ? `<div style="font-size:0.8rem;color:var(--emerald-hover);font-weight:600;margin-top:0.55rem;">🎯 Cụm từ cài vào bài: ${this.escapeHtml(sp.targetChunks)}</div>` : ''}
            </article>
          `;
        }).join('')}
      </div>
    `;
  },

  // --- 4. Tình huống Phản xạ nhanh ---
  renderReflexCards(list) {
    const items = this.filterItems(list, ['situation', 'opener3s', 'rescuePhrase']);
    if (!items.length) return this.renderEmptyState('Chưa có tình huống phản xạ nào. Hãy lưu từ màn hình Phản xạ 3s hoặc thêm mới.');

    return `
      <div class="grid-2">
        ${items.map((r) => `
          <article class="surface-card" style="padding:1rem;">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.5rem;">
              <div style="font-size:0.72rem;font-weight:700;color:var(--coral);">Unit ${r.unitId} • Tình huống phản xạ</div>
              <div style="display:flex;gap:0.3rem;">
                <button type="button" class="icon-btn" onclick="SophiaSpeech.speak('${this.escapeJs(r.opener3s)}')" title="Nghe câu bật 3s"><i data-lucide="volume-2"></i></button>
                <button type="button" class="icon-btn" onclick="SophiaViews.notebook.deleteItem('reflex','${r.id}')" title="Xóa"><i data-lucide="trash-2"></i></button>
              </div>
            </div>
            <div style="font-size:0.9rem;font-weight:700;margin-top:0.3rem;">${this.escapeHtml(r.situation)}</div>
            <div class="better-box" style="margin-top:0.5rem;">⚡ Bật ngay 3s: “${this.escapeHtml(r.opener3s)}”</div>
            ${r.rescuePhrase ? `<div class="callout-tip" style="margin-top:0.45rem;font-size:0.8rem;">🛟 Khi bí từ: “${this.escapeHtml(r.rescuePhrase)}”</div>` : ''}
            <div style="margin-top:0.55rem;display:flex;justify-content:space-between;align-items:center;font-size:0.78rem;">
              <span>Độ tự tin:
                ${[1, 2, 3].map((lvl) => `
                  <button type="button" style="font-size:0.88rem;padding:0 2px;opacity:${(r.confidence || 1) >= lvl ? '1' : '0.3'};" onclick="SophiaViews.notebook.setConfidence('${r.id}',${lvl})">★</button>
                `).join('')}
              </span>
              <button type="button" class="btn-outline btn-sm" onclick="SophiaApp.selectUnit(${r.unitId})">Unit ${r.unitId}</button>
            </div>
          </article>
        `).join('')}
      </div>
    `;
  },

  // --- 5. Sửa lỗi & Nâng cấp ---
  renderMistakeCards(list) {
    let items = this.filterItems(list, ['said', 'better', 'why', 'category']);
    if (this.mistakeCat !== 'ALL') {
      items = items.filter((m) => m.category === this.mistakeCat);
    }

    return `
      <div style="display:flex;flex-wrap:wrap;gap:0.3rem;margin-bottom:0.75rem;">
        ${['ALL', 'Word Choice / Bí từ', 'VN→EN Translation', 'Sentence Order', 'Grammar', 'Pronunciation'].map((cat) => `
          <button type="button" class="step-pill ${this.mistakeCat === cat ? 'active' : ''}" onclick="SophiaViews.notebook.setMistakeCat('${cat}')">
            ${cat === 'ALL' ? 'Tất cả phân loại' : cat}
          </button>
        `).join('')}
      </div>
      ${!items.length
        ? this.renderEmptyState('Chưa có lỗi ghi nhận khớp bộ lọc.')
        : items.map((m) => `
            <article class="conv-block">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span style="font-size:0.74rem;font-weight:700;color:var(--primary);">${this.escapeHtml(m.category)} • ${this.escapeHtml(m.date)}</span>
                <div style="display:flex;gap:0.3rem;">
                  <button type="button" class="icon-btn" onclick="SophiaSpeech.speak('${this.escapeJs(m.better)}')" title="Nghe câu chuẩn"><i data-lucide="volume-2"></i></button>
                  <button type="button" class="icon-btn" onclick="SophiaViews.notebook.deleteMistake('${m.id}')" title="Xóa"><i data-lucide="trash-2"></i></button>
                </div>
              </div>
              <div class="said-strike">❌ ${this.escapeHtml(m.said)}</div>
              <div class="better-box">✅ ${this.escapeHtml(m.better)}</div>
              ${m.why ? `<div style="font-size:0.8rem;color:var(--ink-secondary);margin-top:0.25rem;">💡 ${this.escapeHtml(m.why)}</div>` : ''}
            </article>
          `).join('')}
    `;
  },

  renderAddForm(tab, activeUnitId) {
    const unitSelect = `
      <select id="nb-add-unit" style="width:auto;">
        ${(window.COLLINS_DATA.units || []).map((u) => `
          <option value="${u.id}" ${u.id === activeUnitId ? 'selected' : ''}>Unit ${u.id}: ${u.title}</option>
        `).join('')}
      </select>
    `;

    let fieldsHtml = '';
    if (tab === 'vocab') {
      fieldsHtml = `
        <input type="text" id="nb-f1" placeholder="Cụm từ / Từ vựng tiếng Anh (VD: catch up with)..." />
        <input type="text" id="nb-f2" placeholder="Nghĩa giao tiếp tiếng Việt..." />
        <input type="text" id="nb-f3" placeholder="Câu ví dụ thật của Sophia (tùy chọn)..." />
      `;
    } else if (tab === 'structures') {
      fieldsHtml = `
        <input type="text" id="nb-f1" placeholder="Khung cấu trúc (VD: What I'm trying to say is...)..." />
        <input type="text" id="nb-f2" placeholder="Khi nào dùng cấu trúc này..." />
        <input type="text" id="nb-f3" placeholder="Câu Sophia tự đặt..." />
      `;
    } else if (tab === 'speaking') {
      fieldsHtml = `
        <div class="input-row">
          <select id="nb-f-mode" style="width:auto;">
            <option value="story">Kể chuyện (Storytelling)</option>
            <option value="opinion">Quan điểm (Opinion)</option>
          </select>
          <input type="text" id="nb-f1" placeholder="Chủ đề kể chuyện / quan điểm..." />
        </div>
        <div class="grid-2" style="gap:0.5rem;">
          <input type="text" id="nb-s1" placeholder="Bước 1 (Setting / Point)..." />
          <input type="text" id="nb-s2" placeholder="Bước 2 (Event / Reason)..." />
          <input type="text" id="nb-s3" placeholder="Bước 3 (Reaction / Example)..." />
          <input type="text" id="nb-s4" placeholder="Bước 4 (Takeaway / Wrap-up)..." />
        </div>
        <input type="text" id="nb-f2" placeholder="Các cụm từ mục tiêu muốn dùng..." />
      `;
    } else if (tab === 'reflex') {
      fieldsHtml = `
        <input type="text" id="nb-f1" placeholder="Tình huống hội thoại (VD: Khi đồng nghiệp hỏi ý kiến bất ngờ)..." />
        <input type="text" id="nb-f2" placeholder="Câu bật ra ngay trong 3 giây..." />
        <input type="text" id="nb-f3" placeholder="Cụm cứu nguy nếu bí từ (tùy chọn)..." />
      `;
    } else {
      fieldsHtml = `
        <select id="nb-f-cat">
          <option value="Word Choice / Bí từ">Word Choice / Bí từ</option>
          <option value="VN→EN Translation">VN→EN Translation (Dịch ngầm)</option>
          <option value="Sentence Order">Sentence Order (Cấu trúc câu)</option>
          <option value="Grammar">Grammar (Ngữ pháp)</option>
          <option value="Pronunciation">Pronunciation (Phát âm)</option>
        </select>
        <input type="text" id="nb-f1" placeholder="Câu đã nói (chưa tự nhiên)..." />
        <input type="text" id="nb-f2" placeholder="Cách nói tự nhiên hơn (Native Upgrade)..." />
        <input type="text" id="nb-f3" placeholder="Giải thích quy tắc ngắn gọn..." />
      `;
    }

    return `
      <section class="surface-card" style="border:1.5px solid var(--primary);">
        <div class="section-header" style="margin-bottom:0.55rem;">
          <h2 class="h2-title">Thêm ghi chú mới vào ngăn này</h2>
          ${unitSelect}
        </div>
        <div style="display:flex;flex-direction:column;gap:0.55rem;">
          ${fieldsHtml}
          <div style="display:flex;gap:0.5rem;">
            <button type="button" class="btn-emerald" onclick="SophiaViews.notebook.submitAddForm('${tab}')">Lưu vào Sổ tay (+10 XP)</button>
            <button type="button" class="btn-outline" onclick="SophiaViews.notebook.toggleAddForm()">Hủy</button>
          </div>
        </div>
      </section>
    `;
  },

  renderReviewCard(tab) {
    const nb = window.SophiaStore.state.notebook;
    let pool = [];
    if (tab === 'vocab') pool = nb.vocab.map((x) => ({ cue: x.viMeaning, ans: x.phrase, sub: x.personalExample || '' }));
    else if (tab === 'structures') pool = nb.structures.map((x) => ({ cue: x.usageVi, ans: x.frame, sub: x.mySentence || x.example }));
    else if (tab === 'speaking') pool = nb.speaking.map((x) => ({ cue: x.title, ans: `${x.step1} → ${x.step2} → ${x.step3} → ${x.step4}`, sub: x.targetChunks || '' }));
    else if (tab === 'reflex') pool = nb.reflex.map((x) => ({ cue: x.situation, ans: x.opener3s, sub: x.rescuePhrase || '' }));
    else pool = (window.SophiaStore.state.mistakeLog || []).map((x) => ({ cue: `Sửa câu: "${x.said}"`, ans: x.better, sub: x.why || '' }));

    if (!pool.length) return '';
    const card = pool[this.reviewIdx % pool.length];
    return `
      <section class="surface-card" style="border:2px solid var(--coral);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
          <div>
            <div class="eyebrow" style="color:var(--coral);">Ôn tập chủ động từ Sổ tay (${(this.reviewIdx % pool.length) + 1}/${pool.length})</div>
            <div style="font-size:1.05rem;font-weight:800;margin-top:0.2rem;">${this.escapeHtml(card.cue)}</div>
          </div>
          <button type="button" class="btn-outline btn-sm" onclick="SophiaViews.notebook.stopReview()">Đóng</button>
        </div>
        <div style="display:flex;gap:0.5rem;margin-top:0.65rem;flex-wrap:wrap;">
          <button type="button" class="btn-emerald btn-sm" onclick="SophiaViews.notebook.revealReview('${this.escapeJs(card.ans)}')">Hiện đáp án &amp; Nghe</button>
          <button type="button" class="btn-primary btn-sm" onclick="SophiaViews.notebook.nextReview()">Thẻ tiếp theo</button>
        </div>
        ${this.reviewRevealed ? `
          <div class="better-box" style="margin-top:0.65rem;">✅ ${this.escapeHtml(card.ans)}</div>
          ${card.sub ? `<div style="font-size:0.82rem;color:var(--ink-secondary);margin-top:0.25rem;">${this.escapeHtml(card.sub)}</div>` : ''}
        ` : ''}
      </section>
    `;
  },

  renderEmptyState(msg) {
    return `<div class="surface-card" style="text-align:center;color:var(--ink-secondary);font-size:0.88rem;">${msg}</div>`;
  },

  escapeJs(s) { return String(s || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'"); },
  escapeAttr(s) { return String(s || '').replace(/"/g, '&quot;'); },
  escapeHtml(s) { return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); },

  setTab(tab) {
    window.SophiaStore.state.activeNotebookTab = tab;
    window.SophiaStore.save();
    this.showAddForm = false;
    this.reviewMode = false;
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  setSearch(q) {
    this.searchQuery = q;
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
    const inp = document.getElementById('nb-search-input');
    if (inp) { inp.focus(); inp.setSelectionRange(q.length, q.length); }
  },

  setUnitFilter(val) {
    this.unitFilter = val;
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  setMistakeCat(cat) {
    this.mistakeCat = cat;
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  toggleAddForm() {
    this.showAddForm = !this.showAddForm;
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  submitAddForm(tab) {
    const unitId = Number(document.getElementById('nb-add-unit')?.value || 1);
    const f1 = (document.getElementById('nb-f1')?.value || '').trim();
    const f2 = (document.getElementById('nb-f2')?.value || '').trim();
    const f3 = (document.getElementById('nb-f3')?.value || '').trim();

    if (!f1) {
      window.SophiaApp.showToast('Vui lòng nhập nội dung chính trước khi lưu.');
      return;
    }

    if (tab === 'vocab') {
      window.SophiaStore.saveCustomChunk(f1, f2 || 'Cụm từ cá nhân', '', `Unit ${unitId}`, unitId);
      if (f3) {
        const latest = window.SophiaStore.state.notebook.vocab[0];
        if (latest) window.SophiaStore.updateNotebookEntry('vocab', latest.id, { personalExample: f3 });
      }
    } else if (tab === 'structures') {
      window.SophiaStore.addNotebookEntry('structures', { unitId, frame: f1, usageVi: f2, example: '', mySentence: f3 });
    } else if (tab === 'speaking') {
      const mode = document.getElementById('nb-f-mode')?.value || 'story';
      window.SophiaStore.addNotebookEntry('speaking', {
        unitId,
        mode,
        title: f1,
        step1: (document.getElementById('nb-s1')?.value || '').trim(),
        step2: (document.getElementById('nb-s2')?.value || '').trim(),
        step3: (document.getElementById('nb-s3')?.value || '').trim(),
        step4: (document.getElementById('nb-s4')?.value || '').trim(),
        targetChunks: f2
      });
    } else if (tab === 'reflex') {
      window.SophiaStore.addNotebookEntry('reflex', { unitId, situation: f1, opener3s: f2, rescuePhrase: f3, confidence: 1 });
    } else {
      const category = document.getElementById('nb-f-cat')?.value || 'Word Choice / Bí từ';
      if (!f2) { window.SophiaApp.showToast('Vui lòng nhập cách nói tự nhiên hơn.'); return; }
      window.SophiaStore.addMistake({ unitId, category, said: f1, better: f2, why: f3 });
    }

    this.showAddForm = false;
    window.SophiaApp.showToast('Đã lưu vào Sổ tay thông minh (+10 XP)!');
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  updateFieldSilent(section, id, field, value) {
    window.SophiaStore.updateNotebookEntry(section, id, { [field]: value });
  },

  updateField(section, id, field, value) {
    window.SophiaStore.updateNotebookEntry(section, id, { [field]: value });
    window.SophiaApp.showToast('Đã lưu thay đổi vào Sổ tay.');
  },

  cycleMastery(id, current) {
    const order = ['new', 'practicing', 'ready'];
    const next = order[(order.indexOf(current) + 1) % order.length];
    window.SophiaStore.updateNotebookEntry('vocab', id, { mastery: next });
    if (next === 'ready') window.SophiaStore.addXP(5);
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  setConfidence(id, lvl) {
    window.SophiaStore.updateNotebookEntry('reflex', id, { confidence: lvl });
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  async checkStructure(id) {
    const inp = document.getElementById(`nb-str-inp-${id}`);
    const text = (inp?.value || '').trim();
    if (!text) return;
    window.SophiaStore.updateNotebookEntry('structures', id, { mySentence: text });
    this.structChecks[id] = await window.SophiaOpenAPIs.checkGrammarAndNaturalness(text);
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  copyOutline(id) {
    const sp = (window.SophiaStore.state.notebook.speaking || []).find((x) => x.id === id);
    if (!sp) return;
    const text = `📝 DÀN Ý SPEAKING (Unit ${sp.unitId} — ${sp.mode === 'story' ? 'Storytelling' : 'Opinion'})\nChủ đề: ${sp.title}\n1. ${sp.step1}\n2. ${sp.step2}\n3. ${sp.step3}\n4. ${sp.step4}\n🎯 Chunks: ${sp.targetChunks || ''}`;
    navigator.clipboard?.writeText(text).then(() => window.SophiaApp.showToast('Đã copy dàn ý gửi Thầy Mike!')).catch(() => alert(text));
  },

  deleteItem(section, id) {
    window.SophiaStore.deleteNotebookEntry(section, id);
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  deleteMistake(id) {
    window.SophiaStore.deleteMistake(id);
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  startReview() {
    this.reviewMode = true;
    this.reviewIdx = 0;
    this.reviewRevealed = false;
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  revealReview(ans) {
    this.reviewRevealed = true;
    if (ans) window.SophiaSpeech.speak(ans);
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  nextReview() {
    this.reviewIdx += 1;
    this.reviewRevealed = false;
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  stopReview() {
    this.reviewMode = false;
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  }
};
