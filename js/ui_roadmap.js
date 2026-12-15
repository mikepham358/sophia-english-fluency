// js/ui_roadmap.js
// View 1: Lộ trình 8 Tuần (16 Buổi), Biểu đồ Radar 5 kỹ năng (Chart.js), Khung buổi học 1-1 & Phản hồi định hướng

window.SophiaViews = window.SophiaViews || {};

window.SophiaViews.roadmap = {
  radarChart: null,

  render(container) {
    const profile = window.SOPHIA_DATA.learnerProfile;
    const phases = window.SOPHIA_DATA.roadmapPhases;
    const state = window.SophiaStore.state;
    const completedCount = state.completedSessions.length;

    container.innerHTML = `
      <section class="hero-banner">
        <div>
          <span class="badge-amber">Lộ trình cá nhân hóa cho ${profile.studentName}</span>
          <h2>Từ "hiểu nhiều" đến "nói tự nhiên, phản xạ nhanh không cần dịch"</h2>
          <p>${profile.currentProfile}</p>
          <div class="hero-quick-actions">
            <button type="button" class="btn-primary" onclick="SophiaApp.navigate('shadowing')">
              <i data-lucide="headphones"></i> Bắt đầu Shadowing Nhịp điệu
            </button>
            <button type="button" class="btn-teal" onclick="SophiaApp.navigate('reflex')">
              <i data-lucide="zap"></i> Thử Phản xạ 3 giây
            </button>
            <button type="button" class="btn-outline" style="color:#18202C;" onclick="SophiaApp.navigate('coaching')">
              <i data-lucide="clipboard-check"></i> Phòng học 1-1 cùng Thầy Mike
            </button>
          </div>
        </div>
        <div class="radar-box">
          <div style="font-size:0.8rem;font-weight:800;color:#18202C;margin-bottom:0.25rem;">
            Hồ sơ Năng lực Giao tiếp (5 Trụ cột)
          </div>
          <div style="width:100%;max-width:260px;height:200px;">
            <canvas id="sophia-radar-canvas"></canvas>
          </div>
        </div>
      </section>

      <!-- Bottlenecks + Session Blueprint -->
      <section class="grid-2" style="margin-bottom:1.25rem;">
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">1. Vì sao Sophia hay "bí từ" dù nghe đọc hiểu tốt?</h3>
              <p class="card-desc">4 điểm nghẽn cốt lõi chương trình sẽ giải quyết dứt điểm</p>
            </div>
            <span class="badge-coral">Chẩn đoán</span>
          </div>
          <ul style="padding-left:1.2rem;font-size:0.88rem;color:var(--text-muted);display:flex;flex-direction:column;gap:0.45rem;">
            ${profile.coreBottlenecks.map((b) => `<li><strong>${b}</strong></li>`).join('')}
          </ul>

          <div style="margin-top:1rem;padding:0.85rem;border-radius:11px;background:var(--teal-soft);font-size:0.85rem;color:var(--teal-dark);">
            <strong>Nguyên tắc vàng của lộ trình:</strong> Không học từ đơn lẻ rời rạc — luôn nạp <strong>Shadowing (Ngữ điệu) → Cụm từ (Chunks) → Khung câu (Frames) → Kể chuyện &amp; Phản xạ trực tiếp</strong>.
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">2. Cấu trúc mỗi buổi học (Tối đa hóa thời gian nói 1-1)</h3>
              <p class="card-desc">15 phút tự khởi động trước buổi + 45 phút thực chiến 75–80% thời gian Sophia nói</p>
            </div>
            <span class="badge-teal">${completedCount}/16 buổi</span>
          </div>

          <div class="tiny-label">Chuẩn bị 15 phút trước giờ học (Checklist hôm nay)</div>
          <div style="display:flex;flex-direction:column;gap:0.4rem;margin-bottom:0.85rem;">
            ${profile.lessonBlueprint.preClassSteps.map((step, i) => {
              const key = `pre-${i}`;
              const checked = !!state.preClassChecks[key];
              return `
                <label style="display:flex;align-items:flex-start;gap:0.55rem;padding:0.5rem 0.65rem;border-radius:9px;background:var(--bg-subtle);cursor:pointer;font-size:0.84rem;">
                  <input type="checkbox" ${checked ? 'checked' : ''} onchange="SophiaViews.roadmap.togglePre('${key}')" style="margin-top:3px;" />
                  <span><strong>${step.time}:</strong> ${step.task}</span>
                  <button type="button" class="btn-ghost-sm" style="margin-left:auto;padding:0.2rem 0.5rem;font-size:0.74rem;" onclick="SophiaApp.navigate('${step.module}')">Mở</button>
                </label>
              `;
            }).join('')}
          </div>

          <div class="tiny-label">45 Phút Thực hành Trực tiếp cùng Thầy Mike</div>
          ${profile.lessonBlueprint.inClassSteps.map((s) => `
            <div class="blueprint-step">
              <div style="display:flex;justify-content:space-between;font-size:0.82rem;font-weight:700;">
                <span>${s.slot} • ${s.title}</span>
                <span class="badge-indigo">${s.ratio}</span>
              </div>
              <div style="font-size:0.8rem;color:var(--text-muted);margin-top:0.2rem;">${s.desc}</div>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- 8-Week Roadmap -->
      <section class="card" style="margin-bottom:1.25rem;">
        <div class="card-header">
          <div>
            <h3 class="card-title">3. Lộ trình 8 Tuần Bài Bản (16 Buổi Tương Tác)</h3>
            <p class="card-desc">Đánh dấu từng buổi đã hoàn thành hoặc bấm vào bài Shadowing / Cụm từ tương ứng để luyện ngay</p>
          </div>
          <button type="button" class="btn-outline" onclick="SophiaViews.roadmap.copyCoachReply()">
            <i data-lucide="copy"></i> Copy tin nhắn phản hồi gửi Sophia
          </button>
        </div>

        ${phases.map((phase) => `
          <div class="card phase-card" style="border-left-color:${phase.color};">
            <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.45rem;">
              <div>
                <span class="badge-amber">${phase.weeks}</span>
                <h4 style="font-size:1rem;font-weight:800;margin-top:0.35rem;">${phase.title}</h4>
              </div>
              <div style="font-size:0.8rem;color:var(--text-muted);max-width:340px;">
                <strong>Đầu ra:</strong> ${phase.targetOutcome}
              </div>
            </div>
            <p style="font-size:0.83rem;color:var(--text-muted);margin-bottom:0.65rem;">
              <strong>Trọng tâm:</strong> ${phase.focus}
            </p>

            <div>
              ${phase.sessions.map((sess) => {
                const isDone = state.completedSessions.includes(sess.id);
                return `
                  <div class="session-item ${isDone ? 'done' : ''}">
                    <div style="flex:1;">
                      <label style="display:flex;align-items:center;gap:0.55rem;cursor:pointer;font-weight:700;font-size:0.9rem;">
                        <input type="checkbox" ${isDone ? 'checked' : ''} onchange="SophiaViews.roadmap.toggleSession('${sess.id}')" />
                        <span>${sess.title}</span>
                      </label>
                      <ul class="session-goals">
                        ${sess.goals.map((g) => `<li>${g}</li>`).join('')}
                      </ul>
                    </div>
                    <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
                      <button type="button" class="btn-ghost-sm" onclick="SophiaApp.openShadowing('${sess.shadowingId}')">
                        <i data-lucide="headphones"></i> Shadowing
                      </button>
                      <button type="button" class="btn-ghost-sm" onclick="SophiaApp.openTopic('${sess.topicId}')">
                        <i data-lucide="layers"></i> Chunks
                      </button>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `).join('')}
      </section>
    `;

    this.renderRadar();
  },

  renderRadar() {
    const canvas = document.getElementById('sophia-radar-canvas');
    if (!canvas || typeof Chart === 'undefined') return;
    if (this.radarChart) {
      this.radarChart.destroy();
    }
    const scores = window.SophiaStore.getRadarScores();
    this.radarChart = new Chart(canvas, {
      type: 'radar',
      data: {
        labels: ['Shadowing', 'Cụm từ', 'Cấu trúc', 'Speaking', 'Phản xạ'],
        datasets: [
          {
            label: 'Mức hiện tại (%)',
            data: scores,
            backgroundColor: 'rgba(217, 93, 57, 0.2)',
            borderColor: '#D95D39',
            pointBackgroundColor: '#0F766E',
            borderWidth: 2
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          r: {
            min: 0,
            max: 100,
            ticks: { display: false, stepSize: 25 },
            pointLabels: { font: { size: 11, weight: '700' }, color: '#18202C' }
          }
        }
      }
    });
  },

  togglePre(key) {
    window.SophiaStore.togglePreClassCheck(key);
    window.SophiaApp.showToast('Đã cập nhật checklist chuẩn bị trước buổi học (+5 XP)!');
  },

  toggleSession(sessionId) {
    window.SophiaStore.toggleSessionDone(sessionId);
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
    window.SophiaApp.showToast('Đã cập nhật tiến độ lộ trình!');
  },

  copyCoachReply() {
    const text = `Chào Sophia, anh rất vui khi đọc chia sẻ của em! Nhận xét của em về bản thân rất chuẩn: em đang có nền tảng nghe/đọc hiểu tốt, nên nút thắt không nằm ở việc "thiếu kiến thức", mà ở thói quen dịch Việt–Anh và thiếu sẵn các cụm từ (chunks) để bật ra ngay khi nói.\n\nAnh đã thiết kế riêng cho mình một Lộ trình 8 tuần (16 buổi) kèm ứng dụng thực hành tương tác để kết hợp Shadowing theo cụm nhịp với 5 trụ cột em mong muốn:\n1. Cụm từ & collocations giao tiếp theo chủ đề thực tế (thay vì học từ đơn lẻ).\n2. Khung câu phản xạ AREA & ghép mệnh đề để hết rối thứ tự câu.\n3. Kể chuyện (4 nhịp) & trình bày quan điểm cá nhân (PREP) bằng sơ đồ ý tiếng Anh.\n4. Luyện phản xạ tình huống ngẫu nhiên 3 giây & hội thoại có tình huống bất ngờ.\n5. Sửa lỗi trực tiếp ngay trong lúc nói và lưu thành Sổ Nâng Cấp Diễn Đạt riêng của em.\n\nĐặc biệt, trong mỗi buổi học 1-1: em chỉ cần chuẩn bị 15 phút trên app trước giờ học để 45 phút trên lớp chúng ta dành tối đa (75–80%) cho em thực hành nói trực tiếp với anh và nhận xét nâng cấp ngay tại chỗ nhé!`;
    navigator.clipboard?.writeText(text).then(() => {
      window.SophiaApp.showToast('Đã copy tin nhắn phản hồi định hướng gửi Sophia!');
    }).catch(() => {
      alert(text);
    });
  }
};
