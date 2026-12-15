// data/collins_meta.js
// Cấu trúc tổng thể giáo trình Collins English for Life: Speaking (A2 Pre-intermediate)
// 5 Sections • 20 Units • 112 Audio Tracks • PDF Reference: https://drive.google.com/file/d/1ytab8y6GUjU7KOK4W_5YX_6ZVn8btHyx/view

window.COLLINS_DATA = window.COLLINS_DATA || {};

window.COLLINS_DATA.pdfConfig = {
  title: 'Collins English for Life - Speaking (A2)',
  viewUrl: 'https://drive.google.com/file/d/1ytab8y6GUjU7KOK4W_5YX_6ZVn8btHyx/view',
  previewUrl: 'https://drive.google.com/file/d/1ytab8y6GUjU7KOK4W_5YX_6ZVn8btHyx/preview'
};

window.COLLINS_DATA.sections = [
  {
    id: 1,
    title: "Section 1: What's your news?",
    viTitle: 'Phần 1: Hỏi thăm & Miêu tả (Units 1–4)',
    summary: 'Gặp gỡ người mới, giới thiệu bạn bè, miêu tả ngoại hình/tính cách, đồ vật và địa điểm.',
    color: '#0D9488',
    unitIds: [1, 2, 3, 4]
  },
  {
    id: 2,
    title: 'Section 2: What do you fancy?',
    viTitle: 'Phần 2: Sắp xếp lịch & Giao dịch (Units 5–8)',
    summary: 'Hẹn lịch cá nhân/công việc, đưa ra lời nhờ vả lịch sự, đặt món/mua vé và nói chuyện điện thoại.',
    color: '#2563EB',
    unitIds: [5, 6, 7, 8]
  },
  {
    id: 3,
    title: 'Section 3: What do you mean?',
    viTitle: 'Phần 3: Giữ nhịp & Phát triển hội thoại (Units 9–11)',
    summary: 'Bày tỏ sự hứng thú, mở rộng câu chuyện 3 nhịp và kiểm tra mức độ hiểu nhau.',
    color: '#7C3AED',
    unitIds: [9, 10, 11]
  },
  {
    id: 4,
    title: "Section 4: What's wrong?",
    viTitle: 'Phần 4: Xử lý vấn đề & Cảm xúc (Units 12–16)',
    summary: 'Lắng nghe rắc rối, đưa lời khuyên, phàn nàn khéo léo, xin lỗi, cảm thông và cảm ơn.',
    color: '#EA580C',
    unitIds: [12, 13, 14, 15, 16]
  },
  {
    id: 5,
    title: 'Section 5: What do you think?',
    viTitle: 'Phần 5: Quan điểm & Phản hồi (Units 17–20)',
    summary: 'Đồng ý/bất đồng nhẹ nhàng, bảo vệ quan điểm mạnh, góp ý khéo và chúc mừng.',
    color: '#DC2626',
    unitIds: [17, 18, 19, 20]
  }
];

window.COLLINS_DATA.rescueKit = [
  {
    category: 'Mua thêm 2 giây suy nghĩ (Từ giáo trình Collins A2)',
    color: '#EA580C',
    phrases: [
      { en: 'Let me see...', vi: 'Để mình xem nào... (Unit 7)' },
      { en: 'Let me think...', vi: 'Để mình nghĩ một chút... (Unit 7)' },
      { en: 'Well, to be honest...', vi: 'Thật lòng mà nói thì... (Unit 17)' },
      { en: 'Er... um... mmm...', vi: 'Âm ngập ngừng tự nhiên (Unit 8 & 19)' }
    ]
  },
  {
    category: 'Khi "bí từ" / Diễn tả không chính xác (Unit 3)',
    color: '#0D9488',
    phrases: [
      { en: "It's a sort of...", vi: 'Nó là một kiểu... (Unit 3)' },
      { en: "It's a kind of...", vi: 'Nó giống giống như một cái... (Unit 3)' },
      { en: 'Just bits and bobs.', vi: 'Mấy thứ lặt vặt thôi. (Unit 3)' },
      { en: "It's a greeny / bluey colour.", vi: 'Nó có màu hơi xanh lá / xanh dương. (Unit 3)' }
    ]
  },
  {
    category: 'Hỏi lại & Diễn đạt lại khi nghe chưa rõ (Units 8 & 11)',
    color: '#4F46E5',
    phrases: [
      { en: "Sorry, I didn't catch that.", vi: 'Xin lỗi, mình chưa nghe kịp câu đó. (Unit 8)' },
      { en: 'What I mean is...', vi: 'Ý mình là... (Unit 11)' },
      { en: 'What I’m trying to say is...', vi: 'Điều mình đang cố nói là... (Unit 11)' },
      { en: "Don't get me wrong...", vi: 'Đừng hiểu nhầm ý mình nhé... (Unit 11)' }
    ]
  }
];

window.COLLINS_DATA.defaultMistakeLog = [
  {
    id: 'col-err-1',
    date: 'Unit 5 • Arrangements',
    category: 'Grammar',
    said: 'Fancy to come round for dinner tonight?',
    better: 'Fancy coming round for dinner tonight?',
    why: 'Collins Unit 5 Language Note: Sau "Fancy" luôn dùng V-ing (Fancy + -ing), không dùng "to V".'
  },
  {
    id: 'col-err-2',
    date: 'Unit 6 • Requests',
    category: 'Grammar',
    said: 'Would you mind help me with this bag?',
    better: 'Would you mind helping me with this bag?',
    why: 'Collins Unit 6: Sau "Would you mind..." dùng V-ing; còn "Do you mind if I..." dùng thì hiện tại đơn.'
  },
  {
    id: 'col-err-3',
    date: 'Unit 3 • Talking about things',
    category: 'Word Choice / Bí từ',
    said: 'I have many stuffs to pack in my flat.',
    better: "I've got loads of stuff / so many things to pack.",
    why: 'Collins Unit 3 Language Note: "stuff" là danh từ không đếm được (không thêm -s, đi với loads of / much), còn "things" đếm được (many things).'
  },
  {
    id: 'col-err-4',
    date: 'Unit 17 • Opinions',
    category: 'VN→EN Translation',
    said: 'You are wrong, I think his acting is very bad.',
    better: "Well, to be honest, I'm not a big fan of his.",
    why: 'Collins Unit 17 Useful Tip: Dùng "Well, to be honest..." để mở đầu ý kiến trái chiều thật lịch sự.'
  }
];

window.COLLINS_DATA.lessonBlueprint = {
  preClassMinutes: 15,
  inClassMinutes: 45,
  targetStudentTalkRatio: 75,
  preClassSteps: [
    { time: '5 phút', task: 'Mở PDF giáo trình bên trái + Nghe Track Conversations và đánh dấu cụm từ in đậm.' },
    { time: '5 phút', task: 'Làm bài tập "Saying it accurately" và luyện Shadowing phần "Saying it clearly" với Audio gốc.' },
    { time: '5 phút', task: 'Ghi chú nhanh từ khóa tiếng Anh cho tình huống "Get speaking" (không dịch cả câu tiếng Việt).' }
  ],
  inClassSteps: [
    { slot: '00–05 phút', title: 'Warm-up Shadowing & Ngữ điệu (Saying it clearly/appropriately)', ratio: 'Sophia 70%' },
    { slot: '05–15 phút', title: 'Kích hoạt cụm từ mục tiêu & Ghép câu phản xạ theo Unit', ratio: 'Sophia 75%' },
    { slot: '15–35 phút', title: 'Nhập vai mở rộng (Get Speaking + Tình huống biến thể cùng Thầy Mike)', ratio: 'Sophia 80%' },
    { slot: '35–45 phút', title: 'Chẩn đoán lỗi, nâng cấp diễn đạt & Chốt Can-Do (My Review)', ratio: 'Trao đổi 50/50' }
  ]
};
