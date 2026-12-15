// js/app.js
// Bộ điều phối chính của Sophia Speaking & Fluency Studio

window.SophiaApp = {
  VIEW_META: {
    roadmap: {
      title: 'Lộ trình Giao tiếp Phản xạ cho Sophia',
      subtitle: 'Kết hợp Shadowing • Chunks • Tư duy cấu trúc • Hội thoại thực tế 1-1'
    },
    shadowing: {
      title: 'Shadowing Studio • Nhịp điệu & Ngữ điệu',
      subtitle: 'Ngắt cụm nghĩa, nhấn trọng âm, nối âm và trích xuất cụm từ tự nhiên'
    },
    chunks: {
      title: 'Kho Cụm Từ Giao Tiếp & Từ Điển Collocation Mở',
      subtitle: 'Học theo cụm từ thực tế chống "bí từ" + Luyện bật từ nhanh 5 giây'
    },
    sentences: {
      title: 'Kiến Trúc Câu & Kiểm Tra Diễn Đạt',
      subtitle: 'Ghép khối mệnh đề, thang mở rộng A2→B2 & Sửa lỗi qua LanguageTool Open API'
    },
    speaking: {
      title: 'Speaking Lab • Kể Chuyện & Trình Bày Quan Điểm',
      subtitle: 'Sơ đồ ý tiếng Anh (Mermaid), khung 4 bước và đo tốc độ trôi chảy (WPM)'
    },
    reflex: {
      title: 'Phản Xạ 3 Giây & Nhập Vai Hội Thoại',
      subtitle: 'Tình huống bất ngờ (Plot Twist) giúp phản xạ nhanh không cần dịch Việt–Anh'
    },
    coaching: {
      title: 'Sửa Lỗi Diễn Đạt & Buổi Học Trực Tiếp 1-1',
      subtitle: 'Quản lý tỉ lệ nói ≥75%, Sổ tay nâng cấp lỗi & Xuất báo cáo Excel'
    }
  },

  init() {
    window.SophiaStore.init();
    window.SophiaSpeech.init();

    // Navigation bindings
    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const view = btn.getAttribute('data-view');
        this.navigate(view);
        document.getElementById('sidebar')?.classList.remove('open');
      });
    });

    const mobileBtn = document.getElementById('mobile-menu-btn');
    if (mobileBtn) {
      mobileBtn.addEventListener('click', () => {
        document.getElementById('sidebar')?.classList.toggle('open');
      });
    }

    // Keyboard shortcut 'R' for global Rescue Drawer when not typing in an input
    document.addEventListener('keydown', (e) => {
      if (e.key.toLowerCase() === 'r' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
        const drawer = document.getElementById('rescue-drawer');
        if (drawer?.classList.contains('open')) this.closeRescueDrawer();
        else this.openRescueDrawer();
      }
      if (e.key === 'Escape') {
        this.closeRescueDrawer();
      }
    });

    this.populateRescueDrawerPhrases();
    this.refreshHeaderStats();
    this.navigate(window.SophiaStore.state.activeView || 'roadmap');
  },

  navigate(viewName) {
    const valid = window.SophiaViews[viewName] ? viewName : 'roadmap';
    window.SophiaSpeech.stopSpeaking();

    window.SophiaStore.state.activeView = valid;
    window.SophiaStore.save();

    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-view') === valid);
    });

    const meta = this.VIEW_META[valid] || this.VIEW_META.roadmap;
    const titleEl = document.getElementById('topbar-title');
    const subEl = document.getElementById('topbar-subtitle');
    if (titleEl) titleEl.textContent = meta.title;
    if (subEl) subEl.textContent = meta.subtitle;

    const main = document.getElementById('main-content');
    if (main && window.SophiaViews[valid]) {
      window.SophiaViews[valid].render(main);
      this.refreshIcons();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  },

  openShadowing(trackId) {
    if (window.SophiaViews.shadowing) {
      window.SophiaViews.shadowing.selectedTrackId = trackId;
      window.SophiaViews.shadowing.selectedSegIdx = 0;
    }
    this.navigate('shadowing');
  },

  openTopic(topicId) {
    if (window.SophiaViews.chunks) {
      window.SophiaViews.chunks.selectedTopicId = topicId;
    }
    this.navigate('chunks');
  },

  setAccent(accent) {
    window.SophiaSpeech.preferredAccent = accent;
    document.getElementById('btn-accent-us')?.classList.toggle('active', accent === 'US');
    document.getElementById('btn-accent-uk')?.classList.toggle('active', accent === 'UK');
    this.showToast(`Đã chuyển giọng đọc mẫu sang ${accent === 'UK' ? 'Anh - Anh (UK)' : 'Anh - Mỹ (US)'}`);
  },

  refreshHeaderStats() {
    const s = window.SophiaStore.state;
    if (!s) return;
    const streakEl = document.getElementById('stat-streak');
    const chunksEl = document.getElementById('stat-chunks');
    const xpEl = document.getElementById('stat-xp');
    if (streakEl) streakEl.textContent = `${s.streakDays || 1} ngày`;
    if (chunksEl) {
      const totalSaved = (s.masteredChunks?.length || 0) + (s.savedCustomChunks?.length || 0);
      chunksEl.textContent = `${totalSaved} chunks`;
    }
    if (xpEl) xpEl.textContent = `${s.xp || 0} XP`;
  },

  refreshIcons() {
    if (typeof lucide !== 'undefined' && typeof lucide.createIcons === 'function') {
      lucide.createIcons();
    }
  },

  openRescueDrawer() {
    const backdrop = document.getElementById('rescue-backdrop');
    const drawer = document.getElementById('rescue-drawer');
    if (backdrop) backdrop.style.display = 'block';
    if (drawer) {
      drawer.classList.add('open');
      drawer.setAttribute('aria-hidden', 'false');
    }
    setTimeout(() => document.getElementById('drawer-quick-lookup')?.focus(), 120);
  },

  closeRescueDrawer() {
    const backdrop = document.getElementById('rescue-backdrop');
    const drawer = document.getElementById('rescue-drawer');
    if (backdrop) backdrop.style.display = 'none';
    if (drawer) {
      drawer.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
    }
  },

  populateRescueDrawerPhrases() {
    const container = document.getElementById('drawer-rescue-phrases');
    if (!container) return;
    const groups = window.SOPHIA_DATA.rescueKit || [];
    container.innerHTML = groups.map((g) => `
      <div style="margin-top:1rem;">
        <div style="font-size:0.84rem;font-weight:800;color:${g.color};margin-bottom:0.45rem;">${g.category}</div>
        <div style="display:flex;flex-direction:column;gap:0.4rem;">
          ${g.phrases.map((p) => `
            <div style="padding:0.55rem 0.7rem;border-radius:9px;background:var(--bg-subtle);display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
              <div>
                <div style="font-weight:700;font-size:0.86rem;">${p.en}</div>
                <div style="font-size:0.76rem;color:var(--text-muted);">🇻🇳 ${p.vi}</div>
              </div>
              <button type="button" class="btn-ghost-sm" style="padding:0.25rem 0.45rem;" onclick="SophiaSpeech.speak('${p.en.replace(/'/g, "\\'")}')">🔊</button>
            </div>
          `).join('')}
        </div>
      </div>
    `).join('');
  },

  async runQuickRescueLookup() {
    const input = document.getElementById('drawer-quick-lookup');
    const out = document.getElementById('drawer-lookup-result');
    const q = (input?.value || '').trim();
    if (!q || !out) return;

    out.innerHTML = `<div style="font-size:0.82rem;color:var(--text-muted);padding:0.5rem 0;">⏳ Đang tìm cách diễn đạt tự nhiên...</div>`;
    try {
      const r = await window.SophiaOpenAPIs.lookupLexicalProfile(q);
      out.innerHTML = `
        <div style="padding:0.75rem;border-radius:10px;background:var(--teal-soft);border:1px solid #99F6E4;font-size:0.84rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong style="font-size:1rem;color:var(--teal-dark);">${r.word} <span class="ipa-mono">${r.ipa || ''}</span></strong>
            <div style="display:flex;gap:0.35rem;">
              <button type="button" class="btn-ghost-sm" style="padding:0.2rem 0.45rem;" onclick="SophiaSpeech.speak('${r.word.replace(/'/g, "\\'")}')">🔊</button>
              <button type="button" class="btn-teal" style="padding:0.2rem 0.55rem;font-size:0.74rem;" onclick="SophiaStore.saveCustomChunk('${r.word.replace(/'/g, "\\'")}', '${(r.viGloss || '').replace(/'/g, "\\'")}', '${(r.ipa || '').replace(/'/g, "\\'")}', 'Trợ lý Bí từ'); SophiaApp.showToast('Đã lưu cụm từ!');">+ Lưu</button>
            </div>
          </div>
          ${r.viGloss ? `<div style="margin-top:0.2rem;">🇻🇳 ${r.viGloss}</div>` : ''}
          ${r.synonyms.length ? `<div style="margin-top:0.35rem;"><strong>Thay thế:</strong> ${r.synonyms.slice(0, 5).join(', ')}</div>` : ''}
          ${r.adjectivesBefore.length ? `<div style="margin-top:0.2rem;"><strong>Đi kèm hay:</strong> ${r.adjectivesBefore.slice(0, 4).map((a) => `${a} ${r.primaryWord}`).join(', ')}</div>` : ''}
        </div>
      `;
    } catch (err) {
      out.innerHTML = `<div style="font-size:0.82rem;color:var(--danger);">Chưa tìm thấy kết quả (kiểm tra kết nối mạng).</div>`;
    }
  },

  showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.2s ease';
      setTimeout(() => toast.remove(), 220);
    }, 2800);
  }
};

document.addEventListener('DOMContentLoaded', () => {
  window.SophiaApp.init();
});
