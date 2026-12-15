// data/collins_units_1_10.js
// Units 1–10 (Sections 1 & 2) trích xuất nguyên bản từ giáo trình Collins English for Life: Speaking (A2)

window.COLLINS_DATA = window.COLLINS_DATA || {};

window.COLLINS_DATA.units = window.COLLINS_DATA.units || [];

window.COLLINS_DATA.units.push(
  // ==================== UNIT 1 ====================
  {
    id: 1,
    section: 1,
    title: 'Meeting people',
    viTitle: 'Gặp gỡ & Giới thiệu mọi người',
    bookPages: '8–11',
    pdfPages: '5–8',
    tracks: ['001', '002', '003', '004', '005', '006'],
    gettingStarted: [
      'Where are the people in the photo?',
      'Are they meeting for the first time or are they friends?',
      'What do you usually say when you meet someone?'
    ],
    conversations: {
      track: '001',
      prompt: 'Read and listen to these four conversations. Which include people who know each other, and which include people meeting for the first time?',
      items: [
        {
          id: 'u1-c1',
          title: 'Conversation 1',
          register: 'Informal (Friends)',
          lines: [
            { speaker: 'Clare', text: "Hi Sarah, **it's great to see you**." },
            { speaker: 'Sarah', text: "Hiya, **and you**. It's been ages. You look well." },
            { speaker: 'Clare', text: 'Thanks, you too. **How are you doing?**' },
            { speaker: 'Sarah', text: "**Very well**. I've got a new job. I'm teaching at the college." },
            { speaker: 'Clare', text: "Great! You didn't like your old job, did you?" },
            { speaker: 'Sarah', text: "No, I hated it. **What's your news?**" },
            { speaker: 'Clare', text: "Well, I'm getting married next year." },
            { speaker: 'Sarah', text: 'Congratulations!' }
          ]
        },
        {
          id: 'u1-c2',
          title: 'Conversation 2',
          register: 'Formal (Business)',
          lines: [
            { speaker: 'Receptionist', text: 'Good afternoon. How can I help you?' },
            { speaker: 'Sam', text: "Good afternoon, my name's Sam Jones. I have a meeting with Mr Williams at 3 p.m." },
            { speaker: 'Receptionist', text: "Ah, yes. Please take a seat. I'll let Mr Williams know you're here." },
            { speaker: 'Mr Williams', text: "Ms Jones? I'm Tom Williams. **Lovely to meet you**." },
            { speaker: 'Sam', text: '**And you**, Mr Williams.' },
            { speaker: 'Mr Williams', text: '**How was your journey?** Was the traffic OK?' },
            { speaker: 'Sam', text: 'Yes, everything was fine, thanks.' }
          ]
        },
        {
          id: 'u1-c3',
          title: 'Conversation 3',
          register: 'Informal (Students)',
          lines: [
            { speaker: 'Andy', text: 'Hey, **how are things?**' },
            { speaker: 'Ben', text: '**Good, thanks.** You? Have you finished that essay?' },
            { speaker: 'Andy', text: "No, not yet. It's really difficult, isn't it? **Sorry, do you know** Karen? She's in my sister's class. Karen, Ben. Ben, Karen." },
            { speaker: 'Ben', text: 'Hi, **nice to meet you**.' },
            { speaker: 'Karen', text: '**You too.**' }
          ]
        },
        {
          id: 'u1-c4',
          title: 'Conversation 4',
          register: 'Semi-formal (Workplace)',
          lines: [
            { speaker: 'Tony', text: 'Good morning, Mark. **Good to see you again.**' },
            { speaker: 'Mark', text: 'Morning, Tony. You too.' },
            { speaker: 'Tony', text: "Mark, **let me introduce you to** Tina. She's doing an internship here for the summer. Tina, this is Mark. He runs our new office in Bristol." },
            { speaker: 'Mark', text: '**Pleased to meet you**, Tina.' },
            { speaker: 'Tina', text: 'And you, Tony.' },
            { speaker: 'Mark', text: "**How are you finding it here?** It's very busy, isn't it?" },
            { speaker: 'Tina', text: "Yes, it is. But I'm really enjoying it, thanks." }
          ]
        }
      ],
      comprehension: [
        { q: '... is getting married.', a: 'Clare' },
        { q: '... has a new job.', a: 'Sarah' },
        { q: '... has a meeting with Sam Jones.', a: 'Mr Williams' },
        { q: '... had a good journey.', a: 'Sam' },
        { q: "... hasn't finished an essay.", a: 'Andy' },
        { q: "... is in Andy's sister's class.", a: 'Karen' },
        { q: '... is doing an internship.', a: 'Tina' },
        { q: '... works in the new office.', a: 'Mark' }
      ],
      extraAnswer: 'Know each other: Conversations 1, 3 • Meeting for the first time: Conversations 2, 4'
    },
    tipsAndNotes: [
      {
        type: 'Useful tip: Introducing friends',
        text: "Notice how friends introduce each other: 'Karen, Ben. Ben, Karen'. You don't have to use phrases like 'Karen, this is Ben.'",
        viNote: 'Bạn bè thân mật chỉ cần gọi tên nối tiếp nhau ngắn gọn thay vì câu giới thiệu dài.'
      },
      {
        type: 'Language note: Question tags',
        text: "Use a negative question tag after a positive sentence ('It's very busy, isn't it?') and a positive tag after a negative sentence ('You didn't like your old job, did you?').",
        viNote: 'Câu hỏi đuôi xuống giọng dùng để xác nhận điều người nói đã biết và tạo nhịp mở cho đối phương đáp lại.'
      }
    ],
    keyChunks: [
      { phrase: "It's great to see you.", ipa: '/ɪts ɡreɪt tə siː juː/', vi: 'Gặp lại bạn vui quá!', category: 'Greeting friends' },
      { phrase: 'How are you doing? / How are things?', ipa: '/haʊ ɑːr juː ˈduːɪŋ/', vi: 'Dạo này bạn thế nào?', category: 'Greeting friends' },
      { phrase: 'Lovely / Pleased / Nice to meet you.', ipa: '/ˈlʌvli tə miːt juː/', vi: 'Rất vui được gặp bạn.', category: 'New people' },
      { phrase: 'Let me introduce you to...', ipa: '/let miː ˌɪntrəˈdjuːs juː tuː/', vi: 'Để tôi giới thiệu bạn với...', category: 'Introducing' },
      { phrase: 'How was your journey?', ipa: '/haʊ wɒz jʊər ˈdʒɜːrni/', vi: 'Chuyến đi đường của bạn ổn chứ?', category: 'Follow-up' },
      { phrase: 'How are you finding it here?', ipa: '/haʊ ɑːr juː ˈfaɪndɪŋ ɪt hɪər/', vi: 'Bạn thấy môi trường ở đây thế nào?', category: 'Follow-up' },
      { phrase: "What's your news?", ipa: '/wɒts jʊər njuːz/', vi: 'Dạo này có tin gì mới không?', category: 'Follow-up' }
    ],
    accurately: {
      track: '002',
      instruction: 'Điền từ còn thiếu từ đoạn hội thoại và sắp xếp lại hội thoại của Gary & Paul:',
      drills: [
        { q: 'Ana: Katy, ___ me introduce you to Lucy.', answer: 'let' },
        { q: 'Ana: Lucy, ___ is Amy. She joined the company about a month ago.', answer: 'this' },
        { q: 'Katy: ___ to meet you, Lucy.', answer: 'Pleased' },
        { q: 'Lucy: You ___.', answer: 'too' }
      ],
      orderingTask: {
        title: 'Sắp xếp hội thoại Gary & Paul (Track 02)',
        correctOrder: [
          "Gary: Hi, Paul. It's great to see you.",
          'Paul: Hiya, you too. How are things?',
          'Gary: Good, thanks. How are you doing?',
          "Paul: I'm very well, thanks. How was your journey?",
          'Gary: OK, thanks. The train was on time.'
        ]
      }
    },
    clearly: {
      track: '003',
      focus: 'Liên kết âm (Word Linking): âm cuối của từ trước nối mượt sang âm đầu của từ sau',
      shadowingLines: [
        { text: 'How are things?', marked: 'How_are things?', vi: 'Mọi chuyện dạo này thế nào?' },
        { text: 'Sorry, do you know Karen?', marked: 'Sorry, do_you know Karen?', vi: 'Xin lỗi, bạn biết Karen chưa?' },
        { text: 'How was your journey?', marked: 'How_was your journey?', vi: 'Chuyến đi của bạn ổn chứ?' },
        { text: "What's your news?", marked: "What's_your news?", vi: 'Có tin gì mới không?' }
      ]
    },
    appropriately: {
      tracks: ['004', '005'],
      focus: 'Giọng điệu thể hiện sự quan tâm (Sounding interested) khi gặp người mới',
      items: [
        { prompt: 'How are you doing?', key: 'Speaker 1 sounds interested' },
        { prompt: "What's your news?", key: 'Speaker 2 sounds interested' },
        { prompt: "It's great to see you.", key: 'Speaker 2 sounds interested' },
        { prompt: 'Lovely to meet you.', key: 'Speaker 2 sounds interested' },
        { prompt: 'And you.', key: 'Speaker 2 sounds interested' },
        { prompt: 'Nice to meet you.', key: 'Speaker 2 sounds interested' },
        { prompt: 'You too.', key: 'Speaker 1 sounds interested' },
        { prompt: 'How was your journey?', key: 'Speaker 1 sounds interested' }
      ]
    },
    getSpeaking: {
      track: '006',
      instruction: 'Nghe Track 06 trên CD, sau mỗi tiếng [beep], chọn/nói câu phản hồi phù hợp để giữ hội thoại tự nhiên:',
      turns: [
        { cdLine: "1. Hi Steve, it's great to see you. [beep]", suggested: "Hiya, and you. It's been ages." },
        { cdLine: "2. Ms Smith? I'm James Robertson. Lovely to meet you. [beep]", suggested: 'And you, Mr Robertson.' },
        { cdLine: '3. Hey Frank. How are things? [beep]', suggested: 'Good, thanks. You?' },
        { cdLine: '4. Let me introduce you to Jilly. Jilly, this is Max. [beep]', suggested: 'Pleased to meet you, Jilly.' }
      ]
    },
    myReview: [
      "I can use different phrases for meeting a friend and asking 'how are you?'",
      "I can use different phrases for meeting someone I don't know.",
      'I can use different phrases for introducing someone.',
      'I can ask suitable follow-up questions.'
    ]
  },

  // ==================== UNIT 2 ====================
  {
    id: 2,
    section: 1,
    title: 'Describing people',
    viTitle: 'Miêu tả ngoại hình & Tính cách',
    bookPages: '12–15',
    pdfPages: '9–12',
    tracks: ['007', '008', '009', '010', '011'],
    gettingStarted: [
      'How would you describe the man in this picture?',
      'What words would you use to describe yourself?',
      'How would other people describe you?'
    ],
    conversations: {
      track: '007',
      prompt: 'Read and listen to three conversations. Are the people described in a positive way, a negative way or both?',
      items: [
        {
          id: 'u2-c1',
          title: 'Conversation 1',
          register: 'Informal (Friends)',
          lines: [
            { speaker: 'Adam', text: 'You know Trevor?' },
            { speaker: 'Jon', text: "Uh ... No, I don't think so." },
            { speaker: 'Adam', text: 'Yes, you do. The guy I sometimes play tennis with. And he runs the cafe on Broad Street.' },
            { speaker: 'Jon', text: "Oh, yes. He's **kind of tall** and he's got a tattoo. He always wears a dirty leather jacket." },
            { speaker: 'Adam', text: "That's him." },
            { speaker: 'Jon', text: "He **looks a bit odd**. I don't like the look of him." },
            { speaker: 'Adam', text: "Actually, he's **a good laugh**. He's **very intelligent** too. Anyway, he's coming to my party on Friday." },
            { speaker: 'Jon', text: 'Oh, OK. Sorry.' }
          ]
        },
        {
          id: 'u2-c2',
          title: 'Conversation 2',
          register: 'Informal (Work chat)',
          lines: [
            { speaker: 'Joe', text: "So what's your new job like? Do you like your colleagues?" },
            { speaker: 'Rosa', text: "Oh, the job's fine, I suppose, but the people ... They're **a funny bunch**." },
            { speaker: 'Joe', text: 'Really? All of them?' },
            { speaker: 'Rosa', text: 'Yes! The woman I sit next to is **a know-it-all**. Honestly, she thinks she knows everything.' },
            { speaker: 'Joe', text: 'Oh no.' },
            { speaker: 'Rosa', text: "And she's **a name-dropper**. She knows the director, she went to school with this actor, she sat next to this singer on a plane..." },
            { speaker: 'Joe', text: 'What about your boss?' },
            { speaker: 'Rosa', text: "Terrible. She's a **complete control freak**. She checks my work every day and then changes everything." }
          ]
        },
        {
          id: 'u2-c3',
          title: 'Conversation 3',
          register: 'Informal (Observing people)',
          lines: [
            { speaker: 'Charlie', text: 'See that girl over there?' },
            { speaker: 'Dave', text: 'Which one?' },
            { speaker: 'Charlie', text: "The one with a red bag. She's **kind of short** and **a bit plump**." },
            { speaker: 'Dave', text: 'Yes, I see her.' },
            { speaker: 'Charlie', text: "That's my brother's new girlfriend, Tanya." },
            { speaker: 'Dave', text: "She's very **smiley**. She looks nice." },
            { speaker: 'Charlie', text: "She looks friendly, yes, but she's so **two-faced**. She says terrible things about people behind their backs." },
            { speaker: 'Dave', text: "Who's the woman she's talking to?" },
            { speaker: 'Charlie', text: "That's Carol. She's lovely. She **has a heart of gold**." }
          ]
        }
      ],
      comprehension: [
        { q: 'Trevor (Conversation 1)', a: 'Positive and negative' },
        { q: 'The woman next to Rosa at work', a: 'Negative' },
        { q: "Rosa's boss", a: 'Negative' },
        { q: 'Tanya (Conversation 3)', a: 'Negative' },
        { q: 'Carol (Conversation 3)', a: 'Positive' }
      ]
    },
    tipsAndNotes: [
      {
        type: 'Language note: Guy & Guys',
        text: "Guy is more common in spoken English than man. You can also use 'guys' for a group of people.",
        viNote: 'Trong giao tiếp tự nhiên nói "that guy" thay vì "that man" nghe gần gũi hơn rất nhiều.'
      },
      {
        type: 'Useful tip: Negative expressions',
        text: "To avoid sounding rude, soften negative descriptions with qualifiers: 'looks a bit odd', 'kind of short', 'a bit plump'.",
        viNote: 'Khi nhận xét điểm trừ, luôn kẹp thêm "a bit" hoặc "kind of" để nghe lịch sự và tinh tế.'
      }
    ],
    keyChunks: [
      { phrase: 'a good laugh', ipa: '/ə ɡʊd lɑːf/', vi: 'người vui tính, hài hước, dễ chơi', category: 'Personality' },
      { phrase: 'a know-it-all', ipa: '/ə ˈnəʊ ɪt ɔːl/', vi: 'người hay tỏ ra biết tuốt', category: 'Personality' },
      { phrase: 'a name-dropper', ipa: '/ə ˈneɪm drɒpər/', vi: 'người hay khoe quen biết người nổi tiếng', category: 'Personality' },
      { phrase: 'a complete control freak', ipa: '/kənˈtrəʊl friːk/', vi: 'người cuồng kiểm soát mọi thứ', category: 'Personality' },
      { phrase: 'two-faced', ipa: '/ˌtuː ˈfeɪst/', vi: 'hai mặt, trước mặt khen sau lưng nói xấu', category: 'Personality' },
      { phrase: 'has a heart of gold', ipa: '/hæz ə hɑːrt əv ɡəʊld/', vi: 'rất tốt bụng, nhân hậu', category: 'Personality' },
      { phrase: 'kind of tall / looks a bit odd', ipa: '/kaɪnd əv tɔːl/', vi: 'hơi cao / trông hơi lạ lạ', category: 'Appearance' }
    ],
    accurately: {
      track: '007',
      instruction: 'Hoàn thành câu miêu tả tính cách & ngoại hình bằng cụm từ chính xác trong bài:',
      drills: [
        { q: 'A person who likes to manage and check everything is a ___.', answer: 'complete control freak' },
        { q: 'A person who uses important people’s names to impress others is a ___.', answer: 'name-dropper' },
        { q: 'A person who is extremely kind has ___.', answer: 'a heart of gold' },
        { q: 'A person who is fun to be with is a ___.', answer: 'good laugh' },
        { q: 'She looks ___ (strange).', answer: 'a bit odd' },
        { q: "He doesn't do any exercise. He's ___ (not slim).", answer: 'a bit plump' }
      ]
    },
    clearly: {
      track: '009',
      focus: 'Âm Schwa /ə/ (âm yếu cực phổ biến) và Nối âm trong cụm miêu tả',
      shadowingLines: [
        { text: 'a bit plump', marked: '**a** bit plump (schwa /ə/)', vi: 'hơi mũm mĩm chút' },
        { text: 'a name-dropper', marked: '**a** name-drop**er**', vi: 'người hay khoe quan hệ' },
        { text: 'a heart of gold', marked: 'a heart_of gold', vi: 'tấm lòng vàng (nối heart_of)' },
        { text: 'kind of tall', marked: 'kind_of tall', vi: 'khá cao (nối kind_of)' },
        { text: 'looks a bit odd', marked: 'looks_a bit odd', vi: 'trông hơi kỳ lạ (nối looks_a)' }
      ]
    },
    appropriately: {
      tracks: ['010'],
      focus: 'Nhấn trọng âm vào từ khóa khen/chê để thể hiện thái độ tán thành hay không tán thành',
      items: [
        { prompt: 'She is a **complete control freak**. She checks everything.', key: 'Stress: complete control freak; checks everything' },
        { prompt: 'Carol has a **heart of gold**. She’s **really kind**.', key: 'Stress: heart of gold; really kind' },
        { prompt: 'Tanya is **smiley**, but she’s **two-faced**.', key: 'Stress: smiley; two-faced' },
        { prompt: 'She’s a **bit plump**.', key: 'Stress: bit plump' }
      ]
    },
    getSpeaking: {
      track: '011',
      instruction: 'Nhập vai trò chuyện ở bữa tiệc (Track 11) — nhận xét 2 điểm tích cực hoặc tiêu cực và giải thích lý do:',
      turns: [
        { cdLine: '1. See that man over there? Do you know who he is? [beep]', suggested: "That's Dave. He's a bit plump and he's a know-it-all—he thinks he knows everything!" },
        { cdLine: "2. You know Elaine's friend, Ana? What's she like? [beep]", suggested: 'Ana is very smiley and has a heart of gold. She helped me revise for my exams last year.' },
        { cdLine: '3. Who are those people by the window? Do you know them? [beep]', suggested: "They're a funny bunch—pretty two-faced actually, saying bad things behind people's backs." },
        { cdLine: "4. See that group of people by the door. I think they're a funny bunch. Don't you? [beep]", suggested: "They're nice actually! They're a good laugh and very intelligent." }
      ]
    },
    myReview: [
      "I can describe a person's personality.",
      "I can describe a person's appearance.",
      'I can use the schwa sound /ə/ correctly.',
      'I can use intonation to express approval and disapproval.'
    ]
  },

  // ==================== UNIT 3 ====================
  {
    id: 3,
    section: 1,
    title: 'Talking about things',
    viTitle: 'Nói về đồ vật (Kỹ thuật chống "bí từ")',
    bookPages: '16–19',
    pdfPages: '13–16',
    tracks: ['012', '013', '014', '015', '016', '017', '018'],
    gettingStarted: [
      'What are the men in the photo doing?',
      'Where are the men?',
      'What do you think is in the boxes?'
    ],
    conversations: {
      track: '012',
      prompt: 'Read and listen. Match each conversation with: (a) moving flat, (b) clothes and shopping, (c) going on holiday.',
      items: [
        {
          id: 'u3-c1',
          title: 'Conversation 1 (Clothes & shopping)',
          register: 'Informal',
          lines: [
            { speaker: 'Penny', text: 'What are you wearing to the end-of-term party?' },
            { speaker: 'Sarah', text: "I'm borrowing my sister's designer dress. It's a long, **sort of** floaty dress." },
            { speaker: 'Penny', text: 'Lovely. What colour is it?' },
            { speaker: 'Sarah', text: "It's a **greeny** colour. What about you?" },
            { speaker: 'Penny', text: "I'm going to that vintage shop. It's got **loads of** great **stuff**. Want to come?" },
            { speaker: 'Sarah', text: "Yeah, OK. My mum bought an old leather coat there. It looks **kind of** old-fashioned, but it's **pretty** nice." }
          ]
        },
        {
          id: 'u3-c2',
          title: 'Conversation 2 (Moving flat)',
          register: 'Informal',
          lines: [
            { speaker: 'Ryan', text: 'Have you packed everything?' },
            { speaker: 'Omar', text: "Yes! I can't believe I've got so **many things**. Have you got **much stuff**?" },
            { speaker: 'Ryan', text: "Not really. You've got **hundreds** of boxes here." },
            { speaker: 'Omar', text: "I'm going to sell these **things**—just old CDs and **tonnes** of old books." },
            { speaker: 'Ryan', text: "And what's this thing?" },
            { speaker: 'Omar', text: "It was my grandmother's. It's a **sort of** storage box. It's **pretty** old." },
            { speaker: 'Ryan', text: 'So what do you use it for?' },
            { speaker: 'Omar', text: 'Nothing special. Just **bits and bobs**.' }
          ]
        },
        {
          id: 'u3-c3',
          title: 'Conversation 3 (Holiday)',
          register: 'Informal',
          lines: [
            { speaker: 'Celia', text: "What about this resort? There's **lots of stuff** to do here." },
            { speaker: 'James', text: "I don't like that kind of thing, to be honest. I'd rather have a quiet holiday." },
            { speaker: 'Celia', text: 'Well, there are **loads of** other websites. What about this one?' },
            { speaker: 'James', text: 'No, I heard some bad **things** about that company.' },
            { speaker: 'Celia', text: "Really? I heard they're **pretty** good." }
          ]
        }
      ],
      comprehension: [
        { q: 'Conversation 1 is about...', a: 'b. clothes and shopping' },
        { q: 'Conversation 2 is about...', a: 'a. moving flat' },
        { q: 'Conversation 3 is about...', a: 'c. going on holiday' }
      ]
    },
    tipsAndNotes: [
      {
        type: 'Language note: borrow vs. lend',
        text: "Borrow = bạn mượn từ người khác ('I am borrowing a dress from my sister'). Lend = bạn cho người khác mượn ('I am lending my dress to my sister').",
        viNote: 'Rất nhiều bạn nhầm hai động từ này khi nói nhanh.'
      },
      {
        type: 'Language note: stuff vs. things (Cứu nguy khi bí từ!)',
        text: 'Countable: this thing / these things / many things. Uncountable: loads of stuff / lots of stuff / much stuff (KHÔNG có "stuffs").',
        viNote: 'Unit 3 chính là vũ khí chống "bí từ" của Sophia: khi quên tên món đồ, dùng ngay "a sort of...", "a kind of...", "bits and bobs", "loads of stuff"!'
      }
    ],
    keyChunks: [
      { phrase: 'a sort of / a kind of...', ipa: '/ə sɔːrt əv/', vi: 'một kiểu như là... (khi không nhớ tên chính xác)', category: 'Circumlocution' },
      { phrase: 'bits and bobs', ipa: '/bɪts ænd bɒbz/', vi: 'đồ đạc lặt vặt linh tinh', category: 'Vague nouns' },
      { phrase: 'loads of stuff / lots of stuff', ipa: '/ləʊdz əv stʌf/', vi: 'rất nhiều thứ / rất nhiều việc để làm', category: 'Quantity' },
      { phrase: 'hundreds of / tonnes of', ipa: '/ˈhʌndrədz əv/', vi: 'hàng trăm / cả tấn (cách nói phóng đại tự nhiên)', category: 'Exaggeration' },
      { phrase: 'a greeny / bluey colour', ipa: '/ˈɡriːni ˈkʌlər/', vi: 'màu hơi ngả xanh lá / xanh dương', category: 'Descriptions' },
      { phrase: 'pretty nice / pretty old', ipa: '/ˈprɪti naɪs/', vi: 'khá đẹp / khá cũ (= quite / fairly)', category: 'Qualifiers' }
    ],
    accurately: {
      track: '013',
      instruction: 'Chọn từ đúng từ hộp thoại của Omar & Ryan (many, hundreds, borrow, silvery, stuff, tonnes, some things, kind):',
      drills: [
        { q: '1. I lost my notes and there are so ___ things I can’t remember.', answer: 'many' },
        { q: '2. Don’t worry. I’ve got ___ of books and notes.', answer: 'hundreds' },
        { q: '3. Really? Can I ___ them, please?', answer: 'borrow' },
        { q: '4. They’re in that sort of ___ folder on my desk.', answer: 'silvery' },
        { q: '5. Is it OK if I leave my ___ here?', answer: 'stuff' },
        { q: '6. You’ve got ___ of bags! What have you bought?', answer: 'tonnes' },
        { q: '7. Just ___ for Helen’s party.', answer: 'some things' },
        { q: '8. It’s a ___ of notebook and diary for college.', answer: 'kind' }
      ]
    },
    clearly: {
      track: '014',
      focus: 'Nối âm với từ "of" (weak form /əv/) — đọc lướt mượt không gằn từng chữ',
      shadowingLines: [
        { text: "It's sort of pinky.", marked: "It's sort_of pinky.", vi: 'Nó hơi ánh hồng một chút.' },
        { text: "It's a kind of notebook.", marked: "It's a kind_of notebook.", vi: 'Nó giống như một cuốn sổ tay.' },
        { text: "You've got loads of bags.", marked: "You've got loads_of bags.", vi: 'Bạn mang cả đống túi kìa.' },
        { text: 'There are lots of things to do.', marked: 'There are lots_of things to do.', vi: 'Có rất nhiều thứ để làm.' }
      ]
    },
    appropriately: {
      tracks: ['015', '016', '017'],
      focus: 'Nhấn trọng âm phóng đại (tonnes, hundreds, pretty) & Ngữ điệu lên nhẹ khi không chắc chắn',
      items: [
        { prompt: "It's **pretty old**.", key: 'Stress: pretty; old (Track 15)' },
        { prompt: "You've got **tonnes** of **bags**.", key: 'Stress: tonnes; bags (Track 15)' },
        { prompt: "It's a greeny colour. / It's a sort of storage box.", key: 'Uncertain rising intonation: 1: Speaker 1, 2: Speaker 2, 3: Speaker 1, 4: Speaker 2' }
      ]
    },
    getSpeaking: {
      track: '018',
      instruction: 'Trả lời 5 câu hỏi về đồ vật bạn sở hữu (Track 18) bằng ngôn ngữ mô tả tự nhiên không gò bó:',
      turns: [
        { cdLine: '1. What have you got in these boxes? [beep]', suggested: 'Some old photos, a few books, and bits and bobs.' },
        { cdLine: '2. How old is this necklace? [beep]', suggested: "It's pretty old. It belonged to my grandmother." },
        { cdLine: '3. How many pairs of shoes have you got? [beep]', suggested: "I've got hundreds of pairs of shoes!" },
        { cdLine: "4. What's your favourite item of clothing? [beep]", suggested: "My coat. It's a bluey colour and it's really warm." },
        { cdLine: '5. Have you got lots of English textbooks? [beep]', suggested: "Yes, I've got tonnes of them." }
      ]
    },
    myReview: [
      'I can talk about things with non-precise descriptions.',
      'I can use correct pronunciation and link words together.',
      'I can use correct stress to show exaggeration in descriptions.',
      'I can use uncertain intonation for non-precise descriptions.'
    ]
  },

  // ==================== UNIT 4 ====================
  {
    id: 4,
    section: 1,
    title: 'Talking about places',
    viTitle: 'Hỏi đường & Nhận xét địa điểm',
    bookPages: '20–23',
    pdfPages: '17–20',
    tracks: ['019', '020', '021', '022', '023', '024'],
    gettingStarted: [
      'Where are these people?',
      'What are they doing?',
      'What are they saying?'
    ],
    conversations: {
      track: '019',
      prompt: 'Which conversations describe how to find a place, and which describe places?',
      items: [
        {
          id: 'u4-c1',
          title: 'Conversation 1 (Directions)',
          register: 'Informal',
          lines: [
            { speaker: 'Bob', text: 'Do you know where we can get a taxi?' },
            { speaker: 'Carlo', text: "Yeah, down there. **See the cafe on the corner?** There's a taxi rank opposite. You can't miss it." }
          ]
        },
        {
          id: 'u4-c2',
          title: 'Conversation 2 (Describing New York)',
          register: 'Informal',
          lines: [
            { speaker: 'Dan', text: 'You should go to New York for your holiday.' },
            { speaker: 'Tim', text: "Really? Isn't it very noisy and unsafe?" },
            { speaker: 'Dan', text: 'No, not at all. We stayed in a **beautiful** hotel. **You know the Empire State building?**' },
            { speaker: 'Tim', text: '**The really high skyscraper?**' },
            { speaker: 'Dan', text: 'Yes, a couple of blocks from there. Art galleries—they were **packed**! The shops—they were **amazing**! Best holiday.' }
          ]
        },
        {
          id: 'u4-c3',
          title: 'Conversation 3 (Bad trip)',
          register: 'Informal',
          lines: [
            { speaker: 'Lorna', text: 'How was your trip?' },
            { speaker: 'Anne', text: 'Terrible. Everything went wrong. The first hotel was **closed** and **empty**. The next one was **noisy**; the restaurant was **disgusting**!' }
          ]
        },
        {
          id: 'u4-c4',
          title: 'Conversation 4 (Office directions)',
          register: 'Workplace',
          lines: [
            { speaker: 'Sam', text: "I'm looking for Mr Kay's office." },
            { speaker: 'Vicky', text: "Sure. **You know where the big meeting room is?** Go past that and it's on the left." }
          ]
        },
        {
          id: 'u4-c5',
          title: 'Conversation 5 (Restaurant directions)',
          register: 'Polite',
          lines: [
            { speaker: 'Bella', text: 'Excuse me, is there a good restaurant round here?' },
            { speaker: 'Meg', text: "Yes, a great Italian restaurant five minutes away. Go up this hill, turn sharp right at the bookshop, and it's behind there." }
          ]
        }
      ],
      comprehension: [
        { q: 'How to find a place (Conversations)', a: '1, 4, 5' },
        { q: 'Describing places (Conversations)', a: '2, 3' },
        { q: 'Three places people want to find', a: "a taxi rank, Mr Kay's office, a good restaurant" }
      ]
    },
    tipsAndNotes: [
      {
        type: 'Useful tip: Short spoken questions',
        text: "Spoken questions like 'See the cafe on the corner?' drop words compared to written form ('Can you see the cafe on the corner?').",
        viNote: 'Nói chuyện thực tế cắt gọn phần đầu câu hỏi giúp nhịp nói tự nhiên và nhanh hơn.'
      },
      {
        type: 'Useful tip: Adding a pause',
        text: "Pause briefly after a spoken check question: 'You know where the big meeting room is? [PAUSE] Go past that and it's on the left.'",
        viNote: 'Chừa một nhịp ngừng 0.5s giúp người nghe kịp hình dung địa điểm.'
      }
    ],
    keyChunks: [
      { phrase: "You can't miss it.", ipa: '/juː kɑːnt mɪs ɪt/', vi: 'Dễ thấy lắm, không lạc được đâu.', category: 'Directions' },
      { phrase: 'a couple of blocks from...', ipa: '/ə ˈkʌpl əv blɒks/', vi: 'cách đó vài dãy nhà', category: 'Locations' },
      { phrase: 'See the [place] on the corner?', ipa: '/siː ðə .../', vi: 'Bạn thấy chỗ ... ở góc phố kia không?', category: 'Spoken questions' },
      { phrase: 'packed / noisy / disgusting', ipa: '/pækt / ˈnɔɪzi/', vi: 'đông nghẹt / ồn ào / kinh khủng (đồ ăn)', category: 'Adjectives' }
    ],
    accurately: {
      track: '020',
      instruction: 'Chuyển câu hỏi viết đầy đủ thành câu hỏi nói ngắn gọn tự nhiên (Track 20):',
      drills: [
        { q: '1. Is that the big park in the centre of town? → ___', answer: 'The big park in the centre of town?' },
        { q: '2. Do you know Trafalgar Square? → ___', answer: 'You know Trafalgar Square?' },
        { q: '3. Do you know where the canteen is? → ___', answer: 'You know where the canteen is?' },
        { q: '4. Can you see the park at the end of the street? → ___', answer: 'You see the park at the end of the street?' }
      ]
    },
    clearly: {
      track: '021',
      focus: 'Ngắt nhịp *** và hạ giọng (Falling intonation) khi chốt tính từ đánh giá địa điểm',
      shadowingLines: [
        { text: 'We went to the museums, which were boring;', marked: 'We went to the mu**SEUMS** / which were **BORING** ↘', vi: 'Tụi mình đi bảo tàng, chán lắm;' },
        { text: 'the art galleries, they were packed;', marked: 'the **ART** galleries / they were **PACKED** ↘', vi: 'phòng tranh thì đông nghẹt;' },
        { text: 'the city centre, it was dirty;', marked: 'the **CITY** centre / it was **DIRTY** ↘', vi: 'trung tâm thành phố thì hơi bẩn;' },
        { text: 'the restaurants, they were expensive.', marked: 'the **RESTAURANTS** / they were ex**PENSIVE** ↘', vi: 'nhà hàng thì đắt đỏ.' }
      ]
    },
    appropriately: {
      tracks: ['022', '023'],
      focus: 'Lên giọng cuối câu hỏi ngắn (Rising ↗) và Xuống giọng ở tính từ miêu tả (Falling ↘)',
      items: [
        { prompt: 'See the train station? (↗)', key: 'Rising intonation (Correct)' },
        { prompt: "You know where Mike's office is? (↗)", key: 'Rising intonation (Correct)' },
        { prompt: 'We went on some bus tours, which were brilliant. (↘)', key: 'Track 22 item 5–6 check falling tone' }
      ]
    },
    getSpeaking: {
      track: '024',
      instruction: 'Nghe người đi đường hỏi đường (Track 24) và chỉ đường kèm 1 câu hỏi ngắn kiểm tra:',
      turns: [
        { cdLine: "1. Excuse me, I'm looking for the reception desk. [beep]", suggested: 'You know where the stairs are? Go down the stairs and the reception desk is at the front.' },
        { cdLine: '2. Hi, do you know where the train station is? [beep]', suggested: "OK, you know where the shopping centre is? Go past it, turn right, and the entrance is on the left. You can't miss it." },
        { cdLine: '3. Excuse me, is there a good cafe round here? [beep]', suggested: 'Let me think. See the glass building at the end of the street? Go past that and turn left into a small square.' }
      ]
    },
    myReview: [
      'I can give directions.',
      'I can talk about places.',
      'I can use correct intonation in questions.',
      'I can use correct intonation to describe places.'
    ]
  },

  // ==================== UNIT 5 ====================
  {
    id: 5,
    section: 2,
    title: 'Making arrangements',
    viTitle: 'Hẹn lịch & Thay đổi lịch hẹn',
    bookPages: '24–27',
    pdfPages: '21–24',
    tracks: ['025', '026', '027', '028', '029'],
    gettingStarted: [
      'How do you make arrangements with friends, family and colleagues (social media, phone, text, in person)?',
      'What do you usually say when making arrangements?'
    ],
    conversations: {
      track: '025',
      prompt: 'Match each conversation with: (a) changing an arrangement, (b) colleagues making an arrangement, (c) friends making an arrangement, (d) postponing an arrangement.',
      items: [
        {
          id: 'u5-c1',
          title: 'Conversation 1 (Friends)',
          register: 'Informal',
          lines: [
            { speaker: 'Clare', text: "Hi, Sarah, it's Clare. I'm waiting for the bus, so I thought I'd give you a quick ring. How did your interview go?" },
            { speaker: 'Sarah', text: 'Actually, it went really well. They offered me the job!' },
            { speaker: 'Clare', text: "Oh, brilliant! **Fancy coming round for dinner tonight?** **Let's say 7 p.m.?**" },
            { speaker: 'Sarah', text: 'OK.' },
            { speaker: 'Clare', text: '**Great, see you later.** Bye.' }
          ]
        },
        {
          id: 'u5-c2',
          title: 'Conversation 2 (Changing time)',
          register: 'Informal',
          lines: [
            { speaker: 'Lisa', text: 'Hi Sue, **is it still OK for you to pick me up tomorrow?**' },
            { speaker: 'Sue', text: 'Yes, no problem.' },
            { speaker: 'Lisa', text: '**Is 5.30 OK?** The traffic can be bad at that time.' },
            { speaker: 'Sue', text: "**Yeah, good point. I'll pick you up at 5 p.m., then.**" }
          ]
        },
        {
          id: 'u5-c3',
          title: 'Conversation 3 (Board meeting)',
          register: 'Formal',
          lines: [
            { speaker: 'Richard', text: "Hi, Steven, it's Richard. I'm just phoning to finalise dates for the board meeting. **Would you be able to attend on Friday or Monday?**" },
            { speaker: 'Steven', text: 'Let me check my diary... I can make Friday anytime or Monday afternoon.' },
            { speaker: 'Richard', text: '**Shall we say Friday at 10 a.m., then?**' },
            { speaker: 'Steven', text: "Yes, that's fine." },
            { speaker: 'Richard', text: "**Look forward to seeing you then.**" }
          ]
        },
        {
          id: 'u5-c4',
          title: 'Conversation 4 (Postponing)',
          register: 'Informal',
          lines: [
            { speaker: 'Paul', text: '**Are you still free for lunch today?**' },
            { speaker: 'Heidi', text: "Actually, I'm really busy. **I'm running late. Can we make it tomorrow?**" },
            { speaker: 'Paul', text: 'Sure. Same place?' },
            { speaker: 'Heidi', text: 'Great. Thanks, Paul. See you tomorrow.' }
          ]
        }
      ],
      comprehension: [
        { q: 'Conversation 1', a: 'c. friends making an arrangement' },
        { q: 'Conversation 2', a: 'a. changing an arrangement' },
        { q: 'Conversation 3', a: 'b. colleagues making an arrangement (Formal)' },
        { q: 'Conversation 4', a: 'd. postponing an arrangement' }
      ]
    },
    tipsAndNotes: [
      {
        type: 'Language note: Fancy + -ing & still',
        text: "Dùng 'Fancy coming round...?' (không dùng Fancy to come). Dùng 'still' để hỏi xác nhận lịch hẹn cũ chưa đổi ('Are you still free...?').",
        viNote: 'Cụm "Fancy + V-ing?" là cách rủ bạn đi chơi cực kỳ tự nhiên chuẩn bản xứ.'
      },
      {
        type: 'Useful tip: Prepositions in arrangements',
        text: 'at 10 a.m. • on Wednesday morning • for a coffee • pick you up • look forward to seeing you.',
        viNote: 'Ghi nhớ đi kèm giới từ ngay khi học cụm động từ hẹn lịch.'
      }
    ],
    keyChunks: [
      { phrase: 'Fancy coming round for...?', ipa: '/ˈfænsi ˈkʌmɪŋ raʊnd/', vi: 'Tối nay qua nhà mình ... chơi không?', category: 'Inviting' },
      { phrase: "Let's say [7 p.m.] / Shall we say...?", ipa: '/lets seɪ/', vi: 'Chốt tầm [7 giờ] nhé?', category: 'Setting time' },
      { phrase: 'Is it still OK for you to...?', ipa: '/ɪz ɪt stɪl əʊˈkeɪ/', vi: 'Hẹn hôm trước vẫn ổn chứ?', category: 'Confirming' },
      { phrase: "I'm running late. Can we make it tomorrow?", ipa: '/ˈrʌnɪŋ leɪt/', vi: 'Mình đang bị trễ giờ. Dời sang mai được không?', category: 'Postponing' },
      { phrase: 'I can make Friday anytime.', ipa: '/aɪ kæn meɪk ˈfraɪdeɪ/', vi: 'Thứ Sáu lúc nào mình cũng thu xếp được.', category: 'Availability' }
    ],
    accurately: {
      track: '025',
      instruction: 'Điền giới từ chính xác (at, for, on, to, up) vào các câu hẹn lịch:',
      drills: [
        { q: '1. Fancy going ___ a coffee later?', answer: 'for' },
        { q: '2. Is it still OK for you ___ pick me up from work?', answer: 'to' },
        { q: '3. Would you be able to attend the meeting ___ Wednesday morning?', answer: 'on' },
        { q: '4. Shall we say tomorrow ___ about 9 a.m.?', answer: 'at' },
        { q: '5. Look forward ___ seeing you.', answer: 'to' },
        { q: "6. I'll pick you ___ in half an hour.", answer: 'up' },
        { q: '7. Are you still free ___ tennis tomorrow?', answer: 'for' }
      ]
    },
    clearly: {
      track: '025',
      focus: 'Luyện nhịp đọc tự nhiên khi rủ bạn và xin dời lịch hẹn',
      shadowingLines: [
        { text: "I thought I'd give you a quick ring.", marked: "I thought_I'd give you a **QUICK RING** ↘", vi: 'Mình định gọi nhanh cho bạn chút.' },
        { text: 'Fancy coming round for dinner tonight?', marked: '**FANCY** coming **ROUND** / for **DINNER** tonight? ↗', vi: 'Tối nay qua ăn tối không?' },
        { text: "I'm running late. Can we make it tomorrow?", marked: "I'm **RUNNING LATE** ↘ / Can we make_it to**MORROW**? ↗", vi: 'Mình đang trễ giờ rồi. Dời sang mai nhé?' }
      ]
    },
    appropriately: {
      tracks: ['026'],
      focus: 'Phân biệt giọng điệu Hào hứng (Enthusiastic) vs. Xin lỗi chân thành (Sorry)',
      items: [
        { prompt: '1. Great, see you later. / 2. Yes, no problem. / 3. Yes, that’s fine. / 4. Look forward to seeing you then.', key: 'Enthusiastic / positive responses' },
        { prompt: "5. I'm running late. Can we make it tomorrow?", key: 'Speaker 5 sounds sorry' }
      ]
    },
    getSpeaking: {
      track: '027',
      extraTracks: ['028', '029'],
      instruction: 'Thực hành 3 cuộc gọi hẹn lịch (Tracks 27, 28, 29): gọi đón bạn, xin dời lịch cà phê và chốt lịch họp với đồng nghiệp:',
      turns: [
        { cdLine: 'Track 27: [beep] → Friend: "Hi, yes. What time shall I pick you up?" → [beep]', suggested: 'Is it still OK for you to pick me up? / About six. Is that OK? / Thanks. See you later.' },
        { cdLine: 'Track 28: "Hello. Are you still free for coffee today?" [beep]', suggested: "Sorry, I'm running late. Can we make it tomorrow? / Great, thank you. See you tomorrow." },
        { cdLine: 'Track 29: "Would you be able to attend on Tuesday or Wednesday?" [beep]', suggested: "I can make Wednesday. / Yes, that's fine. / And you, thanks. Bye." }
      ]
    },
    myReview: [
      'I can make a formal or informal arrangement.',
      'I can postpone an arrangement.',
      'I can change an arrangement.',
      'I can sound sorry and sound enthusiastic in my responses.'
    ]
  },

  // ==================== UNIT 6 ====================
  {
    id: 6,
    section: 2,
    title: 'Making requests',
    viTitle: 'Đưa ra yêu cầu & Nhờ vả lịch sự',
    bookPages: '28–31',
    pdfPages: '25–28',
    tracks: ['030', '031', '032', '033', '034'],
    gettingStarted: [
      'Where are these people?',
      'Who is making a request?',
      'What do you think is the request?'
    ],
    conversations: {
      track: '030',
      prompt: 'Read and listen to the 7 mini-conversations. Decide if each request is direct (informal) or indirect (formal).',
      items: [
        {
          id: 'u6-c1',
          title: 'Conversations 1–4',
          register: 'Mixed',
          lines: [
            { speaker: 'Conv 1 (Stranger)', text: 'A: **Excuse me, would you mind taking our photo please?** — B: Of course. Smile!' },
            { speaker: 'Conv 2 (Teacher)', text: "A: **Do you mind if I hand in the essay on Monday?** — B: Well, I'll need it in the morning." },
            { speaker: 'Conv 3 (Parent)', text: 'A: **Is it OK if I go to the cinema with Cathy tonight?** — B: OK, home by 10.30.' },
            { speaker: 'Conv 4 (Friend)', text: "A: **Can I use your mobile, Mark?** — B: Yeah, it's in my bag." }
          ]
        },
        {
          id: 'u6-c2',
          title: 'Conversations 5–7',
          register: 'Mixed',
          lines: [
            { speaker: 'Conv 5 (Staff)', text: 'A: **Could you possibly explain that again, please?** — B: Of course. Complete form T7H89...' },
            { speaker: 'Conv 6 (Seat)', text: 'A: **Could you move your coat please?** This seat is reserved. — B: I suppose so.' },
            { speaker: 'Conv 7 (Parking)', text: "A: **Excuse me, is it OK if I park my car here?** — B: Actually, that's the manager's space." }
          ]
        }
      ],
      comprehension: [
        { q: 'Indirect (formal) requests', a: 'Conversations 1, 2, 3, 5, 7' },
        { q: 'Direct (informal) requests', a: 'Conversations 4 (Can I...), 6 (Could you...)' }
      ]
    },
    tipsAndNotes: [
      {
        type: 'Language note: Indirect vs. Direct questions',
        text: "Dùng câu hỏi gián tiếp với người lạ hoặc cấp trên ('Would you mind...', 'Could you possibly...', 'Do you mind if...'). Dùng câu trực tiếp với bạn bè ('Can I...?').",
        viNote: 'Lưu ý chia động từ: "Would you mind + V-ing" vs "Could you + V nguyên thể".'
      }
    ],
    keyChunks: [
      { phrase: 'Excuse me, would you mind + V-ing...?', ipa: '/wʊd juː maɪnd/', vi: 'Xin lỗi, bạn có phiền... giúp mình không?', category: 'Formal' },
      { phrase: 'Could you possibly + V..., please?', ipa: '/kʊd juː ˈpɒsəbli/', vi: 'Bạn có thể vui lòng... được không ạ?', category: 'Formal' },
      { phrase: 'Do you mind if I + V...?', ipa: '/duː juː maɪnd ɪf aɪ/', vi: 'Bạn có phiền nếu mình... không?', category: 'Formal' },
      { phrase: 'Is it OK if I + V...?', ipa: '/ɪz ɪt əʊˈkeɪ ɪf aɪ/', vi: 'Mình làm ... có ổn không?', category: 'Polite' },
      { phrase: 'Can I + V...?', ipa: '/kæn aɪ/', vi: 'Cho mình ... nhé? (bạn bè thân)', category: 'Informal' }
    ],
    accurately: {
      track: '030',
      instruction: 'Điền từ đúng và sửa lỗi chia động từ trong các câu yêu cầu sau:',
      drills: [
        { q: '1. Sorry, could you ___ tell me where the train station is please?', answer: 'possibly' },
        { q: '2. ___ I leave my things here?', answer: 'Can' },
        { q: '3. Do you mind ___ I come to class a bit late tomorrow?', answer: 'if' },
        { q: '4. Sửa lỗi: Would you mind [help] me with this bag? → ___', answer: 'helping' },
        { q: '5. Sửa lỗi: Could you [giving] this to Joe? → ___', answer: 'give' },
        { q: '6. Sửa lỗi: Is it OK if I [am calling] you later? → ___', answer: 'I call' },
        { q: '7. Sửa lỗi: Do you mind if I [paying] you later? → ___', answer: 'pay' }
      ]
    },
    clearly: {
      track: '031',
      focus: 'Nhấn trọng âm vào động từ chính & từ khóa hành động trong câu nhờ vả',
      shadowingLines: [
        { text: 'Excuse me, would you mind taking our photo?', marked: 'Ex**CUSE** me / would you mind **TAKING** our **PHOTO**? ↗', vi: 'Xin lỗi, bạn chụp giúp tụi mình tấm ảnh được không?' },
        { text: 'Could you possibly explain that again, please?', marked: 'Could you **POSSIBLY** ex**PLAIN** that a**GAIN**, please? ↗', vi: 'Bạn có thể giải thích lại chỗ đó giúp mình không?' },
        { text: 'Do you mind if I hand in the essay on Monday?', marked: 'Do you **MIND** if I **HAND IN** the **ESSAY** on **MONDAY**? ↗', vi: 'Thầy cô có phiền nếu em nộp bài luận vào thứ Hai không ạ?' }
      ]
    },
    appropriately: {
      tracks: ['032', '033'],
      focus: 'Lên giọng (Rising intonation) ở cuối câu yêu cầu để nghe lịch sự thay vì ra lệnh',
      items: [
        { prompt: '1. Excuse me, would you mind moving your suitcase?', key: 'Impolite (flat tone in audio test)' },
        { prompt: '2. Could you possibly say that again, please?', key: 'Polite (rising tone)' },
        { prompt: '4. Excuse me, is it OK if I borrow your phone?', key: 'Polite (rising tone)' },
        { prompt: '6. Can I have another coffee?', key: 'Polite (rising tone)' }
      ]
    },
    getSpeaking: {
      track: '034',
      instruction: 'Đưa ra yêu cầu phù hợp với từng đối tượng (Track 34) rồi nghe câu trả lời từ CD:',
      turns: [
        { cdLine: '1. Parents — you want to visit a friend tonight [beep] → "That’s fine. Remember to come home by 10."', suggested: "Is it OK if I go to Terry's house tonight?" },
        { cdLine: '2. Stranger — sit at their table in a cafe [beep] → "Sorry, I’m waiting for a friend."', suggested: 'Excuse me, is it OK if I sit here?' },
        { cdLine: '3. Friend — borrow his book [beep] → "Of course. Here you are."', suggested: 'Can I borrow your book, Andy?' },
        { cdLine: '5. Receptionist — explain application form [beep] → "No problem. Write your personal details here..."', suggested: 'Could you possibly explain that again, please?' },
        { cdLine: '6. Teacher — hand in homework next week [beep] → "Well, I’ll need it for Monday afternoon..."', suggested: 'Do you mind if I hand in the homework next week?' }
      ]
    },
    myReview: [
      'I can use direct questions with people I know.',
      "I can use indirect questions with people I don't know.",
      'I can use correct sentence stress in questions.',
      'I can sound polite when I ask direct and indirect questions.'
    ]
  },

  // ==================== UNIT 7 ====================
  {
    id: 7,
    section: 2,
    title: 'Ordering and buying',
    viTitle: 'Đặt món, Đặt chỗ & Mua sắm',
    bookPages: '32–35',
    pdfPages: '29–32',
    tracks: ['035', '036', '037', '038', '039', '040', '041', '042'],
    gettingStarted: [
      'Where are these people?',
      'What is the woman buying?',
      'What do you think the people are saying?'
    ],
    conversations: {
      track: '035',
      prompt: 'Read and listen. Notice how speakers ask prices, pause to think ("Let me see"), and confirm their order.',
      items: [
        {
          id: 'u7-c1',
          title: 'Conversation 1 (Course booking)',
          register: 'Polite service',
          lines: [
            { speaker: 'Gina', text: "**I'd like to reserve** a place on next month's English course please." },
            { speaker: 'Receptionist', text: 'Of course. Morning or afternoon?' },
            { speaker: 'Gina', text: '**How much does each one cost?**' },
            { speaker: 'Receptionist', text: 'Morning is £400 per week and afternoon is £350 (with free Friday conversation class).' },
            { speaker: 'Gina', text: "**That sounds good. Can I have a** place on the afternoon course? **I'll pay now please.**" }
          ]
        },
        {
          id: 'u7-c2',
          title: 'Conversation 2 (Restaurant booking)',
          register: 'Polite',
          lines: [
            { speaker: 'John', text: '**Could I book** a table for dinner tonight, please? Four people.' },
            { speaker: 'Waiter', text: 'We have tables at 6.30 or 9 p.m.' },
            { speaker: 'John', text: '**Let me think.** 6.30 is better, please.' }
          ]
        },
        {
          id: 'u7-c3',
          title: 'Conversation 3 (Concert tickets)',
          register: 'Service',
          lines: [
            { speaker: 'Pat', text: 'Hello. **Do you have any** tickets left for the concert tonight?' },
            { speaker: 'Clerk', text: 'The best seats are £85 each.' },
            { speaker: 'Pat', text: "**That's very expensive.** Are there any cheaper ones?" },
            { speaker: 'Clerk', text: 'Two at £60 near the back.' },
            { speaker: 'Pat', text: "That's fine. **I'll take those, please.**" }
          ]
        },
        {
          id: 'u7-c4',
          title: 'Conversation 4 (Coffee shop)',
          register: 'Everyday quick',
          lines: [
            { speaker: 'Barista', text: 'Hello, what can I get you?' },
            { speaker: 'Deb', text: 'Hi, **can I get** a black coffee, please? To go, please.' },
            { speaker: 'Barista', text: 'Anything else? Any sandwiches or pastries?' },
            { speaker: 'Deb', text: "**Let me see.** I'll have a chocolate cookie, please." }
          ]
        }
      ],
      comprehension: [
        { q: 'In which conversation does the person NOT pay on the spot?', a: 'Conversation 2 (Restaurant booking)' },
        { q: 'Does Gina book morning or afternoon?', a: 'Afternoon (£350)' },
        { q: 'How does Pat pay for the two £60 tickets?', a: 'By card (Enter your PIN)' }
      ]
    },
    tipsAndNotes: [
      {
        type: 'Useful tip: Vocabulary for money',
        text: "£2,500 = two and a half thousand pounds • £2.50 = two pounds fifty (NOT two and a half pounds). In casual British English, 'quid' = pounds.",
        viNote: 'Đọc số tiền & giờ giấc nhanh gọn giúp tự tin khi giao dịch mua bán.'
      }
    ],
    keyChunks: [
      { phrase: "I'd like to reserve / Could I book...", ipa: '/aɪd laɪk tə rɪˈzɜːrv/', vi: 'Tôi muốn đặt trước / đặt bàn...', category: 'Enquiry' },
      { phrase: 'Can I get...? / Do you have any...?', ipa: '/kæn aɪ ɡet/', vi: 'Cho mình gọi... / Bên bạn còn ... không?', category: 'Ordering' },
      { phrase: 'Let me see... / Let me think...', ipa: '/let miː siː/', vi: 'Để mình xem đã... (mua thời gian chọn món)', category: 'Thinking' },
      { phrase: "I'll take those, please.", ipa: '/aɪl teɪk ðəʊz/', vi: 'Mình lấy mấy cái/vé đó nhé.', category: 'Decision' },
      { phrase: 'To have in or take away? (To go)', ipa: '/tə hæv ɪn/', vi: 'Dùng tại quán hay mang đi?', category: 'Cafe' }
    ],
    accurately: {
      track: '036',
      instruction: 'Sắp xếp hội thoại mua vé PopFest theo đúng thứ tự (Track 36):',
      orderingTask: {
        title: 'Thứ tự hội thoại mua vé PopFest',
        correctOrder: [
          'Do you have any tickets for PopFest?',
          'Yes, how many would you like?',
          'Four, please. How much are they?',
          "They're £50 for the VIP seats.",
          "That's very expensive.",
          "Well, we do have standing tickets. They're only £20 each.",
          "That sounds good. I'll take those, please.",
          "OK. That's £80 please. Thank you. And here are your tickets.",
          'Thank you.'
        ]
      }
    },
    clearly: {
      track: '038',
      extraTracks: ['037', '039'],
      focus: 'Đọc giá tiền (£6.15 = six fifteen, £80 = eighty quid) và giờ giấc (7.45 = quarter to eight, 6.30 = half past six)',
      shadowingLines: [
        { text: 'Six pounds fifteen; six fifteen.', marked: 'Six pounds fif**TEEN** / **SIX** fif**TEEN**', vi: '£6.15' },
        { text: 'Seven pounds fifty; seven fifty.', marked: 'Seven pounds **FIFTY** / **SEVEN** **FIFTY**', vi: '£7.50' },
        { text: 'Seven forty-five; quarter to eight.', marked: 'Seven forty-**FIVE** / **QUARTER** to **EIGHT**', vi: '7:45' },
        { text: 'Half past six; six thirty.', marked: '**HALF** past **SIX** / six **THIRTY**', vi: '6:30' }
      ]
    },
    appropriately: {
      tracks: ['040', '041'],
      focus: 'Ngắt dấu phẩy sau "Let me see" và nối âm khi đặt hàng (Track 40 & 41)',
      items: [
        { prompt: 'Let me see, OK, that sounds good.', key: 'Pause after "see" and "OK"' },
        { prompt: 'Do_you have_any tickets for tonight’s film?', key: 'Link: Do_you, have_any' },
        { prompt: 'Can I get two teas to go, please?', key: 'Natural polite café rhythm' }
      ]
    },
    getSpeaking: {
      track: '042',
      instruction: 'Thực hành 3 tình huống đặt chỗ / mua vé / gọi đồ uống ở quán cà phê cùng CD (Track 42):',
      turns: [
        { cdLine: '1. [beep] → "Yes, we have one place left." → [beep] → "£615 for one month." → [beep]', suggested: "Hello, I'd like to reserve a place on next week's English course. / Great, how much does it cost? / That sounds good. I'll pay now please." },
        { cdLine: '2. [beep] → "Yes, a few tickets." → [beep] → "£75, or £50 at the back." → [beep]', suggested: "Do you have any tickets left? / How much are they? / That's very expensive. I'll take two £50 tickets, please." },
        { cdLine: '3. "Hi, what can I get you?" [beep] → "Anything to eat?" [beep] → "To have in or take away?" [beep]', suggested: 'Can I get a black coffee, please? / Let me see... I’ll have a cookie. / To go, please.' }
      ]
    },
    myReview: [
      'I can use suitable phrases for ordering and buying things.',
      'I can say numbers and times clearly.',
      'I can use pauses and link words correctly to sound natural.'
    ]
  },

  // ==================== UNIT 8 ====================
  {
    id: 8,
    section: 2,
    title: 'Speaking on the phone',
    viTitle: 'Giao tiếp qua điện thoại & Voicemail',
    bookPages: '36–39',
    pdfPages: '33–36',
    tracks: ['043', '044', '045', '046', '047', '048', '049'],
    gettingStarted: [
      'Do you use your mobile, Skype or a landline to make calls?',
      "Do you think it's rude to use a mobile when you are out with friends?"
    ],
    conversations: {
      track: '043',
      prompt: 'Read and listen to three phone conversations (voicemail, bad reception, and refusing a sales call).',
      items: [
        {
          id: 'u8-c1',
          title: 'Conversation 1 (Voicemail)',
          register: 'Informal',
          lines: [
            { speaker: 'Sandra (VM)', text: "Hi, this is Sandra. **Sorry I can't take your call.** Leave your name and number, and **I'll get back to you as soon as I can.**" },
            { speaker: 'Dan', text: "Hey Sandra, it's Dan. **I'm just calling to say** I can't meet tonight. Call me when you get this message." }
          ]
        },
        {
          id: 'u8-c2',
          title: 'Conversation 2 (Bad line)',
          register: 'Service',
          lines: [
            { speaker: 'Receptionist', text: "Sorry, **the line's terrible. Can you repeat that?**" },
            { speaker: 'Lisa', text: "Can you hear me now? I'd like to book a haircut tomorrow." },
            { speaker: 'Receptionist', text: "Sorry, **I didn't catch that.**" },
            { speaker: 'Lisa', text: 'Lisa Evans. Sorry, the reception is bad on my mobile.' }
          ]
        },
        {
          id: 'u8-c3',
          title: 'Conversation 3 (Refusing sales call)',
          register: 'Formal → Firm',
          lines: [
            { speaker: 'Sheree', text: 'Good evening, can I speak to Mr Dawson?' },
            { speaker: 'Mr Dawson', text: '**Yes, speaking.**' },
            { speaker: 'Sheree', text: "I'm calling from Web World to tell you about our gold contract..." },
            { speaker: 'Mr Dawson', text: "Er, thanks, but I don't want to change contract. ... No, I'm sorry, I'm really not interested. ... **Listen, I'm not interested.** Goodbye." }
          ]
        }
      ],
      comprehension: [
        { q: 'Who wants to arrange another time to meet?', a: 'Dan' },
        { q: 'Who has bad mobile reception?', a: 'Lisa Evans' },
        { q: 'Who refuses an offer three times?', a: 'Mr Dawson' }
      ]
    },
    tipsAndNotes: [
      {
        type: 'Useful tip: Natural sounds & pace',
        text: "Dùng các âm tự nhiên 'er, um, mmm' khi phân vân hoặc tiếng thở dài (sigh) khi khó chịu. Nói ở tốc độ vừa phải để người nghe qua điện thoại dễ nắm ý.",
        viNote: 'Khi gọi điện không có ngôn ngữ cơ thể, tốc độ vừa phải và khoảng dừng giữa các cụm từ cực kỳ quan trọng.'
      }
    ],
    keyChunks: [
      { phrase: "Sorry I can't take your call.", ipa: '/ˈsɒri aɪ kɑːnt teɪk jʊər kɔːl/', vi: 'Xin lỗi hiện tại mình không nghe máy được.', category: 'Voicemail' },
      { phrase: "I'll get back to you as soon as I can.", ipa: '/aɪl ɡet bæk tə juː/', vi: 'Mình sẽ gọi/nhắn lại cho bạn sớm nhất có thể.', category: 'Voicemail' },
      { phrase: "Sorry, I didn't catch that.", ipa: '/aɪ ˈdɪdnt kætʃ ðæt/', vi: 'Xin lỗi, mình chưa nghe rõ đoạn vừa rồi.', category: 'Connection' },
      { phrase: "The line's terrible. Can you repeat that?", ipa: '/ðə laɪnz ˈterəbl/', vi: 'Đường truyền kém quá. Bạn nhắc lại được không?', category: 'Connection' },
      { phrase: 'Yes, speaking.', ipa: '/jes ˈspiːkɪŋ/', vi: 'Vâng, tôi đang nghe đây ạ.', category: 'Answering' }
    ],
    accurately: {
      track: '044',
      instruction: 'Chọn từ đúng chuẩn giao tiếp qua điện thoại (Track 44):',
      drills: [
        { q: "1. Hi, this is Sylvia. Sorry I can't [leave / take] your call.", answer: 'take' },
        { q: "2. I'll [get / phone] back to you.", answer: 'get' },
        { q: '3. Call me when you [get / reply] this message.', answer: 'get' },
        { q: '4. Can I [call / speak] to Mrs Plant?', answer: 'speak' },
        { q: "5. [Listen / Speak], I'm not interested.", answer: 'Listen' },
        { q: '6. Can you [hear / listen] me now?', answer: 'hear' },
        { q: "7. Sorry, I didn't [catch / listen] that.", answer: 'catch' },
        { q: '8. The [line / phone] is terrible.', answer: 'line' }
      ]
    },
    clearly: {
      track: '046',
      extraTracks: ['045'],
      focus: 'Nói Voicemail rõ ràng, tách cụm nghỉ nhịp (So sánh Speaker A nói quá nhanh vs Speaker B chuẩn nhịp)',
      shadowingLines: [
        { text: "Hi Steve, it's Jon here.", marked: "Hi **STEVE** / it's **JON** here ↘", vi: 'Chào Steve, Jon đây.' },
        { text: 'Just calling to say I can come to your party next week.', marked: 'Just **CALLING** to say / I can **COME** to your **PARTY** next week ↘', vi: 'Gọi báo bạn là tuần sau mình tới tiệc được nhé.' },
        { text: 'Give me a call when you get this message, OK? Bye.', marked: 'Give me a **CALL** / when you **GET** this message, O**K**? ↗ Bye ↘', vi: 'Nghe tin nhắn thì gọi lại cho mình nha!' }
      ]
    },
    appropriately: {
      tracks: ['047', '048'],
      focus: 'Dùng âm ngập ngừng (er, um, mmm) và giọng dứt khoát dần khi từ chối',
      items: [
        { prompt: '1. ___, thank you, but I, 2. ___, don’t want to change contract.', key: '1: er / uh, 2: um' },
        { prompt: '3. ___, no, I’m sorry, I’m really not interested.', key: '3: mmm' },
        { prompt: '4. ___. Listen, I’m not interested. Goodbye.', key: '4: (sigh — tiếng thở dài dứt khoát)' }
      ]
    },
    getSpeaking: {
      track: '049',
      instruction: 'Luyện 3 cuộc gọi thực tế với CD (Track 49): để lại lời nhắn, xử lý sóng yếu và từ chối cuộc gọi quảng cáo:',
      turns: [
        { cdLine: '1. Leave a voicemail for your friend [beep]', suggested: 'Hey, how are you? Do you want to come round for dinner this week? Which day is OK? Call me back when you get this message!' },
        { cdLine: '2. "Sorry, the reception’s bad on my mobile. What are you doing tonight?" [beep]', suggested: "Yes, the line's terrible. Sorry, can you repeat that? OK, shall we meet at 6.30?" },
        { cdLine: '3. Salesperson: "I’m phoning to offer a great new contract..." [beep]', suggested: "Er... umm... thank you, but I'm really not interested. Goodbye." }
      ]
    },
    myReview: [
      'I can have formal and informal conversations on the phone.',
      'I can leave a voicemail.',
      'I can speak clearly and at a natural pace.',
      'I can use suitable noises to show uncertainty or that I am upset.'
    ]
  },

  // ==================== UNIT 9 ====================
  {
    id: 9,
    section: 3,
    title: 'Showing interest in a conversation',
    viTitle: 'Thể hiện sự hứng thú & Kết thúc khéo',
    bookPages: '40–43',
    pdfPages: '37–40',
    tracks: ['050', '051', '052', '053', '054', '055'],
    gettingStarted: [
      'How easy do you find it to start and to end a conversation?',
      'Do you like talking to new people?',
      'What topics do you enjoy talking about with friends?'
    ],
    conversations: {
      track: '050',
      prompt: 'Read and listen. In which conversations are the listeners NOT interested in continuing the conversation?',
      items: [
        {
          id: 'u9-c1',
          title: 'Conversation 1 (Not interested / Leaving)',
          register: 'Strangers on bus',
          lines: [
            { speaker: 'June', text: "My sister's in hospital. Just a small operation..." },
            { speaker: 'Nicola', text: '**Mmm.** ... **Right.** ... This is my stop. **Sorry, I have to go.**' }
          ]
        },
        {
          id: 'u9-c2',
          title: 'Conversation 2 (Interested, but in a rush)',
          register: 'Friends',
          lines: [
            { speaker: 'Harry', text: 'Guess who I saw last night—Mr Simpson, our old history teacher!' },
            { speaker: 'Tony', text: '**Really? So what was he saying?**' },
            { speaker: 'Harry', text: "He's going to emigrate to Canada next year." },
            { speaker: 'Tony', text: "**No way!** He was such a nice teacher, wasn't he? ... **Listen, sorry Harry. I'm in a rush.** Can I call you later?" }
          ]
        },
        {
          id: 'u9-c3',
          title: 'Conversation 3 (Very interested!)',
          register: 'Friends',
          lines: [
            { speaker: 'Tina', text: "Guess what? I've got two offers for jobs when I graduate!" },
            { speaker: 'Diane', text: '**Really? Well done. What are they?**' },
            { speaker: 'Tina', text: 'One is with a financial firm in the city!' },
            { speaker: 'Diane', text: "**No way! That's great. What's the other one?** ... **Wow!** They both sound amazing!" }
          ]
        },
        {
          id: 'u9-c4',
          title: 'Conversation 4 (Polite exit)',
          register: 'Colleagues',
          lines: [
            { speaker: 'Sam', text: "I'm glad I caught you, Ella. Have you got a minute?" },
            { speaker: 'Ella', text: "**Not really. I'd love to chat but I have to** leave early. **Sorry, I better get going.**" }
          ]
        }
      ],
      comprehension: [
        { q: 'Which conversations show listeners NOT interested in developing the chat?', a: 'Conversations 1 and 4' },
        { q: 'Three exclamations used by Diane to show interest', a: 'Really? / No way! / Wow!' }
      ]
    },
    tipsAndNotes: [
      {
        type: 'Useful tip: Responding in a conversation',
        text: "Give 1–2 word flat replies ('Mmm', 'Right') to close a chat. Ask short questions + exclamations ('Really?', 'No way!') to keep it flowing!",
        viNote: 'Nếu không phản hồi cảm xúc, cuộc trò chuyện dễ bị cụt ngủn ngay sau 2 câu.'
      },
      {
        type: 'Language note: I better get going',
        text: "A very natural, polite spoken phrase meaning 'I should leave now'.",
        viNote: 'Rất hữu ích để kết thúc hội thoại lịch sự mà không bị sượng.'
      }
    ],
    keyChunks: [
      { phrase: 'Really? / No way! / Wow!', ipa: '/ˈrɪəli / nəʊ weɪ/', vi: 'Thật á? / Không thể tin được! / Tuyệt quá!', category: 'Exclamations' },
      { phrase: "I'm in a rush.", ipa: '/aɪm ɪn ə rʌʃ/', vi: 'Mình đang vội một chút.', category: 'Closing chat' },
      { phrase: 'Sorry, I better get going.', ipa: '/aɪ ˈbetər ɡet ˈɡəʊɪŋ/', vi: 'Xin lỗi, mình phải đi bây giờ rồi.', category: 'Closing chat' },
      { phrase: "I'd love to chat, but I have to go.", ipa: '/aɪd lʌv tə tʃæt/', vi: 'Rất muốn tám thêm nhưng mình có việc phải đi mất rồi.', category: 'Closing chat' }
    ],
    accurately: {
      track: '050',
      instruction: 'Điền từ (better, really, rush, way) & sắp xếp thứ tự hội thoại tin vui:',
      drills: [
        { q: "1. No ___! That's great news!", answer: 'way' },
        { q: "2. I'm in a ___. I have to be at the dentist at 10.", answer: 'rush' },
        { q: '3. I ___ have to go. I’m meeting a friend in ten minutes.', answer: 'really' },
        { q: '4. Sorry, I ___ get going.', answer: 'better' }
      ],
      orderingTask: {
        title: 'Sắp xếp đoạn hội thoại trúng tuyển đại học',
        correctOrder: [
          "Guess what? I've got a place at two universities!",
          'Wow! Well done. Which ones?',
          'One is here in London. They gave me a scholarship too!',
          "No way! That's great. Where's the other one?",
          'In America at the same university my sister goes to.'
        ]
      }
    },
    clearly: {
      track: '051',
      focus: 'Từ chức năng không nhấn trọng âm (to, a, at, the) giúp câu nói lướt tự nhiên',
      shadowingLines: [
        { text: 'I have to go.', marked: 'I **HAVE** [to] **GO** ↘', vi: 'Mình phải đi rồi.' },
        { text: "I'm in a rush.", marked: "I'm **IN** [a] **RUSH** ↘", vi: 'Mình đang vội.' },
        { text: "I have to be at the doctor's at 10.", marked: "I **HAVE** [to] **BE** [at the] **DOCTOR'S** [at] **TEN** ↘", vi: '10h mình phải có mặt ở chỗ bác sĩ.' },
        { text: "I'd love to chat but I have to go.", marked: "I'd **LOVE** [to] **CHAT** / but I **HAVE** [to] **GO** ↘", vi: 'Muốn nói chuyện lắm nhưng phải đi rồi.' }
      ]
    },
    appropriately: {
      tracks: ['052', '053', '054'],
      focus: 'Ngữ điệu lên cao hào hứng cho "Really? / No way! / Wow!" & Ngắt nhịp trước/sau "Sorry"',
      items: [
        { prompt: '1. Really? (a) • 2. No way! (b) • 3. Wow! (a)', key: 'Speakers showing real excitement' },
        { prompt: 'Sorry, [PAUSE] I’m afraid I have to go.', key: 'Track 54: pause after Sorry' }
      ]
    },
    getSpeaking: {
      track: '055',
      instruction: 'Phản ứng linh hoạt trong 3 tình huống (Track 55): kết thúc lịch sự trên xe buýt, chia vui tin tốt, và xin phép đi gấp:',
      turns: [
        { cdLine: '1. Woman on bus: "I went to work at 6 a.m. I’m so tired..." [beep]', suggested: 'Mmmm. / Right. / Sorry, this is my stop. I have to go.' },
        { cdLine: '2. Friend: "Guess what? I’ve got two job offers!" [beep]', suggested: "Really? Well done! What are they? / No way! That's great! / Wow, they both sound amazing!" },
        { cdLine: '3. Colleague: "Have you got a minute?" [beep]', suggested: "Not really. I'd love to chat, but I have an appointment. Sorry, I better get going." }
      ]
    },
    myReview: [
      'I can react to a speaker and make exclamations to sound interested.',
      'I can react to a speaker and conclude the conversation.',
      'I can use interested intonation.',
      'I can use pauses correctly.'
    ]
  },

  // ==================== UNIT 10 ====================
  {
    id: 10,
    section: 3,
    title: 'Developing a conversation',
    viTitle: 'Mở rộng câu chuyện 3 nhịp (Chống trả lời cụt)',
    bookPages: '44–47',
    pdfPages: '41–44',
    tracks: ['056', '057', '058', '059', '060'],
    gettingStarted: [
      'Where are the people?',
      'What do you think the conversation is about?',
      'What topics do people talk about at work?'
    ],
    conversations: {
      track: '056',
      prompt: 'See how Speaker 2 keeps the conversation alive: Agree + Stronger adjective + Add 1 new point!',
      items: [
        {
          id: 'u10-c1',
          title: 'Conversation 1 (Tourists on holiday)',
          register: 'Informal',
          lines: [
            { speaker: 'Ann', text: 'I really liked the tour. The tour guide was good.' },
            { speaker: 'Matt', text: '**Really good.** And knowledgeable too.' },
            { speaker: 'Ann', text: "What I didn't like was the cable car ride. That was scary." },
            { speaker: 'Matt', text: '**Yeah, I know what you mean.** It was **horrible** when it moved quickly.' }
          ]
        },
        {
          id: 'u10-c2',
          title: 'Conversation 2 (Overseas students)',
          register: 'Informal',
          lines: [
            { speaker: 'Jen', text: "I don't really like studying here. It's very hard living away from home." },
            { speaker: 'Karen', text: '**No, me neither.** Very **difficult**. I feel homesick too.' },
            { speaker: 'Jen', text: "What I do like is meeting new people. Do you know what I mean?" },
            { speaker: 'Karen', text: "**Yeah, me too.** I've got loads of new friends now." }
          ]
        },
        {
          id: 'u10-c3',
          title: 'Conversation 3 (Colleagues)',
          register: 'Workplace',
          lines: [
            { speaker: 'Will', text: 'Wow! What a great seminar! Such a nice bunch of people too.' },
            { speaker: 'Gary', text: '**Amazing!** I can’t wait to start. **Really nice.** And very enthusiastic.' }
          ]
        },
        {
          id: 'u10-c4',
          title: 'Conversation 4 (Flatmates)',
          register: 'Informal',
          lines: [
            { speaker: 'Max', text: 'Thanks for cooking dinner, Sarah. It was lovely.' },
            { speaker: 'Rosa', text: 'Yeah, it was **delicious**.' },
            { speaker: 'Sarah', text: "I'm not keen on spicy food." },
            { speaker: 'Rosa', text: "**Me neither.** I don't like spicy food at all. Why don't we go out for pizza instead?" }
          ]
        }
      ],
      comprehension: [
        { q: 'stronger word for "good" (tour guide)', a: 'really good' },
        { q: 'stronger word for "scary" (cable car)', a: 'horrible' },
        { q: 'stronger word for "lovely" (dinner)', a: 'delicious' }
      ]
    },
    tipsAndNotes: [
      {
        type: 'Useful tip: Công thức 3 bước kéo dài hội thoại',
        text: '(1) Người 1 nhận xét → (2) Người 2 đồng tình & lặp lại bằng tính từ MẠNH hơn (good → amazing, bad → terrible) → (3) Thêm 1 chi tiết mới!',
        viNote: 'Công thức vàng cho Sophia để không bao giờ chỉ trả lời "Yes" rồi im lặng.'
      }
    ],
    keyChunks: [
      { phrase: 'Me too! / No, me neither.', ipa: '/miː tuː / miː ˈniːðər/', vi: 'Mình cũng vậy! / Mình cũng không thích thế.', category: 'Agreeing' },
      { phrase: 'What I do like is...', ipa: '/wɒt aɪ duː laɪk ɪz/', vi: 'Điều mình thật sự thích là... (nhấn tương phản)', category: 'Highlighting' },
      { phrase: "I'm not keen on...", ipa: '/aɪm nɒt kiːn ɒn/', vi: 'Mình không mặn mà lắm với...', category: 'Preferences' },
      { phrase: 'Really good! / Amazing! / Terrible!', ipa: '/ˈrɪəli ɡʊd/', vi: 'Tính từ nâng cấp để tiếp lời tự nhiên', category: 'Developing' }
    ],
    accurately: {
      track: '057',
      instruction: 'Hoàn thành đoạn hội thoại phát triển ý (too, difficult, neither, really, like, terrible):',
      drills: [
        { q: '1. A: That was a great film. — B: Me ___. It was really exciting.', answer: 'too' },
        { q: '2. A: It’s very hard revising for exams. — B: Mmm, very ___.', answer: 'difficult' },
        { q: '3. A: I didn’t really enjoy the trip. — B: No, me ___.', answer: 'neither' },
        { q: '4. A: Our classmates are so nice! — B: Mmm, ___ nice. And very clever.', answer: 'really' },
        { q: '5. A: I didn’t ___ that restaurant. — B: No, I hated it.', answer: 'like' },
        { q: '6. A: The course is bad, isn’t it? — B: ___. The seminars are so boring.', answer: 'Terrible' }
      ]
    },
    clearly: {
      track: '058',
      focus: 'Trọng âm từ có 2, 3 và 4 âm tiết (Oo friendly • Ooo difficult • oOo amazing • Oooo knowledgeable)',
      shadowingLines: [
        { text: 'friendly, handsome (Oo)', marked: '**FRIEND**-ly • **HAND**-some (2 syllables)', vi: 'Nhấn âm đầu' },
        { text: 'difficult, terrible, seminar, interesting (Ooo)', marked: '**DIF**-fi-cult • **TER**-ri-ble • **SEM**-i-nar', vi: 'Nhấn âm đầu (3 âm tiết)' },
        { text: 'exciting, amazing (oOo)', marked: 'ex-**CIT**-ing • a-**MAZ**-ing', vi: 'Nhấn âm thứ 2' },
        { text: 'knowledgeable (Oooo)', marked: '**KNOW**-ledge-a-ble (4 syllables)', vi: '4 âm tiết, nhấn âm 1' }
      ]
    },
    appropriately: {
      tracks: ['059'],
      focus: 'Nhấn mạnh tính từ lặp lại & ý mới bổ sung (Track 59)',
      items: [
        { prompt: 'A: This band is good! — B: **Really good**. And **very loud** too!', key: 'Stress: Really good; very loud' },
        { prompt: "A: I don't like getting the bus. — B: **Me neither**. It's **dirty** and **noisy**.", key: 'Stress: Me neither; dirty; noisy' }
      ]
    },
    getSpeaking: {
      track: '060',
      instruction: 'Phản hồi tiếp lời theo công thức 3 bước (Track 60) về chuyến đi & khóa tập huấn:',
      turns: [
        { cdLine: '1. "I didn’t like that trip." [beep] "And the weather was bad, wasn’t it?" [beep] "What I did like was the people." [beep]', suggested: 'No, me neither. / Terrible, it was really cold! / Yeah, me too, they were really friendly.' },
        { cdLine: '2. "Wow! What a great course!" [beep] "I’m looking forward to this project." [beep] "The new boss is really good, isn’t she?" [beep]', suggested: "Amazing! / Me too, I'm very excited. / Really good, and very intelligent!" }
      ]
    },
    myReview: [
      'I can develop a conversation and add an additional point.',
      'I can use Me too and Me neither correctly.',
      'I can give correct sentence stress in the repeated comment.',
      'I can correctly use syllables and word stress.'
    ]
  }
);
