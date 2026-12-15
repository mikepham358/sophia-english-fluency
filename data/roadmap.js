// data/roadmap.js
// Lộ trình học tiếng Anh giao tiếp phản xạ 8 tuần (16 buổi 1-1) cho Sophia
// Kết hợp Shadowing chủ động + Cụm từ + Kiến trúc câu + Kể chuyện/Quan điểm + Phản xạ + Sửa lỗi trực tiếp

window.SOPHIA_DATA = window.SOPHIA_DATA || {};

window.SOPHIA_DATA.learnerProfile = {
  studentName: 'Sophia',
  coachName: 'Thầy Mike (Phạm Bá Hồng Sơn)',
  currentProfile: 'Hiểu tốt khi nghe/đọc (B1+), mục tiêu bứt phá sang nói tự nhiên, phản xạ nhanh và tư duy trực tiếp bằng tiếng Anh (B2 Fluency).',
  coreBottlenecks: [
    'Thói quen dịch ngầm Tiếng Việt → Tiếng Anh trong đầu trước khi mở lời',
    'Hay "bí từ" giữa câu khi gặp khái niệm thực tế chưa thuộc cụm từ sẵn',
    'Khó ghép các mệnh đề phức tạp nhanh chóng (hay ngắt quãng giữa câu)',
    'Phản xạ chậm khi gặp câu hỏi bất ngờ hoặc tình huống đổi hướng'
  ],
  lessonBlueprint: {
    preClassMinutes: 15,
    inClassMinutes: 45,
    targetStudentTalkRatio: 75,
    preClassSteps: [
      { time: '5 phút', task: 'Shadowing 1 đoạn thoại theo cụm nhịp (Prosody) ở tốc độ 0.9x → 1.0x', module: 'shadowing' },
      { time: '5 phút', task: 'Nạp 5–6 cụm từ (Chunks) theo chủ đề + tự nói 1 câu ví dụ cá nhân', module: 'chunks' },
      { time: '5 phút', task: 'Phác thảo Sơ đồ ý (Idea Web) bằng từ khóa tiếng Anh — tuyệt đối không viết cả câu tiếng Việt', module: 'speaking' }
    ],
    inClassSteps: [
      { slot: '00 – 05 phút', title: 'Warm-up Shadowing & Nối âm', ratio: 'Sophia 70%', desc: 'Kiểm tra ngữ điệu, ngắt nghỉ (thought groups) và âm đuôi của đoạn bài tập trước buổi học.' },
      { slot: '05 – 15 phút', title: 'Kích hoạt Cụm từ & Đặt câu phản xạ', ratio: 'Sophia 75%', desc: 'Thầy Mike đưa tình huống gợi ý bằng tiếng Anh/hình ảnh → Sophia ghép ngay thành câu hoàn chỉnh với khung AREA.' },
      { slot: '15 – 35 phút', title: 'Thực hành Kể chuyện / Quan điểm & Hội thoại ngẫu nhiên', ratio: 'Sophia 80%', desc: 'Giao tiếp trực tiếp 1-1: kể lại trải nghiệm thật, bảo vệ quan điểm và xử lý câu hỏi bất ngờ (Plot Twist).' },
      { slot: '35 – 45 phút', title: 'Chẩn đoán lỗi & Nâng cấp cách diễn đạt', ratio: 'Trao đổi 50/50', desc: 'Nhìn lại các câu Sophia vừa nói: sửa lỗi ngữ pháp, thay từ bị lặp/bí bằng cụm tự nhiên bản xứ và chốt mục tiêu buổi sau.' }
    ]
  }
};

window.SOPHIA_DATA.roadmapPhases = [
  {
    id: 'phase-1',
    weeks: 'Tuần 1 – 2 (Buổi 1 – 4)',
    title: 'Giai đoạn 1: Phá vỡ thói quen dịch & Làm chủ nhịp điệu (Rhythm & Anti-Translation)',
    focus: 'Shadowing theo cụm nghĩa (Thought Groups) + Cụm từ cứu nguy khi bí từ + Câu đơn mở rộng',
    color: '#D95D39',
    targetOutcome: 'Không còn đứng hình khi quên từ; giữ được dòng chảy khi nói dù dùng từ đơn giản.',
    sessions: [
      {
        id: 's1',
        num: 1,
        title: 'Buổi 1: Nhịp điệu hội thoại & Thoát "bí từ" (Circumlocution)',
        topicId: 'daily-rhythm',
        shadowingId: 'shad-1',
        goals: [
          'Shadowing ngắt cụm nghĩa `/` và nhấn trọng âm nội dung (content words)',
          'Thuộc 6 cụm "câu giờ tự nhiên & giải thích vòng" (What I mean is..., It’s kind of like...)',
          'Phản xạ trả lời câu hỏi thói quen hàng ngày dưới 3 giây'
        ]
      },
      {
        id: 's2',
        num: 2,
        title: 'Buổi 2: Nhịp sống, công việc & Năng lượng cá nhân',
        topicId: 'work-balance',
        shadowingId: 'shad-2',
        goals: [
          'Shadowing nối âm tự nhiên (get caught up in, burn out, wind down)',
          'Dùng mẫu câu Direct Answer + Reason (Honestly, I tend to... mainly because...)',
          'Thực hành 5 tình huống hội thoại ngắn nơi công sở / quán cà phê'
        ]
      },
      {
        id: 's3',
        num: 3,
        title: 'Buổi 3: Trò chuyện ở quán cà phê & Sở thích thật',
        topicId: 'food-cafe',
        shadowingId: 'shad-3',
        goals: [
          'Bỏ lối dịch "I very like..." → nâng cấp thành "I’m really into..." / "I can’t get enough of..."',
          'Mở rộng câu 3 tầng bằng nguyên tắc When / Where / Why',
          'Roleplay gọi món, gợi ý quán hay & xử lý nhầm order'
        ]
      },
      {
        id: 's4',
        num: 4,
        title: 'Buổi 4: Ôn tập Giai đoạn 1 & Mini Speaking Audit',
        topicId: 'daily-rhythm',
        shadowingId: 'shad-1',
        goals: [
          'Đo tốc độ nói (WPM) & tỉ lệ dùng cụm từ tự nhiên trong 90 giây nói tự do',
          'Rà soát toàn bộ lỗi lặp từ & lỗi dịch Việt-Anh tuần 1–2',
          'Chốt danh sách cụm từ phản xạ cá nhân hóa'
        ]
      }
    ]
  },
  {
    id: 'phase-2',
    weeks: 'Tuần 3 – 4 (Buổi 5 – 8)',
    title: 'Giai đoạn 2: Kiến trúc câu mượt & Cụm từ đa năng (Chunks & Sentence Architecture)',
    focus: 'Ghép mệnh đề nguyên nhân–tương phản–ví dụ mượt mà + Thảo luận cuộc sống hiện đại',
    color: '#0F766E',
    targetOutcome: 'Nói được các câu 2–3 mệnh đề trôi chảy nhờ khung AREA & từ nối hội thoại tự nhiên.',
    sessions: [
      {
        id: 's5',
        num: 5,
        title: 'Buổi 5: Giao tiếp xã giao & Kết nối tự nhiên (Small Talk)',
        topicId: 'small-talk',
        shadowingId: 'shad-4',
        goals: [
          'Chuyển từ câu trả lời cụt 1 câu sang phản hồi 3 nhịp (Answer + Detail + Follow-up)',
          'Shadowing ngữ điệu lên giọng thân thiện ở câu hỏi đuôi & câu hỏi mở',
          'Bắt chuyện và duy trì hội thoại 3 lượt không bị sượng'
        ]
      },
      {
        id: 's6',
        num: 6,
        title: 'Buổi 6: Công nghệ, mạng xã hội & Thói quen tập trung',
        topicId: 'tech-habits',
        shadowingId: 'shad-5',
        goals: [
          'Thành thạo cụm đối lập mềm (On the one hand..., though to be fair...)',
          'Sửa dứt điểm lỗi kép "Because... so..." và thiếu chia thì hiện tại/quá khứ',
          'Trình bày quan điểm 60 giây dùng sơ đồ ý tiếng Anh'
        ]
      },
      {
        id: 's7',
        num: 7,
        title: 'Buổi 7: Sức khỏe, thói quen sống & Thử thách bản thân',
        topicId: 'health-lifestyle',
        shadowingId: 'shad-6',
        goals: [
          'Dùng cấu trúc nhượng bộ & nguyên nhân kết quả (Even though..., I ended up...)',
          'Luyện nối ý nhanh với cặp cụm từ chỉ thói quen thay đổi theo thời gian',
          'Hội thoại ngẫu nhiên khuyên nhủ & đồng cảm với bạn bè'
        ]
      },
      {
        id: 's8',
        num: 8,
        title: 'Buổi 8: Tổng hợp Kiến trúc câu & Kiểm tra giữa khóa',
        topicId: 'tech-habits',
        shadowingId: 'shad-5',
        goals: [
          'Kiểm tra phản xạ 5 tình huống ngẫu nhiên liên hoàn (3 giây/tình huống)',
          'Đánh giá tiến bộ: giảm tối thiểu 40% thời gian ngập ngừng dịch Việt-Anh',
          'Cập nhật biểu đồ Radar 5 kỹ năng cùng thầy Mike'
        ]
      }
    ]
  },
  {
    id: 'phase-3',
    weeks: 'Tuần 5 – 6 (Buổi 9 – 12)',
    title: 'Giai đoạn 3: Nghệ thuật kể chuyện & Trình bày quan điểm (Storytelling & Stance)',
    focus: 'Kể chuyện có cao trào, cảm xúc + Lập luận quan điểm có chiều sâu theo PREP',
    color: '#4338CA',
    targetOutcome: 'Tự tin kể một câu chuyện 2 phút hấp dẫn và nêu quan điểm cá nhân mạch lạc, lịch sự.',
    sessions: [
      {
        id: 's9',
        num: 9,
        title: 'Buổi 9: Kể chuyện trải nghiệm đáng nhớ (Storytelling Arc)',
        topicId: 'storytelling',
        shadowingId: 'shad-7',
        goals: [
          'Dẫn chuyện theo 4 bước: Bối cảnh → Bước ngoặt → Cảm xúc → Bài học',
          'Giữ vững thì quá khứ tự nhiên và dùng cụm chuyển cảnh (Out of nowhere..., Looking back...)',
          'Shadowing biểu cảm giọng kể có nhấn nhá cao độ'
        ]
      },
      {
        id: 's10',
        num: 10,
        title: 'Buổi 10: Du lịch & Xử lý sự cố bất ngờ',
        topicId: 'travel-unexpected',
        shadowingId: 'shad-8',
        goals: [
          'Kể lại một chuyến đi hoặc tình huống trớ trêu bằng cụm động từ tự nhiên',
          'Roleplay xử lý sự cố ngoài ý muốn (trễ chuyến, đổi lịch, giải thích hiểu lầm)',
          'Sửa lỗi giới từ & mạo từ thường gặp khi kể chuyện'
        ]
      },
      {
        id: 's11',
        num: 11,
        title: 'Buổi 11: Trình bày quan điểm & Bất đồng lịch sự',
        topicId: 'opinions-choices',
        shadowingId: 'shad-4',
        goals: [
          'Áp dụng khung PREP (Point → Reason → Example → Point) cho chủ đề công việc/học tập',
          'Nêu ý kiến trái chiều tinh tế (I see where you’re coming from, but...)',
          'Thực hành phản biện nhẹ nhàng trong các tình huống họp nhóm/bạn bè'
        ]
      },
      {
        id: 's12',
        num: 12,
        title: 'Buổi 12: Showcase Kể chuyện & Thảo luận chuyên sâu',
        topicId: 'storytelling',
        shadowingId: 'shad-7',
        goals: [
          'Nói liên tục 2–3 phút về một bước ngoặt cá nhân + trả lời 3 câu hỏi xoáy từ thầy Mike',
          'Kiểm soát filler words ("uhm, like") và thay bằng cụm nối có chủ đích',
          'Đọc lại nhật ký nâng cấp lỗi 12 buổi'
        ]
      }
    ]
  },
  {
    id: 'phase-4',
    weeks: 'Tuần 7 – 8 (Buổi 13 – 16)',
    title: 'Giai đoạn 4: Phản xạ tốc độ cao & Giao tiếp chủ động (Spontaneous Fluency)',
    focus: 'Hội thoại đa lượt có tình huống bất ngờ (Plot Twist) + Tự sửa lỗi theo thời gian thực',
    color: '#D97706',
    targetOutcome: 'Giao tiếp tự nhiên, chủ động dẫn dắt cuộc trò chuyện và tự hiệu chỉnh câu nói ngay khi nói.',
    sessions: [
      {
        id: 's13',
        num: 13,
        title: 'Buổi 13: Hội thoại đa lượt tốc độ thực tế (Curveball Drill)',
        topicId: 'travel-unexpected',
        shadowingId: 'shad-8',
        goals: [
          'Ứng biến khi đối phương đột ngột đổi chủ đề hoặc phản đối',
          'Dùng kỹ thuật tự sửa mềm (Wait, let me rephrase that... / Actually, what I meant was...)',
          'Phản xạ nhanh trong 3 vòng nhập vai liên tục'
        ]
      },
      {
        id: 's14',
        num: 14,
        title: 'Buổi 14: Thảo luận mở & Dẫn dắt cuộc trò chuyện',
        topicId: 'opinions-choices',
        shadowingId: 'shad-5',
        goals: [
          'Chủ động đặt câu hỏi ngược lại cho người đối diện để duy trì hội thoại hai chiều',
          'Kết hợp mượt mà kể chuyện nhỏ để chứng minh quan điểm cá nhân',
          'Tốc độ nói ổn định 115–135 WPM với ngữ điệu tự nhiên'
        ]
      },
      {
        id: 's15',
        num: 15,
        title: 'Buổi 15: Mô phỏng giao tiếp thực tế toàn diện (Full Simulation)',
        topicId: 'small-talk',
        shadowingId: 'shad-3',
        goals: [
          '20 phút đối thoại tự do không chuẩn bị trước qua 4 tình huống thực tế khác nhau',
          'Thầy Mike ghi nhận trực tiếp điểm sáng & 3 điểm cần tinh chỉnh cuối khóa',
          'Tự chấm lại bản ghi âm đối chiếu với buổi 1'
        ]
      },
      {
        id: 's16',
        num: 16,
        title: 'Buổi 16: Tổng kết hành trình & Lộ trình duy trì tự học',
        topicId: 'work-balance',
        shadowingId: 'shad-2',
        goals: [
          'So sánh bản ghi âm Speaking Buổi 1 vs Buổi 16',
          'Xuất Báo cáo tiến bộ toàn khóa (.xlsx) + Bộ Sổ tay cụm từ cá nhân của Sophia',
          'Thiết lập thói quen 10 phút/ngày duy trì tư duy phản xạ tiếng Anh lâu dài'
        ]
      }
    ]
  }
];

window.SOPHIA_DATA.defaultMistakeLog = [
  {
    id: 'err-sample-1',
    date: 'Buổi định hướng',
    category: 'VN→EN Translation',
    said: 'I very like listening to podcasts when I free.',
    better: "I'm really into listening to podcasts whenever I have some free time.",
    why: 'Không dùng "very" đứng trực tiếp trước động từ "like"; thay bằng cụm "be really into + V-ing" và thêm động từ "have" trong mệnh đề "whenever I have...".'
  },
  {
    id: 'err-sample-2',
    date: 'Buổi định hướng',
    category: 'Sentence Order',
    said: 'Because I want speak naturally, so I practice shadowing.',
    better: 'Since I want to speak more naturally, I make time to practice shadowing.',
    why: 'Tiếng Anh không dùng cặp "Because... so..." trong cùng một câu (chỉ chọn 1 trong 2) và cần "to" sau "want".'
  },
  {
    id: 'err-sample-3',
    date: 'Buổi định hướng',
    category: 'Word Choice / Bí từ',
    said: 'Sometimes my mind is blank and I cannot find the word.',
    better: "Sometimes my mind just goes blank and I'm at a loss for words.",
    why: 'Cụm "my mind goes blank" và "at a loss for words" diễn đạt đúng cảm giác "bí từ" một cách rất tự nhiên.'
  },
  {
    id: 'err-sample-4',
    date: 'Buổi định hướng',
    category: 'Grammar',
    said: 'Yesterday we discuss about how to improve my speaking.',
    better: 'Yesterday we discussed how I can improve my speaking.',
    why: '"Discuss" là ngoại động từ đi thẳng với tân ngữ (không có "about") và cần chia thì quá khứ "discussed" cho "yesterday".'
  }
];
