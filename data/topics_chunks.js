// data/topics_chunks.js
// 9 bộ cụm từ & collocations giao tiếp theo chủ đề thực tế
// Thiết kế chống "bí từ" và bỏ thói quen dịch từng chữ Việt -> Anh

window.SOPHIA_DATA = window.SOPHIA_DATA || {};

window.SOPHIA_DATA.topicPacks = [
  {
    id: 'daily-rhythm',
    name: 'Daily Rhythm & Routines',
    viName: 'Nhịp sống & Thói quen hàng ngày',
    icon: 'sun',
    color: '#D95D39',
    summary: 'Các cụm từ nói về lịch trình, tâm trạng đầu ngày và thói quen lặp lại hằng ngày.',
    chunks: [
      {
        id: 'dr-1',
        chunk: 'hit the ground running',
        ipa: '/hɪt ðə ɡraʊnd ˈrʌnɪŋ/',
        viCue: 'bắt tay vào làm việc ngay đầy năng lượng',
        trap: 'Đừng dịch: "start fast work" → Hãy dùng: "hit the ground running"',
        examples: [
          'I like to check my top three tasks early so I can hit the ground running.',
          'After a quick coffee, I was ready to hit the ground running.'
        ],
        quickPrompt: 'What helps you hit the ground running in the morning?'
      },
      {
        id: 'dr-2',
        chunk: 'hit snooze',
        ipa: '/hɪt snuːz/',
        viCue: 'bấm nút tắt báo thức để ngủ nướng thêm',
        trap: 'Đừng dịch: "press alarm sleep more" → Hãy dùng: "hit snooze"',
        examples: [
          'I hit snooze twice this morning because it was raining outside.',
          'Try not to hit snooze if you have an early meeting.'
        ],
        quickPrompt: 'Do you usually wake up right away or hit snooze?'
      },
      {
        id: 'dr-3',
        chunk: 'ease into the day',
        ipa: '/iːz ˈɪntuː ðə deɪ/',
        viCue: 'bắt đầu ngày mới một cách từ tốn, nhẹ nhàng',
        trap: 'Đừng dịch: "start my day slowly gently" → Hãy dùng: "ease into the day"',
        examples: [
          'On weekends, I love to ease into the day with a slow breakfast.',
          'Listening to soft music helps me ease into the day.'
        ],
        quickPrompt: 'How do you like to ease into your weekend?'
      },
      {
        id: 'dr-4',
        chunk: 'end up + V-ing',
        ipa: '/end ʌp/',
        viCue: 'cuối cùng lại (làm gì ngoài dự tính)',
        trap: 'Đừng dịch: "finally I did..." → Dùng "end up + V-ing" nghe tự nhiên gấp đôi!',
        examples: [
          'I meant to sleep early, but I ended up scrolling until midnight.',
          'We couldn’t decide on a restaurant, so we ended up ordering pizza.'
        ],
        quickPrompt: 'Tell me about a time you ended up staying up too late.'
      },
      {
        id: 'dr-5',
        chunk: 'run errands',
        ipa: '/rʌn ˈerəndz/',
        viCue: 'đi làm mấy việc lặt vặt bên ngoài (mua đồ, gửi hàng...)',
        trap: 'Đừng dịch: "go do small outside works" → Hãy dùng: "run errands"',
        examples: [
          'I usually spend Saturday morning running errands around the neighborhood.',
          'Sorry I missed your call—I was out running errands.'
        ],
        quickPrompt: 'What errands do you usually have to run on weekends?'
      },
      {
        id: 'dr-6',
        chunk: 'call it a night',
        ipa: '/kɔːl ɪt ə naɪt/',
        viCue: 'nghỉ ngơi kết thúc một ngày / dừng cuộc chơi đi ngủ',
        trap: 'Đừng dịch: "stop today and go sleep" → Hãy dùng: "call it a night"',
        examples: [
          'I’m pretty wiped out, so I think I’ll call it a night early.',
          'After two hours of chatting, we decided to call it a night.'
        ],
        quickPrompt: 'What time do you usually call it a night on weekdays?'
      }
    ]
  },
  {
    id: 'work-balance',
    name: 'Work, Study & Mental Space',
    viName: 'Công việc, Áp lực & Cân bằng',
    icon: 'briefcase',
    color: '#0F766E',
    summary: 'Cụm từ diễn tả mức độ bận rộn, tập trung và cách xả hơi mà không dùng lặp mãi từ "busy".',
    chunks: [
      {
        id: 'wb-1',
        chunk: 'get caught up in',
        ipa: '/ɡet kɔːt ʌp ɪn/',
        viCue: 'bị cuốn vào (một việc gì đó đến quên xung quanh)',
        trap: 'Thay cho "very busy with" → Dùng "get caught up in"',
        examples: [
          'I got so caught up in replying to emails that I skipped lunch.',
          'It’s easy to get caught up in small details.'
        ],
        quickPrompt: 'What kind of task makes you get caught up in it for hours?'
      },
      {
        id: 'wb-2',
        chunk: 'have a lot on my plate',
        ipa: '/hæv ə lɒt ɒn maɪ pleɪt/',
        viCue: 'đang ôm khá nhiều việc cần xử lý',
        trap: 'Thay cho "I have many works to do" (sai ngữ pháp vì work không đếm được) → Dùng "have a lot on my plate"',
        examples: [
          'This month has been intense—I’ve had a lot on my plate at work.',
          'Even when I have a lot on my plate, I try not to panic.'
        ],
        quickPrompt: 'What do you do first when you have a lot on your plate?'
      },
      {
        id: 'wb-3',
        chunk: 'lose track of time',
        ipa: '/luːz træk əv taɪm/',
        viCue: 'quên bẵng mất thời gian trôi',
        trap: 'Đừng dịch: "forget the time" → Hãy dùng: "lose track of time"',
        examples: [
          'Whenever I talk to close friends, I completely lose track of time.',
          'I lost track of time and almost missed my bus.'
        ],
        quickPrompt: 'When was the last time you lost track of time?'
      },
      {
        id: 'wb-4',
        chunk: 'wind down',
        ipa: '/waɪnd daʊn/',
        viCue: 'thư giãn, hạ nhiệt sau một ngày căng thẳng',
        trap: 'Tự nhiên hơn nhiều so với "relax after work" lặp đi lặp lại.',
        examples: [
          'Taking a warm shower helps me wind down before bed.',
          'How do you usually wind down after a hectic week?'
        ],
        quickPrompt: 'What’s your favorite way to wind down after a long day?'
      },
      {
        id: 'wb-5',
        chunk: 'make a point of + V-ing',
        ipa: '/meɪk ə pɔɪnt əv/',
        viCue: 'cố tình duy trì / đặt nguyên tắc phải làm gì',
        trap: 'Đừng dịch: "I always try remember to..." → Dùng "I make a point of..."',
        examples: [
          'I make a point of practicing English out loud for ten minutes a day.',
          'She makes a point of never checking work messages on Sunday.'
        ],
        quickPrompt: 'What is one thing you make a point of doing every week?'
      },
      {
        id: 'wb-6',
        chunk: 'burn out',
        ipa: '/bɜːrn aʊt/',
        viCue: 'kiệt sức, cạn pin tinh thần do làm quá sức',
        trap: 'Đừng dịch: "very tired and no motivation" → Dùng "burn out"',
        examples: [
          'If you don’t take real breaks, you’re going to burn out quickly.',
          'I felt burned out after working three weekends in a row.'
        ],
        quickPrompt: 'What signs tell you that you are starting to burn out?'
      }
    ]
  },
  {
    id: 'food-cafe',
    name: 'Food, Cafes & Everyday Favorites',
    viName: 'Ẩm thực, Quán quen & Sở thích',
    icon: 'coffee',
    color: '#B45309',
    summary: 'Cụm từ tự nhiên thay cho "very delicious" và "very like" khi nói về ăn uống & địa điểm.',
    chunks: [
      {
        id: 'fc-1',
        chunk: 'my go-to spot',
        ipa: '/maɪ ˈɡoʊ tuː spɒt/',
        viCue: 'chỗ quen / quán ruột của mình',
        trap: 'Đừng dịch: "my favorite regular place" → Dùng "my go-to spot"',
        examples: [
          'There’s a quiet book cafe downtown that’s my go-to spot.',
          'What’s your go-to spot for lunch near your place?'
        ],
        quickPrompt: 'Do you have a go-to spot when you need to focus or chill?'
      },
      {
        id: 'fc-2',
        chunk: 'be really into / big on',
        ipa: '/bi ˈrɪəli ˈɪntuː/',
        viCue: 'rất mê / rất chuộng cái gì',
        trap: 'Tuyệt đối bỏ "I very like..." → Hãy dùng: "I’m really into..." hoặc "I’m not big on..."',
        examples: [
          'I’m really into Vietnamese iced coffee, though not too sweet.',
          'I’m not really big on crowded restaurants.'
        ],
        quickPrompt: 'What kind of food or drink are you really into lately?'
      },
      {
        id: 'fc-3',
        chunk: 'a change of scenery',
        ipa: '/ə tʃeɪndʒ əv ˈsiːnəri/',
        viCue: 'đổi gió, đổi không gian cho đỡ chán',
        trap: 'Đừng dịch: "change the environment for fresh" → Dùng "a change of scenery"',
        examples: [
          'Sometimes I work from a cafe just for a change of scenery.',
          'A weekend trip is great when you need a change of scenery.'
        ],
        quickPrompt: 'Where do you go when you need a change of scenery?'
      },
      {
        id: 'fc-4',
        chunk: 'hit the spot',
        ipa: '/hɪt ðə spɒt/',
        viCue: 'đã cái nư / đúng thứ mình đang thèm luôn',
        trap: 'Hay hơn nhiều so với "it is very good/tasty"!',
        examples: [
          'A hot bowl of pho on a rainy day really hits the spot.',
          'That cold lemonade totally hit the spot after walking.'
        ],
        quickPrompt: 'What food really hits the spot on a rainy day?'
      },
      {
        id: 'fc-5',
        chunk: 'go for + [lựa chọn]',
        ipa: '/ɡoʊ fɔːr/',
        viCue: 'chọn / gọi món gì đó',
        trap: 'Trong giao tiếp gọi món, "I’ll go for..." tự nhiên hơn "I choose...".',
        examples: [
          'I usually go for something light like a salad or soup.',
          'If I’m tired, I’ll go for a double espresso.'
        ],
        quickPrompt: 'At a cafe, do you usually go for coffee, tea, or something sweet?'
      },
      {
        id: 'fc-6',
        chunk: 'live up to the hype',
        ipa: '/lɪv ʌp tuː ðə haɪp/',
        viCue: 'ngon/hay đúng như lời đồn thổi',
        trap: 'Đừng dịch: "good like people review" → Dùng "live up to the hype"',
        examples: [
          'Everyone talked about that bakery, and honestly, it lived up to the hype.',
          'The restaurant looked trendy, but the food didn’t quite live up to the hype.'
        ],
        quickPrompt: 'Have you tried a viral place that didn’t live up to the hype?'
      }
    ]
  },
  {
    id: 'small-talk',
    name: 'Small Talk & Keeping Flow Alive',
    viName: 'Bắt chuyện & Duy trì mạch nói',
    icon: 'message-circle',
    color: '#4338CA',
    summary: 'Cụm từ giúp mở rộng câu trả lời, giữ mạch trò chuyện và hỏi lại tự nhiên không bị sượng.',
    chunks: [
      {
        id: 'st-1',
        chunk: 'Speaking of which, ...',
        ipa: '/ˈspiːkɪŋ əv wɪtʃ/',
        viCue: 'Nhắc chuyện đó mới nhớ...',
        trap: 'Giúp chuyển ý mượt ngay lập tức dựa trên điều người kia vừa nói.',
        examples: [
          'You mentioned Da Lat? Speaking of which, have you been there recently?',
          'Speaking of which, I should probably book my ticket soon.'
        ],
        quickPrompt: 'Practice connecting: Your friend says "I need a vacation." Reply with "Speaking of which..."'
      },
      {
        id: 'st-2',
        chunk: 'How have you been holding up?',
        ipa: '/haʊ hæv juː bɪn ˈhoʊldɪŋ ʌp/',
        viCue: 'Dạo này bạn xoay xở / ổn cả chứ? (quan tâm chân thành)',
        trap: 'Ấm áp hơn hẳn câu máy móc "How are you? I’m fine thank you."',
        examples: [
          'Hey, I heard work’s been crazy—how have you been holding up?',
          'Long time no see! How have you been holding up lately?'
        ],
        quickPrompt: 'How would you answer "How have you been holding up this week?" with 2 sentences?'
      },
      {
        id: 'st-3',
        chunk: 'run out of things to say',
        ipa: '/rʌn aʊt əv θɪŋz tə seɪ/',
        viCue: 'cạn ý, hết chuyện để nói',
        trap: 'Thay cho "no idea to talk more" → Dùng "run out of things to say"',
        examples: [
          'Whenever I run out of things to say, I ask about their weekend plans.',
          'With close friends, we never run out of things to say.'
        ],
        quickPrompt: 'What do you do when you feel like you’re running out of things to say?'
      },
      {
        id: 'st-4',
        chunk: 'What’s your take on...?',
        ipa: '/wɒts jʊər teɪk ɒn/',
        viCue: 'Góc nhìn / cảm nhận của bạn về ... thế nào?',
        trap: 'Tự nhiên và nhẹ nhàng hơn "What is your opinion about...?"',
        examples: [
          'What’s your take on working remotely versus going to the office?',
          'I’d love to hear your take on that new movie.'
        ],
        quickPrompt: 'Ask Teacher Mike: "What’s your take on..." about any topic!'
      },
      {
        id: 'st-5',
        chunk: 'To be fair, ...',
        ipa: '/tə bi feər/',
        viCue: 'Nói đi cũng phải nói lại / Công bằng mà nói thì...',
        trap: 'Tuyệt chiêu kéo dài câu trả lời bằng cách bổ sung góc nhìn thứ hai.',
        examples: [
          'The commute is annoying. To be fair, though, the office vibe is great.',
          'To be fair, he did warn us that the traffic would be heavy.'
        ],
        quickPrompt: 'Say one thing you dislike about mornings, then add "To be fair, though..."'
      },
      {
        id: 'st-6',
        chunk: 'That reminds me, ...',
        ipa: '/ðæt rɪˈmaɪndz miː/',
        viCue: 'Nghe vậy tự dưng nhớ ra là...',
        trap: 'Chuyển hướng sang câu chuyện của bản thân cực mượt.',
        examples: [
          'Oh, that reminds me—I meant to send you that podcast link!',
          'That reminds me of a funny story from last summer.'
        ],
        quickPrompt: 'Use "That reminds me..." to bring up something you almost forgot today.'
      }
    ]
  },
  {
    id: 'tech-habits',
    name: 'Tech, Focus & Modern Life',
    viName: 'Công nghệ, Tập trung & Đời sống số',
    icon: 'smartphone',
    color: '#0284C7',
    summary: 'Cụm từ diễn đạt thói quen dùng điện thoại, AI, làm việc sâu và cân bằng kỹ thuật số.',
    chunks: [
      {
        id: 'th-1',
        chunk: 'get back in the zone',
        ipa: '/ɡet bæk ɪn ðə zoʊn/',
        viCue: 'quay lại trạng thái tập trung cao độ',
        trap: 'Tự nhiên hơn "return to concentrate again".',
        examples: [
          'Once someone interrupts me, it takes twenty minutes to get back in the zone.',
          'Lo-fi music helps me get back in the zone fast.'
        ],
        quickPrompt: 'What helps you get back in the zone when you get distracted?'
      },
      {
        id: 'th-2',
        chunk: 'scroll mindlessly',
        ipa: '/skrəʊl ˈmaɪndləsli/',
        viCue: 'lướt điện thoại vô thức không mục đích',
        trap: 'Thay cho "surf phone no purpose" → "scroll mindlessly"',
        examples: [
          'I opened my phone to check the weather and ended up scrolling mindlessly for 40 minutes.',
          'I’m trying to stop scrolling mindlessly right before sleep.'
        ],
        quickPrompt: 'Which app makes you scroll mindlessly the most?'
      },
      {
        id: 'th-3',
        chunk: 'take something with a grain of salt',
        ipa: '/teɪk ˈsʌmθɪŋ wɪð ə ɡreɪn əv sɒlt/',
        viCue: 'tin có chọn lọc, nghe để tham khảo chứ không tin 100%',
        trap: 'Cực hay khi nói về tin tức mạng xã hội hoặc review online.',
        examples: [
          'I usually take online reviews with a grain of salt.',
          'Social media advice should always be taken with a grain of salt.'
        ],
        quickPrompt: 'What kind of online content should we take with a grain of salt?'
      },
      {
        id: 'th-4',
        chunk: 'a double-edged sword',
        ipa: '/ə ˌdʌbəl edʒd sɔːrd/',
        viCue: 'con dao hai lưỡi (vừa lợi vừa hại)',
        trap: 'Dùng thay cho việc liệt kê "have advantage and disadvantage" quá sách vở.',
        examples: [
          'Working from home is a double-edged sword: flexible, yet lonely at times.',
          'AI tools can be a double-edged sword if you rely on them blindly.'
        ],
        quickPrompt: 'Why is social media a double-edged sword for you?'
      },
      {
        id: 'th-5',
        chunk: 'keep in touch / lose touch',
        ipa: '/kiːp ɪn tʌtʃ/',
        viCue: 'giữ liên lạc / mất liên lạc',
        trap: 'Đừng dùng "keep contact with" → Hãy dùng: "keep in touch with"',
        examples: [
          'Group chats make it easy to keep in touch with old classmates.',
          'Even though we live in different cities, we still keep in touch.'
        ],
        quickPrompt: 'How do you keep in touch with friends who live far away?'
      },
      {
        id: 'th-6',
        chunk: 'what works for me is...',
        ipa: '/wɒt wɜːrks fɔːr miː ɪz/',
        viCue: 'cách phù hợp với riêng mình là...',
        trap: 'Khung câu nêu kinh nghiệm cá nhân siêu mượt mà không bị giáo điều.',
        examples: [
          'What works for me is setting a 25-minute timer and hiding my phone.',
          'Everyone is different, but what works for me is studying early.'
        ],
        quickPrompt: 'What works for you when you want to stay consistent with English?'
      }
    ]
  },
  {
    id: 'health-lifestyle',
    name: 'Health, Energy & Mindset',
    viName: 'Sức khỏe, Thói quen & Tinh thần',
    icon: 'heart-pulse',
    color: '#059669',
    summary: 'Cụm từ mô tả thể trạng, giấc ngủ, rèn luyện và giữ kỷ luật nhẹ nhàng.',
    chunks: [
      {
        id: 'hl-1',
        chunk: 'scale it back',
        ipa: '/skeɪl ɪt bæk/',
        viCue: 'giảm bớt khối lượng xuống cho vừa sức',
        trap: 'Tự nhiên hơn "make it smaller/less".',
        examples: [
          'I couldn’t keep up with five workouts a week, so I scaled it back to three.',
          'Sometimes scaling back helps you stay consistent.'
        ],
        quickPrompt: 'Have you ever had to scale back a goal so it felt realistic?'
      },
      {
        id: 'hl-2',
        chunk: 'stick to (a habit)',
        ipa: '/stɪk tuː/',
        viCue: 'kiên trì bám sát (thói quen / kế hoạch)',
        trap: 'Đừng dịch: "keep doing forever" → Dùng "stick to"',
        examples: [
          'It’s hard to stick to a sleep schedule when work gets unpredictable.',
          'Tracking small wins makes it easier to stick to a habit.'
        ],
        quickPrompt: 'What habit is hardest for you to stick to?'
      },
      {
        id: 'hl-3',
        chunk: 'recharge my batteries',
        ipa: '/ˌriːˈtʃɑːrdʒ maɪ ˈbætəriz/',
        viCue: 'nạp lại năng lượng (thể chất & tinh thần)',
        trap: 'Diễn đạt hình ảnh rất hay thay cho "get energy again".',
        examples: [
          'I need some quiet alone time on Sunday to recharge my batteries.',
          'Being outdoors in nature really recharges my batteries.'
        ],
        quickPrompt: 'Do you recharge your batteries with people or by being alone?'
      },
      {
        id: 'hl-4',
        chunk: 'feel under the weather',
        ipa: '/fiːl ˈʌndər ðə ˈweðər/',
        viCue: 'cảm thấy hơi mệt, uể oải, sắp cảm nhẹ',
        trap: 'Mềm mại và tự nhiên hơn "I am sick" khi chỉ mệt nhẹ.',
        examples: [
          'I was feeling a bit under the weather yesterday, so I stayed in.',
          'Drink some warm ginger tea if you’re feeling under the weather.'
        ],
        quickPrompt: 'What do you do as soon as you feel under the weather?'
      },
      {
        id: 'hl-5',
        chunk: 'pay off (in the long run)',
        ipa: '/peɪ ɒf/',
        viCue: 'được đền đáp xứng đáng về lâu dài',
        trap: 'Đừng dịch: "give good result later" → Dùng "pay off in the long run"',
        examples: [
          'Practicing 15 minutes a day might feel small, but it pays off in the long run.',
          'All her patience finally paid off.'
        ],
        quickPrompt: 'What small effort in your life really paid off in the long run?'
      },
      {
        id: 'hl-6',
        chunk: 'cut back on',
        ipa: '/kʌt bæk ɒn/',
        viCue: 'cắt giảm bớt (cà phê, đường, thức khuya...)',
        trap: 'Đừng dùng "reduce eating sugar" → Dùng "cut back on sugar"',
        examples: [
          'I’ve been trying to cut back on caffeine after 3 PM.',
          'Cutting back on late-night snacks improved my sleep.'
        ],
        quickPrompt: 'Is there anything you’re trying to cut back on right now?'
      }
    ]
  },
  {
    id: 'storytelling',
    name: 'Storytelling & Turning Points',
    viName: 'Kể chuyện & Bước ngoặt cảm xúc',
    icon: 'book-open',
    color: '#7C3AED',
    summary: 'Cụm từ dẫn truyện, tạo cao trào và rút ra cảm xúc khi kể về quá khứ.',
    chunks: [
      {
        id: 'sr-1',
        chunk: 'out of nowhere',
        ipa: '/aʊt əv ˈnoʊweər/',
        viCue: 'đột nhiên, từ đâu ập tới bất ngờ',
        trap: 'Sinh động hơn nhiều so với lặp đi lặp lại "suddenly"!',
        examples: [
          'The sky was clear, and out of nowhere it started pouring.',
          'Out of nowhere, an old friend texted me after five years.'
        ],
        quickPrompt: 'Finish this story starter: "I was walking home when, out of nowhere, ..."'
      },
      {
        id: 'sr-2',
        chunk: 'it turned out that / turned out to be',
        ipa: '/tɜːrnd aʊt/',
        viCue: 'hóa ra là / rốt cuộc thì...',
        trap: 'Vũ khí tối thượng khi kể tình tiết bất ngờ của câu chuyện!',
        examples: [
          'I was super nervous at first, but it turned out to be a great conversation.',
          'It turned out that we actually went to the same university.'
        ],
        quickPrompt: 'Tell me about something you worried about that turned out great.'
      },
      {
        id: 'sr-3',
        chunk: 'caught off guard',
        ipa: '/kɔːt ɒf ɡɑːrd/',
        viCue: 'bị bất ngờ không kịp trở tay',
        trap: 'Đừng dịch: "surprised and not prepared" → "caught off guard"',
        examples: [
          'Her question totally caught me off guard, so I paused for a second.',
          'I was caught off guard by how friendly everyone was.'
        ],
        quickPrompt: 'When were you recently caught off guard by a question or news?'
      },
      {
        id: 'sr-4',
        chunk: 'Long story short, ...',
        ipa: '/lɒŋ ˈstɔːri ʃɔːrt/',
        viCue: 'Kể vắn tắt lại thì...',
        trap: 'Dùng ngay khi thấy mình đang kể hơi dài dòng và muốn nhảy tới kết quả!',
        examples: [
          'Long story short, we missed the ferry and stayed on the island an extra night.',
          'Long story short, everything worked out fine.'
        ],
        quickPrompt: 'Tell a 2-sentence story ending with "Long story short, ..."'
      },
      {
        id: 'sr-5',
        chunk: 'Looking back, ...',
        ipa: '/ˈlʊkɪŋ bæk/',
        viCue: 'Nghĩ lại thì... (rút bài học)',
        trap: 'Chốt câu chuyện cực đẹp và sâu sắc.',
        examples: [
          'Looking back, failing that first interview taught me what to prepare.',
          'Looking back, I’m glad I stepped out of my comfort zone.'
        ],
        quickPrompt: 'Looking back on this year, what surprised you the most?'
      },
      {
        id: 'sr-6',
        chunk: 'a blessing in disguise',
        ipa: '/ə ˈblesɪŋ ɪn dɪsˈɡaɪz/',
        viCue: 'trong cái rủi có cái may',
        trap: 'Thay cho giải thích dài dòng "bad thing become good thing".',
        examples: [
          'Losing that early slot was a blessing in disguise because I got more time to prep.',
          'Sometimes a canceled plan turns out to be a blessing in disguise.'
        ],
        quickPrompt: 'Can you share a moment that felt annoying at first but was a blessing in disguise?'
      }
    ]
  },
  {
    id: 'travel-unexpected',
    name: 'Travel & Unexpected Hiccups',
    viName: 'Du lịch & Xử lý tình huống phát sinh',
    icon: 'plane',
    color: '#0D9488',
    summary: 'Cụm từ miêu tả chuyến đi, sự cố bất ngờ và cách xử lý khéo léo.',
    chunks: [
      {
        id: 'tu-1',
        chunk: 'a slight mix-up',
        ipa: '/ə slaɪt ˈmɪks ʌp/',
        viCue: 'một chút nhầm lẫn nhỏ (nói lịch sự)',
        trap: 'Lịch sự hơn hẳn "You made a mistake!" khi trao đổi với nhân viên khách sạn/nhà hàng.',
        examples: [
          'Excuse me, I think there’s been a slight mix-up with our table.',
          'There was a slight mix-up with the delivery address.'
        ],
        quickPrompt: 'Roleplay: Politely tell a receptionist there’s a mix-up with your booking.'
      },
      {
        id: 'tu-2',
        chunk: 'play it by ear',
        ipa: '/pleɪ ɪt baɪ ɪər/',
        viCue: 'tùy cơ ứng biến, tới đâu tính tới đó',
        trap: 'Đừng dịch: "no plan, depend on situation" → "play it by ear"',
        examples: [
          'We haven’t booked every tour yet—we’ll just play it by ear.',
          'If it rains tomorrow, we’ll play it by ear.'
        ],
        quickPrompt: 'When traveling, do you plan every hour or play it by ear?'
      },
      {
        id: 'tu-3',
        chunk: 'off the beaten path',
        ipa: '/ɒf ðə ˈbiːtən pæθ/',
        viCue: 'nơi ít khách du lịch, mộc mạc tự nhiên',
        trap: 'Đắt giá hơn nhiều so với "quiet place not famous".',
        examples: [
          'I prefer exploring neighborhoods that are a bit off the beaten path.',
          'The guide took us to a waterfall way off the beaten path.'
        ],
        quickPrompt: 'Do you prefer famous landmarks or spots off the beaten path?'
      },
      {
        id: 'tu-4',
        chunk: 'figure things out',
        ipa: '/ˈfɪɡjər θɪŋz aʊt/',
        viCue: 'xoay xở tìm ra cách giải quyết',
        trap: 'Đa năng trong mọi tình huống gặp khó khăn!',
        examples: [
          'Our GPS died, so we had to ask locals and figure things out.',
          'Don’t worry—we’ll figure things out once we get there.'
        ],
        quickPrompt: 'Describe a time you had to figure things out without internet or help.'
      },
      {
        id: 'tu-5',
        chunk: 'lose one’s cool',
        ipa: '/luːz wʌnz kuːl/',
        viCue: 'mất bình tĩnh, nổi nóng',
        trap: 'Đừng dịch: "angry and shouting" → "lose my cool"',
        examples: [
          'Even when the flight got delayed three hours, she didn’t lose her cool.',
          'Losing your cool rarely speeds up customer service.'
        ],
        quickPrompt: 'What kind of situation tests your patience, and how do you avoid losing your cool?'
      },
      {
        id: 'tu-6',
        chunk: 'worth every penny / worth the trip',
        ipa: '/wɜːrθ ˈevri ˈpeni/',
        viCue: 'đáng đồng tiền bát gạo / bõ công đi',
        trap: 'Tránh sai ngữ pháp "it very worth" → Phải là "it’s worth it / worth every penny"!',
        examples: [
          'The hike was exhausting, but the sunrise view was worth every step.',
          'The tickets weren’t cheap, yet the show was worth every penny.'
        ],
        quickPrompt: 'Tell me about a trip or experience that was worth every penny.'
      }
    ]
  },
  {
    id: 'opinions-choices',
    name: 'Opinions, Nuance & Disagreeing Kindly',
    viName: 'Trình bày quan điểm & Phản biện tinh tế',
    icon: 'scale',
    color: '#E11D48',
    summary: 'Khung cụm từ giúp Sophia nêu quan điểm rõ ràng, có chiều sâu và phản biện nhẹ nhàng.',
    chunks: [
      {
        id: 'oc-1',
        chunk: 'I lean toward...',
        ipa: '/aɪ liːn təˈwɔːrd/',
        viCue: 'Mình nghiêng về phía / thiên về lựa chọn...',
        trap: 'Tự nhiên và mềm mại hơn câu cứng "In my opinion, I choose..."',
        examples: [
          'Personally, I lean toward hybrid work rather than five days in the office.',
          'Between living in a big city or a quiet town, I lean toward the city for now.'
        ],
        quickPrompt: 'Do you lean toward morning productivity or late-night focus?'
      },
      {
        id: 'oc-2',
        chunk: 'I see where you’re coming from, but...',
        ipa: '/aɪ siː weər jʊər ˈkʌmɪŋ frɒm/',
        viCue: 'Mình hiểu góc nhìn của bạn, nhưng mà...',
        trap: 'Không bao giờ nói thẳng "You are wrong" — dùng cụm này vừa lịch sự vừa thông minh!',
        examples: [
          'I see where you’re coming from, but I think practical speaking beats memorizing lists.',
          'I see where you’re coming from—just consider the time cost too.'
        ],
        quickPrompt: 'Politely disagree with: "Grammar rules are the only thing that matters in English."'
      },
      {
        id: 'oc-3',
        chunk: 'It really comes down to...',
        ipa: '/ɪt ˈrɪəli kʌmz daʊn tuː/',
        viCue: 'Suy cho cùng thì mấu chốt nằm ở...',
        trap: 'Tuyệt vời để tổng hợp vấn đề phức tạp thành 1 ý sắc bén.',
        examples: [
          'It really comes down to how much time you practice out loud.',
          'At the end of the day, it comes down to consistency.'
        ],
        quickPrompt: 'What does becoming fluent in English really come down to for you?'
      },
      {
        id: 'oc-4',
        chunk: 'The upside / downside is that...',
        ipa: '/ði ˈʌpsaɪd / ˈdaʊnsaɪd/',
        viCue: 'Điểm cộng là... / Điểm trừ là...',
        trap: 'Nhanh và tự nhiên hơn "advantage/disadvantage" khi nói chuyện trực tiếp.',
        examples: [
          'The upside is flexibility; the downside is that work can bleed into personal time.',
          'The biggest upside of shadowing is getting used to natural rhythm.'
        ],
        quickPrompt: 'What’s one upside and one downside of working or studying remotely?'
      },
      {
        id: 'oc-5',
        chunk: 'From my experience, ...',
        ipa: '/frɒm maɪ ɪkˈspɪriəns/',
        viCue: 'Từ trải nghiệm cá nhân của mình thì...',
        trap: 'Không thêm "s" vào experience khi nói nghĩa kinh nghiệm chung ("From my experience").',
        examples: [
          'From my experience, speaking with real people forces my brain to adapt faster.',
          'From my experience, translating in my head only slows me down.'
        ],
        quickPrompt: 'Complete: "From my experience, learning English gets easier when..."'
      },
      {
        id: 'oc-6',
        chunk: 'That’s a valid point, though...',
        ipa: '/ðæts ə ˈvælɪd pɔɪnt ðoʊ/',
        viCue: 'Ý đó hoàn toàn có lý, tuy nhiên...',
        trap: 'Giúp phản hồi câu hỏi khó mà có thêm 1 giây suy nghĩ.',
        examples: [
          'That’s a valid point, though I think beginners still need some structure.',
          'That’s a fair point—yet comfort matters too.'
        ],
        quickPrompt: 'Respond to someone saying: "AI will replace language teachers soon."'
      }
    ]
  }
];
