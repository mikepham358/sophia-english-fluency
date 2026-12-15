// data/collins_units_11_20.js
// Units 11–20 (Sections 3, 4 & 5) trích xuất nguyên bản từ giáo trình Collins English for Life: Speaking (A2)

window.COLLINS_DATA = window.COLLINS_DATA || {};
window.COLLINS_DATA.units = window.COLLINS_DATA.units || [];

window.COLLINS_DATA.units.push(
  // ==================== UNIT 11 ====================
  {
    id: 11,
    section: 3,
    title: 'Checking for understanding',
    viTitle: 'Kiểm tra sự thấu hiểu & Diễn đạt lại khi bí ý',
    bookPages: '48–51',
    pdfPages: '45–48',
    tracks: ['061', '062', '063', '064', '065'],
    gettingStarted: [
      'How often do you not understand something in a conversation?',
      'How do you feel when that happens?',
      'What do you say or do when that happens?'
    ],
    conversations: {
      track: '061',
      prompt: 'Match each conversation with: (a) a changed decision, (b) a mistake at work, (c) a computer problem, (d) an organised student.',
      items: [
        {
          id: 'u11-c1',
          title: 'Conversation 1 (Work mistake)',
          register: 'Workplace',
          lines: [
            { speaker: 'Beth', text: 'Did you call Pete about confirming the delivery? **See what I mean?**' },
            { speaker: 'Tracy', text: '**You mean** the date of the delivery? ... **What do you mean?**' },
            { speaker: 'Beth', text: 'She was really angry. ... **What are you saying?**' },
            { speaker: 'Tracy', text: '**What I’m trying to say is** you made a little mistake, but it cost the company money.' }
          ]
        },
        {
          id: 'u11-c2',
          title: 'Conversation 2 (New software)',
          register: 'Polite workplace',
          lines: [
            { speaker: 'Mr Smith', text: "Click the blue button, go to the main menu and select 'register'. **Does that make sense?**" },
            { speaker: 'Alan', text: "I click the blue button and select 'register'. **Is that right?**" },
            { speaker: 'Mr Smith', text: 'No, sorry. Let me start again...' },
            { speaker: 'Alan', text: '**OK, got it!** Thanks.' }
          ]
        },
        {
          id: 'u11-c3',
          title: 'Conversation 3 (Student flat)',
          register: 'Informal',
          lines: [
            { speaker: 'Kate', text: "It's so hard to find a flat. **Know what I mean?** ... I'm thinking about living at home." },
            { speaker: 'Rachel', text: '**What are you saying?** We agreed to get a flat together.' },
            { speaker: 'Kate', text: "**What I mean is** I'd prefer to concentrate on my studies." }
          ]
        },
        {
          id: 'u11-c4',
          title: 'Conversation 4 (Exam revision)',
          register: 'Informal',
          lines: [
            { speaker: 'Frank', text: "Look at how much revision I have! It's impossible." },
            { speaker: 'Paula', text: "**Don't get me wrong**, there is a lot of revision, but you need a study diary." },
            { speaker: 'Frank', text: '**Sorry, I don’t get you.**' },
            { speaker: 'Paula', text: 'Look at mine—tomorrow I revise Geography. Like an appointment.' },
            { speaker: 'Frank', text: '**Oh, I see.** Great idea!' }
          ]
        }
      ],
      comprehension: [
        { q: 'Conversation 1', a: 'b. a mistake at work' },
        { q: 'Conversation 2', a: 'c. a problem with a computer' },
        { q: 'Conversation 3', a: 'a. a changed decision about an arrangement' },
        { q: 'Conversation 4', a: 'd. an organised student' }
      ]
    },
    tipsAndNotes: [
      {
        type: 'Useful tip: What do you mean? vs. What are you saying?',
        text: "Dùng 'What do you mean?' khi chưa hiểu thông tin. Chỉ dùng 'What are you saying?' khi câu nói làm bạn khó chịu/bất ngờ.",
        viNote: 'Unit 11 giúp Sophia tự tin diễn đạt lại ("What I mean is...") mỗi khi nói bị vấp mà không sợ mất tự tin.'
      }
    ],
    keyChunks: [
      { phrase: "Don't get me wrong, ...", ipa: '/dəʊnt ɡet miː rɒŋ/', vi: 'Đừng hiểu nhầm ý mình nhé,...', category: 'Rephrasing' },
      { phrase: "What I'm trying to say is...", ipa: '/wɒt aɪm ˈtraɪɪŋ tə seɪ ɪz/', vi: 'Điều mình đang cố giải thích là...', category: 'Rephrasing' },
      { phrase: 'Does that make sense?', ipa: '/dʌz ðæt meɪk sens/', vi: 'Nghe vậy có dễ hiểu không?', category: 'Checking' },
      { phrase: "Sorry, I don't get you. / Got it!", ipa: '/aɪ dəʊnt ɡet juː/', vi: 'Xin lỗi mình chưa hiểu lắm. / Hiểu rồi!', category: 'Understanding' }
    ],
    accurately: {
      track: '061',
      instruction: 'Điền từ đầu câu còn thiếu (Don’t, What, Know/See, Does, Sorry):',
      drills: [
        { q: '1. ___ get me wrong, we do have lots of work, but we can do it!', answer: "Don't" },
        { q: '2. ___ I’m trying to say is that the journey is pretty long.', answer: 'What' },
        { q: '3. ___ I mean is, I don’t enjoy travelling.', answer: 'What' },
        { q: '4. ___ what I mean?', answer: 'Know' },
        { q: '5. ___ that make sense?', answer: 'Does' },
        { q: '6. ___, I don’t get you.', answer: 'Sorry' }
      ]
    },
    clearly: {
      track: '062',
      focus: 'Nối âm mượt giữa các từ trong cụm kiểm tra hiểu nhau (Track 62)',
      shadowingLines: [
        { text: "What I'm trying to say is...", marked: "What_I'm trying to **SAY_IS**...", vi: 'Điều mình đang muốn nói là...' },
        { text: 'What I mean is...', marked: 'What_I **MEAN_IS**...', vi: 'Ý mình là...' },
        { text: 'See what I mean?', marked: '**SEE** what_I **MEAN**? ↗', vi: 'Hiểu ý mình chứ?' },
        { text: 'Know what I mean?', marked: '**KNOW** what_I **MEAN**? ↗', vi: 'Biết ý mình không?' },
        { text: 'Got it!', marked: '**GOT_IT**! ↘', vi: 'Hiểu ngay rồi!' }
      ]
    },
    appropriately: {
      tracks: ['063', '064'],
      focus: 'Lên giọng (Rising intonation) ở từ cuối cùng khi hỏi xác nhận (Tracks 63 & 64)',
      items: [
        { prompt: 'See what I **mean**? (↗)', key: 'Stress: mean' },
        { prompt: 'Is that **right**? (↗)', key: 'Stress: right' },
        { prompt: 'Know what I **mean**? (↗) • Does that make **sense**? (↗) • What are you **saying**? (↗)', key: 'Rising intonation on final bold word' }
      ]
    },
    getSpeaking: {
      track: '065',
      instruction: 'Thực hành hỏi xác nhận quy trình công việc & giải thích lại kế hoạch học tập (Track 65):',
      turns: [
        { cdLine: '1. Colleague: "Click the green button to start and enter your password." [beep]', suggested: 'Click the green button and enter my password. Is that right? / OK, got it! Thanks.' },
        { cdLine: '2. Friend: "I have one essay and one project. Which first?" [beep] → "Sorry, I don’t get it." [beep]', suggested: "You just need a study diary. / What I mean is, look at my diary: Monday is Maths, Tuesday is writing the essay draft. Does that make sense?" }
      ]
    },
    myReview: [
      'I can explain something again and check someone understands.',
      'I can use phrases to show I do or do not understand.',
      'I can ask someone to explain something to me.',
      'I can use correct word stress and rising intonation.'
    ]
  },

  // ==================== UNIT 12 ====================
  {
    id: 12,
    section: 4,
    title: 'Listening to problems',
    viTitle: 'Lắng nghe vấn đề & Đưa lời khuyên',
    bookPages: '52–55',
    pdfPages: '49–52',
    tracks: ['066', '067', '068', '069'],
    gettingStarted: [
      'Who do you talk to when you have problems? Do you feel better after talking?',
      "When did you last listen to a friend's problems?"
    ],
    conversations: {
      track: '066',
      prompt: 'Match each conversation to a problem at: (a) work, (b) home, (c) college.',
      items: [
        {
          id: 'u12-c1',
          title: 'Conversation 1 (At work)',
          register: 'Friends',
          lines: [
            { speaker: 'Rob', text: "**What's up?** Are you OK?" },
            { speaker: 'Bella', text: "No, not really. It's my job. I didn't get the promotion." },
            { speaker: 'Rob', text: "**Oh dear. Why don't you** talk to your boss? ... **If I were you, I'd** look for another job." },
            { speaker: 'Bella', text: "**Yeah. That sounds great. Thanks for listening to me.**" }
          ]
        },
        {
          id: 'u12-c2',
          title: 'Conversation 2 (At college)',
          register: 'Teacher–Student',
          lines: [
            { speaker: 'Shane', text: "I don't know what to do. **I'm struggling this year.** There's never enough time." },
            { speaker: 'Professor', text: '**Calm down.** We need to help you organise your time. **You should** book a time management course.' },
            { speaker: 'Shane', text: '**That sounds like a great idea! I really appreciate your help.**' }
          ]
        },
        {
          id: 'u12-c3',
          title: 'Conversation 3 (At home)',
          register: 'Family',
          lines: [
            { speaker: 'Mum', text: "Are you sure you've got everything?" },
            { speaker: 'Julie', text: "**Everything's fine, Mum.** **Don't worry.** Why don't you visit Aunt Sue? It'll take your mind off things." }
          ]
        }
      ],
      comprehension: [
        { q: 'Conversation 1 (at work)', a: "Bella didn't get a promotion → Rob suggests looking for another job." },
        { q: 'Conversation 2 (at college)', a: 'Time management → Professor suggests a time management course.' },
        { q: 'Conversation 3 (at home)', a: 'Mum is worried about Julie leaving for college → Julie suggests visiting Aunt Sue.' }
      ]
    },
    tipsAndNotes: [
      {
        type: "Language note: If I were you, I'd...",
        text: "Cách khuyên lịch sự, mềm mại tương đương 'You could...' nhưng mang tính đồng cảm hơn ('If I were you, I'd look for another job').",
        viNote: 'Khi nghe người khác tâm sự, nói giọng trầm và chậm hơn bình thường (sympathetic intonation).'
      }
    ],
    keyChunks: [
      { phrase: "What's up? / Are you OK?", ipa: '/wɒts ʌp/', vi: 'Có chuyện gì thế? Bạn ổn không?', category: 'Asking' },
      { phrase: "If I were you, I'd...", ipa: '/ɪf aɪ wɜːr juː aɪd/', vi: 'Nếu là bạn thì mình sẽ...', category: 'Advice' },
      { phrase: "Why don't you...?", ipa: '/waɪ dəʊnt juː/', vi: 'Sao bạn không thử... xem?', category: 'Advice' },
      { phrase: "I'm struggling with...", ipa: '/aɪm ˈstrʌɡlɪŋ wɪð/', vi: 'Mình đang chật vật với...', category: 'Problems' },
      { phrase: 'I really appreciate your help.', ipa: '/aɪ ˈrɪəli əˈpriːʃieɪt/', vi: 'Mình thật sự trân trọng sự giúp đỡ của bạn.', category: 'Thanks' }
    ],
    accurately: {
      track: '066',
      instruction: 'Điền từ gợi ý (should, need, were, don’t) và sắp xếp câu hoàn chỉnh:',
      drills: [
        { q: '1. You ___ speak to your teacher about it.', answer: 'should' },
        { q: '2. I think you ___ to make a schedule for your studying.', answer: 'need' },
        { q: "3. If I ___ you, I'd buy a new laptop.", answer: 'were' },
        { q: '4. Why ___ you meet your friends and relax?', answer: "don't" },
        { q: '5. Sắp xếp: really / appreciate / I / help / your → ___', answer: 'I really appreciate your help.' },
        { q: '6. Sắp xếp: to / know / do / I / don’t / what → ___', answer: "I don't know what to do." }
      ]
    },
    clearly: {
      track: '067',
      focus: 'Đọc rõ dạng rút gọn (Contractions: It’s, I’m, I’d, That’s, What’s, don’t) để câu nói tự nhiên',
      shadowingLines: [
        { text: "It's difficult. I'm struggling.", marked: "**It's** difficult. / **I'm** struggling ↘", vi: 'Khó thật. Mình đang chật vật quá.' },
        { text: "I'd buy a newspaper. That's not fair.", marked: "**I'd** buy a newspaper. / **That's** not fair ↘", vi: 'Mình sẽ mua tờ báo. Không công bằng chút nào.' },
        { text: "What's up? Why don't you call her?", marked: "**What's** up? ↗ / Why **don't** you call her? ↘", vi: 'Có chuyện gì thế? Sao bạn không gọi cho cô ấy?' }
      ]
    },
    appropriately: {
      tracks: ['068'],
      focus: 'Ngữ điệu đồng cảm dịu nhẹ (gentle, low tone) giúp người nghe bình tĩnh hơn',
      items: [
        { prompt: '1. Oh dear. • 2. OK, OK. Calm down. • 3. Everything’s fine. • 4. Don’t worry.', key: 'Speak gently and in a low tone to help them feel better.' }
      ]
    },
    getSpeaking: {
      track: '069',
      instruction: 'Lắng nghe tâm sự của em gái và mẹ (Track 69) rồi đưa lời động viên & gợi ý:',
      turns: [
        { cdLine: '1. Sister: "I’m not enjoying my course... I can’t talk to mum and dad." [beep]', suggested: "Oh dear. Why don't you talk to another teacher and ask for help? / OK, calm down. If I were you, I'd speak to another teacher first." },
        { cdLine: '2. Mum: "Are you sure you’ve got everything? It’s a very big city..." [beep]', suggested: "Everything's fine, Mum. Don't worry, I'll call you as soon as I get there." }
      ]
    },
    myReview: [
      'I can talk about problems and make suggestions.',
      'I can give responses to the suggestions.',
      'I can say contractions accurately.',
      'I can use helpful and sympathetic intonation.'
    ]
  },

  // ==================== UNIT 13 ====================
  {
    id: 13,
    section: 4,
    title: 'Making a complaint',
    viTitle: 'Phàn nàn khéo léo & Phản hồi chuyên nghiệp',
    bookPages: '56–59',
    pdfPages: '53–56',
    tracks: ['070', '071', '072', '073', '074'],
    gettingStarted: [
      'Have you ever made a complaint in English? What was it about?',
      'How do you think the woman in the picture is feeling?'
    ],
    conversations: {
      track: '070',
      prompt: 'Read and listen to three complaints: (a) food, (b) a flight, (c) a mobile phone.',
      items: [
        {
          id: 'u13-c1',
          title: 'Conversation 1 (Mobile phone)',
          register: 'Polite → Strong',
          lines: [
            { speaker: 'Eddie', text: "Hello, I bought this cell phone last month, but **there seems to be a problem** with the screen." },
            { speaker: 'Assistant', text: "**Oh dear. I'm very sorry about that. Can I offer you a** full refund or an exchange? Do you have the receipt?" },
            { speaker: 'Eddie', text: "No, I lost it. Well, **that's not good enough.**" }
          ]
        },
        {
          id: 'u13-c2',
          title: 'Conversation 2 (Flight delay)',
          register: 'Customer service',
          lines: [
            { speaker: 'Jim', text: "Good morning, **I'm phoning to complain about** the flight I was on yesterday. **The first problem was that** there was a delay..." },
            { speaker: 'Angela', text: "**Oh, I'm sorry to hear that.** **I'm so sorry we let you down.** Give me your details and I'll investigate your lost luggage." }
          ]
        },
        {
          id: 'u13-c3',
          title: 'Conversation 3 (Restaurant)',
          register: 'Polite → Disappointed',
          lines: [
            { speaker: 'Sally', text: "**Sorry, but** I didn't order the fish. I ordered the steak." },
            { speaker: 'Harry', text: "**I don't want to make a fuss, but** we waited 45 minutes. I'm really disappointed with your service." }
          ]
        }
      ],
      comprehension: [
        { q: 'Eddie wants a refund (True/False)', a: 'False (he asks for an exchange)' },
        { q: 'Angela offers to investigate lost luggage', a: 'True' },
        { q: 'Sally ordered the fish', a: 'False (she ordered the steak)' }
      ]
    },
    tipsAndNotes: [
      {
        type: 'Useful tip: Polite vs. Strong complaints & "I’m afraid..."',
        text: "Dùng 'seem/appear' để mở lời lịch sự ('There seems to be a problem'). Dùng 'That's not good enough' khi cần dứt khoát. Dùng 'I'm afraid...' để báo tin không vui một cách mềm mỏng.",
        viNote: 'Cụm "I don’t want to make a fuss, but..." cực hay khi bạn muốn phàn nàn lịch sự nhưng vẫn nghiêm túc.'
      }
    ],
    keyChunks: [
      { phrase: 'There seems to be a problem with...', ipa: '/ðeər siːmz tə bi ə ˈprɒbləm/', vi: 'Có vẻ như có chút trục trặc với...', category: 'Polite complaint' },
      { phrase: "I don't want to make a fuss, but...", ipa: '/meɪk ə fʌs/', vi: 'Tôi không muốn làm ầm lên đâu, nhưng mà...', category: 'Polite complaint' },
      { phrase: "That's not good enough.", ipa: '/ðæts nɒt ɡʊd ɪˈnʌf/', vi: 'Như vậy là không chấp nhận được.', category: 'Strong complaint' },
      { phrase: "I'm so sorry we let you down.", ipa: '/let juː daʊn/', vi: 'Chúng tôi thành thật xin lỗi vì đã làm bạn thất vọng.', category: 'Responding' }
    ],
    accurately: {
      track: '070',
      instruction: 'Nối vế câu phàn nàn & phản hồi chuẩn xác:',
      drills: [
        { q: "1. That's not ___", answer: 'good enough.' },
        { q: "2. I'm very sorry ___", answer: 'about that.' },
        { q: '3. There seems ___', answer: 'to be a problem.' },
        { q: "4. I don't want ___", answer: 'to make a fuss but...' },
        { q: "5. I'm phoning ___", answer: 'to complain about...' },
        { q: "6. I'm so sorry we ___", answer: 'let you down.' }
      ]
    },
    clearly: {
      track: '071',
      focus: 'Lướt âm yếu với nguyên âm Schwa /ə/ ở các từ chức năng (a, to, the) để nói mượt',
      shadowingLines: [
        { text: 'There seems to be a problem.', marked: 'There **SEEMS** [to] **BE** [a] **PROBLEM** ↘', vi: 'Hình như có vấn đề rồi.' },
        { text: "I don't want to make a fuss but the food isn't cooked.", marked: "I don't **WANT** [to] make [a] **FUSS** / but [the] **FOOD** isn't **COOKED** ↘", vi: 'Tôi không muốn làm to chuyện nhưng đồ ăn chưa chín.' },
        { text: "I'm phoning to complain about the flight.", marked: "I'm **PHONING** [to] com**PLAIN** about [the] **FLIGHT** ↘", vi: 'Tôi gọi để phản ánh về chuyến bay.' }
      ]
    },
    appropriately: {
      tracks: ['072', '073'],
      focus: 'Giọng tự tin (Confident) khi phàn nàn & Giọng chân thành (Honest) khi xin lỗi khách',
      items: [
        { prompt: "1. That's not good enough. (a) • 2. The parcel didn't arrive. (b) • 3. The laptop I bought. (b)", key: 'Confident speakers' },
        { prompt: "4. I'm very sorry about that. (a) • 5. I'm so sorry we let you down. (a)", key: 'Honest, sincere speakers' }
      ]
    },
    getSpeaking: {
      track: '074',
      instruction: 'Nhập vai phàn nàn tại cửa hàng điện thoại và tại nhà hàng cùng CD (Track 74):',
      turns: [
        { cdLine: '1. [beep] → "Oh dear. Refund or exchange?" [beep] → "Do you have the receipt?" [beep]', suggested: "Hello, I bought this mobile last week, but there seems to be a problem—it stopped working. / I'd like an exchange, please. / Yes, here you are." },
        { cdLine: '2. "The fish for you, sir. Vegetarian for you, madam." [beep] → "I’ll change that." [beep]', suggested: "Sorry, but we didn't order this—my friend ordered the steak. / Actually, I don't think my food looks cooked. / I'm really disappointed, we're leaving." }
      ]
    },
    myReview: [
      'I can make a complaint in different situations.',
      'I can use suitable verbs (seem or appear) to sound polite.',
      'I can use schwa sounds and weak stress correctly.',
      'I can sound confident when making a complaint.',
      'I can sound sincere when responding to a complaint.'
    ]
  },

  // ==================== UNIT 14 ====================
  {
    id: 14,
    section: 4,
    title: 'Making an apology',
    viTitle: 'Xin lỗi chân thành & Làm hòa khéo léo',
    bookPages: '60–63',
    pdfPages: '57–60',
    tracks: ['075', '076', '077', '078', '079'],
    gettingStarted: [
      'When did you last make an apology?',
      'How did you feel? How did the other person feel?',
      'What words or phrases do you use to make an apology?'
    ],
    conversations: {
      track: '075',
      prompt: 'Read and listen. In which conversations does the listener forgive the speaker?',
      items: [
        {
          id: 'u14-c1',
          title: 'Conversation 1 (Work figures)',
          register: 'Formal',
          lines: [
            { speaker: 'Pete', text: "**I'm sorry to disturb you**, Chris. **I wanted to apologise for** getting the figures wrong. **I'm terribly sorry.**" },
            { speaker: 'Chris', text: "I appreciate that. Don't worry. We all make mistakes!" }
          ]
        },
        {
          id: 'u14-c2',
          title: 'Conversation 2 (Late for cinema)',
          register: 'Informal',
          lines: [
            { speaker: 'Neil', text: "Hi Diane. **Sorry I'm late.** I don't want to fall out over it. I'll buy you a pizza to **make up for it**." },
            { speaker: 'Diane', text: "OK. **Let's forget about it.**" }
          ]
        },
        {
          id: 'u14-c3',
          title: 'Conversation 3 (Missed party)',
          register: 'Informal',
          lines: [
            { speaker: 'Debs', text: "I'm **really sorry**. I **didn't want to upset you**. I'm **so sorry**." },
            { speaker: 'Louise', text: 'You really hurt my feelings.' }
          ]
        },
        {
          id: 'u14-c4',
          title: 'Conversation 4 (Rude remark)',
          register: 'Informal',
          lines: [
            { speaker: 'Vicky', text: '**I wanted to say sorry** about last night. **I really regret it.** **I didn’t mean it. Can I make it up to you?**' },
            { speaker: 'James', text: '**Apology accepted.** And yes, you can cook me dinner!' }
          ]
        }
      ],
      comprehension: [
        { q: 'Conversations where the person forgives', a: '1, 2, 4 (3 does not forgive yet)' },
        { q: 'Three adverbs used before sorry', a: 'terribly, really, so (to make it stronger)' }
      ]
    },
    tipsAndNotes: [
      {
        type: 'Language note: make up for vs. make it up to',
        text: "'make up for [something]' = bù đắp cho việc gì ('make up for arriving late'). 'make it up to [someone]' = chuộc lỗi với ai đó ('make it up to you'). 'fall out over [something]' = cãi nhau nghỉ chơi.",
        viNote: 'Lưu ý giới từ đi kèm: apologise FOR, make up FOR, make it up TO, fall out OVER.'
      }
    ],
    keyChunks: [
      { phrase: 'I wanted to apologise for...', ipa: '/əˈpɒlədʒaɪz fɔːr/', vi: 'Tôi muốn xin lỗi vì chuyện...', category: 'Apology' },
      { phrase: "I'm sorry to disturb you.", ipa: '/ˈsɒri tə dɪˈstɜːrb juː/', vi: 'Xin lỗi đã làm phiền bạn/anh chị.', category: 'Interrupting' },
      { phrase: "I didn't mean it. / I really regret it.", ipa: '/aɪ ˈdɪdnt miːn ɪt/', vi: 'Mình không cố ý đâu. / Mình thật sự hối hận.', category: 'Explaining' },
      { phrase: 'Can I make it up to you?', ipa: '/meɪk ɪt ʌp tə juː/', vi: 'Để mình chuộc lỗi với bạn được không?', category: 'Reconciling' },
      { phrase: "Apology accepted. / Let's forget about it.", ipa: '/əˈpɒlədʒi əkˈseptɪd/', vi: 'Tôi chấp nhận lời xin lỗi. / Quên chuyện đó đi nhé.', category: 'Forgiving' }
    ],
    accurately: {
      track: '075',
      instruction: 'Điền giới từ đúng (for, to, over, about, up) và sắp xếp câu:',
      drills: [
        { q: '1. I wanted to apologise ___ my mistake yesterday.', answer: 'for' },
        { q: '2. Can I make it up ___ you?', answer: 'to' },
        { q: "3. I don't want to fall out ___ it.", answer: 'over' },
        { q: "4. Let's forget ___ it.", answer: 'about' },
        { q: "5. I'll buy you a present to make ___ for it.", answer: 'up' },
        { q: '6. Sắp xếp: to / sorry / I’m / disturb / you → ___', answer: "I'm sorry to disturb you." }
      ]
    },
    clearly: {
      track: '076',
      focus: 'Số âm tiết trong từ rút gọn (1 syllable: Don’t, I’m • 2 syllables: didn’t)',
      shadowingLines: [
        { text: "I didn't mean it.", marked: "I **didn't** [2 syllables] mean it ↘", vi: 'Mình không cố ý đâu.' },
        { text: "I didn't want to upset you.", marked: "I **didn't** [2] want to up**set** you ↘", vi: 'Mình không muốn làm bạn buồn đâu.' },
        { text: "Don't worry. I'm sorry I'm late.", marked: "**Don't** [1] worry. / **I'm** [1] sorry **I'm** [1] late ↘", vi: 'Đừng lo. Xin lỗi mình đến trễ.' }
      ]
    },
    appropriately: {
      tracks: ['077', '078'],
      focus: 'Phân biệt lời xin lỗi chân thành vs. lời xin lỗi qua loa (Tracks 77 & 78)',
      items: [
        { prompt: '1. I wanted to say sorry. (a) • 2. I’m terribly sorry. (b) • 3. I regret it. (b) • 4. I didn’t mean it. (a) • 5. I’m sorry to disturb you. (a) • 6. I’m sorry I’m late. (b)', key: 'Speakers making a real, sincere apology' }
      ]
    },
    getSpeaking: {
      track: '079',
      instruction: 'Thực hành xin lỗi bạn cùng phòng, xử lý khi bạn đến trễ & xin lỗi đồng nghiệp (Track 79):',
      turns: [
        { cdLine: '1. Flatmate: "What happened yesterday? You shouted at me..." [beep]', suggested: "I know, I really regret it. I'm sorry—I didn't mean it, I had a long day. Can I make it up to you and cook dinner?" },
        { cdLine: '2. Friend: "Hey, sorry I’m late. The traffic’s bad." [beep]', suggested: "You're always late! It's freezing! / ...OK, let's forget about it." },
        { cdLine: '3. Busy colleague [beep] → "Yes, OK. I’ve got five minutes." [beep]', suggested: "I'm sorry to disturb you, do you have a minute? / I wanted to apologise for missing the meeting this morning." }
      ]
    },
    myReview: [
      'I can apologise in formal and informal situations.',
      'I can use adverbs to make my apology stronger.',
      'I can use the correct prepositions in apologies.',
      'I can use contractions and syllables correctly.',
      'I can make apologies that sound real.'
    ]
  },

  // ==================== UNIT 15 ====================
  {
    id: 15,
    section: 4,
    title: 'Showing sympathy',
    viTitle: 'Thể hiện sự cảm thông & Động viên',
    bookPages: '64–67',
    pdfPages: '61–64',
    tracks: ['080', '081', '082', '083'],
    gettingStarted: [
      'What happened to the man in the photo?',
      'How do you think he is feeling?',
      'What would you say to show sympathy (= make someone feel better)?'
    ],
    conversations: {
      track: '080',
      prompt: 'Match each conversation with: (a) car accident, (b) job search, (c) learning to drive, (d) sports injury.',
      items: [
        {
          id: 'u15-c1',
          title: 'Conversation 1 (Skiing accident)',
          register: 'Friends',
          lines: [
            { speaker: 'Paul', text: "**It's my own fault.** I was skiing too fast and lost control. It was really scary." },
            { speaker: 'Nick', text: "**I can imagine.** Well, **never mind.** You're safe now." }
          ]
        },
        {
          id: 'u15-c2',
          title: 'Conversation 2 (Driving test)',
          register: 'Friends',
          lines: [
            { speaker: 'Emma', text: 'I failed my driving test. I was really nervous.' },
            { speaker: 'Phil', text: "**Oh, I'm sorry.** **Oh dear.** **Cheer up. It's not the end of the world.** **It's not that bad.**" }
          ]
        },
        {
          id: 'u15-c3',
          title: 'Conversation 3 (Car accident)',
          register: 'Colleagues',
          lines: [
            { speaker: 'Alan', text: "I can't make the presentation—I had a car accident last night. I'm OK, thanks." },
            { speaker: 'Sarah', text: "**That's awful!** **How frightening!** ... **That's good news.** **Call me if you need anything.**" }
          ]
        },
        {
          id: 'u15-c4',
          title: 'Conversation 4 (Job rejection)',
          register: 'Supportive',
          lines: [
            { speaker: 'Carl', text: 'Oh no! That job was perfect for me.' },
            { speaker: 'James', text: "**I know how you feel**, but it was a good interview. **Try not to worry.** **Stay positive.**" }
          ]
        }
      ],
      comprehension: [
        { q: 'Conversation topics', a: 'a: Conv 3 • b: Conv 4 • c: Conv 2 • d: Conv 1' }
      ]
    },
    tipsAndNotes: [
      {
        type: 'Language note: Sympathetic pace & tone',
        text: 'Khi an ủi bạn: (1) Nói chậm rãi hơn để cho thấy bạn đang lắng nghe, (2) Hạ tông giọng trầm xuống để thể hiện sự chân thành.',
        viNote: 'Lưu ý cụm danh/tính từ về cơn đau: "a pain in my leg", "It is painful", "I’m in pain".'
      }
    ],
    keyChunks: [
      { phrase: "I can imagine. / I know how you feel.", ipa: '/aɪ nəʊ haʊ juː fiːl/', vi: 'Mình hình dung được mà / Mình hiểu cảm giác của bạn.', category: 'Empathy' },
      { phrase: "That's awful! / How frightening!", ipa: '/ðæts ˈɔːfl/', vi: 'Tệ thật đấy! / Đáng sợ quá!', category: 'Reaction' },
      { phrase: "Cheer up. It's not the end of the world.", ipa: '/tʃɪər ʌp/', vi: 'Vui lên đi. Đâu phải tận thế đâu nào.', category: 'Encouragement' },
      { phrase: 'Try not to worry. / Stay positive.', ipa: '/steɪ ˈpɒzətɪv/', vi: 'Đừng lo quá nhé. / Cứ lạc quan lên!', category: 'Encouragement' },
      { phrase: 'Call me if you need anything.', ipa: '/kɔːl miː ɪf juː niːd/', vi: 'Cần gì cứ gọi mình ngay nhé.', category: 'Support' }
    ],
    accurately: {
      track: '080',
      instruction: 'Hoàn thành câu cảm thông & động viên:',
      drills: [
        { q: "1. I had an accident this morning. — That's ___! How are you feeling?", answer: 'awful' },
        { q: "2. It's my ___ fault. I was going too fast.", answer: 'own' },
        { q: "3. I failed an exam. — Oh, I'm ___ to hear that.", answer: 'sorry' },
        { q: '4. I ___ imagine. It sounds frightening.', answer: 'can' },
        { q: '5. It ___ the end of the world.', answer: "'s not" },
        { q: '6. I ___ how you feel.', answer: 'know' }
      ]
    },
    clearly: {
      track: '081',
      focus: 'Giảm âm yếu (weak stress + schwa) ở các từ nối để câu an ủi mượt mà, tự nhiên',
      shadowingLines: [
        { text: "It's not the end of the world.", marked: "It's **NOT** [the] **END** [of the] **WORLD** ↘", vi: 'Chưa phải ngày tận thế đâu mà.' },
        { text: 'Call me if you need anything.', marked: '**CALL** me [if you] **NEED** anything ↘', vi: 'Cần gì cứ gọi cho mình.' },
        { text: 'I know how you feel. Try not to worry.', marked: 'I **KNOW** how you **FEEL** ↘ / **TRY** not to **WORRY** ↘', vi: 'Mình hiểu cảm giác đó. Đừng lo nhé.' }
      ]
    },
    appropriately: {
      tracks: ['082'],
      focus: 'Nghe phân biệt người nói đồng cảm (chậm & trầm) vs. người nói vô cảm (Track 82)',
      items: [
        { prompt: 'Items 1 (Oh I’m sorry), 2 (That’s awful), 4 (I know how you feel), 5 (Cheer up), 7 (Try not to worry)', key: '1✓, 2✓, 3✗, 4✓, 5✓, 6✗, 7✓' }
      ]
    },
    getSpeaking: {
      track: '083',
      instruction: 'Đáp lại 3 tình huống cần cảm thông & động viên (Track 83):',
      turns: [
        { cdLine: '1. Friend in hospital: "Thanks for coming to visit me." [beep] "It was pretty scary." [beep]', suggested: "That's what friends are for. How are you feeling? / I can imagine. Well, you're safe now." },
        { cdLine: '2. Friend failed test: "I failed a test today." [beep] "I feel so stupid." [beep]', suggested: "Oh, I'm sorry. What happened? / Oh dear, everyone gets nervous. Cheer up, try not to worry!" },
        { cdLine: '3. Colleague job rejection: [beep] [beep] "That’s really disappointing."', suggested: "I'm afraid they offered the job to someone else. / I know how you feel, stay positive—the right job will come!" }
      ]
    },
    myReview: [
      'I can understand someone talking about their problems.',
      "I can react to someone's bad news and make them feel better.",
      'I can correctly pronounce unstressed (weak) words and the schwa sound.',
      'I can use suitable intonation when helping a friend.'
    ]
  },

  // ==================== UNIT 16 ====================
  {
    id: 16,
    section: 4,
    title: "Saying 'thank you'",
    viTitle: 'Nói lời cảm ơn, từ chối khéo & đáp lại',
    bookPages: '68–71',
    pdfPages: '65–68',
    tracks: ['084', '085', '086', '087', '088', '089', '090'],
    gettingStarted: [
      "What different ways can you say 'thank you' in actions and words?",
      'Think about the last time someone helped you. What did they do?'
    ],
    conversations: {
      track: '084',
      prompt: 'Listen to 7 everyday thank-you situations. Notice formal vs. casual expressions and polite refusals.',
      items: [
        {
          id: 'u16-c1',
          title: 'Conversations 1–4',
          register: 'Family & Friends',
          lines: [
            { speaker: 'Conv 1 (Phone VM)', text: 'Hi Aunt Sue, **thank you so much for** the present. I love the watch!' },
            { speaker: 'Conv 2 (Invitation)', text: "A: Want to come to a picnic? — B: **I'd love to but** I'm busy visiting my sister. **Thanks for asking.**" },
            { speaker: 'Conv 3 (Cafe)', text: "A: Here's your coffee and change. — B: **Cheers.** — A: **No problem.**" },
            { speaker: 'Conv 4 (Dinner)', text: "A: **Thanks for** dinner. — B: **I'm glad you liked it.**" }
          ]
        },
        {
          id: 'u16-c2',
          title: 'Conversations 5–7',
          register: 'Office & Everyday',
          lines: [
            { speaker: 'Conv 5 (Boxes)', text: "C: I'll take this box. — B: Thanks, **I appreciate it.** — C: **You're welcome.**" },
            { speaker: 'Conv 6 (Lift home)', text: "B: Yes please, **thanks for asking.** — A: **No worries.** Let's go." },
            { speaker: 'Conv 7 (Lunch)', text: "B: Thanks, I'm starving. — A: **That's OK.**" }
          ]
        }
      ],
      comprehension: [
        { q: 'Conversations where people refuse / say no', a: 'Conv 2 (visiting sister) and Conv 5 (bad back)' }
      ]
    },
    tipsAndNotes: [
      {
        type: 'Useful tip: Not accepting an invitation',
        text: "Luôn kèm lý do ngắn khi từ chối lời mời để lịch sự: 'I'd love to but I'm busy. I'm visiting my sister this weekend.'",
        viNote: 'Đừng chỉ nói "No, I cannot" — dùng "I’d love to, but..." nghe thân thiện hơn rất nhiều.'
      }
    ],
    keyChunks: [
      { phrase: 'Cheers! / Thanks for asking.', ipa: '/tʃɪərz/', vi: 'Cảm ơn nha! / Cảm ơn đã rủ mình nhé.', category: 'Casual thanks' },
      { phrase: 'Thank you so much. / I appreciate it.', ipa: '/aɪ əˈpriːʃieɪt ɪt/', vi: 'Cảm ơn nhiều lắm. / Mình rất trân trọng.', category: 'Warm/Formal' },
      { phrase: "I'd love to, but I'm busy.", ipa: '/aɪd lʌv tuː bʌt/', vi: 'Mình thích lắm nhưng kẹt bận mất rồi.', category: 'Refusing politely' },
      { phrase: "No problem. / No worries. / You're welcome. / My pleasure.", ipa: '/nəʊ ˈwʌriz/', vi: 'Không có gì đâu! / Rất sẵn lòng.', category: 'Responding' }
    ],
    accurately: {
      track: '084',
      instruction: 'Hoàn thành câu đáp lại lời cảm ơn & từ chối lịch sự:',
      drills: [
        { q: "1. ___ love to but I'm busy.", answer: "I'd" },
        { q: '2. ___ problem.', answer: 'No' },
        { q: '3. ___ glad you liked it.', answer: "I'm" },
        { q: '4. ___ worries.', answer: 'No' },
        { q: '5. ___ OK.', answer: "That's" }
      ]
    },
    clearly: {
      track: '085',
      extraTracks: ['086', '087'],
      focus: 'Các âm đặc trưng trong cụm cảm ơn: /tʃ/ (Cheers), /θ/ (Thank you), /ʃ/ (appreciate), /ʒ/ (pleasure)',
      shadowingLines: [
        { text: 'Cheers!', marked: '**CH**eers! (/tʃɪərz/)', vi: 'Cảm ơn nhé!' },
        { text: 'Thank you.', marked: '**TH**ank you (/θæŋk juː/)', vi: 'Cảm ơn bạn.' },
        { text: 'I do appreciate it.', marked: 'I **do** appre**CI**ate it (/ʃ/)', vi: 'Mình thật sự cảm kích.' },
        { text: 'My pleasure.', marked: 'My plea**SURE** (/ˈpleʒər/)', vi: 'Hân hạnh của mình.' }
      ]
    },
    appropriately: {
      tracks: ['088'],
      focus: 'Ngữ điệu thân thiện, chân thành, lịch sự (friendly, genuine, polite)',
      items: [
        { prompt: 'Cheers! / Thanks for asking. / Thank you so much. / No problem. / You’re welcome.', key: 'All sound friendly, genuine and polite.' }
      ]
    },
    getSpeaking: {
      track: '089',
      extraTracks: ['090'],
      instruction: 'Nói lời cảm ơn (Track 89) và Đáp lại lời cảm ơn (Track 90) theo tình huống:',
      turns: [
        { cdLine: 'Track 89 (1): Colleague hands you presentation notes [beep]', suggested: 'Great, thanks for helping me!' },
        { cdLine: 'Track 89 (2): Grandparents ask if you liked graduation gift [beep]', suggested: 'I love it! Thank you so much for the present.' },
        { cdLine: 'Track 89 (3): Friend invites you to Saturday party [beep]', suggested: "I'd love to, but I'm busy this weekend. Thanks for asking!" },
        { cdLine: 'Track 90 (1–3): Friend thanks you for drink / lift / lunch [beep]', suggested: 'No problem. / No worries! / You’re welcome, glad you liked it!' }
      ]
    },
    myReview: [
      "I can say 'no thank you' politely.",
      'I can express thanks to a friend and in more formal situations.',
      'I can respond to someone thanking me.',
      'I can use correct sounds and intonation when expressing thanks.'
    ]
  },

  // ==================== UNIT 17 ====================
  {
    id: 17,
    section: 5,
    title: 'Agreeing and disagreeing',
    viTitle: 'Đồng tình & Bất đồng quan điểm nhẹ nhàng',
    bookPages: '72–75',
    pdfPages: '69–72',
    tracks: ['091', '092', '093', '094'],
    gettingStarted: [
      'Where are the two people?',
      'What are they talking about?',
      'What do you think they are saying?'
    ],
    conversations: {
      track: '091',
      prompt: 'See how speakers soften negative opinions with "Well, to be honest..." and agree partially with "I know what you mean, but...".',
      items: [
        {
          id: 'u17-c1',
          title: 'Conversation 1 (Movie review)',
          register: 'Informal',
          lines: [
            { speaker: 'Sarah', text: 'So, what did you think?' },
            { speaker: 'Tony', text: '**Actually**, I really enjoyed it.' },
            { speaker: 'Sarah', text: 'Me too. And did you like Steve Green?' },
            { speaker: 'Tony', text: "**Well, to be honest**, I'm not a big fan of his. **I'm just saying**, I don't think he's a good actor. **It's no big deal.**" }
          ]
        },
        {
          id: 'u17-c2',
          title: 'Conversation 2 (Summer job in France)',
          register: 'Informal',
          lines: [
            { speaker: 'Andrew', text: "I applied yesterday and got an interview next week! Isn't that great?" },
            { speaker: 'Clare', text: "**I suppose so, but** shouldn't you think about visas and accommodation first? **What I mean is**, there are lots of things to find out." },
            { speaker: 'Andrew', text: '**Maybe, but** the university organises everything. **I know what you mean, but** they have a residential course so we make friends.' }
          ]
        }
      ],
      comprehension: [
        { q: 'Introduce a positive opinion', a: 'Actually, ...' },
        { q: 'Introduce a negative opinion softly', a: 'Well, to be honest, ...' },
        { q: 'Agree partially then disagree', a: 'I suppose so, but... / Maybe, but... / I know what you mean, but...' }
      ]
    },
    tipsAndNotes: [
      {
        type: 'Useful tip: Using "well..." to soften disagreement',
        text: "Mở đầu bằng 'Well, to be honest...' khi muốn nêu ý kiến đối phương có thể không thích — tránh cảm giác cộc lốc hay công kích.",
        viNote: 'Rất cần cho Sophia khi thuyết trình hoặc thảo luận ý kiến cá nhân.'
      }
    ],
    keyChunks: [
      { phrase: 'Well, to be honest, ...', ipa: '/wel tə bi ˈɒnɪst/', vi: 'Thật lòng mà nói thì...', category: 'Softening' },
      { phrase: "I'm just saying... / It's no big deal.", ipa: '/ɪts nəʊ bɪɡ diːl/', vi: 'Mình chỉ nói vậy thôi... / Chuyện nhỏ ấy mà.', category: 'De-escalating' },
      { phrase: 'I suppose so, but... / Maybe, but...', ipa: '/aɪ səˈpəʊz səʊ bʌt/', vi: 'Chắc vậy, nhưng mà... / Có lẽ thế, nhưng...', category: 'Partial agree' },
      { phrase: 'I know what you mean, but...', ipa: '/aɪ nəʊ wɒt juː miːn/', vi: 'Mình hiểu ý bạn, nhưng mà...', category: 'Polite disagree' }
    ],
    accurately: {
      track: '091',
      instruction: 'Hoàn thành đoạn đối thoại nêu quan điểm nhẹ nhàng:',
      drills: [
        { q: '1. Did you go to that new cafe? [You know / You mean] the one by the river? → ___', answer: 'You know' },
        { q: '2. [I know what you mean, but / Actually] you could get a bus. → ___', answer: 'I know what you mean, but' },
        { q: '3. That’s true, [but to be honest / I suppose], I think the buses are noisy. → ___', answer: 'but to be honest' }
      ]
    },
    clearly: {
      track: '092',
      focus: 'Nuốt âm & Nối âm tự nhiên (Silent letters & Linking: just_saying, What_I mean_is, suppose_so)',
      shadowingLines: [
        { text: "I'm just saying.", marked: "I'm ju[st]_**SAYING** ↘", vi: 'Mình chỉ góp ý vậy thôi.' },
        { text: 'What I mean is...', marked: 'What_I **MEAN_IS**...', vi: 'Ý mình là...' },
        { text: 'I know what you mean, but...', marked: 'I **KNOW** what_you **MEAN**, bu[t]...', vi: 'Mình hiểu ý bạn, nhưng mà...' },
        { text: 'I suppose so, but...', marked: 'I suppo[se]_**SO**, bu[t]...', vi: 'Chắc cũng đúng, nhưng mà...' }
      ]
    },
    appropriately: {
      tracks: ['093'],
      focus: 'Nhận diện sắc thái Tích cực (Positive) / Tiêu cực (Negative) / Trung lập (Neutral)',
      items: [
        { prompt: '1. Actually, I really enjoyed it.', key: 'Positive' },
        { prompt: "5. To be honest, I don't like that song.", key: 'Negative' },
        { prompt: "2. Do you see what I'm saying? • 3. I'm just saying... • 4. It's no big deal. • 7. What I mean is...", key: 'Neutral' }
      ]
    },
    getSpeaking: {
      track: '094',
      instruction: 'Nêu quan điểm về (1) Album nhạc mới & (2) Bài luận văn cùng CD (Track 94):',
      turns: [
        { cdLine: '1. "So what did you think of the album?" [beep] → "I love this track, don’t you?" [beep] → "Why?" [beep]', suggested: "Actually, I really liked the album. / Well, to be honest, I don't like that track. / I'm just saying, I don't like it—it's no big deal." },
        { cdLine: '2. "Can you explain the comment on my essay?" [beep] → "I don’t know when to use formal language." [beep]', suggested: 'What I mean is you have to write in a formal tone. / I know what you mean, but we studied formal and informal letters last semester.' }
      ]
    },
    myReview: [
      'I can introduce a positive opinion and a negative opinion.',
      'I can agree and give a different opinion.',
      'I can agree but then disagree.',
      'I can give opinions accurately and appropriately.'
    ]
  },

  // ==================== UNIT 18 ====================
  {
    id: 18,
    section: 5,
    title: 'Stronger opinions',
    viTitle: 'Bảo vệ quan điểm mạnh mẽ & Tranh luận tự tin',
    bookPages: '76–79',
    pdfPages: '73–76',
    tracks: ['095', '096', '097', '098', '099', '100'],
    gettingStarted: [
      'Describe what is happening in the photo.',
      'What do you say when you strongly disagree with someone?',
      'How easy is it to agree and disagree when you are speaking English?'
    ],
    conversations: {
      track: '095',
      prompt: 'Read and listen to four debates (tuition fees, homework help, flying vs driving, working late).',
      items: [
        {
          id: 'u18-c1',
          title: 'Conversation 1 (Tuition fees)',
          register: 'Debate',
          lines: [
            { speaker: 'Henry', text: 'Students should pay their own tuition fees.' },
            { speaker: 'Mark', text: '**How can you say that?** The government needs to help them.' },
            { speaker: 'Henry', text: '**Sorry to butt in, but** a student should work part-time.' },
            { speaker: 'Mark', text: '**Really? Do you think so?** ... Well, **I suppose I can see your point.**' }
          ]
        },
        {
          id: 'u18-c2',
          title: 'Conversation 2 (College assignment)',
          register: 'Strong disagreement',
          lines: [
            { speaker: 'Tony', text: "**Are you serious?** Your mom is helping with the assignment? **That's ridiculous!** It's cheating." },
            { speaker: 'Gina', text: "**I guess you have your opinion and I have mine.**" }
          ]
        },
        {
          id: 'u18-c3',
          title: 'Conversation 3 (Environment)',
          register: 'Balanced debate',
          lines: [
            { speaker: 'Sharon', text: "**Can I just say that** pollution isn't only from flying? You drive your car everywhere!" },
            { speaker: 'Mike', text: "Yeah, **OK, I get your point.** Anyway, **I think we're both basically saying the same thing.**" }
          ]
        },
        {
          id: 'u18-c4',
          title: 'Conversation 4 (Overworking)',
          register: 'Firm',
          lines: [
            { speaker: 'Rosa', text: "**Excuse me?** **Let me stop you there.** **What I will say is** you could always join me!" }
          ]
        }
      ],
      comprehension: [
        { q: 'Same vs. Different opinions', a: '1: Same (reach agreement) • 2: Different • 3: Same • 4: Different' },
        { q: 'Who shows very strong disagreement?', a: 'Rosa (Conversation 4) and Tony (Conversation 2)' }
      ]
    },
    tipsAndNotes: [
      {
        type: 'Language note: Complete phrases & Listening first',
        text: "Học trọn vẹn cả cụm ('No, let me stop you there', 'Sorry to butt in'). Khi tranh luận mạnh, vẫn thể hiện mình lắng nghe bằng 'OK, I get your point, but...'.",
        viNote: 'Đặt trọng âm mạnh vào từ khóa giúp lập trường nghe chắc chắn và tự tin.'
      }
    ],
    keyChunks: [
      { phrase: 'Are you serious? / How can you say that?', ipa: '/ɑːr juː ˈsɪəriəs/', vi: 'Bạn nói thật đấy à? / Sao bạn lại nói vậy được?', category: 'Reacting' },
      { phrase: 'Sorry to butt in, but...', ipa: '/ˈsɒri tə bʌt ɪn/', vi: 'Xin lỗi đã chen ngang, nhưng mà...', category: 'Interrupting' },
      { phrase: 'No, let me stop you there.', ipa: '/let miː stɒp juː ðeər/', vi: 'Khoan đã, để mình ngắt lời bạn chỗ này.', category: 'Interrupting' },
      { phrase: 'OK, I get your point, but...', ipa: '/aɪ ɡet jʊər pɔɪnt/', vi: 'OK, mình hiểu ý bạn, nhưng mà...', category: 'Conceding' },
      { phrase: 'You have your opinion and I have mine.', ipa: '/jʊər əˈpɪnjən/', vi: 'Bạn có quan điểm của bạn, mình có quan điểm của mình.', category: 'Closing' }
    ],
    accurately: {
      track: '096',
      instruction: 'Ghép nửa đầu và nửa cuối của các cụm tranh luận chuẩn xác (Track 96):',
      drills: [
        { q: '1. How can you ___', answer: 'say that?' },
        { q: '2. Really? Do you ___', answer: 'think so?' },
        { q: "3. What I'm trying ___", answer: 'to say is...' },
        { q: '4. OK, I get ___', answer: 'your point but...' },
        { q: '5. You have your ___', answer: 'opinion and I have mine.' },
        { q: "6. I think we're both ___", answer: 'saying the same thing.' }
      ]
    },
    clearly: {
      track: '097',
      extraTracks: ['098'],
      focus: 'Nhấn mạnh từ khóa thể hiện thái độ kiên quyết (Tracks 97 & 98)',
      shadowingLines: [
        { text: "That's ridiculous! Are you serious?", marked: "That's ri**DIC**ulous! / Are you **SER**ious? ↗", vi: 'Thật vô lý! Bạn nghiêm túc đấy à?' },
        { text: 'Can I just say that...', marked: 'Can I **JUST SAY** that...', vi: 'Tôi chỉ muốn nói rằng...' },
        { text: 'What I will say is...', marked: 'What I **WILL** say is...', vi: 'Điều tôi chắc chắn sẽ nói là...' }
      ]
    },
    appropriately: {
      tracks: ['099'],
      focus: 'Ngữ điệu tự tin & dứt khoát khi bảo vệ lập trường (Track 99)',
      items: [
        { prompt: '1. **Excuse** me? • 2. No, let me **stop** you **there**. • 3. What I’m **trying** to say is... • 4. Yes, I **get** your point but... • 5. **How** can you say that?', key: 'Emphasize underlined strong words' }
      ]
    },
    getSpeaking: {
      track: '100',
      instruction: 'Tranh luận 2 tình huống cùng CD (Track 100): đi xe hơi vs xe buýt & học quá chăm chỉ:',
      turns: [
        { cdLine: '1. "I love my car. It’s the best way to travel." [beep] → "Buses were always late." [beep] → "It’s my only option." [beep]', suggested: "How can you say that? The bus is better. / Cars aren't good for the environment. / OK, I get your point. You have your opinion and I have mine." },
        { cdLine: '2. "Are you studying again? I think you study too hard." [beep] → "Have some fun!" [beep]', suggested: "Are you serious? / Let me stop you there—I need good grades for a university scholarship. / You have your opinion and I have mine." }
      ]
    },
    myReview: [
      'I can comment on another opinion and give my opinion.',
      'I can show I agree and understand another opinion.',
      'I can use correct emphatic stress to express my opinion.',
      'I can use strong and confident intonation to express my opinion.'
    ]
  },

  // ==================== UNIT 19 ====================
  {
    id: 19,
    section: 5,
    title: 'Giving feedback',
    viTitle: 'Góp ý tinh tế & Đưa lời khuyên nhẹ nhàng',
    bookPages: '80–83',
    pdfPages: '77–80',
    tracks: ['101', '102', '103', '104', '105'],
    gettingStarted: [
      'Think of a time when your friend wanted to buy something, but you didn’t like it. What did you say?',
      'Have you received a gift which you didn’t like? What did you say?'
    ],
    conversations: {
      track: '101',
      prompt: 'Notice how speakers give honest feedback without hurting feelings ("Well, I’m not sure", "It’s not really me", "If I were you...").',
      items: [
        {
          id: 'u19-c1',
          title: 'Conversation 1 (Clothes feedback)',
          register: 'Friends',
          lines: [
            { speaker: 'Louise', text: 'Here’s the dress I love. Does it look OK on me?' },
            { speaker: 'Zoe', text: "**Well, I'm not sure.** **I don't think it suits you.** **It's a bit** short. **If I were you, I would** try the black one." }
          ]
        },
        {
          id: 'u19-c2',
          title: 'Conversation 2 (Noisy colleague)',
          register: 'Polite workplace',
          lines: [
            { speaker: 'Jan', text: "Sarah, **can I have a quick word?** **I wonder if you could** close your office door when you're on the phone? **Perhaps you should** close it anyway so you don't disturb others." }
          ]
        },
        {
          id: 'u19-c3',
          title: 'Conversation 3 (Test feedback)',
          register: 'Teacher–Student',
          lines: [
            { speaker: 'Mrs Rogers', text: "**Could we talk about** your speaking test? I'm afraid you didn't pass, but you gave some good answers. We can look at what areas you need to study." }
          ]
        },
        {
          id: 'u19-c4',
          title: 'Conversation 4 (Unwanted gift)',
          register: 'Family polite',
          lines: [
            { speaker: 'Tim', text: "I'm not sure. It's a bit old-fashioned. Do you mind? **It's not really me, to be honest.**" }
          ]
        }
      ],
      comprehension: [
        { q: 'Which category uses modal verbs?', a: 'Making a polite request (can, could, should, would)' }
      ]
    },
    tipsAndNotes: [
      {
        type: "Language note: Doesn't suit you vs. Not really me",
        text: "'I don't think it suits you' = món đồ không hợp dáng/màu với bạn. 'It's not really me' = không phải gu của mình (cách từ chối quà tặng cực khéo).",
        viNote: 'Khi sắp góp ý điều dễ gây buồn, hãy chừa một khoảng dừng nhỏ và dùng "er/um" nhẹ để người nghe chuẩn bị tâm lý.'
      }
    ],
    keyChunks: [
      { phrase: "Well, I'm not sure. / It's a bit...", ipa: '/wel aɪm nɒt ʃʊər/', vi: 'Ừm, mình không chắc lắm. / Nó hơi...', category: 'Undecided' },
      { phrase: "I don't think it suits you.", ipa: '/ɪt ˈsjuːts juː/', vi: 'Mình thấy nó không hợp với bạn lắm.', category: 'Feedback' },
      { phrase: "It's not really me, to be honest.", ipa: '/ɪts nɒt ˈrɪəli miː/', vi: 'Thật lòng thì nó không hợp gu mình lắm.', category: 'Feedback' },
      { phrase: 'Can I have a quick word?', ipa: '/hæv ə kwɪk wɜːrd/', vi: 'Mình nói chuyện riêng một lát được không?', category: 'Requesting chat' },
      { phrase: 'I wonder if you could... / Perhaps you should...', ipa: '/aɪ ˈwʌndər ɪf juː kʊd/', vi: 'Không biết bạn có thể... không? / Có lẽ bạn nên...', category: 'Polite request' }
    ],
    accurately: {
      track: '102',
      instruction: 'Sắp xếp câu và điền động từ phù hợp với cấu trúc "If I were you, I’d..." (Track 102):',
      drills: [
        { q: '1. Sắp xếp: I / Can / a / have / word / quick? → ___', answer: 'Can I have a quick word?' },
        { q: '2. Sắp xếp: door / I / could / wonder / close / if / you / the? → ___', answer: 'I wonder if you could close the door?' },
        { q: "3. If I were you, I'd ___ another dress. (try/close/improve/go)", answer: 'try' },
        { q: "4. I'd ___ the office door, if I were you.", answer: 'close' },
        { q: "5. If I were you, I'd ___ my speaking skills.", answer: 'improve' }
      ]
    },
    clearly: {
      track: '103',
      focus: 'Phát âm chuẩn các dạng rút gọn (I’d, I’m, It’s, don’t) trong câu góp ý (Track 103)',
      shadowingLines: [
        { text: "If I were you, I'd try another one.", marked: "If I were you, **I'd** try another one ↘", vi: 'Nếu là bạn mình sẽ thử cái khác.' },
        { text: "I'm not sure. It's a bit short.", marked: "**I'm** not sure. / **It's** a bit short ↘", vi: 'Mình không chắc. Nó hơi ngắn.' },
        { text: "I don't think it suits you.", marked: "I **don't** think it suits you ↘", vi: 'Mình thấy nó không hợp bạn lắm.' }
      ]
    },
    appropriately: {
      tracks: ['104'],
      focus: 'Dùng tiếng ngập ngừng (Mmm, Um, Er) & khoảng nghỉ có chủ đích trước lời góp ý nhạy cảm (Track 104)',
      items: [
        { prompt: '1. **Mmm...** Well, I’m not sure. • 2. It’s a bit **um... [pause]** short.', key: 'Hesitation + pause' },
        { prompt: '3. **Er...** I’m not sure. • 4. It’s not really **um... [pause]** me, to be honest.', key: 'Softens sensitive feedback' }
      ]
    },
    getSpeaking: {
      track: '105',
      instruction: 'Góp ý bạn mua áo khoác & nhắc bạn cùng lớp nói điện thoại nhỏ lại (Track 105):',
      turns: [
        { cdLine: '1. "I bought this coat yesterday. What do you think?" [beep] → "What’s wrong with it?" [beep]', suggested: "Well, I'm not sure... / I don't think it suits you. If I were you, I'd get an exchange." },
        { cdLine: '2. Classmate on phone [beep] → "Sure. What’s wrong?" [beep] → "Everybody uses mobiles." [beep]', suggested: "Can I have a quick word? / I wonder if you could talk outside? / Perhaps you could do it in another room—I'm trying to study for the exam." }
      ]
    },
    myReview: [
      'I can express an undecided opinion.',
      'I can give feedback in formal and informal situations.',
      'I can use conditional sentences to give advice.',
      'I can pronounce contractions correctly.',
      'I can use pauses and natural sounds correctly.'
    ]
  },

  // ==================== UNIT 20 ====================
  {
    id: 20,
    section: 5,
    title: "Saying 'Well done!'",
    viTitle: 'Chia sẻ tin vui & Chúc mừng hào hứng',
    bookPages: '84–87',
    pdfPages: '81–84',
    tracks: ['106', '107', '108', '109', '110', '111', '112'],
    gettingStarted: [
      'What is happening in the photo?',
      'How are they feeling?',
      'How do students celebrate graduation in your country?'
    ],
    conversations: {
      track: '106',
      prompt: 'Read and listen to four celebrations: (a) getting married, (b) getting a job, (c) graduation, (d) getting a car.',
      items: [
        {
          id: 'u20-c1',
          title: 'Conversation 1 (Graduation)',
          register: 'Friends',
          lines: [
            { speaker: 'Craig', text: '**I wanted to invite you to** my graduation party! **It’s a big relief.**' },
            { speaker: 'Luke', text: '**Well done!** **That’s amazing!**' }
          ]
        },
        {
          id: 'u20-c2',
          title: 'Conversation 2 (Getting married)',
          register: 'Friends',
          lines: [
            { speaker: 'Tina', text: 'Have you heard? Andy and I are getting married! **I’m over the moon.**' },
            { speaker: 'Celia', text: "**Congratulations!** **That's wonderful news!** **I'm really pleased for you.** Are you nervous?" }
          ]
        },
        {
          id: 'u20-c3',
          title: 'Conversation 3 (New car)',
          register: 'Friends',
          lines: [
            { speaker: 'Fran', text: '**Guess what?** My dad bought me a car! **I’m so excited!**' },
            { speaker: 'Sam', text: "You're joking! **You deserve it.**" }
          ]
        },
        {
          id: 'u20-c4',
          title: 'Conversation 4 (New job)',
          register: 'Family',
          lines: [
            { speaker: 'Russell', text: "**I've got something to tell you**, dad. I got the job! **I can't believe it!**" },
            { speaker: 'Chris', text: "**Well done!** **That's fantastic!** **You deserve it.** **I'm proud of you.**" }
          ]
        }
      ],
      comprehension: [
        { q: 'Celebration topics', a: '1: c (graduation) • 2: a (married) • 3: d (car) • 4: b (job)' }
      ]
    },
    tipsAndNotes: [
      {
        type: 'Useful tip: Showing interest & Using "so"',
        text: "Sau khi chúc mừng, hãy hỏi cảm xúc người kia ('Are you nervous?', 'How are you feeling?'). Dùng 'so' để nhấn mạnh cảm xúc ('I'm so excited!').",
        viNote: 'Chú ý dấu chấm than (!) và giọng hào hứng để tránh bị nghe giống đang ghen tị.'
      }
    ],
    keyChunks: [
      { phrase: "Guess what? / I've got something to tell you.", ipa: '/ɡes wɒt/', vi: 'Đoán xem gì nào? / Mình có chuyện này muốn kể.', category: 'Good news' },
      { phrase: 'Well done! / Congratulations!', ipa: '/wel dʌn/', vi: 'Làm tốt lắm! / Chúc mừng nhé!', category: 'Congratulating' },
      { phrase: "You deserve it. / I'm proud of you.", ipa: '/juː dɪˈzɜːrv ɪt/', vi: 'Bạn xứng đáng mà. / Tự hào về bạn quá.', category: 'Praising' },
      { phrase: "I'm over the moon. / It's a big relief.", ipa: '/ˈəʊvər ðə muːn/', vi: 'Mình sướng phát điên / Nhẹ nhõm cả người!', category: 'Responses' }
    ],
    accurately: {
      track: '107',
      instruction: 'Điền từ còn thiếu (tell, to, for, of, it) vào câu chia sẻ tin vui (Track 107):',
      drills: [
        { q: "1. I've got something to ___ you.", answer: 'tell' },
        { q: '2. I wanted ___ invite you to my party.', answer: 'to' },
        { q: "3. I'm really pleased ___ you.", answer: 'for' },
        { q: "4. I'm proud ___ you.", answer: 'of' },
        { q: "5. I can't believe ___!", answer: 'it' },
        { q: "6. That's really kind ___ you.", answer: 'of' }
      ]
    },
    clearly: {
      track: '108',
      extraTracks: ['109'],
      focus: 'Số âm tiết & Trọng âm các từ chúc mừng (pleased/proud [1] • wonderful [Ooo] • amazing/excited/fantastic [oOo] • congratulations [oooOo])',
      shadowingLines: [
        { text: 'Pleased! Proud!', marked: '**PLEASED** (1) • **PROUD** (1)', vi: 'Vui lòng • Tự hào' },
        { text: 'Wonderful!', marked: '**WON**-der-ful (Ooo)', vi: 'Tuyệt vời' },
        { text: 'Amazing! Excited! Fantastic!', marked: 'a-**MAZ**-ing • ex-**CIT**-ed • fan-**TAS**-tic (oOo)', vi: 'Đáng kinh ngạc • Hào hứng • Tuyệt hảo' },
        { text: 'Congratulations!', marked: 'con-gra-tu-**LA**-tions (oooOo)', vi: 'Xin chúc mừng!' }
      ]
    },
    appropriately: {
      tracks: ['110', '111'],
      focus: 'Ngữ điệu Hào hứng (Excited) vs. Ghen tị/Chán nản (Jealous) trong Track 111',
      items: [
        { prompt: "1. I'm really pleased for you. (Spk 1: J, Spk 2: E)", key: 'Speaker 2 sounds genuinely excited' },
        { prompt: "2. I'm proud of you. (Spk 1: E, Spk 2: J) • 3. You deserve it. (Spk 1: E, Spk 2: J)", key: 'Speaker 1 sounds excited' }
      ]
    },
    getSpeaking: {
      track: '112',
      instruction: 'Chúc mừng anh họ đỗ kỳ thi, khoe nhận được việc mới & chia vui đám cưới (Track 112):',
      turns: [
        { cdLine: '1. Cousin: "Guess what? I passed my school exams!" [beep] → "It’s a big relief." [beep]', suggested: "Well done! / Congratulations! That's fantastic, I'm so proud of you!" },
        { cdLine: '2. [beep] → Friend: "Wow! Well done! You deserve it!" [beep]', suggested: "Guess what? I've got a new job! / Thank you, I can't believe it!" },
        { cdLine: '3. Colleague: "Have you heard? I’m getting married!" [beep] → "Choosing the date..." [beep]', suggested: "Congratulations! That's wonderful news! / Fantastic—how are you feeling, are you nervous?" }
      ]
    },
    myReview: [
      'I can introduce my good news.',
      "I can say 'well done' to someone and respond to 'well done!'.",
      'I can use correct syllable stress on important words.',
      'I can respond to good news with enthusiastic intonation.'
    ]
  }
);
