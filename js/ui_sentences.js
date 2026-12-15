// js/ui_sentences.js
// View 4: Luyện đặt câu, Xây dựng cấu trúc câu, Thang mở rộng ý tưởng & Kiểm tra ngữ pháp LanguageTool + VN-L1 Guard

window.SophiaViews = window.SophiaViews || {};

window.SophiaViews.sentences = {
  puzzleIdx: 0,
  slotValues: [null, null, null, null],
  shuffledBricks: [],
  puzzleFeedback: null,
  ladderIdx: 0,
  checkInput: 'Because I very like speaking English, so I discuss about new topics with Mike every day.',
  checkResult: null,
  checkLoading: false,
  voiceListening: false,

  initPuzzle(idx) {
    const puzzles = window.SOPHIA_DATA.clausePuzzles;
    this.puzzleIdx = idx % puzzles.length;
    const p = puzzles[this.puzzleIdx];
    this.slotValues = [null, null, null, null];
    this.puzzleFeedback = null;
    const all = [
      ...p.slots.map((s) => s.answer),
      ...(p.distractors || [])
    ];
    // Deterministic-friendly shuffle
    this.shuffledBricks = all
      .map((val, i) => ({ val, sort: Math.random() + i * 0.01 }))
      .sort((a, b) => a.sort - b.sort)
      .map((x) => x.val);
  },

  render(container) {
    const puzzles = window.SOPHIA_DATA.clausePuzzles;
    if (!this.shuffledBricks.length) this.initPuzzle(this.puzzleIdx);
    const puzzle = puzzles[this.puzzleIdx];
    const blueprints = window.SOPHIA_DATA.sentenceBlueprints;
    const ladders = window.SOPHIA_DATA.ideaLadders;
    const ladder = ladders[this.ladderIdx];
    const solvedIds = window.SophiaStore.state.solvedPuzzles;

    container.innerHTML = `
      <!-- 1. Clause Brick Builder + Live Grammar Checker -->
      <div class="grid-2" style="margin-bottom:1.25rem;">
        <section class="card">
          <div class="card-header">
            <div>
              <span class="badge-indigo">Bài ${this.puzzleIdx + 1}/${puzzles.length} • ${solvedIds.length} đã xong</span>
              <h2 class="card-title" style="margin-top:0.3rem;">1. Ghép Khối Mệnh Đề (Bỏ thói quen sắp xếp ngược)</h2>
              <p class="card-desc">Chọn các mảnh phù hợp lắp vào đúng 4 ô cấu trúc — tránh các mảnh "bẫy dịch Việt-Anh"!</p>
            </div>
            <button type="button" class="btn-outline" onclick="SophiaViews.sentences.nextPuzzle()">
              Câu khác <i data-lucide="arrow-right"></i>
            </button>
          </div>

          <div style="padding:0.75rem 0.9rem;border-radius:10px;background:var(--amber-soft);color:#92400E;font-weight:700;font-size:0.88rem;">
            🇻🇳 Ý muốn diễn đạt: “${puzzle.viIntent}”
          </div>

          <!-- 4 Target Slots -->
          <div class="slot-dropzone">
            ${puzzle.slots.map((slot, i) => {
              const filled = this.slotValues[i];
              return `
                <div class="slot-box ${filled ? 'filled' : ''}" onclick="SophiaViews.sentences.clearSlot(${i})" title="Bấm để bỏ mảnh này">
                  <span class="tiny-label" style="margin:0;">${i + 1}. ${slot.label}</span>
                  <div style="font-weight:700;font-size:0.86rem;margin-top:0.35rem;color:${filled ? 'var(--indigo)' : 'var(--text-soft)'};">
                    ${filled || 'Bấm chọn mảnh ↓'}
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <!-- Available Bricks -->
          <div class="tiny-label">Kho mảnh ghép (có chứa bẫy dịch):</div>
          <div class="brick-pool">
            ${this.shuffledBricks.map((b, i) => {
              const isUsed = this.slotValues.includes(b);
              return `
                <button type="button" class="clause-brick ${isUsed ? 'used' : ''}" onclick="SophiaViews.sentences.pickBrick(${i})">${b}</button>
              `;
            }).join('')}
          </div>

          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.75rem;">
            <button type="button" class="btn-indigo" onclick="SophiaViews.sentences.checkPuzzle()">
              <i data-lucide="check"></i> Kiểm tra cấu trúc
            </button>
            <button type="button" class="btn-outline" onclick="SophiaViews.sentences.resetPuzzle()">Làm lại</button>
            <button type="button" class="btn-ghost-sm" onclick="SophiaSpeech.speak('${this.escapeJs(puzzle.target)}')">
              <i data-lucide="volume-2"></i> Nghe đáp án mẫu
            </button>
          </div>

          ${this.puzzleFeedback ? `
            <div style="margin-top:0.85rem;padding:0.8rem;border-radius:10px;background:${this.puzzleFeedback.ok ? 'var(--teal-soft)' : 'var(--danger-soft)'};color:${this.puzzleFeedback.ok ? 'var(--teal-dark)' : 'var(--danger)'};font-size:0.85rem;">
              <strong>${this.puzzleFeedback.title}</strong>
              <p style="margin-top:0.25rem;">${this.puzzleFeedback.detail}</p>
            </div>
          ` : ''}
        </section>

        <!-- Live Grammar & Naturalness Checker -->
        <section class="card">
          <div class="card-header">
            <div>
              <span class="badge-coral">LanguageTool Open API + Bộ lọc Việt→Anh</span>
              <h2 class="card-title" style="margin-top:0.3rem;">2. Tự Đặt Câu &amp; Sửa Lỗi Diễn Đạt</h2>
              <p class="card-desc">Gõ hoặc bấm Mic nói 1–2 câu của bạn để kiểm tra ngữ pháp và lỗi dịch ngầm ngay lập tức</p>
            </div>
          </div>

          <textarea id="sentence-check-textarea" placeholder="Nhập hoặc nói một câu tiếng Anh của bạn...">${this.escapeHtml(this.checkInput)}</textarea>

          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.65rem;">
            <button type="button" class="btn-primary" onclick="SophiaViews.sentences.runGrammarCheck()">
              <i data-lucide="wand-2"></i> Phân tích lỗi &amp; Nâng cấp
            </button>
            <button type="button" class="btn-outline" id="btn-sent-mic" onclick="SophiaViews.sentences.dictateSentence()">
              <i data-lucide="mic"></i> ${this.voiceListening ? 'Đang nghe... (Bấm dừng)' : 'Nói bằng Micro'}
            </button>
            <button type="button" class="btn-ghost-sm" onclick="SophiaViews.sentences.speakChecked()">
              <i data-lucide="volume-2"></i> Đọc to câu này
            </button>
          </div>

          <div id="sentence-check-output" style="margin-top:0.9rem;">
            ${this.renderCheckOutput()}
          </div>
        </section>
      </div>

      <!-- 3. Blueprints & 4. 3-Step Idea Expansion Ladders -->
      <div class="grid-2">
        <section class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">3. 5 Khung Cấu Trúc Phản Xạ Cốt Lõi</h3>
              <p class="card-desc">Giúp nối ý nhanh mà không phải suy nghĩ ngữ pháp từng chữ</p>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:0.7rem;">
            ${blueprints.map((bp) => `
              <div style="padding:0.85rem;border-radius:11px;background:var(--bg-subtle);border-left:4px solid var(--indigo);">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
                  <strong style="font-size:0.9rem;">${bp.name}</strong>
                  <span class="badge-indigo">${bp.badge}</span>
                </div>
                <div style="font-family:var(--font-mono);font-size:0.78rem;color:var(--indigo);margin-top:0.35rem;">${bp.formula}</div>
                <div style="font-size:0.84rem;margin-top:0.4rem;display:flex;gap:0.4rem;align-items:flex-start;">
                  <button type="button" onclick="SophiaSpeech.speak('${this.escapeJs(bp.example)}')" title="Nghe mẫu">🔊</button>
                  <span><em>“${bp.example}”</em></span>
                </div>
                <div style="font-size:0.78rem;color:var(--text-muted);margin-top:0.3rem;">💡 ${bp.viTip}</div>
              </div>
            `).join('')}
          </div>
        </section>

        <section class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">4. Thang Nâng Cấp Ý Tưởng (A2 → B1 → B2)</h3>
              <p class="card-desc">Nhìn cách một ý nghĩ giản đơn được nâng cấp thành câu tự nhiên</p>
            </div>
            <div style="display:flex;gap:0.3rem;">
              ${ladders.map((_, idx) => `
                <button type="button" class="btn-outline ${idx === this.ladderIdx ? 'active' : ''}" style="padding:0.3rem 0.6rem;font-size:0.78rem;" onclick="SophiaViews.sentences.selectLadder(${idx})">#${idx + 1}</button>
              `).join('')}
            </div>
          </div>

          <div style="padding:0.7rem 0.85rem;border-radius:10px;background:var(--bg-subtle);margin-bottom:0.75rem;">
            <span class="badge-amber">${ladder.topic}</span>
            <div style="font-weight:700;font-size:0.88rem;margin-top:0.35rem;">🇻🇳 Ý trong đầu: “${ladder.vnThought}”</div>
          </div>

          <div class="ladder-step l1">
            <div style="font-size:0.76rem;font-weight:800;color:var(--danger);">${ladder.level1.tag}</div>
            <div style="font-size:0.9rem;margin:0.25rem 0;">“${ladder.level1.text}”</div>
            <ul style="padding-left:1.1rem;font-size:0.78rem;color:#7F1D1D;">
              ${ladder.level1.issues.map((i) => `<li>${i}</li>`).join('')}
            </ul>
          </div>

          <div class="ladder-step l2">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:0.76rem;font-weight:800;color:#15803D;">${ladder.level2.tag}</span>
              <button type="button" class="btn-ghost-sm" style="padding:0.2rem 0.5rem;font-size:0.74rem;" onclick="SophiaSpeech.speak('${this.escapeJs(ladder.level2.text)}')">🔊 Nghe</button>
            </div>
            <div style="font-size:0.9rem;margin:0.25rem 0;">“${ladder.level2.text}”</div>
            <div style="font-size:0.78rem;color:#166534;">✓ ${ladder.level2.gains.join(' • ')}</div>
          </div>

          <div class="ladder-step l3">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:0.76rem;font-weight:800;color:var(--teal-dark);">${ladder.level3.tag}</span>
              <button type="button" class="btn-teal" style="padding:0.22rem 0.55rem;font-size:0.74rem;" onclick="SophiaSpeech.speak('${this.escapeJs(ladder.level3.text)}')">🔊 Nghe mẫu B2</button>
            </div>
            <div style="font-size:0.94rem;font-weight:700;margin:0.3rem 0;">“${ladder.level3.text}”</div>
            <div style="display:flex;flex-wrap:wrap;gap:0.3rem;">
              ${ladder.level3.chunksUsed.map((ch) => `<span class="badge-teal">${ch}</span>`).join('')}
            </div>
          </div>
        </section>
      </div>
    `;
  },

  renderCheckOutput() {
    if (this.checkLoading) {
      return `<div style="padding:1rem;text-align:center;color:var(--text-muted);font-size:0.86rem;">⏳ Đang kiểm tra qua LanguageTool Open API &amp; Bộ lọc Việt–Anh...</div>`;
    }
    if (!this.checkResult) {
      return `<div style="font-size:0.82rem;color:var(--text-muted);">Mẹo: Thử bấm "Phân tích lỗi" với câu mẫu có sẵn phía trên để xem cách hệ thống bắt lỗi dịch ngầm và ngữ pháp!</div>`;
    }

    const { vnFindings, ltMatches, apiAvailable } = this.checkResult;
    const total = vnFindings.length + ltMatches.length;

    if (total === 0) {
      return `
        <div style="padding:0.85rem;border-radius:10px;background:var(--teal-soft);color:var(--teal-dark);font-size:0.86rem;">
          <strong>✓ Câu rất sạch và tự nhiên!</strong> Không phát hiện lỗi ngữ pháp hay lỗi dịch Việt–Anh phổ biến.
          ${!apiAvailable ? '<div style="font-size:0.76rem;margin-top:0.25rem;">(Lưu ý: Đang chạy chế độ kiểm tra cục bộ do không kết nối được LanguageTool API)</div>' : ''}
        </div>
      `;
    }

    return `
      <div style="display:flex;flex-direction:column;gap:0.55rem;">
        ${vnFindings.map((f) => `
          <div style="padding:0.7rem 0.85rem;border-radius:10px;background:var(--amber-soft);border-left:4px solid var(--amber);font-size:0.83rem;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
              <span class="badge-amber">${f.category}</span>
              <button type="button" class="btn-ghost-sm" style="padding:0.2rem 0.5rem;font-size:0.74rem;" onclick="SophiaViews.sentences.saveToMistakes('${this.escapeJs(f.category)}', '${this.escapeJs(f.excerpt)}', '${this.escapeJs(f.suggestion)}', '${this.escapeJs(f.message)}')">+ Lưu vào Sổ lỗi</button>
            </div>
            <div style="margin-top:0.3rem;"><strong>Cần chỉnh:</strong> <span style="color:var(--danger);text-decoration:line-through;">${f.excerpt}</span> → <strong style="color:var(--teal-dark);">${f.suggestion}</strong></div>
            <div style="color:#78350F;margin-top:0.2rem;">${f.message}</div>
          </div>
        `).join('')}

        ${ltMatches.map((m) => {
          const rep = m.replacements.length ? m.replacements.join(' / ') : 'Xem lại cấu trúc';
          return `
            <div style="padding:0.7rem 0.85rem;border-radius:10px;background:var(--danger-soft);border-left:4px solid var(--danger);font-size:0.83rem;">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
                <span class="badge-coral">${m.source}</span>
                <button type="button" class="btn-ghost-sm" style="padding:0.2rem 0.5rem;font-size:0.74rem;" onclick="SophiaViews.sentences.saveToMistakes('${this.escapeJs(m.category)}', '${this.escapeJs(m.excerpt)}', '${this.escapeJs(rep)}', '${this.escapeJs(m.message)}')">+ Lưu vào Sổ lỗi</button>
              </div>
              <div style="margin-top:0.3rem;"><strong>Chỗ sai:</strong> "${m.excerpt}" → <strong style="color:var(--teal-dark);">Gợi ý: ${rep}</strong></div>
              <div style="color:#7F1D1D;margin-top:0.2rem;">${m.message}</div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  },

  escapeJs(s) {
    return String(s || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  },

  escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  },

  pickBrick(brickIdx) {
    const val = this.shuffledBricks[brickIdx];
    const emptyIdx = this.slotValues.findIndex((x) => x === null);
    if (emptyIdx === -1) {
      window.SophiaApp.showToast('4 ô đã đầy — bấm vào một ô để bỏ ra nếu muốn đổi!');
      return;
    }
    this.slotValues[emptyIdx] = val;
    this.puzzleFeedback = null;
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  clearSlot(slotIdx) {
    if (!this.slotValues[slotIdx]) return;
    this.slotValues[slotIdx] = null;
    this.puzzleFeedback = null;
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  resetPuzzle() {
    this.initPuzzle(this.puzzleIdx);
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  nextPuzzle() {
    this.initPuzzle(this.puzzleIdx + 1);
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  checkPuzzle() {
    const puzzle = window.SOPHIA_DATA.clausePuzzles[this.puzzleIdx];
    if (this.slotValues.some((v) => !v)) {
      this.puzzleFeedback = {
        ok: false,
        title: 'Chưa đủ 4 mảnh!',
        detail: 'Hãy chọn đủ cả 4 phần cấu trúc trước khi kiểm tra nhé.'
      };
    } else {
      const correct = puzzle.slots.every((s, idx) => this.slotValues[idx] === s.answer);
      if (correct) {
        window.SophiaStore.markPuzzleSolved(puzzle.id);
        window.SophiaSpeech.speak(puzzle.target);
        this.puzzleFeedback = {
          ok: true,
          title: 'Chuẩn cấu trúc tự nhiên! (+15 XP)',
          detail: `${puzzle.target} — 💡 ${puzzle.grammarNote}`
        };
      } else {
        this.puzzleFeedback = {
          ok: false,
          title: 'Có mảnh chưa đúng thứ tự hoặc dính bẫy dịch!',
          detail: `Gợi ý: ${puzzle.grammarNote}`
        };
      }
    }
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  selectLadder(idx) {
    this.ladderIdx = idx;
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  async runGrammarCheck() {
    const ta = document.getElementById('sentence-check-textarea');
    this.checkInput = (ta ? ta.value : this.checkInput).trim();
    if (!this.checkInput) return;

    this.checkLoading = true;
    const out = document.getElementById('sentence-check-output');
    if (out) out.innerHTML = this.renderCheckOutput();

    this.checkResult = await window.SophiaOpenAPIs.checkGrammarAndNaturalness(this.checkInput);
    this.checkLoading = false;
    if (out) {
      out.innerHTML = this.renderCheckOutput();
      window.SophiaApp.refreshIcons();
    }
  },

  speakChecked() {
    const ta = document.getElementById('sentence-check-textarea');
    const txt = (ta ? ta.value : this.checkInput).trim();
    if (txt) window.SophiaSpeech.speak(txt);
  },

  dictateSentence() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      window.SophiaApp.showToast('Trình duyệt hiện tại không hỗ trợ Voice-to-Text; bạn gõ câu trực tiếp nhé!');
      return;
    }
    if (this.voiceListening && this._rec) {
      this._rec.stop();
      this.voiceListening = false;
      this.render(document.getElementById('main-content'));
      window.SophiaApp.refreshIcons();
      return;
    }
    this._rec = new SpeechRec();
    this._rec.lang = window.SophiaSpeech.preferredAccent === 'UK' ? 'en-GB' : 'en-US';
    this._rec.interimResults = true;
    this.voiceListening = true;
    const btn = document.getElementById('btn-sent-mic');
    if (btn) btn.innerHTML = '<i data-lucide="square"></i> Đang nghe... (Bấm dừng)';

    this._rec.onresult = (ev) => {
      let txt = '';
      for (let i = 0; i < ev.results.length; i++) {
        txt += ev.results[i][0].transcript + ' ';
      }
      this.checkInput = txt.trim();
      const ta = document.getElementById('sentence-check-textarea');
      if (ta) ta.value = this.checkInput;
    };
    this._rec.onend = () => {
      this.voiceListening = false;
      const b = document.getElementById('btn-sent-mic');
      if (b) b.innerHTML = '<i data-lucide="mic"></i> Nói bằng Micro';
      window.SophiaApp.refreshIcons();
    };
    this._rec.start();
  },

  saveToMistakes(category, said, better, why) {
    const ta = document.getElementById('sentence-check-textarea');
    const fullContext = (ta ? ta.value : '').trim();
    window.SophiaStore.addMistake({
      category,
      said: said || fullContext,
      better,
      why
    });
    window.SophiaApp.showToast('Đã lưu vào Sổ Nâng Cấp Diễn Đạt (+10 XP)!');
  }
};
