// data/sentence_lab.js
// Kiến trúc câu phản xạ, bài tập ghép khối mệnh đề (Clause Bricks), thang nâng cấp ý tưởng 3 tầng và bộ cụm "Cứu nguy khi bí từ"

window.SOPHIA_DATA = window.SOPHIA_DATA || {};

window.SOPHIA_DATA.sentenceBlueprints = [
  {
    id: 'bp-area',
    name: 'Khung AREA (Trả lời tức thì không bị cụt)',
    badge: 'Phản xạ cốt lõi',
    formula: '[Trả lời trực tiếp] + [because / mainly because + Lý do] + [For example / For instance + Ví dụ cụ thể]',
    example: "Honestly, I prefer studying in the morning, mainly because my mind feels fresh. For instance, I can finish a whole reading task before noon.",
    viTip: 'Khi nghe câu hỏi bất ngờ, chỉ cần bật ra 1 mệnh đề Answer ngắn trước, não sẽ có thêm 2 giây kéo Reason và Example theo sau!'
  },
  {
    id: 'bp-contrast',
    name: 'Khung Mềm Hóa & Hai Chiều (Contrast Flow)',
    badge: 'Diễn đạt có chiều sâu',
    formula: '[Even though / While + Vế nhượng bộ] , [chủ ngữ + vẫn + Vế chính] + [, which + Hệ quả]',
    example: "Even though working remotely saves commuting time, I sometimes miss chatting with teammates in person, which keeps energy high.",
    viTip: 'Tuyệt đối tránh lỗi "Although... but..." hay "Because... so..." — tiếng Anh chỉ giữ 1 liên từ ở đầu hoặc giữa câu.'
  },
  {
    id: 'bp-expectation',
    name: 'Khung Dự Tính vs. Thực Tế (Meant to → Ended up)',
    badge: 'Kể chuyện tự nhiên',
    formula: '[I meant to / I was planning to + V] , [but + sự cố] , [so I ended up + V-ing]',
    example: "I meant to just grab a quick coffee and leave, but I bumped into an old friend, so we ended up talking for two hours.",
    viTip: 'Cực kỳ hữu ích để kể lại bất kỳ chuyện đời thường nào theo trình tự logic tự nhiên mà không phải nghĩ cấu trúc phức tạp.'
  },
  {
    id: 'bp-preference',
    name: 'Khung Sở Thích & Trải Nghiệm (What I love about...)',
    badge: 'Thoát "I very like"',
    formula: '[What I really enjoy about + Danh từ/V-ing] + [is that + Mệnh đề] + [, especially when + Ngữ cảnh]',
    example: "What I really enjoy about shadowing is that it trains my mouth muscles, especially when I copy fast conversational clips.",
    viTip: 'Mở đầu bằng "What I really enjoy about..." tự động kéo bạn sang tư duy chủ ngữ tiếng Anh chuẩn thay vì dịch "Tôi rất thích...".'
  },
  {
    id: 'bp-rescue',
    name: 'Khung Tự Sửa & Giải Thích Vòng (When Stuck)',
    badge: 'Chống đứng hình',
    formula: '[What I mean is...] / [It’s kind of like a + danh từ gần nghĩa + that + mô tả công dụng]',
    example: "Sorry, I blanked on the exact word—it's kind of like a small notebook that helps you track daily habits.",
    viTip: 'Không cần biết 100% mọi từ vựng! Người bản xứ cũng quên từ — họ dùng "It’s kind of like..." để giữ nhịp nói trôi chảy.'
  }
];

window.SOPHIA_DATA.clausePuzzles = [
  {
    id: 'cp-1',
    viIntent: 'Thật ra mình thường làm việc ở quán cà phê vì không gian giúp mình tập trung hơn hẳn.',
    target: 'To be honest, I tend to work at a cafe because the vibe helps me focus better.',
    slots: [
      { label: 'Mở đầu tự nhiên', answer: 'To be honest,' },
      { label: 'Hành động chính', answer: 'I tend to work at a cafe' },
      { label: 'Từ nối lý do', answer: 'because' },
      { label: 'Ý mở rộng', answer: 'the vibe helps me focus better.' }
    ],
    distractors: ['so', 'I very like', 'for focus more good.'],
    grammarNote: '"tend to + V" diễn tả thói quen tự nhiên; không dùng "because ... so" cùng lúc.'
  },
  {
    id: 'cp-2',
    viIntent: 'Mặc dù tối qua định đi ngủ sớm, nhưng cuối cùng mình lại lướt điện thoại tới nửa đêm.',
    target: 'Even though I meant to sleep early last night, I ended up scrolling until midnight.',
    slots: [
      { label: 'Nhượng bộ', answer: 'Even though' },
      { label: 'Dự tính ban đầu', answer: 'I meant to sleep early last night,' },
      { label: 'Kết quả thực tế', answer: 'I ended up scrolling' },
      { label: 'Mốc thời gian', answer: 'until midnight.' }
    ],
    distractors: ['but', 'Even though ... but', 'I finally scroll'],
    grammarNote: 'Sau "Even though" không thêm "but" ở vế sau! "end up" luôn đi với V-ing.'
  },
  {
    id: 'cp-3',
    viIntent: 'Điều mình thích nhất ở phương pháp Shadowing là nó giúp mình nói có ngữ điệu hơn mà không cần dịch từng chữ.',
    target: 'What I love about shadowing is that it improves my intonation without translating every word.',
    slots: [
      { label: 'Cụm chủ ngữ', answer: 'What I love about shadowing' },
      { label: 'Động từ nối', answer: 'is that' },
      { label: 'Lợi ích chính', answer: 'it improves my intonation' },
      { label: 'Mở rộng cách thức', answer: 'without translating every word.' }
    ],
    distractors: ['I very love', 'for not translate', 'is it improve'],
    grammarNote: 'Sau giới từ "without" luôn dùng V-ing ("without translating").'
  },
  {
    id: 'cp-4',
    viIntent: 'Một mặt mạng xã hội giúp giữ liên lạc, nhưng mặt khác nó rất dễ làm mình mất tập trung.',
    target: 'On the one hand, social media keeps us connected, yet on the other hand, it easily distracts me.',
    slots: [
      { label: 'Mở đầu hai chiều', answer: 'On the one hand,' },
      { label: 'Lợi ích', answer: 'social media keeps us connected,' },
      { label: 'Chuyển hướng mềm', answer: 'yet on the other hand,' },
      { label: 'Hệ quả trái ngược', answer: 'it easily distracts me.' }
    ],
    distractors: ['Beside that,', 'make me easy distract', 'though but'],
    grammarNote: 'Dùng "keeps us connected" (keep + O + adj/P2) chuẩn xác và ngắn gọn hơn "help we contact".'
  },
  {
    id: 'cp-5',
    viIntent: 'Nhìn lại thì việc bị kẹt mưa hôm đó hóa ra lại là trong cái rủi có cái may.',
    target: 'Looking back, getting stuck in the rain turned out to be a blessing in disguise.',
    slots: [
      { label: 'Dẫn chốt bài học', answer: 'Looking back,' },
      { label: 'Sự việc (V-ing)', answer: 'getting stuck in the rain' },
      { label: 'Động từ chuyển biến', answer: 'turned out to be' },
      { label: 'Thành ngữ chốt', answer: 'a blessing in disguise.' }
    ],
    distractors: ['get stuck in rain', 'was become to', 'a lucky bad thing.'],
    grammarNote: 'Dùng cụm V-ing ("getting stuck...") làm chủ ngữ của câu để nói tự nhiên như người bản xứ.'
  },
  {
    id: 'cp-6',
    viIntent: 'Mình hiểu góc nhìn của bạn, nhưng suy cho cùng thì điều quan trọng là thực hành nói ra tiếng mỗi ngày.',
    target: 'I see where you’re coming from, but it really comes down to practicing out loud daily.',
    slots: [
      { label: 'Công nhận ý đối phương', answer: 'I see where you’re coming from,' },
      { label: 'Phản biện nhẹ', answer: 'but it really comes down to' },
      { label: 'Hành động cốt lõi', answer: 'practicing out loud' },
      { label: 'Tần suất', answer: 'daily.' }
    ],
    distractors: ['You are wrong because', 'practice speak loud', 'come down with'],
    grammarNote: '"comes down to + V-ing/Noun" (to ở đây là giới từ, nên sau nó dùng V-ing: practicing).'
  }
];

window.SOPHIA_DATA.ideaLadders = [
  {
    id: 'lad-1',
    topic: 'Nói về thói quen buổi tối',
    vnThought: 'Buổi tối tôi hay mệt nên chỉ thích xem phim hoặc nghe nhạc ở nhà cho thoải mái.',
    level1: {
      tag: 'Mức A2 (Dịch trực tiếp — hơi rời rạc)',
      text: 'In the evening I very tired. So I stay at home and watch movie or listen music. It make me comfortable.',
      issues: ['Thiếu động từ to be ("I am very tired")', '"very tired" đúng, nhưng câu bị đứt đoạn', '"listen music" thiếu giới từ "to"', '"It make" thiếu -s chia ngôi ba số ít']
    },
    level2: {
      tag: 'Mức B1 (Đúng ngữ pháp & có nối ý)',
      text: 'After work, I usually feel quite tired, so I prefer staying home to watch a movie or listen to music to relax.',
      gains: ['Chia đúng "feel quite tired"', 'Dùng đúng "prefer + V-ing" và "listen to music"']
    },
    level3: {
      tag: 'Mức B2 Tự nhiên (Tư duy theo cụm Chunk)',
      text: 'By the end of the day, I’m usually pretty wiped out, so I like to wind down at home with a good show or some chill music.',
      chunksUsed: ['By the end of the day', 'pretty wiped out', 'wind down', 'chill music']
    }
  },
  {
    id: 'lad-2',
    topic: 'Nói về việc học tiếng Anh giao tiếp',
    vnThought: 'Tôi hiểu nhiều khi nghe nhưng lúc nói lại hay quên từ và nghĩ hơi lâu.',
    level1: {
      tag: 'Mức A2 (Dịch theo từng chữ)',
      text: 'I can understand when listen. But when I speak, I forget vocabulary and think very long time.',
      issues: ['"when listen" thiếu chủ ngữ hoặc V-ing ("when listening")', '"think very long time" dịch nguyên từ tiếng Việt']
    },
    level2: {
      tag: 'Mức B1 (Rõ ràng, đúng cấu trúc)',
      text: 'I can understand most of what I hear, yet when I try to speak, I often blank on words and take too long to build sentences.',
      gains: ['Diễn đạt mượt "most of what I hear"', 'Dùng động từ "blank on words" thay cho "forget vocabulary"']
    },
    level3: {
      tag: 'Mức B2 Tự nhiên (Tư duy phản xạ)',
      text: 'My passive listening is pretty solid, but speaking on the spot is a different story—I still catch myself translating in my head and getting stuck for the right phrase.',
      chunksUsed: ['passive listening is pretty solid', 'on the spot', 'is a different story', 'catch myself translating']
    }
  },
  {
    id: 'lad-3',
    topic: 'Nói về việc chọn làm việc nhóm hay làm một mình',
    vnThought: 'Tôi thích làm việc nhóm vì có nhiều ý tưởng mới, nhưng đôi khi cũng cần thời gian làm một mình.',
    level1: {
      tag: 'Mức A2 (Cứng & lặp từ)',
      text: 'I like teamwork because many new idea. But sometime I also need time work alone.',
      issues: ['"because many new idea" thiếu mệnh đề chủ-vị ("because it brings many new ideas")', '"sometime" khác với "sometimes"', 'Thiếu "to" trước "work alone"']
    },
    level2: {
      tag: 'Mức B1 (Cân bằng 2 vế)',
      text: 'I enjoy working in a team because we can bounce ideas off each other, though I also need some quiet time to focus on my own.',
      gains: ['Cụm tự nhiên "bounce ideas off each other"', 'Chuyển ý mềm với ", though..."']
    },
    level3: {
      tag: 'Mức B2 Tự nhiên (Chuyên nghiệp & linh hoạt)',
      text: 'I lean toward collaborating when brainstorming since bouncing ideas off teammates sparks creativity, but when it comes to deep execution, I do my best work solo.',
      chunksUsed: ['I lean toward...', 'bouncing ideas off', 'when it comes to...', 'do my best work solo']
    }
  },
  {
    id: 'lad-4',
    topic: 'Phản hồi khi nhận được một câu hỏi khó trong hội thoại',
    vnThought: 'Câu hỏi này hơi khó, để tôi suy nghĩ một chút rồi trả lời nhé.',
    level1: {
      tag: 'Mức A2 (Trực dịch — dễ gây ngắt mạch)',
      text: 'This question is difficult. Wait me a little to think.',
      issues: ['"Wait me" sai cấu trúc ("Wait for me" hoặc "Give me a second")', 'Nghe hơi đột ngột khi nói chuyện tự nhiên']
    },
    level2: {
      tag: 'Mức B1 (Lịch sự hơn)',
      text: 'That is a tough question—give me a quick second to think about how to explain it.',
      gains: ['Mở đầu bằng nhận xét thân thiện', 'Dùng "give me a quick second" rất tự nhiên']
    },
    level3: {
      tag: 'Mức B2 Tự nhiên (Kiểm soát nhịp hội thoại)',
      text: 'Ooh, that’s a really good question—let me gather my thoughts for a second. From how I see it...',
      chunksUsed: ['let me gather my thoughts', 'for a second', 'From how I see it']
    }
  }
];

window.SOPHIA_DATA.rescueKit = [
  {
    category: 'Mua thêm 2–3 giây suy nghĩ tự nhiên',
    color: '#D95D39',
    phrases: [
      { en: "Let me gather my thoughts for a second.", vi: "Để mình sắp xếp lại ý một giây nhé." },
      { en: "That’s a great question—how should I put this...", vi: "Câu hỏi hay đấy — nên diễn đạt sao cho rõ nhỉ..." },
      { en: "Off the top of my head, I’d say...", vi: "Nghĩ nhanh ngay lúc này thì mình thấy..." },
      { en: "Honestly, I haven’t thought much about that, but...", vi: "Thật ra mình chưa nghĩ sâu vụ này, nhưng mà..." }
    ]
  },
  {
    category: 'Khi quên đúng từ vựng ("Bí từ" giữa câu)',
    color: '#0F766E',
    phrases: [
      { en: "I blanked on the exact word, but it’s kind of like...", vi: "Mình chợt quên từ chính xác rồi, nó kiểu như là..." },
      { en: "You know that thing you use when you want to...?", vi: "Bạn biết cái thứ mình hay dùng lúc muốn... không?" },
      { en: "What I’m trying to say is...", vi: "Ý mình đang cố diễn đạt là..." },
      { en: "It’s basically the opposite of...", vi: "Nói đơn giản thì nó trái ngược với..." }
    ]
  },
  {
    category: 'Tự sửa câu nói ngay khi vừa lỡ nói sai',
    color: '#4338CA',
    phrases: [
      { en: "Wait—let me rephrase that.", vi: "Khoan — để mình nói lại câu đó cho gọn hơn." },
      { en: "Actually, what I meant to say was...", vi: "Thật ra điều mình muốn nói là..." },
      { en: "Or better yet, ...", vi: "Hoặc nói cách khác chuẩn hơn là..." },
      { en: "Does that make sense?", vi: "Mình giải thích vậy có dễ hiểu không?" }
    ]
  }
];
