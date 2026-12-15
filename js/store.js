// js/store.js
// Quản lý trạng thái học tập của Sophia & nhật ký buổi học 1-1 với Thầy Mike (LocalStorage + XLSX Export)

window.SophiaStore = {
  STORAGE_KEY: 'sophia_fluency_studio_v1',

  defaultState() {
    return {
      studentName: 'Sophia',
      coachName: 'Thầy Mike',
      activeView: 'roadmap',
      uiLang: 'vi', // 'vi' | 'en'
      streakDays: 1,
      lastActiveDate: new Date().toISOString().slice(0, 10),
      xp: 40,
      completedSessions: [], // e.g. ['s1']
      preClassChecks: {}, // { 's1-0': true }
      shadowingCompleted: [], // ['shad-1']
      masteredChunks: [], // ['dr-1', ...]
      savedCustomChunks: [], // [{ id, chunk, vi, ipa, source, createdAt }]
      solvedPuzzles: [], // ['cp-1', ...]
      speakingLogs: [], // [{ id, promptId, title, mode, transcript, wpm, durationSec, fillers, matchedChunks, date }]
      completedReflexIds: [], // ['rx-1', ...]
      completedRoleplayIds: [], // ['rp-1', ...]
      mistakeLog: JSON.parse(JSON.stringify(window.SOPHIA_DATA?.defaultMistakeLog || [])),
      coachingSessions: [
        {
          id: 'cs-1',
          sessionTitle: 'Buổi 1: Nhịp điệu & Thoát bí từ',
          date: new Date().toISOString().slice(0, 10),
          studentTalkSec: 0,
          teacherTalkSec: 0,
          notes: 'Tập trung phá thói quen dịch từng chữ Việt-Anh. Thực hành khung AREA & cụm cứu nguy khi bí từ.',
          nextFocus: 'Shadowing Track 1 ở tốc độ 1.0x và áp dụng 3 cụm từ vào câu chuyện cá nhân.'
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
        this.state = Object.assign(this.defaultState(), parsed);
      } else {
        this.state = this.defaultState();
      }
    } catch (e) {
      this.state = this.defaultState();
    }
    this.updateStreak();
    this.save();
  },

  save() {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.state));
    } catch (e) {
      console.warn('LocalStorage save failed:', e);
    }
    if (window.SophiaApp && typeof window.SophiaApp.refreshHeaderStats === 'function') {
      window.SophiaApp.refreshHeaderStats();
    }
  },

  updateStreak() {
    const today = new Date().toISOString().slice(0, 10);
    if (this.state.lastActiveDate !== today) {
      const prev = new Date(this.state.lastActiveDate);
      const curr = new Date(today);
      const diffDays = Math.round((curr - prev) / 86400000);
      if (diffDays === 1) {
        this.state.streakDays = (this.state.streakDays || 0) + 1;
      } else if (diffDays > 1) {
        this.state.streakDays = 1;
      }
      this.state.lastActiveDate = today;
    }
  },

  addXP(points) {
    this.state.xp = (this.state.xp || 0) + points;
    this.save();
  },

  toggleSessionDone(sessionId) {
    const idx = this.state.completedSessions.indexOf(sessionId);
    if (idx === -1) {
      this.state.completedSessions.push(sessionId);
      this.addXP(25);
    } else {
      this.state.completedSessions.splice(idx, 1);
    }
    this.save();
  },

  togglePreClassCheck(key) {
    this.state.preClassChecks[key] = !this.state.preClassChecks[key];
    if (this.state.preClassChecks[key]) this.addXP(5);
    this.save();
  },

  markShadowingDone(trackId) {
    if (!this.state.shadowingCompleted.includes(trackId)) {
      this.state.shadowingCompleted.push(trackId);
      this.addXP(20);
      this.save();
    }
  },

  toggleChunkMastered(chunkId) {
    const idx = this.state.masteredChunks.indexOf(chunkId);
    if (idx === -1) {
      this.state.masteredChunks.push(chunkId);
      this.addXP(10);
    } else {
      this.state.masteredChunks.splice(idx, 1);
    }
    this.save();
  },

  saveCustomChunk(chunkText, viMeaning, ipa = '', source = 'Custom') {
    const clean = (chunkText || '').trim();
    if (!clean) return false;
    const exists = this.state.savedCustomChunks.some(
      (c) => c.chunk.toLowerCase() === clean.toLowerCase()
    );
    if (!exists) {
      this.state.savedCustomChunks.unshift({
        id: 'cust-' + Date.now(),
        chunk: clean,
        vi: viMeaning || 'Cụm từ giao tiếp cá nhân',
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

  markPuzzleSolved(puzzleId) {
    if (!this.state.solvedPuzzles.includes(puzzleId)) {
      this.state.solvedPuzzles.push(puzzleId);
      this.addXP(15);
      this.save();
    }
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
    this.addXP(25);
    this.save();
  },

  markReflexDone(id) {
    if (!this.state.completedReflexIds.includes(id)) {
      this.state.completedReflexIds.push(id);
      this.addXP(15);
      this.save();
    }
  },

  markRoleplayDone(id) {
    if (!this.state.completedRoleplayIds.includes(id)) {
      this.state.completedRoleplayIds.push(id);
      this.addXP(30);
      this.save();
    }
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

  getRadarScores() {
    const totalShadow = (window.SOPHIA_DATA.shadowingTracks || []).length || 8;
    const totalChunks = (window.SOPHIA_DATA.topicPacks || []).reduce((a, p) => a + p.chunks.length, 0) || 54;
    const totalPuzzles = (window.SOPHIA_DATA.clausePuzzles || []).length || 6;
    const totalReflex = (window.SOPHIA_DATA.reflexPrompts || []).length || 12;

    const shadowPct = Math.min(100, 35 + Math.round((this.state.shadowingCompleted.length / totalShadow) * 65));
    const chunkPct = Math.min(100, 25 + Math.round(((this.state.masteredChunks.length + this.state.savedCustomChunks.length) / Math.max(12, totalChunks * 0.5)) * 75));
    const structPct = Math.min(100, 25 + Math.round((this.state.solvedPuzzles.length / totalPuzzles) * 75));
    const speakPct = Math.min(100, 20 + Math.min(80, this.state.speakingLogs.length * 16));
    const reflexPct = Math.min(100, 20 + Math.round(((this.state.completedReflexIds.length + this.state.completedRoleplayIds.length * 2) / (totalReflex + 4)) * 80));

    return [shadowPct, chunkPct, structPct, speakPct, reflexPct];
  },

  exportExcelReport() {
    if (typeof XLSX === 'undefined') {
      alert('Thư viện SheetJS đang tải, vui lòng thử lại sau giây lát.');
      return;
    }
    const wb = XLSX.utils.book_new();

    // Sheet 1: Overview
    const scores = this.getRadarScores();
    const overviewRows = [
      { 'Hạng mục': 'Học viên', 'Giá trị': this.state.studentName },
      { 'Hạng mục': 'Giáo viên hướng dẫn', 'Giá trị': this.state.coachName },
      { 'Hạng mục': 'Ngày xuất báo cáo', 'Giá trị': new Date().toLocaleString('vi-VN') },
      { 'Hạng mục': 'Điểm kinh nghiệm (XP)', 'Giá trị': this.state.xp },
      { 'Hạng mục': 'Số buổi lộ trình hoàn thành', 'Giá trị': `${this.state.completedSessions.length} / 16` },
      { 'Hạng mục': 'Shadowing & Nhịp điệu (%)', 'Giá trị': scores[0] },
      { 'Hạng mục': 'Vốn cụm từ giao tiếp (%)', 'Giá trị': scores[1] },
      { 'Hạng mục': 'Cấu trúc câu phản xạ (%)', 'Giá trị': scores[2] },
      { 'Hạng mục': 'Kể chuyện & Quan điểm (%)', 'Giá trị': scores[3] },
      { 'Hạng mục': 'Phản xạ tình huống (%)', 'Giá trị': scores[4] }
    ];
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(overviewRows), 'Tong_Quan');

    // Sheet 2: Mistake Upgrades
    const errRows = (this.state.mistakeLog || []).map((m) => ({
      'Ngày': m.date,
      'Phân loại': m.category,
      'Câu Sophia đã nói': m.said,
      'Cách nói tự nhiên hơn': m.better,
      'Giải thích / Lưu ý': m.why
    }));
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(errRows.length ? errRows : [{ 'Thông báo': 'Chưa có lỗi ghi nhận' }]), 'Nang_Cap_Loi');

    // Sheet 3: Custom & Mastered Chunks
    const allChunks = [];
    (window.SOPHIA_DATA.topicPacks || []).forEach((p) => {
      p.chunks.forEach((c) => {
        if (this.state.masteredChunks.includes(c.id)) {
          allChunks.push({ 'Chủ đề': p.viName, 'Cụm từ (Chunk)': c.chunk, 'Nghĩa giao tiếp': c.viCue, 'Trạng thái': 'Đã thuộc' });
        }
      });
    });
    (this.state.savedCustomChunks || []).forEach((c) => {
      allChunks.push({ 'Chủ đề': c.source || 'Tự lưu', 'Cụm từ (Chunk)': c.chunk, 'Nghĩa giao tiếp': c.vi, 'Trạng thái': 'Sổ tay cá nhân' });
    });
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(allChunks.length ? allChunks : [{ 'Thông báo': 'Chưa đánh dấu cụm từ nào' }]), 'So_Cum_Tu');

    // Sheet 4: Speaking History
    const speakRows = (this.state.speakingLogs || []).map((s) => ({
      'Thời gian': s.date,
      'Chủ đề': s.title,
      'Chế độ': s.mode === 'story' ? 'Kể chuyện' : 'Quan điểm',
      'Thời lượng (giây)': s.durationSec,
      'Tốc độ (WPM)': s.wpm,
      'Cụm từ đã áp dụng': (s.matchedChunks || []).join(', '),
      'Nội dung nói (Transcript)': s.transcript
    }));
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(speakRows.length ? speakRows : [{ 'Thông báo': 'Chưa có bài nói nào được lưu' }]), 'Lich_Su_Speaking');

    const fname = `Sophia_Fluency_Report_${new Date().toISOString().slice(0, 10)}.xlsx`;
    XLSX.writeFile(wb, fname);
  },

  exportBackupJSON() {
    const blob = new Blob([JSON.stringify(this.state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sophia-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }
};
