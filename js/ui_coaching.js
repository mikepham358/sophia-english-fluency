// js/ui_coaching.js
// View 5: Buổi học 1-1 cùng Thầy Mike (Cấu trúc 15p chuẩn bị + 45p nói trực tiếp >=75%, Sổ nâng cấp lỗi & Xuất Excel)

window.SophiaViews = window.SophiaViews || {};

window.SophiaViews.coaching = {
  filterCat: 'ALL',
  activeSpeaker: null,
  talkTimer: null,
  quizIdx: 0,
  quizRevealed: false,

  render(container) {
    const state = window.SophiaStore.state;
    const bp = window.COLLINS_DATA.lessonBlueprint;
    const sess = state.coachingSessions[state.activeSessionIdx || 0] || state.coachingSessions[0];
    const totalSec = Math.max(1, (sess.studentTalkSec || 0) + (sess.teacherTalkSec || 0));
    const sophiaPct = (sess.studentTalkSec + sess.teacherTalkSec) > 0
      ? Math.round((sess.studentTalkSec / totalSec) * 100)
      : 75;
    const teacherPct = 100 - sophiaPct;

    const allMistakes = state.mistakeLog || [];
    const filtered = this.filterCat === 'ALL' ? allMistakes : allMistakes.filter((m) => m.category === this.filterCat);
    const quizItem = allMistakes.length ? allMistakes[this.quizIdx % allMistakes.length] : null;

    container.innerHTML = `
      <div class="page-shell">
        <!-- 1-on-1 Live Talk-Time Timer & Blueprint -->
        <section class="surface-card">
          <div class="section-header">
            <div>
              <div class="eyebrow">Thực hành trực tiếp 1-1 • Mục tiêu ≥75% Sophia nói</div>
              <h1 class="h1-title">Phòng Học Trực Tiếp: Sophia &amp; Thầy Mike</h1>
            </div>
            <button type="button" class="btn-outline btn-sm" onclick="SophiaStore.exportExcelReport()">
              <i data-lucide="file-spreadsheet"></i> Xuất Excel (.xlsx)
            </button>
          </div>

          <div style="margin-bottom:0.85rem;">
            <label class="field-label" for="cs-title">Buổi học Collins A2 đang dạy</label>
            <input type="text" id="cs-title" value="${this.escapeAttr(sess.sessionTitle)}" onchange="SophiaViews.coaching.updateField('sessionTitle', this.value)" />
          </div>

          <div class="drill-row" style="margin-bottom:0.85rem;">
            <div style="display:flex;justify-content:space-between;font-size:0.84rem;font-weight:700;">
              <span style="color:var(--emerald-hover);">Sophia nói: ${this.fmtTime(sess.studentTalkSec)} (${sophiaPct}%)</span>
              <span style="color:var(--primary);">Thầy Mike góp ý: ${this.fmtTime(sess.teacherTalkSec)} (${teacherPct}%)</span>
            </div>
            <div class="talk-ratio-bar">
              <div class="ratio-sophia" style="width:${sophiaPct}%;"></div>
              <div class="ratio-teacher" style="width:${teacherPct}%;"></div>
            </div>
            <div style="display:flex;gap:0.45rem;flex-wrap:wrap;margin-top:0.55rem;">
              <button type="button" class="${this.activeSpeaker === 'sophia' ? 'btn-emerald' : 'btn-outline'} btn-sm" onclick="SophiaViews.coaching.toggleTalk('sophia')">
                <i data-lucide="mic"></i> ${this.activeSpeaker === 'sophia' ? 'Đang tính giờ Sophia' : 'Lượt Sophia nói'}
              </button>
              <button type="button" class="${this.activeSpeaker === 'teacher' ? 'btn-primary' : 'btn-outline'} btn-sm" onclick="SophiaViews.coaching.toggleTalk('teacher')">
                <i data-lucide="message-square"></i> ${this.activeSpeaker === 'teacher' ? 'Đang tính giờ Thầy Mike' : 'Lượt Thầy Mike sửa lỗi'}
              </button>
              <button type="button" class="btn-outline btn-sm" onclick="SophiaViews.coaching.toggleTalk(null)">Tạm dừng</button>
            </div>
          </div>

          <div class="grid-2">
            <div>
              <label class="field-label" for="cs-notes">Nhận xét điểm mạnh / điểm cần cải thiện</label>
              <textarea id="cs-notes" style="min-height:105px;" onchange="SophiaViews.coaching.updateField('notes', this.value)">${this.escapeHtml(sess.notes)}</textarea>
            </div>
            <div>
              <label class="field-label" for="cs-next">Mục tiêu luyện tập trước buổi sau</label>
              <textarea id="cs-next" style="min-height:105px;" onchange="SophiaViews.coaching.updateField('nextFocus', this.value)">${this.escapeHtml(sess.nextFocus)}</textarea>
            </div>
          </div>

          <div style="display:flex;gap:0.5rem;margin-top:0.75rem;flex-wrap:wrap;">
            <button type="button" class="btn-primary" onclick="SophiaViews.coaching.copyReport()">
              <i data-lucide="copy"></i> Copy Tổng kết gửi Zalo/Messenger
            </button>
          </div>
        </section>

        <!-- Quick Error / Upgrade Logger + Recall Quiz -->
        <div class="grid-2">
          <section class="surface-card">
            <h2 class="h2-title" style="margin-bottom:0.65rem;">Ghi chú Lỗi &amp; Nâng cấp trực tiếp</h2>
            <div style="display:flex;flex-direction:column;gap:0.55rem;">
              <select id="err-cat">
                <option value="Word Choice / Bí từ">Word Choice / Bí từ</option>
                <option value="VN→EN Translation">VN→EN Translation (Dịch ngầm)</option>
                <option value="Sentence Order">Sentence Order (Cấu trúc câu)</option>
                <option value="Grammar">Grammar (Ngữ pháp)</option>
                <option value="Pronunciation">Pronunciation (Phát âm)</option>
              </select>
              <input type="text" id="err-said" placeholder="Câu Sophia đã nói..." />
              <input type="text" id="err-better" placeholder="Cách nói tự nhiên hơn (Collins Upgrade)..." />
              <input type="text" id="err-why" placeholder="Giải thích ngắn gọn..." />
              <button type="button" class="btn-emerald" onclick="SophiaViews.coaching.addMistake()">
                <i data-lucide="plus-circle"></i> Lưu vào Sổ Nâng Cấp (+10 XP)
              </button>
            </div>
          </section>

          <section class="surface-card">
            <div class="section-header" style="margin-bottom:0.55rem;">
              <h2 class="h2-title">Ôn lại chính lỗi của Sophia</h2>
              <button type="button" class="btn-outline btn-sm" onclick="SophiaViews.coaching.nextQuiz()">Câu khác</button>
            </div>
            ${quizItem ? `
              <div class="drill-row">
                <div style="font-size:0.74rem;font-weight:700;color:var(--primary);">${quizItem.category}</div>
                <div class="said-strike">❌ ${quizItem.said}</div>
                <button type="button" class="btn-primary btn-sm" style="margin-top:0.4rem;" onclick="SophiaViews.coaching.revealQuiz()">Hiện nâng cấp &amp; Nghe mẫu</button>
                ${this.quizRevealed ? `
                  <div class="better-box" style="margin-top:0.5rem;">✅ ${quizItem.better}</div>
                  <div style="font-size:0.8rem;color:var(--ink-secondary);margin-top:0.25rem;">${quizItem.why || ''}</div>
                ` : ''}
              </div>
            ` : '<p class="body-muted">Chưa có mục lỗi nào.</p>'}
          </section>
        </div>

        <!-- Mistake Log List -->
        <section class="surface-card">
          <div class="section-header" style="margin-bottom:0.6rem;">
            <h2 class="h2-title">Sổ Tay Nâng Cấp Diễn Đạt (${filtered.length})</h2>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:0.3rem;margin-bottom:0.75rem;">
            ${['ALL', 'Word Choice / Bí từ', 'VN→EN Translation', 'Sentence Order', 'Grammar', 'Pronunciation'].map((cat) => `
              <button type="button" class="step-pill ${this.filterCat === cat ? 'active' : ''}" onclick="SophiaViews.coaching.setCat('${cat}')">${cat === 'ALL' ? 'Tất cả' : cat}</button>
            `).join('')}
          </div>
          ${filtered.map((m) => `
            <div class="conv-block">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span style="font-size:0.74rem;font-weight:700;color:var(--primary);">${m.category} • ${m.date}</span>
                <div style="display:flex;gap:0.3rem;">
                  <button type="button" class="icon-btn" onclick="SophiaSpeech.speak('${this.escapeJs(m.better)}')"><i data-lucide="volume-2"></i></button>
                  <button type="button" class="icon-btn" onclick="SophiaViews.coaching.delMistake('${m.id}')"><i data-lucide="trash-2"></i></button>
                </div>
              </div>
              <div class="said-strike">❌ ${m.said}</div>
              <div class="better-box">✅ ${m.better}</div>
              ${m.why ? `<div style="font-size:0.8rem;color:var(--ink-secondary);margin-top:0.25rem;">${m.why}</div>` : ''}
            </div>
          `).join('')}
        </section>

        <!-- Lesson Structure Summary -->
        <section class="surface-card">
          <h2 class="h2-title" style="margin-bottom:0.55rem;">Cấu trúc chuẩn mỗi buổi 1-1 theo Collins A2</h2>
          <div class="grid-2">
            <div>
              <div class="field-label">15 phút tự chuẩn bị trước giờ học</div>
              ${bp.preClassSteps.map((s) => `<div class="drill-row" style="font-size:0.82rem;"><strong>${s.time}:</strong> ${s.task}</div>`).join('')}
            </div>
            <div>
              <div class="field-label">45 phút trực tiếp cùng Thầy Mike</div>
              ${bp.inClassSteps.map((s) => `<div class="drill-row" style="font-size:0.82rem;"><strong>${s.slot} (${s.ratio}):</strong> ${s.title}</div>`).join('')}
            </div>
          </div>
        </section>
      </div>
    `;
  },

  escapeJs(s) { return String(s || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'"); },
  escapeAttr(s) { return String(s || '').replace(/"/g, '&quot;'); },
  escapeHtml(s) { return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); },
  fmtTime(sec) { return `${String(Math.floor((sec || 0) / 60)).padStart(2, '0')}:${String((sec || 0) % 60).padStart(2, '0')}`; },

  toggleTalk(who) {
    clearInterval(this.talkTimer);
    if (this.activeSpeaker === who || who === null) {
      this.activeSpeaker = null;
      this.render(document.getElementById('main-content'));
      window.SophiaApp.refreshIcons();
      return;
    }
    this.activeSpeaker = who;
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
    this.talkTimer = setInterval(() => {
      const state = window.SophiaStore.state;
      const sess = state.coachingSessions[state.activeSessionIdx || 0];
      if (!sess) return;
      if (this.activeSpeaker === 'sophia') sess.studentTalkSec += 1;
      else sess.teacherTalkSec += 1;
      window.SophiaStore.save();
      if (window.SophiaStore.state.activeView === 'coaching') {
        const bar = document.querySelector('.talk-ratio-bar');
        if (bar) {
          const total = Math.max(1, sess.studentTalkSec + sess.teacherTalkSec);
          const sPct = Math.round((sess.studentTalkSec / total) * 100);
          bar.previousElementSibling.innerHTML = `<span style="color:var(--emerald-hover);">Sophia nói: ${this.fmtTime(sess.studentTalkSec)} (${sPct}%)</span><span style="color:var(--primary);">Thầy Mike góp ý: ${this.fmtTime(sess.teacherTalkSec)} (${100 - sPct}%)</span>`;
          bar.querySelector('.ratio-sophia').style.width = `${sPct}%`;
          bar.querySelector('.ratio-teacher').style.width = `${100 - sPct}%`;
        }
      }
    }, 1000);
  },

  updateField(f, v) {
    const sess = window.SophiaStore.state.coachingSessions[window.SophiaStore.state.activeSessionIdx || 0];
    if (sess) { sess[f] = v; window.SophiaStore.save(); }
  },

  addMistake() {
    const category = document.getElementById('err-cat')?.value;
    const said = document.getElementById('err-said')?.value;
    const better = document.getElementById('err-better')?.value;
    const why = document.getElementById('err-why')?.value;
    if (!window.SophiaStore.addMistake({ category, said, better, why })) {
      window.SophiaApp.showToast('Vui lòng điền đủ Câu đã nói & Cách nói tự nhiên hơn.');
      return;
    }
    window.SophiaApp.showToast('Đã lưu nâng cấp (+10 XP)!');
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  delMistake(id) {
    window.SophiaStore.deleteMistake(id);
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  setCat(c) {
    this.filterCat = c;
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  nextQuiz() { this.quizIdx += 1; this.quizRevealed = false; this.render(document.getElementById('main-content')); window.SophiaApp.refreshIcons(); },

  revealQuiz() {
    const list = window.SophiaStore.state.mistakeLog || [];
    const item = list[this.quizIdx % list.length];
    this.quizRevealed = true;
    if (item?.better) window.SophiaSpeech.speak(item.better);
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  copyReport() {
    const state = window.SophiaStore.state;
    const sess = state.coachingSessions[state.activeSessionIdx || 0];
    const total = Math.max(1, sess.studentTalkSec + sess.teacherTalkSec);
    const sPct = (sess.studentTalkSec + sess.teacherTalkSec) > 0 ? Math.round((sess.studentTalkSec / total) * 100) : 75;
    const errs = (state.mistakeLog || []).slice(0, 5).map((m, i) => `${i + 1}. "${m.said}" → "${m.better}" (${m.why || ''})`).join('\n');
    const txt = `📌 TỔNG KẾT BUỔI HỌC COLLINS SPEAKING A2\n📅 ${sess.sessionTitle} (${sess.date})\n🗣️ Tỉ lệ Sophia nói: ${sPct}%\n\n📝 Nhận xét:\n${sess.notes}\n\n✨ Câu đã nâng cấp:\n${errs}\n\n🎯 Trọng tâm buổi sau:\n${sess.nextFocus}`;
    navigator.clipboard?.writeText(txt).then(() => window.SophiaApp.showToast('Đã copy Tổng kết buổi học!')).catch(() => alert(txt));
  }
};
