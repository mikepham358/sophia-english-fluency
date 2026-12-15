// js/ui_chunks.js
// View 3: Phát triển Từ vựng theo chủ đề & Cụm từ giao tiếp (Chunks) + Luyện nhớ nhanh 5s + Từ điển Collocation mở

window.SophiaViews = window.SophiaViews || {};

window.SophiaViews.chunks = {
  selectedTopicId: 'daily-rhythm',
  drillActive: false,
  drillIdx: 0,
  drillRevealed: false,
  drillSeconds: 5,
  drillTimer: null,
  dictResult: null,
  dictLoading: false,
  dictError: '',

  render(container) {
    const packs = window.SOPHIA_DATA.topicPacks;
    const state = window.SophiaStore.state;
    const isCustomTab = this.selectedTopicId === 'custom';
    const currentPack = packs.find((p) => p.id === this.selectedTopicId) || packs[0];

    container.innerHTML = `
      <!-- Topic Selector -->
      <section class="card" style="margin-bottom:1.15rem;">
        <div class="card-header" style="margin-bottom:0.6rem;">
          <div>
            <h2 class="card-title">1. Chọn Chủ Đề Cụm Từ Giao Tiếp (Chunks &amp; Collocations)</h2>
            <p class="card-desc">Học theo cả cụm và bẫy dịch ngầm giúp hết "bí từ" khi đang nói chuyện</p>
          </div>
          <button type="button" class="btn-primary" onclick="SophiaViews.chunks.startDrill()">
            <i data-lucide="timer"></i> Luyện Bật Cụm Từ 5 Giây
          </button>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:0.2rem;">
          ${packs.map((p) => `
            <button type="button" class="topic-chip ${this.selectedTopicId === p.id ? 'active' : ''}" onclick="SophiaViews.chunks.selectTopic('${p.id}')">
              <span>${p.viName}</span>
            </button>
          `).join('')}
          <button type="button" class="topic-chip ${isCustomTab ? 'active' : ''}" onclick="SophiaViews.chunks.selectTopic('custom')">
            <span>★ Sổ tay cá nhân (${state.savedCustomChunks.length})</span>
          </button>
        </div>
      </section>

      <!-- 5-Second Instant Recall Drill (Visible when active) -->
      ${this.drillActive ? this.renderDrillCard(currentPack) : ''}

      <!-- Main Grid: Chunks on Left (2fr) + Open Lexical Explorer on Right (1fr) -->
      <div class="grid-sidebar" style="grid-template-columns:minmax(0, 1.55fr) minmax(300px, 1fr);">
        <section>
          ${isCustomTab ? this.renderCustomNotebook(state.savedCustomChunks) : this.renderTopicPack(currentPack, state)}
        </section>

        <!-- Open Dictionary & Collocation Explorer -->
        <aside class="card" style="position:sticky;top:82px;">
          <div class="card-header">
            <div>
              <span class="badge-teal">Open Resources API</span>
              <h3 class="card-title" style="margin-top:0.3rem;">Từ Điển Collocation &amp; Ý Tưởng</h3>
              <p class="card-desc">Gõ từ tiếng Anh hoặc ý tiếng Việt (gọi Free Dictionary + Datamuse + MyMemory)</p>
            </div>
          </div>

          <div class="input-row" style="margin-bottom:0.65rem;">
            <input type="text" id="chunk-dict-input" placeholder="VD: hectic, coffee, cân bằng, thư giãn..." onkeydown="if(event.key==='Enter') SophiaViews.chunks.searchOpenLexicon()" />
            <button type="button" class="btn-teal" onclick="SophiaViews.chunks.searchOpenLexicon()">Tra</button>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:0.3rem;margin-bottom:0.75rem;">
            <span style="font-size:0.74rem;color:var(--text-soft);align-self:center;">Gợi ý nhanh:</span>
            ${['hesitate', 'hectic', 'habit', 'conversation', 'bình tĩnh'].map((w) => `
              <button type="button" class="dict-pill-tag" onclick="SophiaViews.chunks.quickSearch('${w}')">${w}</button>
            `).join('')}
          </div>

          <div id="chunk-dict-output">
            ${this.renderDictResult()}
          </div>
        </aside>
      </div>
    `;
  },

  renderTopicPack(pack, state) {
    return `
      <div class="card" style="margin-bottom:1rem;border-left:5px solid ${pack.color};">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
          <div>
            <h3 class="card-title">${pack.name} — ${pack.viName}</h3>
            <p class="card-desc">${pack.summary}</p>
          </div>
          <span class="badge-teal">${pack.chunks.filter((c) => state.masteredChunks.includes(c.id)).length}/${pack.chunks.length} đã thuộc</span>
        </div>
      </div>

      <div class="grid-2">
        ${pack.chunks.map((c) => {
          const mastered = state.masteredChunks.includes(c.id);
          return `
            <article class="chunk-card ${mastered ? 'mastered' : ''}">
              <div class="chunk-head">
                <div>
                  <div class="chunk-phrase">${c.chunk}</div>
                  <div class="ipa-mono">${c.ipa}</div>
                </div>
                <div style="display:flex;gap:0.35rem;">
                  <button type="button" class="btn-ghost-sm" onclick="SophiaSpeech.speak('${this.escapeJs(c.chunk)}')" title="Nghe phát âm">
                    <i data-lucide="volume-2"></i>
                  </button>
                  <button type="button" class="${mastered ? 'btn-teal' : 'btn-outline'}" style="padding:0.36rem 0.62rem;font-size:0.76rem;" onclick="SophiaViews.chunks.toggleMastered('${c.id}')">
                    ${mastered ? '✓ Đã thuộc' : 'Ghi nhớ'}
                  </button>
                </div>
              </div>

              <div style="font-size:0.88rem;font-weight:700;">🇻🇳 ${c.viCue}</div>
              <div class="trap-note">⚠️ ${c.trap}</div>

              <div style="font-size:0.82rem;color:var(--text-muted);display:flex;flex-direction:column;gap:0.3rem;">
                ${c.examples.map((ex) => `
                  <div style="display:flex;align-items:flex-start;gap:0.35rem;">
                    <button type="button" style="color:var(--teal);flex-shrink:0;margin-top:2px;" onclick="SophiaSpeech.speak('${this.escapeJs(ex)}')" title="Nghe câu ví dụ">🔊</button>
                    <span>${ex}</span>
                  </div>
                `).join('')}
              </div>

              <div style="margin-top:auto;padding-top:0.55rem;border-top:1px dashed var(--border);font-size:0.8rem;">
                <strong style="color:var(--indigo);">💬 Tự nói 1 câu ngay:</strong> ${c.quickPrompt}
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;
  },

  renderCustomNotebook(customList) {
    if (!customList.length) {
      return `
        <div class="card" style="text-align:center;padding:2.5rem 1rem;">
          <p style="font-weight:700;font-size:1rem;">Sổ tay cụm từ cá nhân đang trống</p>
          <p style="font-size:0.85rem;color:var(--text-muted);margin-top:0.35rem;">
            Bạn có thể bấm "+ Lưu cụm" ở bài Shadowing hoặc tra ở Từ điển Collocation bên phải để lưu vào đây!
          </p>
        </div>
      `;
    }
    return `
      <div class="grid-2">
        ${customList.map((c) => `
          <article class="chunk-card">
            <div class="chunk-head">
              <div>
                <div class="chunk-phrase">${c.chunk}</div>
                <div class="ipa-mono">${c.ipa || ''} • Nguồn: ${c.source}</div>
              </div>
              <div style="display:flex;gap:0.35rem;">
                <button type="button" class="btn-ghost-sm" onclick="SophiaSpeech.speak('${this.escapeJs(c.chunk)}')">
                  <i data-lucide="volume-2"></i>
                </button>
                <button type="button" class="btn-ghost-sm" onclick="SophiaViews.chunks.removeCustom('${c.id}')" title="Xóa">
                  <i data-lucide="trash-2"></i>
                </button>
              </div>
            </div>
            <div style="font-size:0.88rem;font-weight:600;">🇻🇳 ${c.vi}</div>
          </article>
        `).join('')}
      </div>
    `;
  },

  renderDrillCard(pack) {
    const chunk = pack.chunks[this.drillIdx % pack.chunks.length];
    return `
      <section class="card" style="margin-bottom:1.15rem;border:2px solid var(--coral);background:#FFFDFB;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap;">
          <div>
            <span class="badge-coral">Luyện Phản Xạ Bật Từ (Không dịch từng chữ!)</span>
            <h3 style="font-size:1.12rem;font-weight:800;margin-top:0.35rem;">Nghĩ ý này bằng Tiếng Anh thật nhanh:</h3>
            <p style="font-size:1.05rem;font-weight:700;color:var(--indigo);margin-top:0.2rem;">“${chunk.viCue}”</p>
          </div>
          <div style="display:flex;align-items:center;gap:0.75rem;">
            <div class="countdown-ring">${this.drillSeconds}s</div>
            <button type="button" class="btn-outline" onclick="SophiaViews.chunks.stopDrill()">Đóng</button>
          </div>
        </div>

        <div style="margin-top:0.85rem;display:flex;gap:0.55rem;flex-wrap:wrap;">
          <button type="button" class="btn-teal" onclick="SophiaViews.chunks.revealDrill()">
            <i data-lucide="eye"></i> Hiện cụm tự nhiên &amp; Nghe mẫu
          </button>
          <button type="button" class="btn-primary" onclick="SophiaViews.chunks.nextDrill()">
            <i data-lucide="arrow-right"></i> Thẻ tiếp theo
          </button>
        </div>

        ${this.drillRevealed ? `
          <div style="margin-top:0.85rem;padding:0.85rem;border-radius:11px;background:var(--teal-soft);">
            <div style="font-size:1.1rem;font-weight:800;color:var(--teal-dark);">${chunk.chunk} <span class="ipa-mono">${chunk.ipa}</span></div>
            <div style="font-size:0.84rem;margin-top:0.3rem;">💡 Ví dụ: <em>${chunk.examples[0]}</em></div>
          </div>
        ` : ''}
      </section>
    `;
  },

  renderDictResult() {
    if (this.dictLoading) {
      return `<div style="padding:1.5rem 0;text-align:center;color:var(--text-muted);font-size:0.86rem;">⏳ Đang gọi Free Dictionary &amp; Datamuse API...</div>`;
    }
    if (this.dictError) {
      return `<div style="padding:0.85rem;border-radius:9px;background:var(--danger-soft);color:var(--danger);font-size:0.84rem;">${this.dictError}</div>`;
    }
    if (!this.dictResult) {
      return `<div style="font-size:0.83rem;color:var(--text-muted);">Nhập bất kỳ từ vựng nào để xem từ đi kèm (collocations), từ đồng nghĩa và lưu ngay vào Sổ tay.</div>`;
    }
    const r = this.dictResult;
    return `
      <div style="display:flex;flex-direction:column;gap:0.7rem;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.5rem;">
          <div>
            <div style="font-size:1.15rem;font-weight:800;color:var(--coral-dark);">${r.word}</div>
            <div class="ipa-mono">${r.ipa || ''}</div>
            ${r.viGloss ? `<div style="font-size:0.88rem;font-weight:700;margin-top:0.2rem;">🇻🇳 ${r.viGloss}</div>` : ''}
          </div>
          <div style="display:flex;gap:0.35rem;">
            <button type="button" class="btn-ghost-sm" onclick="SophiaViews.chunks.playDictAudio()" title="Nghe phát âm">
              <i data-lucide="volume-2"></i>
            </button>
            <button type="button" class="btn-teal" style="padding:0.36rem 0.65rem;font-size:0.76rem;" onclick="SophiaViews.chunks.saveDictWord()">
              + Lưu
            </button>
          </div>
        </div>

        ${r.definitions.length ? `
          <div style="font-size:0.82rem;background:var(--bg-subtle);padding:0.65rem;border-radius:9px;">
            ${r.definitions.slice(0, 2).map((d) => `<div><strong>(${d.pos})</strong> ${d.def}</div>`).join('')}
            ${r.examples[0] ? `<div style="margin-top:0.3rem;color:var(--teal-dark);"><em>“${r.examples[0]}”</em></div>` : ''}
          </div>
        ` : ''}

        ${r.adjectivesBefore.length ? `
          <div>
            <div class="tiny-label">Tính từ hay đi trước "${r.primaryWord}" (Collocations)</div>
            <div>${r.adjectivesBefore.map((w) => `<button type="button" class="dict-pill-tag" onclick="SophiaViews.chunks.quickSearch('${w} ${r.primaryWord}')">${w} ${r.primaryWord}</button>`).join('')}</div>
          </div>
        ` : ''}

        ${r.nextWords.length ? `
          <div>
            <div class="tiny-label">Từ hay nối tiếp theo sau</div>
            <div>${r.nextWords.map((w) => `<button type="button" class="dict-pill-tag" onclick="SophiaSpeech.speak('${r.primaryWord} ${w}')">${r.primaryWord} ${w}</button>`).join('')}</div>
          </div>
        ` : ''}

        ${r.synonyms.length ? `
          <div>
            <div class="tiny-label">Từ đồng nghĩa thay thế khi bí từ</div>
            <div>${r.synonyms.map((w) => `<button type="button" class="dict-pill-tag" onclick="SophiaViews.chunks.quickSearch('${w}')">${w}</button>`).join('')}</div>
          </div>
        ` : ''}
      </div>
    `;
  },

  escapeJs(s) {
    return String(s || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  },

  selectTopic(id) {
    this.stopDrill(false);
    this.selectedTopicId = id;
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  toggleMastered(id) {
    window.SophiaStore.toggleChunkMastered(id);
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  removeCustom(id) {
    window.SophiaStore.removeCustomChunk(id);
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  startDrill() {
    if (this.selectedTopicId === 'custom') this.selectedTopicId = 'daily-rhythm';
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
        const ring = document.querySelector('.countdown-ring');
        if (ring) ring.textContent = `${this.drillSeconds}s`;
      }
    }, 1000);
  },

  revealDrill() {
    clearInterval(this.drillTimer);
    this.drillRevealed = true;
    const pack = window.SOPHIA_DATA.topicPacks.find((p) => p.id === this.selectedTopicId) || window.SOPHIA_DATA.topicPacks[0];
    const chunk = pack.chunks[this.drillIdx % pack.chunks.length];
    window.SophiaSpeech.speak(chunk.chunk);
    this.render(document.getElementById('main-content'));
    window.SophiaApp.refreshIcons();
  },

  nextDrill() {
    this.drillIdx += 1;
    this.runDrillTimer();
  },

  stopDrill(rerender = true) {
    clearInterval(this.drillTimer);
    this.drillActive = false;
    if (rerender) {
      this.render(document.getElementById('main-content'));
      window.SophiaApp.refreshIcons();
    }
  },

  quickSearch(word) {
    const input = document.getElementById('chunk-dict-input');
    if (input) input.value = word;
    this.searchOpenLexicon(word);
  },

  async searchOpenLexicon(overrideWord = null) {
    const input = document.getElementById('chunk-dict-input');
    const q = (overrideWord || (input ? input.value : '')).trim();
    if (!q) return;

    this.dictLoading = true;
    this.dictError = '';
    const out = document.getElementById('chunk-dict-output');
    if (out) out.innerHTML = this.renderDictResult();

    try {
      this.dictResult = await window.SophiaOpenAPIs.lookupLexicalProfile(q);
    } catch (err) {
      this.dictError = err.message || 'Không tra được từ này (kiểm tra kết nối mạng).';
    } finally {
      this.dictLoading = false;
      if (out) {
        out.innerHTML = this.renderDictResult();
        window.SophiaApp.refreshIcons();
      }
    }
  },

  playDictAudio() {
    if (!this.dictResult) return;
    if (this.dictResult.audioUrl) {
      const a = new Audio(this.dictResult.audioUrl);
      a.play().catch(() => window.SophiaSpeech.speak(this.dictResult.word));
    } else {
      window.SophiaSpeech.speak(this.dictResult.word);
    }
  },

  saveDictWord() {
    if (!this.dictResult) return;
    const ok = window.SophiaStore.saveCustomChunk(
      this.dictResult.word,
      this.dictResult.viGloss || this.dictResult.definitions[0]?.def || '',
      this.dictResult.ipa,
      'Từ điển Collocation'
    );
    window.SophiaApp.showToast(ok ? `Đã lưu "${this.dictResult.word}" vào Sổ tay!` : 'Cụm từ đã có sẵn trong Sổ tay.');
  }
};
