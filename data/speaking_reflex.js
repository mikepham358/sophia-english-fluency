// data/speaking_reflex.js
// Kho chủ đề Speaking thực tế (Kể chuyện & Trình bày quan điểm + Mermaid Mindmap)
// + 18 thẻ Phản xạ ngẫu nhiên 3 giây + 6 Hội thoại nhập vai đa lượt có Tình huống bất ngờ (Plot Twist)

window.SOPHIA_DATA = window.SOPHIA_DATA || {};

window.SOPHIA_DATA.speakingPrompts = [
  {
    id: 'sp-story-1',
    mode: 'story',
    topicId: 'storytelling',
    title: 'A Small Plan That Took an Unexpected Turn',
    viLabel: 'Kể chuyện: Một kế hoạch nhỏ rẽ sang hướng bất ngờ',
    prompt: 'Tell me about a day when a normal plan suddenly changed—and how you handled it.',
    prepSeconds: 20,
    targetSeconds: 90,
    targetChunks: ['meant to', 'out of nowhere', 'ended up', 'turned out to be', 'looking back'],
    scaffolds: [
      { step: '1. Setting (Bối cảnh)', prompt: 'When & where? What did you plan? ("A few months ago, I meant to...")' },
      { step: '2. Twist (Biến cố)', prompt: 'What changed suddenly? ("Just as I..., out of nowhere...")' },
      { step: '3. Action & Feeling (Phản ứng)', prompt: 'How did you adapt? ("Instead of panicking, I ended up...")' },
      { step: '4. Takeaway (Bài học)', prompt: 'How do you feel about it now? ("Looking back, it turned out to be...")' }
    ],
    mermaidCode: `mindmap
  root((Unexpected Turn))
    Setting
      "meant to..."
      normal day
      weather / schedule
    The Twist
      "out of nowhere"
      missed / delayed
      "caught off guard"
    Reaction
      "figure things out"
      "ended up + V-ing"
      kept calm
    Ending
      "turned out to be"
      "blessing in disguise"
      "looking back"`
  },
  {
    id: 'sp-story-2',
    mode: 'story',
    topicId: 'travel-unexpected',
    title: 'A Memorable Meal or Cafe Discovery',
    viLabel: 'Kể chuyện: Lần tình cờ tìm thấy một quán ăn / cà phê tuyệt vời',
    prompt: 'Describe a memorable food or cafe experience you had, either alone or with someone special.',
    prepSeconds: 20,
    targetSeconds: 90,
    targetChunks: ['go-to spot', 'change of scenery', 'hit the spot', 'worth every penny', 'go for'],
    scaffolds: [
      { step: '1. Why you went', prompt: 'Were you tired, curious, or meeting someone? ("I needed a change of scenery, so...")' },
      { step: '2. First impression', prompt: 'Atmosphere & smell ("As soon as I walked in...")' },
      { step: '3. What you ordered', prompt: 'Drink/food & taste ("I decided to go for... and it really hit the spot.")' },
      { step: '4. Why it stuck', prompt: 'Would you go back? ("Since then, it has become my go-to spot.")' }
    ],
    mermaidCode: `mindmap
  root((Memorable Cafe))
    Why I Went
      "change of scenery"
      rainy / tired
      meet a friend
    The Vibe
      cozy corner
      music / aroma
      friendly staff
    The Order
      "go for + drink"
      not overly sweet
      "hit the spot"
    Takeaway
      "my go-to spot"
      "worth every penny"`
  },
  {
    id: 'sp-story-3',
    mode: 'story',
    topicId: 'work-balance',
    title: 'Overcoming a Busy Week Without Burning Out',
    viLabel: 'Kể chuyện: Một tuần siêu bận rộn và cách bạn vượt qua',
    prompt: 'Share a story about a time you had too much on your plate and how you managed to get through it.',
    prepSeconds: 20,
    targetSeconds: 90,
    targetChunks: ['on my plate', 'caught up in', 'lose track of time', 'scale it back', 'wind down'],
    scaffolds: [
      { step: '1. The Pressure', prompt: 'Why was it hectic? ("Last month I had a lot on my plate because...")' },
      { step: '2. The Struggle', prompt: 'What happened mid-week? ("I got so caught up in... that I started to...")' },
      { step: '3. The Turning Point', prompt: 'What adjustment did you make? ("I realized I had to scale things back and...")' },
      { step: '4. Result', prompt: 'How did it end? ("In the end, making time to wind down actually helped me...")' }
    ],
    mermaidCode: `mindmap
  root((Busy Week))
    Pressure
      "a lot on my plate"
      back-to-back tasks
      tight deadlines
    Warning Signs
      "lose track of time"
      skipping breaks
      almost burned out
    Adjustment
      prioritize top 3
      "scale it back"
      phone on silent
    Recovery
      "wind down"
      "paid off"`
  },
  {
    id: 'sp-opinion-1',
    mode: 'opinion',
    topicId: 'opinions-choices',
    title: 'Working in a Cafe vs. Working from Home',
    viLabel: 'Quan điểm: Làm việc/học ở quán cà phê hay ở nhà hiệu quả hơn?',
    prompt: 'Do you prefer studying or working at home or in a cafe? Explain your perspective with reasons and examples.',
    prepSeconds: 15,
    targetSeconds: 90,
    targetChunks: ['lean toward', 'on the one hand', 'get in the zone', 'the downside is', 'comes down to'],
    scaffolds: [
      { step: '1. Point (Lập trường)', prompt: 'State your preference smoothly ("Personally, I lean toward...")' },
      { step: '2. Reason (Lý do chính)', prompt: 'Why does it work for you? ("Mainly because it helps me get in the zone...")' },
      { step: '3. Concession (Nhượng bộ 2 chiều)', prompt: 'Admit the other side ("On the one hand... The downside is...")' },
      { step: '4. Wrap-up (Chốt)', prompt: 'Tie it together ("So overall, it really comes down to what kind of task I’m doing.")' }
    ],
    mermaidCode: `mindmap
  root((Cafe vs Home))
    My Stance
      "I lean toward..."
      depends on task
    Cafe Upside
      "change of scenery"
      ambient energy
      "get in the zone"
    Cafe Downside
      noise / pricey
      seat hunting
    Conclusion
      "comes down to..."
      mix both`
  },
  {
    id: 'sp-opinion-2',
    mode: 'opinion',
    topicId: 'tech-habits',
    title: 'Should We Quit Social Media or Just Set Boundaries?',
    viLabel: 'Quan điểm: Có nên bỏ mạng xã hội hay chỉ cần đặt giới hạn?',
    prompt: 'Some people say quitting social media is the only way to stay focused. What is your take on this?',
    prepSeconds: 15,
    targetSeconds: 90,
    targetChunks: ['double-edged sword', 'see where you’re coming from', 'scroll mindlessly', 'grain of salt', 'what works for me'],
    scaffolds: [
      { step: '1. Nuanced Stance', prompt: 'Show balance ("I see where people are coming from, yet I think social media is a double-edged sword.")' },
      { step: '2. Problem', prompt: 'What’s the real trap? ("When I’m tired, I catch myself scrolling mindlessly...")' },
      { step: '3. Personal Strategy', prompt: 'What works instead of quitting? ("Rather than deleting everything, what works for me is...")' },
      { step: '4. Final Take', prompt: 'Summarize clearly ("At the end of the day, it’s about using it intentionally.")' }
    ],
    mermaidCode: `mindmap
  root((Social Media))
    Nuance
      "double-edged sword"
      keep in touch
      vs distraction
    The Trap
      "scroll mindlessly"
      compare with others
      "grain of salt"
    Practical Fix
      "what works for me"
      mute notifications
      time limits
    Closing
      tool vs habit`
  },
  {
    id: 'sp-opinion-3',
    mode: 'opinion',
    topicId: 'opinions-choices',
    title: 'Perfect Grammar vs. Confident Flow in Daily Conversation',
    viLabel: 'Quan điểm: Giao tiếp hằng ngày cần đúng ngữ pháp tuyệt đối hay phản xạ tự tin?',
    prompt: 'In everyday English conversation, which matters more: speaking accurately without mistakes, or speaking smoothly and fixing errors later?',
    prepSeconds: 15,
    targetSeconds: 90,
    targetChunks: ['from my experience', 'at a loss for words', 'let me rephrase', 'pay off', 'comes down to'],
    scaffolds: [
      { step: '1. Clear Stance', prompt: 'Answer immediately ("From my experience, smooth flow matters more at first because...")' },
      { step: '2. Why perfection backfires', prompt: 'What happens when you over-monitor? ("If I worry too much about every tense, I freeze up...")' },
      { step: '3. Balance (Why feedback still matters)', prompt: 'Why combine with correction? ("That said, getting feedback after speaking helps me clean up...")' },
      { step: '4. Closing', prompt: 'Strong ending ("Ultimately, confidence keeps the conversation alive, and accuracy grows over time.")' }
    ],
    mermaidCode: `mindmap
  root((Flow vs Accuracy))
    My View
      "From my experience"
      flow comes first
    Overthinking Trap
      translate in head
      lose rhythm
      miss natural replies
    Smart Balance
      speak first
      self-correct softly
      coach feedback
    Long-Term
      "pays off in the long run"`
  }
];

window.SOPHIA_DATA.reflexPrompts = [
  {
    id: 'rx-1',
    category: 'Social / Bạn bè',
    situation: 'A friend asks: "Hey! Long time no see—how have you been holding up lately?"',
    viContext: 'Trả lời trong 2–3 câu tự nhiên (đừng chỉ nói "I’m fine") + hỏi ngược lại bạn!',
    suggestedChunks: ['pretty hectic', 'have a lot on my plate', 'How about you?'],
    sampleReply: "Honestly, this month has been pretty hectic with work, so I’ve had a lot on my plate—but I’m surviving! How about you, anything new?"
  },
  {
    id: 'rx-2',
    category: 'Work / Bị hỏi bất ngờ',
    situation: 'In a casual meeting someone asks: "Sophia, what’s your take on this new schedule?" (Bạn chưa kịp nghĩ kỹ!)',
    viContext: 'Mua thêm 2 giây tự nhiên bằng cụm câu giờ rồi nêu 1 ý đơn giản.',
    suggestedChunks: ['gather my thoughts', 'Off the top of my head', 'the upside is'],
    sampleReply: "Ooh, let me gather my thoughts for a second. Off the top of my head, the upside is we finish earlier, though Monday mornings might feel tight."
  },
  {
    id: 'rx-3',
    category: 'Bí từ giữa câu!',
    situation: 'You want to talk about a "bình giữ nhiệt" (thermos/insulated bottle) or "máy lọc không khí", and you suddenly forget the English noun!',
    viContext: 'Tuyệt đối KHÔNG im lặng — hãy dùng cụm giải thích vòng ngay lập tức!',
    suggestedChunks: ['blanked on the word', 'kind of like', 'you use it to'],
    sampleReply: "Sorry, I blanked on the exact word—it’s kind of like a bottle you use to keep your coffee hot for hours."
  },
  {
    id: 'rx-4',
    category: 'Café / Đổi gió',
    situation: 'Your coworker asks: "Why are you working at this cafe instead of staying home today?"',
    viContext: 'Nêu 1 lý do cảm xúc + 1 lợi ích.',
    suggestedChunks: ['a change of scenery', 'get in the zone', 'go-to spot'],
    sampleReply: "I just needed a change of scenery! Sitting at home all week drains me, and this place is my go-to spot to get back in the zone."
  },
  {
    id: 'rx-5',
    category: 'Lỡ hẹn / Xin lỗi khéo',
    situation: 'You arrive 10 minutes late to meet a friend because you lost track of time on a call.',
    viContext: 'Xin lỗi ngắn gọn, giải thích tự nhiên, chuyển sang câu hỏi tích cực.',
    suggestedChunks: ['caught up in', 'lost track of time', 'So sorry to keep you waiting'],
    sampleReply: "So sorry to keep you waiting! I got caught up in a work call and completely lost track of time. Have you ordered yet?"
  },
  {
    id: 'rx-6',
    category: 'Phản đối lịch sự',
    situation: 'A friend says: "Honestly, learning English by speaking without studying grammar at all is useless."',
    viContext: 'Phản biện mềm mại — công nhận phần đúng trước rồi đưa góc nhìn của bạn.',
    suggestedChunks: ['see where you’re coming from', 'at the same time', 'comes down to'],
    sampleReply: "I see where you’re coming from, because basics definitely matter. At the same time, if you never speak out loud, all those rules stay stuck in your head."
  },
  {
    id: 'rx-7',
    category: 'Từ chối khéo',
    situation: 'Someone invites you out on Friday night, but you are exhausted and want to rest.',
    viContext: 'Từ chối ấm áp + hẹn dịp khác.',
    suggestedChunks: ['wiped out', 'wind down', 'rain check'],
    sampleReply: "That sounds super fun, honestly, but I’m pretty wiped out from this week and really need to wind down tonight. Can we take a rain check for next weekend?"
  },
  {
    id: 'rx-8',
    category: 'Sự cố nhỏ',
    situation: 'At a restaurant, the waiter brings you hot tea instead of iced coffee.',
    viContext: 'Nhắc nhẹ lịch sự bằng cụm "slight mix-up".',
    suggestedChunks: ['Excuse me', 'slight mix-up', 'actually ordered'],
    sampleReply: "Excuse me, I think there might be a slight mix-up—I actually ordered an iced coffee instead of hot tea. Could we swap that when you get a chance?"
  },
  {
    id: 'rx-9',
    category: 'Gợi ý món ăn',
    situation: 'A foreign visitor asks you: "What local dish should I try tonight if it’s raining outside?"',
    viContext: 'Gợi ý món + miêu tả cảm giác ngon bằng cụm tự nhiên.',
    suggestedChunks: ['go for', 'hit the spot', 'worth trying'],
    sampleReply: "If it’s raining, definitely go for a hot bowl of pho or bun bo. Nothing beats warm broth on a gloomy evening—it really hits the spot!"
  },
  {
    id: 'rx-10',
    category: 'Kể nhanh cuối tuần',
    situation: 'Monday morning small talk: "How was your weekend? Do anything exciting?"',
    viContext: 'Kể 1 việc nhỏ theo kiểu "dự tính khác, thực tế khác" hoặc "nghỉ ngơi đơn giản".',
    suggestedChunks: ['meant to', 'ended up', 'recharge my batteries'],
    sampleReply: "Pretty chill, actually! I meant to clean my whole room, but I ended up reading and napping most of Sunday—honestly, it really helped me recharge my batteries."
  },
  {
    id: 'rx-11',
    category: 'Thói quen công nghệ',
    situation: 'Someone asks: "Why do you put your phone face-down while we’re talking?"',
    viContext: 'Giải thích tích cực, thân thiện.',
    suggestedChunks: ['easy to get distracted', 'make a point of', 'stay present'],
    sampleReply: "Oh, just because notifications pull my attention away so easily! I make a point of keeping it out of sight so I can actually stay present."
  },
  {
    id: 'rx-12',
    category: 'Tự sửa lỗi khi nói',
    situation: 'You just accidentally said "Yesterday I go to the gym" and noticed right after.',
    viContext: 'Không cần hoảng! Dùng cụm tự sửa mượt rồi nói tiếp.',
    suggestedChunks: ['Wait—I meant', 'went', 'anyway'],
    sampleReply: "Yesterday I go—wait, I meant went—to the gym for the first time in weeks, and my legs are still sore today!"
  }
];

window.SOPHIA_DATA.roleplays = [
  {
    id: 'rp-1',
    title: 'Bumping Into an Ex-Colleague at a Coffee Shop',
    viTitle: 'Tình cờ gặp đồng nghiệp cũ ở quán cà phê',
    partnerName: 'Alex (Old Colleague)',
    level: 'B1+ Reflex',
    turns: [
      {
        partnerLine: "Hey, Sophia! Is that you? I haven’t seen you in ages! What brings you to this neighborhood?",
        partnerMood: 'Surprised & friendly',
        cueVi: 'Chào thân thiện + nói bạn ghé đổi gió / làm việc + hỏi thăm lại Alex.',
        hintChunks: ['Great seeing you!', 'a change of scenery', 'How have you been holding up?'],
        quickOptions: [
          { label: 'Thân mật + Đổi gió', text: "Alex! Great seeing you! I just needed a change of scenery to get some work done. How have you been holding up?" },
          { label: 'Ngắn gọn + Hẹn việc', text: "Hey Alex! Long time no see. I’m actually meeting a friend nearby soon, just grabbing a quick coffee. What about you?" }
        ]
      },
      {
        partnerLine: "I’m doing pretty well, just started a new project! By the way, how’s your current job going? Still super busy?",
        partnerMood: 'Curious',
        cueVi: 'Chia sẻ thật về nhịp công việc tuần này (bận nhưng kiểm soát được).',
        hintChunks: ['pretty hectic', 'a lot on my plate', 'make a point of'],
        quickOptions: [
          { label: 'Bận nhưng biết cân bằng', text: "This week’s been pretty hectic—I definitely have a lot on my plate. Still, I make a point of logging off by seven to wind down." },
          { label: 'Ổn định & học cái mới', text: "Actually, it’s been intense in a good way. I get caught up in new tasks easily, so time flies!" }
        ]
      },
      {
        isTwist: true,
        twistBanner: '⚡ PLOT TWIST! Đối phương bất ngờ rủ đi ăn trưa ngay bây giờ nhưng bạn có lịch khác trong 20 phút nữa!',
        partnerLine: "Wait—I’m actually about to grab lunch at that noodle spot next door. Wanna join me for an hour?",
        partnerMood: 'Spontaneous invite',
        cueVi: 'Từ chối khéo, giải thích ngắn lý do + chủ động đề xuất hẹn tuần sau!',
        hintChunks: ['I’d love to, honestly, but...', 'rain check', 'keep in touch'],
        quickOptions: [
          { label: 'Từ chối ấm áp + Hẹn tuần sau', text: "Oh, I’d love to, honestly, but I have a meeting in twenty minutes! Can we take a rain check for next week? Let’s keep in touch!" },
          { label: 'Giải pháp nhanh 10 phút', text: "I wish I could stay an hour, though I have to run soon! Let’s chat for ten minutes while my coffee’s ready, and grab lunch next Friday?" }
        ]
      }
    ],
    closingLine: "Totally fair! Text me next week—so good running into you, Sophia!"
  },
  {
    id: 'rp-2',
    title: 'Polite Disagreement in a Team Brainstorm',
    viTitle: 'Bất đồng quan điểm nhẹ nhàng trong buổi họp nhóm',
    partnerName: 'Jordan (Teammate)',
    level: 'B2 Nuance',
    turns: [
      {
        partnerLine: "So for next month’s launch, I think we should skip user interviews completely and just build what we think looks cool. Saves time, right?",
        partnerMood: 'Rushed & confident',
        cueVi: 'Công nhận lý do "tiết kiệm thời gian" trước, rồi nêu băn khoăn nhẹ nhàng.',
        hintChunks: ['I see where you’re coming from, but...', 'the downside is', 'double-edged sword'],
        quickOptions: [
          { label: 'Mềm mỏng hai chiều', text: "I see where you’re coming from—skipping interviews definitely saves time upfront. The downside is we might build something users don’t actually need." },
          { label: 'Đề xuất phương án giữa', text: "That’s a valid point about speed, though what if we scale it back and do just five quick 15-minute chats?" }
        ]
      },
      {
        partnerLine: "Hmm, five interviews still feels slow. Won’t people just tell us what we want to hear anyway?",
        partnerMood: 'Skeptical',
        cueVi: 'Bảo vệ lập trường bằng 1 ví dụ / kinh nghiệm cá nhân ngắn gọn.',
        hintChunks: ['From my experience', 'caught off guard', 'pays off in the long run'],
        quickOptions: [
          { label: 'Dùng kinh nghiệm thực tế', text: "Fair concern! Yet from my experience, even a few honest users highlight bugs we didn’t notice—it really pays off in the long run." },
          { label: 'Giải pháp câu hỏi mở', text: "If we ask about real habits instead of opinions, we get honest clues. Let’s take feedback with a grain of salt and focus on patterns." }
        ]
      },
      {
        isTwist: true,
        twistBanner: '⚡ PLOT TWIST! Sếp vừa nhắn tin cắt deadline sớm hơn 3 ngày — bạn ứng biến thế nào?',
        partnerLine: "Whoa, look at Slack—our manager just moved the demo up by three days! Now what do you suggest?",
        partnerMood: 'Pressured',
        cueVi: 'Điều chỉnh linh hoạt ("play it by ear" / "scale it back") để chốt giải pháp thực tế!',
        hintChunks: ['In that case', 'scale it back', 'comes down to'],
        quickOptions: [
          { label: 'Linh hoạt thực tế', text: "Okay, in that case, let’s scale it back to two quick user checks tomorrow morning—that way we stay fast without flying blind." },
          { label: 'Chốt ưu tiên ngay', text: "Got it—it really comes down to shipping cleanly now. Let’s build the core today and test it with three teammates tonight!" }
        ]
      }
    ],
    closingLine: "Now that’s a smart middle ground. Let’s split the tasks and knock this out!"
  },
  {
    id: 'rp-3',
    title: 'Hotel Check-In Mix-Up After Midnight',
    viTitle: 'Xử lý nhầm lẫn đặt phòng lúc nửa đêm khi đi du lịch',
    partnerName: 'Receptionist',
    level: 'B1+ Practical',
    turns: [
      {
        partnerLine: "Good evening! Welcome to Horizon Hotel. Hmm... let me check your name again. I’m seeing a reservation for tomorrow night, not tonight.",
        partnerMood: 'Apologetic but unsure',
        cueVi: 'Giữ bình tĩnh, nói có "slight mix-up" và đưa mã xác nhận.',
        hintChunks: ['slight mix-up', 'losing my cool', 'confirmation email'],
        quickOptions: [
          { label: 'Bình tĩnh & lịch sự', text: "Oh, I think there might be a slight mix-up. Let me show you my confirmation email—it’s definitely booked for tonight." },
          { label: 'Hỏi giải pháp ngay', text: "Hmm, that’s odd! Here’s my booking receipt for today. Could you double-check if there’s another room available?" }
        ]
      },
      {
        partnerLine: "Oh! You’re right, our system glitched during the transfer. Unfortunately, standard rooms are sold out tonight.",
        partnerMood: 'Worried',
        cueVi: 'Không nổi nóng; đề nghị khéo léo xem có phòng nâng hạng hoặc giải pháp thay thế nào không.',
        hintChunks: ['figure things out', 'end up', 'is there any chance'],
        quickOptions: [
          { label: 'Linh hoạt tìm phương án', text: "I totally understand systems glitch sometimes—no worries. Is there any chance you have another room type available so we can figure things out tonight?" },
          { label: 'Nhấn mạnh hoàn cảnh mệt', text: "We just got off a late flight and are pretty wiped out. Could we possibly upgrade for tonight at no extra charge?" }
        ]
      },
      {
        isTwist: true,
        twistBanner: '⚡ PLOT TWIST! Lễ tân đề xuất 2 lựa chọn: đổi sang khách sạn đối tác cách 10 phút đi taxi (họ trả tiền xe) HOẶC ở phòng nhỏ hơn tối nay rồi sáng mai chuyển sang phòng có ban công!',
        partnerLine: "Actually, we have two options: we can pay for a taxi to our sister hotel ten minutes away, or give you a cozy single room tonight and upgrade you to a balcony suite tomorrow morning.",
        partnerMood: 'Helpful',
        cueVi: 'Chọn phương án bạn thích + giải thích nhanh 1 câu lý do!',
        hintChunks: ['lean toward', 'worth it', 'play it by ear'],
        quickOptions: [
          { label: 'Chọn ở lại + nâng hạng mai', text: "I lean toward staying here tonight so we don’t have to move luggage twice—and getting a balcony suite tomorrow sounds like a blessing in disguise!" },
          { label: 'Chọn sang khách sạn đối tác', text: "If it’s only ten minutes away and you’re covering the cab, let’s go for the sister hotel so we can settle in right away." }
        ]
      }
    ],
    closingLine: "Done! Thank you so much for being so patient with us—have a restful night!"
  },
  {
    id: 'rp-4',
    title: 'Explaining Your English Goals to a New Language Partner',
    viTitle: 'Chia sẻ mục tiêu học nói tự nhiên với bạn luyện nói nước ngoài',
    partnerName: 'Maya (Language Partner)',
    level: 'B1+ Meta-Speaking',
    turns: [
      {
        partnerLine: "Hey Sophia! I’m excited to practice with you. Honestly, your English sounds great already—what are you hoping to work on most?",
        partnerMood: 'Warm & encouraging',
        cueVi: 'Nói thật điểm mạnh (nghe/đọc hiểu tốt) và điểm muốn cải thiện (bớt dịch, phản xạ nhanh, bớt bí từ).',
        hintChunks: ['understand most of what I hear', 'translate in my head', 'blank on words'],
        quickOptions: [
          { label: 'Chia sẻ đúng mục tiêu của Sophia', text: "Thanks! I understand most of what I hear, yet when I speak I still translate in my head and sometimes blank on the right phrase." },
          { label: 'Tập trung vào phản xạ', text: "Appreciate that! What I want most is faster reflexes—being able to share opinions smoothly without overthinking grammar." }
        ]
      },
      {
        partnerLine: "Oh, totally relatable! What kind of practice actually helps you feel more natural so far?",
        partnerMood: 'Engaged',
        cueVi: 'Kể về phương pháp Shadowing bạn đang dùng + mong muốn kết hợp hội thoại thực tế.',
        hintChunks: ['make a point of', 'what works for me', 'build sentences'],
        quickOptions: [
          { label: 'Kết hợp Shadowing + Giao tiếp', text: "Shadowing has helped my pronunciation a lot, so now I want to combine it with real-life storytelling and quick Q&A." },
          { label: 'Học theo cụm từ', text: "What works for me is learning chunks instead of single words, plus getting live feedback when I phrase something awkwardly." }
        ]
      },
      {
        isTwist: true,
        twistBanner: '⚡ PLOT TWIST! Maya hỏi ngay 1 câu bất ngờ: "Vậy thử luôn nhé — 15 giây mô tả buổi sáng lý tưởng của bạn không cần chuẩn bị!"',
        partnerLine: "Awesome! Let’s test it right now—no overthinking! Tell me in 20 seconds: what does your ideal Sunday morning look like?",
        partnerMood: 'Playful challenge',
        cueVi: 'Bật ngay công thức: Ease into the day + Coffee/Food + No rush!',
        hintChunks: ['ease into the day', 'go-to spot', 'recharge my batteries'],
        quickOptions: [
          { label: 'Trả lời mượt bằng Chunks', text: "Honestly, my ideal Sunday is no alarm at all! I love to ease into the day with a slow coffee at my go-to spot and just recharge my batteries." },
          { label: 'Trả lời giàu chi tiết', text: "I’d leave my phone on silent, grab breakfast outdoors for a change of scenery, and read without worrying about deadlines." }
        ]
      }
    ],
    closingLine: "Wait—you didn’t even hesitate! That sounded super natural!"
  }
];
