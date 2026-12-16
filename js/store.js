// js/store.js
// Quản lý tiến độ Collins Speaking A2 & Sổ tay thông minh 5 ngăn theo đúng định hướng của Sophia

window.SophiaStore = {
  STORAGE_KEY: 'sophia_collins_a2_v2',

  defaultNotebook() {
    return {
      vocab: [
        {
          id: 'nb-v1',
          unitId: 1,
          topicTag: 'Meeting people',
          phrase: "It's been ages!",
          ipa: '/ɪts biːn ˈeɪdʒɪz/',
          viMeaning: 'Lâu lắm rồi mới gặp lại!',
          personalExample: "Hi Linh, it's been ages! How have you been holding up?",
          mastery: 'practicing',
          createdAt: new Date().toISOString().slice(0, 10)
        },
        {
          id: 'nb-v2',
          unitId: 3,
          topicTag: 'Talking about things (Thoát bí từ)',
          phrase: "It's a sort of / kind of...",
          ipa: '/ɪts ə sɔːrt əv/',
          viMeaning: 'Nó là một kiểu... (dùng giải thích vòng khi quên từ)',
          personalExample: "I forgot the exact name, but it's a sort of small notebook for daily planning.",
          mastery: 'practicing',
          createdAt: new Date().toISOString().slice(0, 10)
        },
        {
          id: 'nb-v3',
          unitId: 11,
          topicTag: 'Checking understanding',
          phrase: "What I'm trying to say is...",
          ipa: '/wɒt aɪm ˈtraɪɪŋ tə seɪ ɪz/',
          viMeaning: 'Ý mình đang cố diễn đạt là...',
          personalExample: "What I'm trying to say is I want to speak faster without translating.",
          mastery: 'new',
          createdAt: new Date().toISOString().slice(0, 10)
        }
      ],
      structures: [
        {
          id: 'nb-s1',
          unitId: 5,
          frame: 'Fancy + V-ing ...? / Shall we say ...?',
          usageVi: 'Rủ bạn làm gì đó thật tự nhiên và chốt giờ hẹn.',
          example: 'Fancy grabbing a coffee after work? Shall we say around 6 p.m.?',
          mySentence: 'Fancy going for a walk this weekend? Shall we say Saturday morning?',
          createdAt: new Date().toISOString().slice(0, 10)
        },
        {
          id: 'nb-s2',
          unitId: 6,
          frame: 'Would you mind + V-ing ...? / Do you mind if I + V ...?',
          usageVi: 'Nhờ vả hoặc xin phép lịch sự trong công việc và đời sống.',
          example: 'Excuse me, would you mind repeating that a bit more slowly?',
          mySentence: 'Do you mind if I take a quick second to organize my thoughts?',
          createdAt: new Date().toISOString().slice(0, 10)
        },
        {
          id: 'nb-s3',
          unitId: 17,
          frame: 'I know what you mean, but... / Well, to be honest...',
          usageVi: 'Đồng ý một phần rồi nêu ý kiến trái chiều một cách mềm mại.',
          example: 'I know what you mean, but speaking out loud builds faster reflexes.',
          mySentence: 'Well, to be honest, shadowing helps my tone, though I also need live practice.',
          createdAt: new Date().toISOString().slice(0, 10)
        }
      ],
      speaking: [
        {
          id: 'nb-sp1',
          unitId: 15,
          mode: 'story',
          title: 'Một sự cố bất ngờ và cách xử lý bình tĩnh',
          step1: 'Setting: last month, heading to an important meeting, heavy rain',
          step2: 'Event: bus delayed, arrived 15 mins late, felt super nervous',
          step3: 'Reaction: apologized sincerely, stayed calm, focused on solution',
          step4: 'Takeaway: apologizing early & clearly keeps trust intact',
          targetChunks: "I'm terribly sorry • I didn't mean to • It turned out fine",
          createdAt: new Date().toISOString().slice(0, 10)
        },
        {
          id: 'nb-sp2',
          unitId: 17,
          mode: 'opinion',
          title: 'Học qua Shadowing hay Thực hành hội thoại trực tiếp quan trọng hơn?',
          step1: 'Point: Both matter, yet I lean toward combining them together',
          step2: 'Reason: Shadowing trains mouth rhythm & listening; live talk builds reflex',
          step3: 'Example: When I speak 1-on-1, I notice where I still translate VN→EN',
          step4: 'Wrap-up: Using chunks from shadowing inside real chats works best',
          targetChunks: 'To be honest • I see where you’re coming from • It comes down to',
          createdAt: new Date().toISOString().slice(0, 10)
        }
      ],
      reflex: [
        {
          id: 'nb-rx1',
          unitId: 1,
          situation: 'Lâu ngày tình cờ gặp lại bạn cũ: "Hi! It’s been ages. How are things?"',
          opener3s: "Hey! Great to see you! Pretty busy lately, how about you?",
          rescuePhrase: "To be honest, I've got a lot on my plate, but all good!",
          confidence: 2,
          createdAt: new Date().toISOString().slice(0, 10)
        },
        {
          id: 'nb-rx2',
          unitId: 5,
          situation: 'Đang kẹt xe và phải xin dời lịch hẹn ăn trưa với đồng nghiệp',
          opener3s: "Hi, I'm so sorry—I'm running a bit late. Can we make it 12:30 instead?",
          rescuePhrase: "Is it still OK for you if we push it back 20 minutes?",
          confidence: 2,
          createdAt: new Date().toISOString().slice(0, 10)
        },
        {
          id: 'nb-rx3',
          unitId: 11,
          situation: 'Nghe chưa rõ hoặc bị "bí từ" giữa lúc đang giải thích ý với đối tác',
          opener3s: "Sorry, I didn't catch that last part—what I mean is...",
          rescuePhrase: "Wait, let me rephrase that. It's a sort of...",
          confidence: 1,
          createdAt: new Date().toISOString().slice(0, 10)
        }
      ]
    };
  },

  defaultState() {
    return {
      studentName: 'Sophia',
      coachName: 'Thầy Mike',
      activeView: 'unit',
      activeUnitId: 1,
      activeUnitStep: 'conv',
      activeNotebookTab: 'vocab', // 'vocab' | 'structures' | 'speaking' | 'reflex' | 'mistakes'
      pdfVisible: true,
      pdfWidthPct: 42,
      xp: 40,
      canDoChecked: {},
      completedUnits: [],
      shadowingCompleted: [],
      masteredChunks: [],
      savedCustomChunks: [],
      solvedDrills: {},
      speakingLogs: [],
      mistakeLog: JSON.parse(JSON.stringify(window.COLLINS_DATA?.defaultMistakeLog || [])),
      notebook: this.defaultNotebook(),
      coachingSessions: [
        {
          id: 'cs-1',
          sessionTitle: 'Unit 1: Meeting people (Collins A2)',
          date: new Date().toISOString().slice(0, 10),
          studentTalkSec: 0,
          teacherTalkSec: 0,
          notes: 'Thực hành chào hỏi thân mật vs trang trọng, giới thiệu bạn và phản xạ câu hỏi đuôi.',
          nextFocus: 'Hoàn thành Shadowing Track 003 và Get Speaking Track 006.'
        }
      ],
      activeSessionIdx: 0
    };
  },

  state: null,

  init() {
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const def = this.defaultState();
        this.state = Object.assign(def, parsed);
        // Ensure nested notebook compartments exist cleanly for returning learners
        const defNb = this.defaultNotebook();
        this.state.notebook = Object.assign(defNb, parsed.notebook || {});
        ['vocab', 'structures', 'speaking', 'reflex'].forEach((k) => {
          if (!Array.isArray(this.state.notebook[k])) this.state.notebook[k] = defNb[k];
        });
      } else {
        this.state = this.defaultState();
      }
    } catch (_) {
      this.state = this.defaultState();
    }
    this.syncCustomChunksToNotebook();
    this.save();
  },

  syncCustomChunksToNotebook() {
    const nbVocab = this.state.notebook.vocab;
    (this.state.savedCustomChunks || []).forEach((c) => {
      const exists = nbVocab.some((v) => v.phrase.toLowerCase() === (c.chunk || '').toLowerCase());
      if (!exists && c.chunk) {
        nbVocab.unshift({
          id: c.id || 'nb-v-' + Date.now(),
          unitId: this.state.activeUnitId || 1,
          topicTag: c.source || 'Collins A2',
          phrase: c.chunk,
          ipa: c.ipa || '',
          viMeaning: c.vi || '',
          personalExample: '',
          mastery: 'new',
          createdAt: c.createdAt || new Date().toISOString().slice(0, 10)
        });
      }
    });
  },

  save() {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.state));
    } catch (_) {}
    if (window.SophiaApp && typeof window.SophiaApp.refreshHeaderStats === 'function') {
      window.SophiaApp.refreshHeaderStats();
    }
  },

  addXP(pts) {
    this.state.xp = (this.state.xp || 0) + pts;
    this.save();
  },

  toggleCanDo(unitId, idx) {
    const k = `u${unitId}-${idx}`;
    this.state.canDoChecked[k] = !this.state.canDoChecked[k];
    if (this.state.canDoChecked[k]) this.addXP(10);
    const unit = (window.COLLINS_DATA.units || []).find((u) => u.id === unitId);
    if (unit) {
      const allDone = unit.myReview.every((_, i) => this.state.canDoChecked[`u${unitId}-${i}`]);
      if (allDone && !this.state.completedUnits.includes(unitId)) {
        this.state.completedUnits.push(unitId);
        this.addXP(25);
      }
    }
    this.save();
  },

  markDrillSolved(key) {
    if (!this.state.solvedDrills[key]) {
      this.state.solvedDrills[key] = true;
      this.addXP(8);
    }
    this.save();
  },

  markShadowingDone(unitId) {
    const key = `u${unitId}`;
    if (!this.state.shadowingCompleted.includes(key)) {
      this.state.shadowingCompleted.push(key);
      this.addXP(20);
      this.save();
    }
  },

  toggleChunkMastered(chunkKey) {
    const idx = this.state.masteredChunks.indexOf(chunkKey);
    if (idx === -1) {
      this.state.masteredChunks.push(chunkKey);
      this.addXP(8);
    } else {
      this.state.masteredChunks.splice(idx, 1);
    }
    this.save();
  },

  saveCustomChunk(chunkText, viMeaning, ipa = '', source = 'Collins A2', unitId = null) {
    const clean = (chunkText || '').trim();
    if (!clean) return false;
    const uId = unitId || this.state.activeUnitId || 1;
    const existsCustom = this.state.savedCustomChunks.some(
      (c) => c.chunk.toLowerCase() === clean.toLowerCase()
    );
    if (!existsCustom) {
      this.state.savedCustomChunks.unshift({
        id: 'cust-' + Date.now(),
        chunk: clean,
        vi: viMeaning || 'Cụm từ giao tiếp Collins A2',
        ipa,
        source,
        createdAt: new Date().toISOString().slice(0, 10)
      });
    }
    const nbExists = this.state.notebook.vocab.some(
      (v) => v.phrase.toLowerCase() === clean.toLowerCase()
    );
    if (!nbExists) {
      this.state.notebook.vocab.unshift({
        id: 'nb-v-' + Date.now(),
        unitId: uId,
        topicTag: source,
        phrase: clean,
        ipa,
        viMeaning: viMeaning || 'Cụm từ giao tiếp Collins A2',
        personalExample: '',
        mastery: 'new',
        createdAt: new Date().toISOString().slice(0, 10)
      });
      this.addXP(8);
      this.save();
      return true;
    }
    return false;
  },

  removeCustomChunk(id) {
    this.state.savedCustomChunks = this.state.savedCustomChunks.filter((c) => c.id !== id);
    this.state.notebook.vocab = this.state.notebook.vocab.filter((v) => v.id !== id);
    this.save();
  },

  // --- Smart Notebook CRUD Helpers ---
  addNotebookEntry(section, entry) {
    const list = this.state.notebook[section];
    if (!Array.isArray(list)) return null;
    const item = {
      id: `nb-${section}-${Date.now()}`,
      unitId: Number(entry.unitId) || this.state.activeUnitId || 1,
      createdAt: new Date().toISOString().slice(0, 10),
      ...entry
    };
    list.unshift(item);
    this.addXP(10);
    this.save();
    return item;
  },

  updateNotebookEntry(section, id, patch) {
    const list = this.state.notebook[section];
    if (!Array.isArray(list)) return;
    const item = list.find((x) => x.id === id);
    if (item) {
      Object.assign(item, patch);
      this.save();
    }
  },

  deleteNotebookEntry(section, id) {
    if (!Array.isArray(this.state.notebook[section])) return;
    const removed = this.state.notebook[section].find((x) => x.id === id);
    this.state.notebook[section] = this.state.notebook[section].filter((x) => x.id !== id);
    if (section === 'vocab' && removed?.phrase) {
      this.state.savedCustomChunks = this.state.savedCustomChunks.filter(
        (c) => c.chunk.toLowerCase() !== removed.phrase.toLowerCase()
      );
    }
    this.save();
  },

  getNotebookCounts() {
    const nb = this.state.notebook || {};
    const v = (nb.vocab || []).length;
    const s = (nb.structures || []).length;
    const sp = (nb.speaking || []).length;
    const rx = (nb.reflex || []).length;
    const m = (this.state.mistakeLog || []).length;
    return { vocab: v, structures: s, speaking: sp, reflex: rx, mistakes: m, total: v + s + sp + rx + m };
  },

  addSpeakingLog(entry) {
    this.state.speakingLogs.unshift({
      id: 'sp-' + Date.now(),
      date: new Date().toLocaleString('vi-VN'),
      ...entry
    });
    if (this.state.speakingLogs.length > 30) {
      this.state.speakingLogs = this.state.speakingLogs.slice(0, 30);
    }
    this.addXP(20);
    this.save();
  },

  addMistake(item) {
    const entry = {
      id: 'err-' + Date.now(),
      unitId: Number(item.unitId) || this.state.activeUnitId || 1,
      date: new Date().toISOString().slice(0, 10),
      category: item.category || 'Word Choice / Bí từ',
      said: (item.said || '').trim(),
      better: (item.better || '').trim(),
      why: (item.why || '').trim()
    };
    if (!entry.said || !entry.better) return null;
    this.state.mistakeLog.unshift(entry);
    this.addXP(10);
    this.save();
    return entry;
  },

  deleteMistake(id) {
    this.state.mistakeLog = this.state.mistakeLog.filter((m) => m.id !== id);
    this.save();
  },

  getTotalCanDoStats() {
    const units = window.COLLINS_DATA.units || [];
    let total = 0;
    let checked = 0;
    units.forEach((u) => {
      (u.myReview || []).forEach((_, i) => {
        total += 1;
        if (this.state.canDoChecked[`u${u.id}-${i}`]) checked += 1;
      });
    });
    return { checked, total: total || 82 };
  },

  exportExcelReport() {
    if (typeof XLSX === 'undefined') {
      alert('SheetJS đang tải, vui lòng thử lại sau giây lát.');
      return;
    }
    const wb = XLSX.utils.book_new();
    const cando = this.getTotalCanDoStats();
    const nb = this.state.notebook;

    const overviewRows = [
      { 'Hạng mục': 'Giáo trình', 'Giá trị': 'Collins English for Life - Speaking A2 (20 Units)' },
      { 'Hạng mục': 'Học viên', 'Giá trị': this.state.studentName },
      { 'Hạng mục': 'Giáo viên', 'Giá trị': this.state.coachName },
      { 'Hạng mục': 'Can-Do hoàn thành', 'Giá trị': `${cando.checked} / ${cando.total}` },
      { 'Hạng mục': 'Units hoàn tất', 'Giá trị': `${this.state.completedUnits.length} / 20` },
      { 'Hạng mục': 'Tổng ghi chú Sổ tay thông minh', 'Giá trị': this.getNotebookCounts().total },
      { 'Hạng mục': 'XP tích lũy', 'Giá trị': this.state.xp }
    ];
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(overviewRows), 'Tong_Quan');

    const vocabRows = (nb.vocab || []).map((v) => ({
      'Unit': `Unit ${v.unitId}`,
      'Chủ đề': v.topicTag,
      'Từ / Cụm từ': v.phrase,
      'IPA': v.ipa,
      'Nghĩa giao tiếp': v.viMeaning,
      'Câu Sophia tự đặt': v.personalExample,
      'Mức độ': v.mastery
    }));
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(vocabRows.length ? vocabRows : [{ 'Ghi chú': 'Trống' }]), '1_CumTu');

    const structRows = (nb.structures || []).map((s) => ({
      'Unit': `Unit ${s.unitId}`,
      'Khung cấu trúc': s.frame,
      'Cách dùng': s.usageVi,
      'Ví dụ mẫu': s.example,
      'Câu Sophia tự đặt': s.mySentence
    }));
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(structRows.length ? structRows : [{ 'Ghi chú': 'Trống' }]), '2_CauTruc');

    const speakRows = (nb.speaking || []).map((sp) => ({
      'Unit': `Unit ${sp.unitId}`,
      'Dạng bài': sp.mode === 'story' ? 'Kể chuyện' : 'Quan điểm',
      'Chủ đề': sp.title,
      'Bước 1': sp.step1,
      'Bước 2': sp.step2,
      'Bước 3': sp.step3,
      'Bước 4': sp.step4,
      'Cụm mục tiêu': sp.targetChunks
    }));
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(speakRows.length ? speakRows : [{ 'Ghi chú': 'Trống' }]), '3_KeChuyen_QuanDiem');

    const rxRows = (nb.reflex || []).map((r) => ({
      'Unit': `Unit ${r.unitId}`,
      'Tình huống': r.situation,
      'Câu bật 3 giây': r.opener3s,
      'Cụm cứu nguy': r.rescuePhrase,
      'Độ tự tin (1-3)': r.confidence
    }));
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(rxRows.length ? rxRows : [{ 'Ghi chú': 'Trống' }]), '4_PhanXa');

    const errRows = (this.state.mistakeLog || []).map((m) => ({
      'Ngày': m.date,
      'Phân loại': m.category,
      'Câu Sophia đã nói': m.said,
      'Cách nói tự nhiên': m.better,
      'Giải thích': m.why
    }));
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(errRows.length ? errRows : [{ 'Ghi chú': 'Trống' }]), '5_SuaLoi_NangCap');

    XLSX.writeFile(wb, `Sophia_SmartNotebook_CollinsA2_${new Date().toISOString().slice(0, 10)}.xlsx`);
  }
};
