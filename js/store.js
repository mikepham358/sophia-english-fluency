// js/store.js
// Quản lý tiến độ học tập Collins English for Life: Speaking A2 (20 Units, Can-Do Checklist, Sổ Cụm Từ, Sổ Lỗi & Buổi học 1-1)

window.SophiaStore = {
  STORAGE_KEY: 'sophia_collins_a2_v2',

  defaultState() {
    return {
      studentName: 'Sophia',
      coachName: 'Thầy Mike',
      activeView: 'unit',
      activeUnitId: 1,
      activeUnitStep: 'conv', // 'conv' | 'accurately' | 'clearly' | 'appropriately' | 'getspeaking' | 'review'
      pdfVisible: true,
      pdfWidthPct: 42,
      xp: 40,
      canDoChecked: {}, // { 'u1-0': true }
      completedUnits: [], // [1, 2...]
      shadowingCompleted: [], // ['u1', 'u2'...]
      masteredChunks: [], // ['u1-0', ...]
      savedCustomChunks: [], // [{ id, chunk, vi, ipa, source, createdAt }]
      solvedDrills: {}, // { 'u1-0': true }
      speakingLogs: [],
      mistakeLog: JSON.parse(JSON.stringify(window.COLLINS_DATA?.defaultMistakeLog || [])),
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
        this.state = Object.assign(this.defaultState(), JSON.parse(raw));
      } else {
        this.state = this.defaultState();
      }
    } catch (_) {
      this.state = this.defaultState();
    }
    this.save();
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
    // Check if all can-do in unit are checked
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

  saveCustomChunk(chunkText, viMeaning, ipa = '', source = 'Collins A2') {
    const clean = (chunkText || '').trim();
    if (!clean) return false;
    const exists = this.state.savedCustomChunks.some(
      (c) => c.chunk.toLowerCase() === clean.toLowerCase()
    );
    if (!exists) {
      this.state.savedCustomChunks.unshift({
        id: 'cust-' + Date.now(),
        chunk: clean,
        vi: viMeaning || 'Cụm từ giao tiếp Collins A2',
        ipa,
        source,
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
    this.save();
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
    return { checked, total: total || 84 };
  },

  exportExcelReport() {
    if (typeof XLSX === 'undefined') {
      alert('SheetJS đang tải, vui lòng thử lại sau giây lát.');
      return;
    }
    const wb = XLSX.utils.book_new();
    const cando = this.getTotalCanDoStats();

    const overviewRows = [
      { 'Hạng mục': 'Giáo trình', 'Giá trị': 'Collins English for Life - Speaking A2 (20 Units)' },
      { 'Hạng mục': 'Học viên', 'Giá trị': this.state.studentName },
      { 'Hạng mục': 'Giáo viên', 'Giá trị': this.state.coachName },
      { 'Hạng mục': 'Can-Do hoàn thành', 'Giá trị': `${cando.checked} / ${cando.total}` },
      { 'Hạng mục': 'Units hoàn tất', 'Giá trị': `${this.state.completedUnits.length} / 20` },
      { 'Hạng mục': 'XP tích lũy', 'Giá trị': this.state.xp }
    ];
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(overviewRows), 'Tong_Quan');

    const errRows = (this.state.mistakeLog || []).map((m) => ({
      'Ngày': m.date,
      'Phân loại': m.category,
      'Câu Sophia đã nói': m.said,
      'Cách nói tự nhiên': m.better,
      'Giải thích': m.why
    }));
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(errRows.length ? errRows : [{ 'Ghi chú': 'Trống' }]), 'So_Nang_Cap');

    const chunkRows = (this.state.savedCustomChunks || []).map((c) => ({
      'Nguồn': c.source,
      'Cụm từ': c.chunk,
      'Nghĩa': c.vi,
      'IPA': c.ipa
    }));
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(chunkRows.length ? chunkRows : [{ 'Ghi chú': 'Trống' }]), 'So_Cum_Tu');

    XLSX.writeFile(wb, `Sophia_Collins_A2_Report_${new Date().toISOString().slice(0, 10)}.xlsx`);
  }
};
