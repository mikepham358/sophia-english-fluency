// js/ui_coaching.js
// View 7: Sửa lỗi Ngữ pháp/Từ vựng/Diễn đạt & Phòng Học Trực Tiếp 1-1 cùng Thầy Mike
// Gồm: Bộ đếm Tỉ lệ thời gian nói 1-1, Ghi chú nâng cấp trực tiếp, Quiz ôn lại lỗi cá nhân & Xuất báo cáo tổng kết

window.SophiaViews = window.SophiaViews || {};

window.SophiaViews.coaching = {
  filterCat: 'ALL',
  activeSpeaker: null, // 'sophia' | 'teacher' | null
  talkTimer: null,
  quizIdx: 0,
  quizRevealed: false,

  render(container) {
    const state = window.SophiaStore.state;
    const sess = state.coachingSessions[state.activeSessionIdx || 0] || state.coachingSessions[0];
    const totalSec = Math.max(1, (sess.studentTalkSec || 0) + (sess.teacherTalkSec || 0));
    const sophiaPct = (sess.studentTalkSec + sess.teacherTalkSec) > 0
      ? Math.round((sess.studentTalkSec / totalSec) * 100)
      : 75;
    const teacherPct = 100 - sophiaPct;

    const allMistakes = state.mistakeLog || [];
    const filteredMistakes = this.filterCat === 'ALL'
      ? allMistakes
      : allMistakes.filter((m) => m.category === this.filterCat);

    const quizItem = allMistakes.length ? allMistakes[this.quizIdx % allMistakes.length] : null;

    container.innerHTML = `
      <!-- TOP: 1-on-1 Live Lesson Timer + Quick Upgrade Form -->
      <div class="grid-2" style="margin-bottom:1.25rem;align-items:start;">
        <!-- Live 1-on-1 Session Panel -->
        <section class="card">
          <div class="card-header">
            <div>
              <span class="badge-teal">Chế độ Buổi học 1-1 Trực tiếp</span>
              <h2 class="card-title" style="margin-top:0.3rem;">1. Quản Lý Thời Gian Thực Hành Nói (Mục tiêu ≥75% Sophia nói)</h2>
              <p class="card-desc">Bấm chuyển lượt trong suốt buổi học để đảm bảo thời gian giao tiếp trực tiếp tối đa cho Sophia</p>
            </div>
          </div>

          <div style="margin-bottom:0.85rem;">
            <label class="tiny-label" for="cs-title">Tên buổi học hiện tại</label>
            <input type="text" id="cs-title" value="${this.escapeAttr(sess.sessionTitle)}" onchange="SophiaViews.coaching.updateSessionField('sessionTitle', this.value)" />
          </div>

          <div style="padding:0.85rem;border-radius:12px;background:var(--bg-subtle);margin-bottom:0.85rem;">
            <div style="display:flex;justify-content:space-between;font-size:0.84rem;font-weight:700;">
              <span style="color:var(--teal-dark);">Sophia nói: ${this.fmtTime(sess.studentTalkSec)} (${sophiaPct}%)</span>
              <span style="color:var(--indigo);">Thầy Mike góp ý: ${this.fmtTime(sess.teacherTalkSec)} (${teacherPct}%)</span>
            </div>
            <div class="talk-ratio-bar">
              <div class="ratio-sophia" style="width:${sophiaPct}%;"></div>
              <div class="ratio-teacher" style="width:${teacherPct}%;"></div>
            </div>
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.65rem;">
              <button type="button" class="${this.activeSpeaker === 'sophia' ? 'btn-teal' : 'btn-outline'}" onclick="SophiaViews.coaching.toggleTalk('sophia')">
                <i data-lucide="mic"></i> ${this.activeSpeaker === 'sophia' ? 'Đang tính giờ Sophia...' : 'Lượt Sophia nói'}
              </button>
              <button type="button" class="${this.activeSpeaker === 'teacher' ? 'btn-indigo' : 'btn-outline'}" onclick="SophiaViews.coaching.toggleTalk('teacher')">
                <i data-lucide="message-square"></i> ${this.activeSpeaker === 'teacher' ? 'Đang tính giờ Thầy Mike...' : 'Lượt Thầy Mike nhận xét'}
              </button>
              <button type="button" class="btn-ghost-sm" onclick="SophiaViews.coaching.toggleTalk(null)">Tạm dừng</button>
            </div>
          </div>

          <div class="grid-2" style="gap:0.75rem;">
            <div>
              <label class="tiny-label" for="cs-notes">Nhận xét điểm mạnh / điểm cần cải thiện</label>
              <textarea id="cs-notes" style="min-height:108px;" onchange="SophiaViews.coaching.updateSessionField('notes', this.value)">${this.escapeHtml(sess.notes)}</textarea>
            </div>
            <div>
              <label class="tiny-label" for="cs-next">Mục tiêu luyện tập buổi kế tiếp</label>
              <textarea id="cs-next" style="min-height:108px;" onchange="SophiaViews.coaching.updateSessionField('nextFocus', this.value)">${this.escapeHtml(sess.nextFocus)}</textarea>
            </div>
          </div>

          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.85rem;">
            <button type="button" class="btn-primary" onclick="SophiaViews.coaching.copySessionReport()">
              <i data-lucide="copy"></i> Copy Tổng kết gửi Zalo/Messenger
            </button>
            <button type="button" class="btn-outline" onclick="SophiaStore.exportExcelReport()">
              <i data-lucide="file-spreadsheet"></i> Xuất Excel (.xlsx)
            </button>
            <button type="button" class="btn-ghost-sm" onclick="SophiaStore.exportBackupJSON()">
              <i data-lucide="download"></i> Sao lưu JSON
            </button>
          </div>
        </section>

        <!-- Quick Live Error & Upgrade Pad -->
        <section class="card">
          <div class="card-header">
            <div>
              <span class="badge-coral">Ghi chú ngay trong lúc nói</span>
              <h2 class="card-title" style="margin-top:0.3rem;">2. Thêm Câu Cần Sửa / Nâng Cấp Diễn Đạt</h2>
              <p class="card-desc">Ghi nhanh câu Sophia vừa nói và cách diễn đạt tự nhiên hơn để ôn lại bằng Quiz</p>
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:0.65rem;">
            <div>
              <label class="tiny-label" for="err-cat">Phân loại lỗi / nâng cấp</label>
              <select id="err-cat">
                <option value="Word Choice / Bí từ">Word Choice / Bí từ</option>
                <option value="VN→EN Translation">VN→EN Translation (Dịch ngầm)</option>
                <option value="Sentence Order">Sentence Order (Sắp xếp câu)</option>
                <option value="Grammar">Grammar (Ngữ pháp / Thì / Giới từ)</option>
                <option value="Pronunciation">Pronunciation (Phát âm / Nối âm)</option>
              </select>
            </div>
            <div>
              <label class="tiny-label" for="err-said">Câu Sophia đã nói (hoặc cụm bị bí)</label>
              <input type="text" id="err-said" placeholder="VD: Because I tired, so I no go out." />
            </div>
            <div>
              <label class="tiny-label" for="err-better">Cách nói tự nhiên hơn (Native Upgrade)</label>
              <input type="text" id="err-better" placeholder="VD: Since I was wiped out, I ended up staying in." />
            </div>
            <div>
              <label class="tiny-label" for="err-why">Giải thích ngắn gọn</label>
              <input type="text" id="err-why" placeholder="VD: Bỏ 'because...so', dùng 'wiped out' và 'ended up + V-ing'." />
            </div>
            <button type="button" class="btn-teal" onclick="SophiaViews.coaching.addMistakeFromForm()">
              <i data-lucide="plus-circle"></i> Lưu vào Sổ Nâng Cấp (+10 XP)
            </button>
          </div>
        </section>
      </div>

      <!-- BOTTOM: Personal Mistake Recall Quiz + Full Mistake Log -->
      <div class="grid-2" style="align-items:start;">
        <!-- Recall Quiz from Sophia's Own Mistakes -->
        <section class="card" style="border-top:4px solid var(--amber);">
          <div class="card-header">
            <div>
              <span class="badge-amber">Ôn tập chủ động</span>
              <h3 class="card-title" style="margin-top:0.3rem;">3. Thử Thách Nâng Cấp Chính Câu Của Bạn</h3>
              <p class="card-desc">Nhìn câu cũ → Tự nói to câu nâng cấp trước khi bấm xem đáp án!</p>
            </div>
            <button type="button" class="btn-outline" onclick="SophiaViews.coaching.nextQuiz()">Câu khác</button>
          </div>

          ${quizItem ? `
            <div style="padding:0.9rem;border-radius:11px;background:var(--bg-subtle);">
              <span class="badge-coral">${quizItem.category}</span>
              <div class="said-strike" style="margin-top:0.55rem;">❌ Câu cũ: “${quizItem.said}”</div>
              <div style="display:flex;gap:0.5rem;margin-top:0.65rem;flex-wrap:wrap;">
                <button type="button" class="btn-primary" onclick="SophiaViews.coaching.revealQuiz()">
                  <i data-lucide="eye"></i> Hiện cách nói tự nhiên &amp; Nghe mẫu
                </button>
              </div>
              ${this.quizRevealed ? `
                <div class="better-box" style="margin-top:0.7rem;">✅ Nâng cấp: “${quizItem.better}”</div>
                <div style="font-size:0.82rem;color:var(--text-muted);margin-top:0.35rem;">💡 ${quizItem.why || 'Đọc to lại 2 lần để tạo phản xạ miệng!'}</div>
              ` : ''}
            </div>
          ` : '<p style="font-size:0.86rem;color:var(--text-muted);">Chưa có dữ liệu lỗi nào để ôn tập.</p>'}
        </section>

        <!-- Full Filterable Mistake Log -->
        <section class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">4. Sổ Tay Nâng Cấp Diễn Đạt (${filteredMistakes.length} mục)</h3>
              <p class="card-desc">Mỗi lỗi sai là một bước nâng cấp câu nói tự nhiên hơn</p>
            </div>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:0.25rem;margin-bottom:0.8rem;">
            ${['ALL', 'Word Choice / Bí từ', 'VN→EN Translation', 'Sentence Order', 'Grammar', 'Pronunciation'].map((cat) => `
              <button type="button" class="topic-chip ${this.filterCat === cat ? 'active' : ''}" style="font-size:0.75rem;padding:0.32rem 0.65rem;" onclick="SophiaViews.coaching.setCat('${cat}')">
                ${cat === 'ALL' ? 'Tất cả' : cat}
              </button>
            `).join('')}
          </div>

          <div style="max-height:420px;overflow-y:auto;padding-right:0.25rem;">
            ${filteredMistakes.map((m) => `
              <article class="mistake-card">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;">
                  <span class="badge-indigo">${m.category} • ${m.date}</span>
                  <div style="display:flex;gap:0.35rem;">
                    <button type="button" class="btn-ghost-sm" style="padding:0.22rem 0.48rem;" onclick="SophiaSpeech.speak('${this.escapeJs(m.better)}')" title="Nghe câu chuẩn">
                      <i data-lucide="volume-2"></i>
                    </button>
                    <button type="button" class="btn-ghost-sm" style="padding:0.22rem 0.48rem;" onclick="SophiaViews.coaching.deleteMistake('${m.id}')" title="Xóa">
                      <i data-lucide="trash-2"></i>
                    </button>
                  </div>
                </div>
                <div class="said-strike">❌ ${m.said}</div>
                <div class="better-box">✅ ${m.better}</div>
                ${m.why ? `<div style="font-size:0.8rem;color:var(--text-muted);margin-top:0.3rem;">💡 ${m.why}</div>` : ''}
              </article>
            `).join('')}
          </div>
        </section>
      </div>
    `;
  },

  escapeJs(s) {
    return String(s || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  },

  escapeAttr(s) {
    return String(s || '').replace(/"/g, '&quot;');
  },

  escapeHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  },

  fmtTime(sec) {
    const m = String(Math.floor((sec || 0) / 60)).padStart(2, '0');
    const s = String((sec || 0) % 60).padStart(2, '0');
    return `${m}:${s}`;
  },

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
      else if (this.activeSpeaker === 'teacher') sess.teacherTalkSec += 1;
      window.SophiaStore.save();
      if (window.SophiaStore.state.activeView === 'coaching') {
        const barWrap = document.querySelector('.talk-ratio-bar');
        if (barWrap) {
          const total = Math.max(1, sess.studentTalkSec + sess.teacherTalkSec);
          const sPct = Math.round((sess.studentTalkSec / total) * 100);
          const tPct = 100 - sPct;
          barWrap.previousElementSibling.innerHTML = `
            <span style="color:var(--teal-dark);">Sophia nói: ${this.fmtTime(sess.studentTalkSec)} (${sPct}%)</span>
            <span style="color:var(--indigo);">Thầy Mike góp ý: ${this.fmtTime(sess.teacherTalkSec)} (${tPct}%)</span>
          `;
          barWrap.querySelector('.ratio-sophia').style.width = `${sPct}%`;
          barWrap.querySelector('.ratio-teacher').style.width = `${tPct}%`;
        }
      }
    }, 1000);
  },

  updateSessionField(field, val) {
    const state = window.SophiaStore.state;
    const sess = state.coachingSessions[state.activeSessionIdx || 0];
    if (sess) {
      sess[field] = val;
      window.SophiaStore.save();
    }
  },

  addMistakeFromForm() {
    const category = document.getElementById('err-cat')?.value;
    const said = document.getElementById('err-said')?.value;
    const better = document.getElementById('err-better')?.value;
    const why = document.getElementById('err-why')?.value;

    const entry = window.SophiaStore.addMistake({ category, said, better, why });
    if (!entry) {
      window.SophiaApp.showToast('Vui lòng điền đủ "Câu đã nói" và "Cách nói tự nhiên hơn".');
      return;
    }
    window.SophiaApp.showToast('Đã lưu vào Sổ Nâng Cấp (+10 XP)!');
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  deleteMistake(id) {
    window.SophiaStore.deleteMistake(id);
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  setCat(cat) {
    this.filterCat = cat;
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  nextQuiz() {
    this.quizIdx += 1;
    this.quizRevealed = false;
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  revealQuiz() {
    const list = window.SophiaStore.state.mistakeLog || [];
    const item = list[this.quizIdx % list.length];
    this.quizRevealed = true;
    if (item?.better) window.SophiaSpeech.speak(item.better);
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  copySessionReport() {
    const state = window.SophiaStore.state;
    const sess = state.coachingSessions[state.activeSessionIdx || 0];
    const total = Math.max(1, sess.studentTalkSec + sess.teacherTalkSec);
    const sPct = (sess.studentTalkSec + sess.teacherTalkSec) > 0
      ? Math.round((sess.studentTalkSec / total) * 100)
      : 75;
    const topErrs = (state.mistakeLog || []).slice(0, 5)
      .map((m, i) => `${i + 1}. [${m.category}] "${m.said}"\n   → Nâng cấp: "${m.better}" (${m.why || ''})`)
      .join('\n');

    const report = `📌 TỔNG KẾT BUỔI HỌC 1-1 — SOPHIA & THẦY MIKE\n📅 ${sess.sessionTitle} (${sess.date})\n🗣️ Tỉ lệ Sophia thực hành nói trực tiếp: ${sPct}% (${this.fmtTime(sess.studentTalkSec)})\n\n📝 Nhận xét buổi học:\n${sess.notes}\n\n✨ Các câu đã nâng cấp hôm nay:\n${topErrs}\n\n🎯 Trọng tâm buổi tới:\n${sess.nextFocus}`;
    navigator.clipboard?.writeText(report).then(() => {
      window.SophiaApp.showToast('Đã copy Tổng kết buổi học để gửi Sophia!');
    }).catch(() => alert(report));
  }
};
