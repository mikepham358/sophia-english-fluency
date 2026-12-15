// data/shadowing.js
// 8 bài Shadowing theo cụm nghĩa (Prosody & Thought Groups) gắn trực tiếp với 8 chủ đề giao tiếp
// Có đánh dấu ngắt nhịp (/), từ nhấn trọng âm (**WORD**), ngữ điệu (↗ / ↘), nối âm và cụm từ trích xuất

window.SOPHIA_DATA = window.SOPHIA_DATA || {};

window.SOPHIA_DATA.shadowingTracks = [
  {
    id: 'shad-1',
    topicId: 'daily-rhythm',
    level: 'B1 → B1+',
    title: 'Morning Rhythm & Escaping Auto-Pilot',
    viTitle: 'Nhịp sống buổi sáng & Cách giữ tỉnh táo đầu ngày',
    context: 'Chia sẻ tự nhiên về thói quen buổi sáng và cách bạn sắp xếp năng lượng — dùng giọng thân mật, nhấn vào động từ & trạng từ.',
    accentSuggestion: 'US / Natural Conversational',
    targetWpm: 130,
    segments: [
      {
        id: 's1-1',
        text: "To be honest, I used to hit snooze three or four times before actually getting out of bed.",
        prosody: "To be **HONEST** ↗ / I **USED** to hit **SNOOZE** / **THREE** or **FOUR** times / before **ACTUALLY** getting out of **BED** ↘",
        vi: "Thật ra trước đây mình toàn bấm báo thức ngủ thêm 3–4 lần rồi mới chịu dậy hẳn.",
        linkingTip: "'used to' đọc lướt thành /juːstə/; 'out of' nối nhẹ thành /aʊdəv/."
      },
      {
        id: 's1-2',
        text: "The problem was that I always felt rushed, and I would end up forgetting half the things I needed.",
        prosody: "The **PROBLEM** was ↗ / that I **ALWAYS** felt **RUSHED** ↗ / and I would **END UP** forgetting / **HALF** the things I **NEEDED** ↘",
        vi: "Vấn đề là lúc nào mình cũng thấy vội vàng, rồi cuối cùng lại quên mất nửa số đồ cần mang.",
        linkingTip: "'end up' nối âm /endʌp/; giữ nhịp đều ở 'half the things I needed'."
      },
      {
        id: 's1-3',
        text: "So lately, I have been trying to leave my phone across the room at night.",
        prosody: "So **LATELY** ↗ / I've been **TRYING** to / **LEAVE** my **PHONE** / a**CROSS** the **ROOM** at **NIGHT** ↘",
        vi: "Nên dạo gần đây mình tập thói quen để điện thoại ở góc phòng bên kia vào buổi tối.",
        linkingTip: "'I've been' rút gọn mềm /aɪvbɪn/; 'across the room' nhấn rõ 'CROSS' và 'ROOM'."
      },
      {
        id: 's1-4',
        text: "It sounds simple, right? Yet just having ten quiet minutes with a cup of coffee totally changes my mood.",
        prosody: "It **SOUNDS** **SIMPLE**, **RIGHT**? ↗ / Yet just **HAVING** ten **QUIET** minutes / with a **CUP** of **COFFEE** / **TOTALLY** changes my **MOOD** ↘",
        vi: "Nghe đơn giản đúng không? Vậy mà chỉ cần 10 phút yên tĩnh bên ly cà phê là tâm trạng cả ngày đổi hẳn.",
        linkingTip: "'cup of coffee' nối mượt /kʌpəv/; câu hỏi đuôi ', right?' lên giọng nhẹ ở cuối."
      }
    ],
    extractedChunks: [
      { chunk: "To be honest, I used to...", vi: "Thật lòng mà nói, trước đây mình từng..." },
      { chunk: "end up + V-ing", vi: "cuối cùng lại (rơi vào tình huống...)" },
      { chunk: "So lately, I've been trying to...", vi: "Nên dạo gần đây mình đang cố gắng..." },
      { chunk: "totally changes my mood", vi: "làm thay đổi hoàn toàn tâm trạng của mình" }
    ]
  },
  {
    id: 'shad-2',
    topicId: 'work-balance',
    level: 'B1+',
    title: 'Getting Caught Up in Deadlines & Winding Down',
    viTitle: 'Áp lực công việc & Cách tự cân bằng cuối ngày',
    context: 'Phản xạ khi được hỏi "Dạo này công việc/việc học thế nào?". Phù hợp luyện nói tự nhiên không bị khô cứng.',
    accentSuggestion: 'US / Neutral Professional',
    targetWpm: 135,
    segments: [
      {
        id: 's2-1',
        text: "This week has been pretty hectic, mostly because two big deadlines landed on the exact same day.",
        prosody: "This **WEEK** has been **PRETTY** **HECTIC** ↗ / **MOSTLY** because / **TWO** big **DEADLINES** / **LANDED** on the exact **SAME DAY** ↘",
        vi: "Tuần này khá là quay cuồng, chủ yếu vì hai hạn chót lớn rơi vào đúng cùng một ngày.",
        linkingTip: "'pretty hectic' có thể nhấn rõ 'HECTIC'; 'landed on' nối /lændɪdɒn/."
      },
      {
        id: 's2-2',
        text: "When I get caught up in back-to-back tasks, it is really easy to lose track of time.",
        prosody: "When I get **CAUGHT UP** in / **BACK**-to-back **TASKS** ↗ / it's **REALLY** **EASY** / to **LOSE TRACK** of **TIME** ↘",
        vi: "Khi bị cuốn vào các đầu việc nối tiếp nhau, mình rất dễ quên mất thời gian.",
        linkingTip: "'caught up in' nối liên hoàn thành /kɔːdʌpɪn/."
      },
      {
        id: 's2-3',
        text: "That said, I make a point of shutting my laptop down by seven so I can actually wind down.",
        prosody: "**THAT SAID** ↗ / I make a **POINT** of / **SHUTTING** my **LAPTOP** down by **SEVEN** ↗ / so I can **ACTUALLY** **WIND DOWN** ↘",
        vi: "Tuy nói vậy nhưng mình vẫn cố gắng đóng laptop trước 7 giờ để thật sự thư giãn cuối ngày.",
        linkingTip: "'make a point of' nối âm /meɪkə pɔɪntəv/; 'wind down' nghĩa là xả hơi, thư giãn."
      }
    ],
    extractedChunks: [
      { chunk: "pretty hectic, mostly because...", vi: "khá bận rộn/quay cuồng, chủ yếu là do..." },
      { chunk: "get caught up in", vi: "bị cuốn vào (việc gì đó)" },
      { chunk: "lose track of time", vi: "quên mất thời gian" },
      { chunk: "make a point of + V-ing", vi: "đặt nguyên tắc / cố gắng duy trì việc..." },
      { chunk: "wind down", vi: "thư giãn, hạ nhiệt sau giờ làm" }
    ]
  },
  {
    id: 'shad-3',
    topicId: 'food-cafe',
    level: 'B1',
    title: 'Finding My Go-To Spot in the Neighborhood',
    viTitle: 'Giới thiệu quán ruột & Thói quen ăn uống tự nhiên',
    context: 'Thay thế lối nói "I very like this shop" bằng cấu trúc gợi ý địa điểm đầy cảm xúc như người bản xứ.',
    accentSuggestion: 'US / Warm & Expressive',
    targetWpm: 125,
    segments: [
      {
        id: 's3-1',
        text: "If you ever want a quiet place to catch up, there is a cozy little cafe right around the corner.",
        prosody: "If you **EVER** want a **QUIET** place to **CATCH UP** ↗ / there's a **COZY** little ca**FE** / **RIGHT** around the **CORNER** ↘",
        vi: "Nếu bạn cần một chỗ yên tĩnh để trò chuyện hàn huyên, ngay góc phố có một quán cà phê nhỏ ấm cúng lắm.",
        linkingTip: "'there's a' nối /ðeəzə/; 'right around' nối /raɪtəraʊnd/."
      },
      {
        id: 's3-2',
        text: "It has become my go-to spot whenever I need a change of scenery from working at home.",
        prosody: "It's become my **GO-TO** **SPOT** ↗ / when**EVER** I need / a **CHANGE** of **SCENERY** / from **WORKING** at **HOME** ↘",
        vi: "Chỗ đó thành quán ruột của mình mỗi khi cần đổi gió khỏi việc làm ở nhà.",
        linkingTip: "'change of scenery' nhấn 'CHANGE' và 'SCENERY'; 'working at' nối /wɜːrkɪŋæt/."
      },
      {
        id: 's3-3',
        text: "I am not usually big on overly sweet drinks, so I always go for their iced latte with oat milk.",
        prosody: "I'm not **USUALLY** **BIG ON** / **OVERLY** sweet **DRINKS** ↗ / so I **ALWAYS** **GO FOR** / their **ICED LATTE** with **OAT MILK** ↘",
        vi: "Mình thường không hảo đồ uống quá ngọt, nên lúc nào mình cũng gọi món latte đá sữa yến mạch của quán.",
        linkingTip: "'big on' = rất thích; 'go for' = chọn/gọi món (tự nhiên hơn 'choose' rất nhiều)."
      }
    ],
    extractedChunks: [
      { chunk: "catch up (with someone)", vi: "gặp gỡ hàn huyên, cập nhật chuyện dạo này" },
      { chunk: "my go-to spot", vi: "địa điểm ruột của mình" },
      { chunk: "a change of scenery", vi: "đổi không khí, đổi gió" },
      { chunk: "not usually big on...", vi: "thường không quá mê / không hảo..." },
      { chunk: "go for + [món/lựa chọn]", vi: "chọn / gọi món..." }
    ]
  },
  {
    id: 'shad-4',
    topicId: 'small-talk',
    level: 'B1+',
    title: 'Turning Awkward Small Talk into Real Connection',
    viTitle: 'Biến xã giao ngại ngùng thành cuộc trò chuyện tự nhiên',
    context: 'Luyện ngữ điệu thân thiện, câu mở rộng và cách bắt nhịp khi nói chuyện với người mới quen hoặc đồng nghiệp.',
    accentSuggestion: 'US / Friendly & Open',
    targetWpm: 132,
    segments: [
      {
        id: 's4-1',
        text: "Honestly, I used to dread small talk because I never knew what to say after 'How are you doing?'",
        prosody: "**HONESTLY** ↗ / I **USED** to **DREAD** small talk / because I **NEVER** knew **WHAT** to **SAY** / after 'How are you **DOING**?' ↘",
        vi: "Thật ra trước đây mình sợ kiểu nói chuyện xã giao lắm vì chẳng bao giờ biết nói gì tiếp sau câu 'Bạn khỏe không?'.",
        linkingTip: "'what to say' giảm âm 'to' thành /tə/."
      },
      {
        id: 's4-2',
        text: "Then a friend told me a simple trick: instead of giving a one-word answer, add just one tiny detail.",
        prosody: "Then a **FRIEND** told me a **SIMPLE** **TRICK** ↗ / in**STEAD** of giving a **ONE-WORD** answer / **ADD** just **ONE** tiny **DETAIL** ↘",
        vi: "Rồi một người bạn chỉ mình mẹo rất đơn giản: thay vì trả lời cụt lủn một từ, hãy thêm đúng một chi tiết nhỏ.",
        linkingTip: "'instead of' nối /ɪnstedəv/; 'add just' nhẹ âm /d/ ở 'add'."
      },
      {
        id: 's4-3',
        text: "And whenever I run out of things to say, I just flip the question back and ask for their take.",
        prosody: "And when**EVER** I **RUN OUT** of things to **SAY** ↗ / I just **FLIP** the question **BACK** / and **ASK** for their **TAKE** ↘",
        vi: "Và mỗi khi sắp hết chuyện để nói, mình chỉ cần hỏi ngược lại để lắng nghe góc nhìn của họ.",
        linkingTip: "'run out of' nối /rʌnaʊtəv/; 'their take' = quan điểm/cách nhìn của họ."
      }
    ],
    extractedChunks: [
      { chunk: "used to dread...", vi: "trước đây từng rất ngại / sợ..." },
      { chunk: "instead of + V-ing", vi: "thay vì..." },
      { chunk: "run out of things to say", vi: "cạn ý / bí chuyện để nói" },
      { chunk: "ask for someone's take", vi: "hỏi ý kiến / góc nhìn của ai đó" }
    ]
  },
  {
    id: 'shad-5',
    topicId: 'tech-habits',
    level: 'B1+ → B2',
    title: 'The Double-Edged Sword of Constant Notifications',
    viTitle: 'Hai mặt của thông báo điện thoại & Cách tập trung',
    context: 'Shadowing lập luận cân bằng hai chiều — rất hữu ích khi bạn muốn trình bày quan điểm mà không bị cứng nhắc.',
    accentSuggestion: 'UK or US / Thoughtful',
    targetWpm: 132,
    segments: [
      {
        id: 's5-1',
        text: "On the one hand, messaging apps keep us connected with people we would otherwise lose touch with.",
        prosody: "On the **ONE** hand ↗ / **MESSAGING** apps keep us con**NECTED** / with **PEOPLE** we would **OTHERWISE** / **LOSE TOUCH** with ↘",
        vi: "Một mặt, các app nhắn tin giúp chúng ta giữ liên lạc với những người mà nếu không có chúng thì chắc đã mất kết nối rồi.",
        linkingTip: "Nhấn tương phản vào 'ONE' (hand) để chuẩn bị cho vế 'On the other hand' hoặc 'Yet'."
      },
      {
        id: 's5-2',
        text: "At the same time, every ping pulls my attention away, and it takes me forever to get back in the zone.",
        prosody: "At the **SAME** time ↗ / **EVERY** ping pulls my at**TENTION** away ↗ / and it takes me for**EVER** / to get **BACK** in the **ZONE** ↘",
        vi: "Đồng thời, mỗi tiếng tinh tinh lại kéo sự chú ý đi mất, và mình mất cả buổi mới quay lại được trạng thái tập trung.",
        linkingTip: "'get back in the zone' = lấy lại mạch tập trung cao độ."
      },
      {
        id: 's5-3',
        text: "So what works for me is putting my phone on silent whenever I really need to focus.",
        prosody: "So what **WORKS** for **ME** ↗ / is **PUTTING** my phone on **SILENT** / when**EVER** I **REALLY** need to **FOCUS** ↘",
        vi: "Vậy nên cách hiệu quả với mình là bật im lặng điện thoại bất cứ khi nào thật sự cần tập trung.",
        linkingTip: "'what works for me is...' là cấu trúc mở đầu giải pháp cực kỳ tự nhiên."
      }
    ],
    extractedChunks: [
      { chunk: "On the one hand...", vi: "Một mặt thì..." },
      { chunk: "lose touch with", vi: "mất liên lạc với" },
      { chunk: "takes me forever to...", vi: "tốn cả thế kỷ / rất lâu để..." },
      { chunk: "get back in the zone", vi: "lấy lại trạng thái tập trung" },
      { chunk: "what works for me is...", vi: "cách hiệu quả với mình là..." }
    ]
  },
  {
    id: 'shad-6',
    topicId: 'health-lifestyle',
    level: 'B1+',
    title: 'Small Habits That Actually Stick',
    viTitle: 'Những thói quen nhỏ nhưng bền vững',
    context: 'Cách kể về quá trình thay đổi bản thân một cách gần gũi, đời thường.',
    accentSuggestion: 'US / Encouraging',
    targetWpm: 128,
    segments: [
      {
        id: 's6-1',
        text: "For the longest time, I thought getting healthier meant signing up for an intense gym routine.",
        prosody: "For the **LONGEST** **TIME** ↗ / I **THOUGHT** getting **HEALTHIER** meant / **SIGNING UP** for an in**TENSE** gym rou**TINE** ↘",
        vi: "Suốt một thời gian dài, mình cứ nghĩ muốn khỏe hơn là phải đăng ký tập gym thật nặng.",
        linkingTip: "'For the longest time' là cách nói tự nhiên hơn 'For a very long time'."
      },
      {
        id: 's6-2',
        text: "Unsurprisingly, I burned out after two weeks and went straight back to skipping workouts.",
        prosody: "Unsur**PRISINGLY** ↗ / I **BURNED OUT** after **TWO** weeks / and went **STRAIGHT BACK** to **SKIPPING** **WORKOUTS** ↘",
        vi: "Và chẳng bất ngờ lắm, chỉ sau hai tuần mình kiệt sức rồi quay về cảnh bỏ tập như cũ.",
        linkingTip: "'burned out' nối /bɜːrndaʊt/; nhấn 'STRAIGHT BACK'."
      },
      {
        id: 's6-3',
        text: "Once I scaled it back to just a twenty-minute walk after dinner, it finally started to stick.",
        prosody: "Once I **SCALED** it **BACK** ↗ / to just a **TWENTY**-minute **WALK** after **DINNER** ↗ / it **FINALLY** **STARTED** to **STICK** ↘",
        vi: "Đến khi mình thu gọn lại chỉ còn đi bộ 20 phút sau bữa tối thì thói quen mới bắt đầu bám rễ lâu dài.",
        linkingTip: "'scaled it back' = giảm quy mô lại cho vừa sức; 'stick' = duy trì bền."
      }
    ],
    extractedChunks: [
      { chunk: "For the longest time, I thought...", vi: "Suốt một thời gian dài, mình cứ nghĩ..." },
      { chunk: "burn out", vi: "kiệt sức, mất động lực" },
      { chunk: "scale it back to...", vi: "thu gọn/giảm mức độ xuống còn..." },
      { chunk: "started to stick", vi: "bắt đầu duy trì ổn định / thành thói quen" }
    ]
  },
  {
    id: 'shad-7',
    topicId: 'storytelling',
    level: 'B1+ → B2',
    title: 'When a Missed Bus Led to the Best Evening',
    viTitle: 'Kể chuyện: Lỡ chuyến xe buýt và bước ngoặt bất ngờ',
    context: 'Mẫu kể chuyện 4 nhịp (Bối cảnh → Sự cố → Cảm xúc → Kết luận) để luyện cao trào giọng nói.',
    accentSuggestion: 'US / Narrative Expressive',
    targetWpm: 130,
    segments: [
      {
        id: 's7-1',
        text: "A couple of months ago, I was heading home in the pouring rain after a really long day.",
        prosody: "A **COUPLE** of months ago ↗ / I was **HEADING** home in the **POURING** rain / after a **REALLY** **LONG** day ↘",
        vi: "Vài tháng trước, mình đang trên đường về nhà giữa trời mưa như trút sau một ngày siêu dài.",
        linkingTip: "'A couple of' đọc lướt thành /əkʌpləv/."
      },
      {
        id: 's7-2',
        text: "Just as I got to the stop, the bus pulled away right in front of my eyes, and I was completely soaked.",
        prosody: "**JUST** as I got to the **STOP** ↗ / the bus **PULLED AWAY** right in **FRONT** of my **EYES** ↗ / and I was com**PLETELY** **SOAKED** ↘",
        vi: "Đúng lúc vừa tới trạm thì xe buýt chạy vọt mất ngay trước mắt, còn mình thì ướt sũng.",
        linkingTip: "'front of my eyes' nối mượt; nhấn mạnh 'SOAKED' để truyền cảm xúc."
      },
      {
        id: 's7-3',
        text: "Out of nowhere, I ducked into a tiny noodle shop nearby, and it turned out to be the best bowl I had all year.",
        prosody: "**OUT** of **NOWHERE** ↗ / I **DUCKED** into a **TINY** noodle shop near**BY** ↗ / and it **TURNED OUT** to be / the **BEST** bowl I **HAD** all **YEAR** ↘",
        vi: "Thế là bất ngờ mình tạt đại vào quán mì nhỏ gần đó, ai ngờ lại là tô mì ngon nhất cả năm.",
        linkingTip: "'turned out to be' nối /tɜːrndaʊt tə bi/ — cụm vàng trong kể chuyện!"
      },
      {
        id: 's7-4',
        text: "Looking back, getting stuck in the rain actually forced me to slow down and enjoy the moment.",
        prosody: "**LOOKING BACK** ↗ / getting **STUCK** in the **RAIN** / **ACTUALLY** forced me to **SLOW DOWN** / and en**JOY** the **MOMENT** ↘",
        vi: "Nghĩ lại thì chính việc bị kẹt dưới mưa hôm đó lại buộc mình sống chậm lại và tận hưởng khoảnh khắc.",
        linkingTip: "'Looking back' dừng nhẹ 0.3s trước khi chốt bài học câu chuyện."
      }
    ],
    extractedChunks: [
      { chunk: "A couple of months ago...", vi: "Vài tháng trước..." },
      { chunk: "right in front of my eyes", vi: "ngay trước mắt mình" },
      { chunk: "it turned out to be...", vi: "hóa ra nó lại là..." },
      { chunk: "Looking back, ...", vi: "Nhìn lại / nghĩ lại thì..." }
    ]
  },
  {
    id: 'shad-8',
    topicId: 'travel-unexpected',
    level: 'B1+ → B2',
    title: 'Handling a Hotel Mix-Up Without Panicking',
    viTitle: 'Xử lý sự cố đặt phòng khi đi du lịch thật bình tĩnh',
    context: 'Luyện cách nói lịch sự nhưng rõ ràng khi gặp trục trặc bất ngờ lúc đi du lịch.',
    accentSuggestion: 'US or UK / Polite & Clear',
    targetWpm: 128,
    segments: [
      {
        id: 's8-1',
        text: "When we checked in after midnight, there was a slight mix-up and our room had been given away.",
        prosody: "When we **CHECKED IN** after **MIDNIGHT** ↗ / there was a **SLIGHT** **MIX-UP** / and our **ROOM** had been **GIVEN AWAY** ↘",
        vi: "Khi tụi mình nhận phòng lúc nửa đêm thì có chút nhầm lẫn và phòng của tụi mình đã bị giao cho khách khác.",
        linkingTip: "'slight mix-up' = nhầm lẫn nhỏ (nói giảm nói tránh rất lịch sự)."
      },
      {
        id: 's8-2',
        text: "Instead of losing my cool, I explained the situation calmly and showed them my confirmation email.",
        prosody: "In**STEAD** of **LOSING** my **COOL** ↗ / I ex**PLAINED** the situation **CALMLY** / and **SHOWED** them my confir**MATION** email ↘",
        vi: "Thay vì nổi nóng, mình giải thích tình huống thật bình tĩnh và đưa email xác nhận ra.",
        linkingTip: "'losing my cool' = mất bình tĩnh."
      },
      {
        id: 's8-3',
        text: "Long story short, the manager apologized and ended up upgrading us to a room with a balcony.",
        prosody: "**LONG STORY SHORT** ↗ / the **MANAGER** a**POLOGIZED** / and **ENDED UP** **UPGRADING** us / to a **ROOM** with a **BALCONY** ↘",
        vi: "Nói ngắn gọn là anh quản lý xin lỗi rồi nâng hạng cho tụi mình lên hẳn phòng có ban công.",
        linkingTip: "'Long story short' là cụm rút gọn câu chuyện cực hiệu quả khi sắp hết hơi hoặc bị lan man!"
      }
    ],
    extractedChunks: [
      { chunk: "a slight mix-up", vi: "một chút nhầm lẫn nhỏ" },
      { chunk: "instead of losing my cool", vi: "thay vì mất bình tĩnh / nổi cáu" },
      { chunk: "Long story short, ...", vi: "Tóm tắt lại cho ngắn gọn thì..." },
      { chunk: "ended up upgrading us", vi: "cuối cùng lại nâng hạng cho tụi mình" }
    ]
  }
];
