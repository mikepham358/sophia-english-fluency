// js/ui_chunks.js
// View 3: Kho Cụm Từ Collins A2 (theo Unit / Section / Sổ tay) + Luyện nhớ 5s + Từ điển Collocation mở

window.SophiaViews = window.SophiaViews || {};

window.SophiaViews.chunks = {
  filterScope: 'unit', // 'unit' | 'all' | 'custom' | 'sec1'..'sec5'
  drillActive: false,
  drillIdx: 0,
  drillRevealed: false,
  drillSeconds: 5,
  drillTimer: null,
  dictResult: null,
  dictLoading: false,
  dictError: '',

  getFilteredChunks() {
    const units = window.COLLINS_DATA.units;
    const activeUnitId = window.SophiaStore.state.activeUnitId || 1;
    let list = [];

    if (this.filterScope === 'unit') {
      const u = units.find((x) => x.id === activeUnitId) || units[0];
      list = u.keyChunks.map((c, idx) => ({ ...c, key: `u${u.id}-${idx}`, unitNum: u.id, unitTitle: u.title }));
    } else if (this.filterScope.startsWith('sec')) {
      const secNum = Number(this.filterScope.replace('sec', ''));
      units.filter((u) => u.section === secNum).forEach((u) => {
        u.keyChunks.forEach((c, idx) => list.push({ ...c, key: `u${u.id}-${idx}`, unitNum: u.id, unitTitle: u.title }));
      });
    } else {
      units.forEach((u) => {
        u.keyChunks.forEach((c, idx) => list.push({ ...c, key: `u${u.id}-${idx}`, unitNum: u.id, unitTitle: u.title }));
      });
    }
    return list;
  },

  render(container) {
    const state = window.SophiaStore.state;
    const activeUnitId = state.activeUnitId || 1;
    const chunks = this.filterScope === 'custom' ? [] : this.getFilteredChunks();

    container.innerHTML = `
      <div class="page-shell">
        <section class="surface-card">
          <div class="section-header" style="margin-bottom:0.65rem;">
            <div>
              <div class="eyebrow">Từ vựng &amp; Cụm từ giao tiếp Collins A2</div>
              <h1 class="h1-title">Kho Cụm Từ Phản Xạ &amp; Từ Điển Mở</h1>
            </div>
            <button type="button" class="btn-coral" onclick="SophiaViews.chunks.startDrill()">
              <i data-lucide="timer"></i> Luyện bật từ 5 giây
            </button>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:0.35rem;">
            <button type="button" class="step-pill ${this.filterScope === 'unit' ? 'active' : ''}" onclick="SophiaViews.chunks.setScope('unit')">Unit ${activeUnitId} hiện tại</button>
            <button type="button" class="step-pill ${this.filterScope === 'all' ? 'active' : ''}" onclick="SophiaViews.chunks.setScope('all')">Tất cả 20 Units</button>
            ${[1, 2, 3, 4, 5].map((n) => `
              <button type="button" class="step-pill ${this.filterScope === 'sec' + n ? 'active' : ''}" onclick="SophiaViews.chunks.setScope('sec${n}')">Section ${n}</button>
            `).join('')}
            <button type="button" class="step-pill ${this.filterScope === 'custom' ? 'active' : ''}" onclick="SophiaViews.chunks.setScope('custom')">★ Sổ tay (${state.savedCustomChunks.length})</button>
          </div>
        </section>

        ${this.drillActive ? this.renderDrillCard(chunks) : ''}

        <!-- Open Dictionary & Collocation Lookup -->
        <section class="surface-card">
          <div class="section-header" style="margin-bottom:0.55rem;">
            <div>
              <h2 class="h2-title">Từ điển Collocation &amp; Đồng nghĩa (Free Dictionary + Datamuse + MyMemory)</h2>
            </div>
          </div>
          <div class="input-row" style="margin-bottom:0.55rem;">
            <input type="text" id="chunk-dict-input" placeholder="Gõ từ tiếng Anh hoặc ý tiếng Việt (VD: plump, reschedule, apology, ngại ngùng)..." onkeydown="if(event.key==='Enter') SophiaViews.chunks.searchOpenLexicon()" />
            <button type="button" class="btn-primary" onclick="SophiaViews.chunks.searchOpenLexicon()">Tra cứu</button>
          </div>
          <div style="margin-bottom:0.65rem;">
            ${['apologise', 'sympathy', 'disagree', 'hesitate', 'enthusiastic'].map((w) => `
              <button type="button" class="pill-tag" onclick="SophiaViews.chunks.quickSearch('${w}')">${w}</button>
            `).join('')}
          </div>
          <div id="chunk-dict-output">${this.renderDictResult()}</div>
        </section>

        <!-- Chunks List -->
        <section class="grid-2">
          ${this.filterScope === 'custom'
            ? this.renderCustomList(state.savedCustomChunks)
            : chunks.map((c) => {
                const mastered = state.masteredChunks.includes(c.key);
                return `
                  <article class="surface-card" style="padding:1rem;${mastered ? 'border-color:#86EFAC;background:#F7FEF9;' : ''}">
                    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.5rem;">
                      <div>
                        <div style="font-size:0.72rem;font-weight:700;color:var(--ink-tertiary);">Unit ${c.unitNum} • ${c.category}</div>
                        <div style="font-size:1rem;font-weight:800;color:var(--primary);margin-top:0.15rem;">${c.phrase}</div>
                        <div class="ipa-mono">${c.ipa}</div>
                      </div>
                      <div style="display:flex;gap:0.3rem;">
                        <button type="button" class="icon-btn" onclick="SophiaSpeech.speak('${this.escapeJs(c.phrase)}')" title="Nghe phát âm">
                          <i data-lucide="volume-2"></i>
                        </button>
                        <button type="button" class="icon-btn" onclick="SophiaViews.chunks.saveUnitChunkToNotebook('${this.escapeJs(c.phrase)}','${this.escapeJs(c.vi)}','${this.escapeJs(c.ipa)}',${c.unitNum},'${this.escapeJs(c.unitTitle)}')" title="Lưu vào Sổ tay Ngăn 1">
                          <i data-lucide="bookmark-plus"></i>
                        </button>
                        <button type="button" class="btn-outline btn-sm ${mastered ? 'active' : ''}" onclick="SophiaViews.chunks.toggleMastered('${c.key}')">
                          ${mastered ? '✓ Thuộc' : 'Ghi nhớ'}
                        </button>
                      </div>
                    </div>
                    <div style="font-size:0.86rem;font-weight:600;margin-top:0.45rem;">🇻🇳 ${c.vi}</div>
                  </article>
                `;
              }).join('')}
        </section>
      </div>
    `;
  },

  renderCustomList(list) {
    if (!list.length) {
      return `<div class="surface-card" style="grid-column:1/-1;text-align:center;">Sổ tay cá nhân đang trống — hãy tra từ ở Từ điển mở rồi bấm "+ Lưu"!</div>`;
    }
    return list.map((c) => `
      <article class="surface-card" style="padding:1rem;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.5rem;">
          <div>
            <div style="font-size:0.72rem;color:var(--ink-tertiary);">${c.source}</div>
            <div style="font-size:1rem;font-weight:800;color:var(--primary);">${c.chunk}</div>
            <div class="ipa-mono">${c.ipa || ''}</div>
          </div>
          <div style="display:flex;gap:0.3rem;">
            <button type="button" class="icon-btn" onclick="SophiaSpeech.speak('${this.escapeJs(c.chunk)}')"><i data-lucide="volume-2"></i></button>
            <button type="button" class="icon-btn" onclick="SophiaViews.chunks.removeCustom('${c.id}')"><i data-lucide="trash-2"></i></button>
          </div>
        </div>
        <div style="font-size:0.86rem;margin-top:0.35rem;">🇻🇳 ${c.vi}</div>
      </article>
    `).join('');
  },

  renderDrillCard(chunks) {
    const pool = chunks.length ? chunks : this.getFilteredChunks();
    const item = pool[this.drillIdx % pool.length];
    return `
      <section class="surface-card" style="border:2px solid var(--coral);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;">
          <div>
            <div class="eyebrow" style="color:var(--coral);">Nghĩ nhanh không dịch từng chữ</div>
            <div style="font-size:1.06rem;font-weight:800;margin-top:0.2rem;">“${item.vi}”</div>
          </div>
          <div style="display:flex;align-items:center;gap:0.6rem;">
            <div class="countdown-badge" id="chunk-drill-ring">${this.drillSeconds}s</div>
            <button type="button" class="btn-outline btn-sm" onclick="SophiaViews.chunks.stopDrill()">Đóng</button>
          </div>
        </div>
        <div style="display:flex;gap:0.5rem;margin-top:0.75rem;flex-wrap:wrap;">
          <button type="button" class="btn-emerald btn-sm" onclick="SophiaViews.chunks.revealDrill()">Hiện đáp án &amp; Nghe</button>
          <button type="button" class="btn-primary btn-sm" onclick="SophiaViews.chunks.nextDrill()">Thẻ tiếp theo</button>
        </div>
        ${this.drillRevealed ? `
          <div class="better-box" style="margin-top:0.65rem;">
            ${item.phrase} <span class="ipa-mono">${item.ipa}</span> (Unit ${item.unitNum})
          </div>
        ` : ''}
      </section>
    `;
  },

  renderDictResult() {
    if (this.dictLoading) return `<div class="body-muted">⏳ Đang tra Free Dictionary &amp; Datamuse API...</div>`;
    if (this.dictError) return `<div class="said-strike">${this.dictError}</div>`;
    if (!this.dictResult) return '';
    const r = this.dictResult;
    return `
      <div class="drill-row" style="background:var(--surface);border:1px solid var(--border);">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.5rem;">
          <div>
            <strong style="font-size:1.05rem;color:var(--primary);">${r.word}</strong>
            <span class="ipa-mono">${r.ipa || ''}</span>
            ${r.viGloss ? `<div style="font-size:0.86rem;font-weight:600;margin-top:0.15rem;">🇻🇳 ${r.viGloss}</div>` : ''}
          </div>
          <div style="display:flex;gap:0.35rem;">
            <button type="button" class="icon-btn" onclick="SophiaViews.chunks.playDictAudio()"><i data-lucide="volume-2"></i></button>
            <button type="button" class="btn-emerald btn-sm" onclick="SophiaViews.chunks.saveDictWord()">+ Lưu</button>
          </div>
        </div>
        ${r.definitions[0] ? `<div style="font-size:0.82rem;margin-top:0.35rem;"><strong>(${r.definitions[0].pos})</strong> ${r.definitions[0].def}</div>` : ''}
        ${r.adjectivesBefore.length ? `<div style="margin-top:0.4rem;font-size:0.78rem;"><strong>Collocations:</strong> ${r.adjectivesBefore.slice(0, 5).map((a) => `<span class="pill-tag">${a} ${r.primaryWord}</span>`).join('')}</div>` : ''}
        ${r.synonyms.length ? `<div style="margin-top:0.25rem;font-size:0.78rem;"><strong>Synonyms:</strong> ${r.synonyms.slice(0, 5).map((s) => `<span class="pill-tag">${s}</span>`).join('')}</div>` : ''}
      </div>
    `;
  },

  escapeJs(s) { return String(s || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'"); },

  setScope(sc) {
    this.stopDrill(false);
    this.filterScope = sc;
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  toggleMastered(k) {
    window.SophiaStore.toggleChunkMastered(k);
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  removeCustom(id) {
    window.SophiaStore.removeCustomChunk(id);
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  startDrill() {
    if (this.filterScope === 'custom') this.filterScope = 'unit';
    this.drillActive = true;
    this.drillIdx = 0;
    this.runDrillTimer();
  },

  runDrillTimer() {
    clearInterval(this.drillTimer);
    this.drillRevealed = false;
    this.drillSeconds = 5;
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
    this.drillTimer = setInterval(() => {
      this.drillSeconds -= 1;
      if (this.drillSeconds <= 0) {
        clearInterval(this.drillTimer);
        this.revealDrill();
      } else {
        const ring = document.getElementById('chunk-drill-ring');
        if (ring) ring.textContent = `${this.drillSeconds}s`;
      }
    }, 1000);
  },

  revealDrill() {
    clearInterval(this.drillTimer);
    this.drillRevealed = true;
    const chunks = this.getFilteredChunks();
    const item = chunks[this.drillIdx % chunks.length];
    if (item) window.SophiaSpeech.speak(item.phrase);
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  nextDrill() { this.drillIdx += 1; this.runDrillTimer(); },

  stopDrill(rerender = true) {
    clearInterval(this.drillTimer);
    this.drillActive = false;
    if (rerender) {
      this.render(document.getElementById('main-content'));
      window.SophiaApp.refreshIcons();
    }
  },

  quickSearch(w) {
    const inp = document.getElementById('chunk-dict-input');
    if (inp) inp.value = w;
    this.searchOpenLexicon(w);
  },

  async searchOpenLexicon(override = null) {
    const inp = document.getElementById('chunk-dict-input');
    const q = (override || (inp ? inp.value : '')).trim();
    if (!q) return;
    this.dictLoading = true;
    this.dictError = '';
    const out = document.getElementById('chunk-dict-output');
    if (out) out.innerHTML = this.renderDictResult();
    try {
      this.dictResult = await window.SophiaOpenAPIs.lookupLexicalProfile(q);
    } catch (e) {
      this.dictError = e.message || 'Không tra được từ này.';
    } finally {
      this.dictLoading = false;
      if (out) { out.innerHTML = this.renderDictResult(); window.SophiaApp.refreshIcons(); }
    }
  },

  playDictAudio() {
    if (!this.dictResult) return;
    if (this.dictResult.audioUrl) new Audio(this.dictResult.audioUrl).play().catch(() => window.SophiaSpeech.speak(this.dictResult.word));
    else window.SophiaSpeech.speak(this.dictResult.word);
  },

  saveUnitChunkToNotebook(phrase, vi, ipa, unitNum, unitTitle) {
    const ok = window.SophiaStore.saveCustomChunk(phrase, vi, ipa, `Unit ${unitNum}: ${unitTitle}`, unitNum);
    window.SophiaApp.showToast(ok ? `Đã lưu "${phrase}" vào Sổ tay Ngăn 1 (+8 XP)!` : `"${phrase}" đã có trong Sổ tay.`);
  },

  saveDictWord() {
    if (!this.dictResult) return;
    const ok = window.SophiaStore.saveCustomChunk(
      this.dictResult.word,
      this.dictResult.viGloss || this.dictResult.definitions[0]?.def || '',
      this.dictResult.ipa,
      'Từ điển mở'
    );
    window.SophiaApp.showToast(ok ? `Đã lưu "${this.dictResult.word}" (+8 XP)!` : 'Từ này đã có trong Sổ tay.');
  }
};
