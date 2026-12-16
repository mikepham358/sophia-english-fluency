// js/app.js
// Bộ điều phối Collins Speaking A2 Studio (Split-screen PDF Viewer Sidebar + 5 chế độ tương tác + Unit Picker)

window.SophiaApp = {
  init() {
    window.SophiaStore.init();
    window.SophiaSpeech.init();

    document.querySelectorAll('.top-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.navigate(btn.getAttribute('data-view'));
      });
    });

    // Close Unit popover when clicking outside
    document.addEventListener('click', (e) => {
      const wrap = document.querySelector('.unit-picker-wrap');
      const pop = document.getElementById('unit-popover');
      if (pop && pop.style.display === 'block' && !pop.contains(e.target) && (!wrap || !wrap.contains(e.target))) {
        pop.style.display = 'none';
      }
    });

    // Keyboard shortcut 'R' for Rescue Drawer
    document.addEventListener('keydown', (e) => {
      if (e.key.toLowerCase() === 'r' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
        const drawer = document.getElementById('rescue-drawer');
        if (drawer?.classList.contains('open')) this.closeRescueDrawer();
        else this.openRescueDrawer();
      }
      if (e.key === 'Escape') {
        this.closeRescueDrawer();
        const pop = document.getElementById('unit-popover');
        if (pop) pop.style.display = 'none';
      }
    });

    this.initSplitResizer();
    this.applyPdfState();
    this.populateUnitPopover();
    this.populateRescueDrawerPhrases();
    this.updateActiveUnitMeta();
    this.refreshHeaderStats();
    this.navigate(window.SophiaStore.state.activeView || 'unit');
  },

  initSplitResizer() {
    const resizer = document.getElementById('split-resizer');
    const sidebar = document.getElementById('pdf-sidebar');
    const workspace = document.getElementById('split-workspace');
    if (!resizer || !sidebar || !workspace) return;

    let dragging = false;
    resizer.addEventListener('mousedown', (e) => {
      e.preventDefault();
      dragging = true;
      resizer.classList.add('dragging');
      document.body.style.userSelect = 'none';
    });

    window.addEventListener('mousemove', (e) => {
      if (!dragging) return;
      const rect = workspace.getBoundingClientRect();
      const pct = Math.min(64, Math.max(25, Math.round(((e.clientX - rect.left) / rect.width) * 100)));
      sidebar.style.width = `${pct}%`;
      window.SophiaStore.state.pdfWidthPct = pct;
    });

    window.addEventListener('mouseup', () => {
      if (!dragging) return;
      dragging = false;
      resizer.classList.remove('dragging');
      document.body.style.userSelect = '';
      window.SophiaStore.save();
    });
  },

  pdfSource: 'drive', // 'drive' | 'local'

  applyPdfState() {
    const s = window.SophiaStore.state;
    const sidebar = document.getElementById('pdf-sidebar');
    const resizer = document.getElementById('split-resizer');
    const toggleBtn = document.getElementById('btn-toggle-pdf');

    if (sidebar) {
      sidebar.classList.toggle('hidden', !s.pdfVisible);
      sidebar.style.width = s.pdfVisible ? `${s.pdfWidthPct || 42}%` : '0px';
    }
    if (resizer) resizer.classList.toggle('hidden', !s.pdfVisible);
    if (toggleBtn) toggleBtn.classList.toggle('active', !!s.pdfVisible);

    document.getElementById('pdf-w-42')?.classList.toggle('active', (s.pdfWidthPct || 42) === 42);
    document.getElementById('pdf-w-52')?.classList.toggle('active', s.pdfWidthPct === 52);
    document.getElementById('pdf-src-drive')?.classList.toggle('active', this.pdfSource === 'drive');
    document.getElementById('pdf-src-local')?.classList.toggle('active', this.pdfSource === 'local');
  },

  setPdfSource(mode) {
    this.pdfSource = mode;
    const iframe = document.getElementById('collins-pdf-iframe');
    const id = window.SophiaStore.state.activeUnitId || 1;
    const u = (window.COLLINS_DATA.units || []).find((x) => x.id === id);
    const startPdfPage = u ? (u.pdfPages.split('–')[0] || '5') : '5';
    if (iframe) {
      iframe.src = mode === 'local'
        ? `pdf/collins-speaking-a2.pdf#page=${startPdfPage}`
        : window.COLLINS_DATA.pdfConfig.previewUrl;
    }
    this.applyPdfState();
  },

  togglePdfSidebar(forceState = null) {
    const cur = window.SophiaStore.state.pdfVisible;
    window.SophiaStore.state.pdfVisible = forceState !== null ? forceState : !cur;
    window.SophiaStore.save();
    this.applyPdfState();
  },

  setPdfWidth(pct) {
    window.SophiaStore.state.pdfVisible = true;
    window.SophiaStore.state.pdfWidthPct = pct;
    window.SophiaStore.save();
    this.applyPdfState();
  },

  populateUnitPopover() {
    const pop = document.getElementById('unit-popover');
    if (!pop) return;
    const sections = window.COLLINS_DATA.sections;
    const units = window.COLLINS_DATA.units;
    const activeId = window.SophiaStore.state.activeUnitId || 1;
    const completed = window.SophiaStore.state.completedUnits || [];

    pop.innerHTML = sections.map((sec) => `
      <div class="pop-section">
        <div class="pop-section-title" style="color:${sec.color};">${sec.title} • ${sec.viTitle}</div>
        <div class="pop-units-grid">
          ${sec.unitIds.map((uid) => {
            const u = units.find((x) => x.id === uid);
            if (!u) return '';
            const done = completed.includes(u.id);
            return `
              <button type="button" class="pop-unit-btn ${u.id === activeId ? 'active' : ''}" onclick="SophiaApp.selectUnit(${u.id})">
                <span><strong>Unit ${u.id}:</strong> ${u.title}</span>
                <span style="font-size:0.7rem;color:var(--ink-tertiary);">${done ? '✓' : `p.${u.bookPages.split('–')[0]}`}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `).join('');
  },

  toggleUnitDrawer() {
    const pop = document.getElementById('unit-popover');
    if (!pop) return;
    const isOpen = pop.style.display === 'block';
    if (!isOpen) {
      this.populateUnitPopover();
      const sidebar = document.getElementById('pdf-sidebar');
      const s = window.SophiaStore.state;
      if (sidebar && s.pdfVisible && window.innerWidth > 1020) {
        const rect = sidebar.getBoundingClientRect();
        const leftOffset = Math.round(rect.right + 14);
        const availW = Math.max(320, window.innerWidth - leftOffset - 20);
        pop.style.left = `${leftOffset}px`;
        pop.style.width = `${Math.min(720, availW)}px`;
      } else {
        pop.style.left = '1rem';
        pop.style.width = 'min(700px, 94vw)';
      }
    }
    pop.style.display = isOpen ? 'none' : 'block';
  },

  selectUnit(unitId) {
    const clamped = Math.max(1, Math.min(20, unitId));
    window.SophiaStore.state.activeUnitId = clamped;
    window.SophiaStore.state.activeUnitStep = 'conv';
    window.SophiaStore.save();
    const pop = document.getElementById('unit-popover');
    if (pop) pop.style.display = 'none';
    this.updateActiveUnitMeta();
    this.navigate('unit');
  },

  openShadowingForUnit(unitId) {
    window.SophiaStore.state.activeUnitId = unitId;
    window.SophiaStore.save();
    this.updateActiveUnitMeta();
    this.navigate('shadowing');
  },

  updateActiveUnitMeta() {
    const id = window.SophiaStore.state.activeUnitId || 1;
    const u = (window.COLLINS_DATA.units || []).find((x) => x.id === id);
    if (!u) return;
    const numEl = document.getElementById('hdr-unit-num');
    const titleEl = document.getElementById('hdr-unit-title');
    const pdfPageEl = document.getElementById('pdf-page-indicator');
    if (numEl) numEl.textContent = `Unit ${u.id}`;
    if (titleEl) titleEl.textContent = u.title;
    if (pdfPageEl) pdfPageEl.textContent = `Trang sách ${u.bookPages} • PDF ${u.pdfPages}`;
    if (this.pdfSource === 'local') {
      const iframe = document.getElementById('collins-pdf-iframe');
      const startPage = u.pdfPages.split('–')[0] || '5';
      if (iframe) iframe.src = `pdf/collins-speaking-a2.pdf#page=${startPage}`;
    }
  },

  navigate(viewName) {
    const valid = window.SophiaViews[viewName] ? viewName : 'unit';
    window.SophiaSpeech.stopSpeaking();
    window.SophiaStore.state.activeView = valid;
    window.SophiaStore.save();

    document.querySelectorAll('.top-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-view') === valid);
    });

    const main = document.getElementById('main-content');
    if (main && window.SophiaViews[valid]) {
      window.SophiaViews[valid].render(main);
      this.refreshIcons();
      main.scrollTo({ top: 0, behavior: 'smooth' });
    }
  },

  openNotebook(tab = 'vocab') {
    window.SophiaStore.state.activeNotebookTab = tab;
    window.SophiaStore.save();
    this.navigate('notebook');
  },

  refreshHeaderStats() {
    const s = window.SophiaStore.state;
    if (!s) return;
    const cando = window.SophiaStore.getTotalCanDoStats();
    const cdEl = document.getElementById('stat-cando');
    const xpEl = document.getElementById('stat-xp');
    const nbBadge = document.getElementById('nb-total-badge');
    if (cdEl) cdEl.textContent = `${cando.checked}/${cando.total}`;
    if (xpEl) xpEl.textContent = `${s.xp || 0} XP`;
    if (nbBadge) nbBadge.textContent = String(window.SophiaStore.getNotebookCounts().total);
  },

  refreshIcons() {
    if (typeof lucide !== 'undefined' && typeof lucide.createIcons === 'function') {
      lucide.createIcons();
    }
  },

  openRescueDrawer() {
    document.getElementById('rescue-backdrop').style.display = 'block';
    const d = document.getElementById('rescue-drawer');
    if (d) { d.classList.add('open'); d.setAttribute('aria-hidden', 'false'); }
    setTimeout(() => document.getElementById('drawer-quick-lookup')?.focus(), 100);
  },

  closeRescueDrawer() {
    const b = document.getElementById('rescue-backdrop');
    const d = document.getElementById('rescue-drawer');
    if (b) b.style.display = 'none';
    if (d) { d.classList.remove('open'); d.setAttribute('aria-hidden', 'true'); }
  },

  populateRescueDrawerPhrases() {
    const box = document.getElementById('drawer-rescue-phrases');
    if (!box) return;
    const groups = window.COLLINS_DATA.rescueKit || [];
    box.innerHTML = groups.map((g) => `
      <div style="margin-top:0.9rem;">
        <div style="font-size:0.8rem;font-weight:800;color:${g.color};margin-bottom:0.4rem;">${g.category}</div>
        ${g.phrases.map((p) => `
          <div class="drill-row" style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;padding:0.5rem 0.7rem;">
            <div>
              <div style="font-weight:700;font-size:0.84rem;">${p.en}</div>
              <div style="font-size:0.74rem;color:var(--ink-secondary);">${p.vi}</div>
            </div>
            <button type="button" class="icon-btn" onclick="SophiaSpeech.speak('${p.en.replace(/'/g, "\\'")}')">🔊</button>
          </div>
        `).join('')}
      </div>
    `).join('');
  },

  async runQuickRescueLookup() {
    const inp = document.getElementById('drawer-quick-lookup');
    const out = document.getElementById('drawer-lookup-result');
    const q = (inp?.value || '').trim();
    if (!q || !out) return;
    out.innerHTML = `<div class="body-muted">⏳ Đang tra cứu...</div>`;
    try {
      const r = await window.SophiaOpenAPIs.lookupLexicalProfile(q);
      out.innerHTML = `
        <div class="callout-note">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong>${r.word} <span class="ipa-mono">${r.ipa || ''}</span></strong>
            <div style="display:flex;gap:0.3rem;">
              <button type="button" class="icon-btn" onclick="SophiaSpeech.speak('${r.word.replace(/'/g, "\\'")}')">🔊</button>
              <button type="button" class="btn-emerald btn-sm" onclick="SophiaStore.saveCustomChunk('${r.word.replace(/'/g, "\\'")}','${(r.viGloss || '').replace(/'/g, "\\'")}','${(r.ipa || '').replace(/'/g, "\\'")}','Trợ lý Bí từ');SophiaApp.showToast('Đã lưu!');">+ Lưu</button>
            </div>
          </div>
          ${r.viGloss ? `<div style="margin-top:0.2rem;">🇻🇳 ${r.viGloss}</div>` : ''}
          ${r.synonyms.length ? `<div style="margin-top:0.25rem;font-size:0.8rem;"><strong>Đồng nghĩa:</strong> ${r.synonyms.slice(0, 5).join(', ')}</div>` : ''}
        </div>
      `;
    } catch (_) {
      out.innerHTML = `<div class="said-strike">Không tra được từ này (kiểm tra mạng).</div>`;
    }
  },

  showToast(msg) {
    const box = document.getElementById('toast-container');
    if (!box) return;
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    box.appendChild(t);
    setTimeout(() => t.remove(), 2600);
  }
};

document.addEventListener('DOMContentLoaded', () => {
  window.SophiaApp.init();
});
