// js/open_apis.js
// Tích hợp các Open APIs miễn phí (CORS-ready):
// 1. Free Dictionary API (IPA, định nghĩa, ví dụ, audio bản xứ)
// 2. Datamuse Lexical API (Collocations, từ đồng nghĩa, từ đi liền trước/sau, từ liên tưởng)
// 3. LanguageTool Public API (Sửa lỗi ngữ pháp & diễn đạt)
// 4. MyMemory Translation API (Hỗ trợ tra Việt <-> Anh)
// + Bộ lọc Lỗi Dịch Ngầm Việt -> Anh (VN-L1 Interference Guard) chạy 100% cục bộ

window.SophiaOpenAPIs = {
  dictCache: {},

  hasVietnameseDiacritics(str) {
    return /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i.test(str || '');
  },

  async fetchWithTimeout(url, options = {}, timeoutMs = 6000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(url, { ...options, signal: controller.signal });
      clearTimeout(timer);
      return res;
    } catch (err) {
      clearTimeout(timer);
      throw err;
    }
  },

  // Tra cứu từ vựng + Collocations qua Free Dictionary + Datamuse + MyMemory
  async lookupLexicalProfile(rawQuery) {
    const query = (rawQuery || '').trim();
    if (!query) throw new Error('Vui lòng nhập từ hoặc ý tiếng Việt cần tra.');

    const cacheKey = query.toLowerCase();
    if (this.dictCache[cacheKey]) return this.dictCache[cacheKey];

    let targetEn = query;
    let viOriginal = '';

    // Nếu người dùng gõ tiếng Việt -> dịch nhanh sang từ khóa tiếng Anh trước
    if (this.hasVietnameseDiacritics(query)) {
      viOriginal = query;
      try {
        const res = await this.fetchWithTimeout(
          `https://api.mymemory.translated.net/get?q=${encodeURIComponent(query)}&langpair=vi|en`
        );
        if (res.ok) {
          const data = await res.json();
          const translated = (data.responseData?.translatedText || '').trim().replace(/[.,!?;:"]/g, '');
          if (translated) targetEn = translated;
        }
      } catch (_) {}
    }

    // Lấy từ chính (nếu là cụm nhiều từ thì dùng từ đầu/cuối cho Free Dictionary nếu cần)
    const cleanEn = targetEn.toLowerCase();
    const primaryWord = cleanEn.split(/\s+/)[0];

    const [dictRes, synRes, adjRes, nextWordRes, trgRes, gtxRes, viRes] = await Promise.allSettled([
      this.fetchWithTimeout(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(cleanEn)}`)
        .then((r) => (r.ok ? r.json() : null)),
      this.fetchWithTimeout(`https://api.datamuse.com/words?rel_syn=${encodeURIComponent(primaryWord)}&max=8`)
        .then((r) => (r.ok ? r.json() : [])),
      this.fetchWithTimeout(`https://api.datamuse.com/words?rel_jjb=${encodeURIComponent(primaryWord)}&max=8`)
        .then((r) => (r.ok ? r.json() : [])),
      this.fetchWithTimeout(`https://api.datamuse.com/words?lc=${encodeURIComponent(primaryWord)}&max=8`)
        .then((r) => (r.ok ? r.json() : [])),
      this.fetchWithTimeout(`https://api.datamuse.com/words?rel_trg=${encodeURIComponent(primaryWord)}&max=8`)
        .then((r) => (r.ok ? r.json() : [])),
      viOriginal
        ? Promise.resolve(null)
        : this.fetchWithTimeout(
            `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=vi&dt=t&dt=bd&q=${encodeURIComponent(targetEn)}`
          ).then((r) => (r.ok ? r.json() : null)),
      viOriginal
        ? Promise.resolve(null)
        : this.fetchWithTimeout(
            `https://api.mymemory.translated.net/get?q=${encodeURIComponent(targetEn)}&langpair=en|vi`
          ).then((r) => (r.ok ? r.json() : null))
    ]);

    let ipa = '';
    let audioUrl = '';
    const definitions = [];
    const examples = [];

    if (dictRes.status === 'fulfilled' && Array.isArray(dictRes.value) && dictRes.value[0]) {
      const entry = dictRes.value[0];
      if (entry.phonetic) ipa = entry.phonetic;
      if (Array.isArray(entry.phonetics)) {
        for (const p of entry.phonetics) {
          if (!ipa && p.text) ipa = p.text;
          if (!audioUrl && p.audio) audioUrl = p.audio;
        }
      }
      if (Array.isArray(entry.meanings)) {
        entry.meanings.slice(0, 3).forEach((m) => {
          (m.definitions || []).slice(0, 2).forEach((d) => {
            definitions.push({ pos: m.partOfSpeech, def: d.definition });
            if (d.example && examples.length < 3) examples.push(d.example);
          });
        });
      }
    }

    let viGloss = viOriginal;
    if (!viGloss && gtxRes.status === 'fulfilled' && Array.isArray(gtxRes.value)) {
      viGloss = (gtxRes.value[0]?.[0]?.[0] || '').trim();
    }
    if (!viGloss && viRes.status === 'fulfilled' && viRes.value) {
      viGloss = (viRes.value.responseData?.translatedText || '').trim();
    }

    const extractWords = (settled) =>
      settled.status === 'fulfilled' && Array.isArray(settled.value)
        ? settled.value.map((x) => x.word).filter((w) => w && !w.includes('.')).slice(0, 7)
        : [];

    const result = {
      query,
      word: targetEn,
      primaryWord,
      ipa,
      audioUrl,
      viGloss,
      definitions,
      examples,
      synonyms: extractWords(synRes),
      adjectivesBefore: extractWords(adjRes),
      nextWords: extractWords(nextWordRes),
      relatedTopics: extractWords(trgRes)
    };

    this.dictCache[cacheKey] = result;
    return result;
  },

  // Tìm cụm từ liên quan theo ý tưởng (dùng Datamuse ml = "means like")
  async findIdeasForConcept(conceptText) {
    const clean = (conceptText || '').trim();
    if (!clean) return [];
    let enConcept = clean;
    if (this.hasVietnameseDiacritics(clean)) {
      try {
        const res = await this.fetchWithTimeout(
          `https://api.mymemory.translated.net/get?q=${encodeURIComponent(clean)}&langpair=vi|en`
        );
        if (res.ok) {
          const j = await res.json();
          enConcept = j.responseData?.translatedText || clean;
        }
      } catch (_) {}
    }

    const res = await this.fetchWithTimeout(
      `https://api.datamuse.com/words?ml=${encodeURIComponent(enConcept)}&max=12`
    );
    if (!res.ok) return [];
    const items = await res.json();
    return {
      englishSeed: enConcept,
      suggestions: items.map((x) => x.word).slice(0, 10)
    };
  },

  // Bộ lọc lỗi giao tiếp điển hình của người Việt khi dịch ngầm sang tiếng Anh
  analyzeVnInterference(text) {
    const findings = [];
    const rules = [
      {
        regex: /\bvery\s+(like|love|enjoy|hate|want|hope|need)\b/i,
        category: 'VN→EN Translation',
        saidMatch: (m) => m[0],
        better: (m) => `really ${m[1].toLowerCase()} / be really into`,
        why: 'Tiếng Việt nói "rất thích" nên hay dịch thành "very like". Trong tiếng Anh, không đặt "very" trực tiếp trước động từ; hãy dùng "really like" hoặc "be really into".'
      },
      {
        regex: /\bbecause\b[^.!?]{2,80}\bso\b/i,
        category: 'Sentence Order',
        saidMatch: (m) => m[0],
        better: () => 'Chỉ giữ 1 liên từ: dùng "Because A, B" HOẶC "A, so B"',
        why: 'Tiếng Việt dùng cặp "Vì... nên...", nhưng tiếng Anh KHÔNG bao giờ dùng đồng thời "because" và "so" trong cùng một câu.'
      },
      {
        regex: /\b(although|even though|though)\b[^.!?]{2,80}\bbut\b/i,
        category: 'Sentence Order',
        saidMatch: (m) => m[0],
        better: () => 'Bỏ "but": dùng "Even though A, B" HOẶC "A, but B"',
        why: 'Tiếng Việt dùng cặp "Tuy... nhưng...", còn tiếng Anh chỉ chọn một liên từ nối giữa hai mệnh đề.'
      },
      {
        regex: /\bdiscuss\s+about\b/i,
        category: 'Grammar',
        saidMatch: (m) => m[0],
        better: () => 'discuss [something] / talk about [something]',
        why: '"Discuss" đã bao hàm nghĩa "về cái gì đó" rồi nên không thêm "about" phía sau.'
      },
      {
        regex: /\blisten\s+(music|podcast|podcasts|audio|english|radio)\b/i,
        category: 'Grammar',
        saidMatch: (m) => m[0],
        better: (m) => `listen to ${m[1]}`,
        why: 'Động từ "listen" luôn cần giới từ "to" khi đi kèm đối tượng được nghe.'
      },
      {
        regex: /\b(open|close)\s+the\s+(light|lights|tv|air conditioner|ac|fan)\b/i,
        category: 'VN→EN Translation',
        saidMatch: (m) => m[0],
        better: (m) => `${m[1].toLowerCase() === 'open' ? 'turn on' : 'turn off'} the ${m[2]}`,
        why: 'Thói quen dịch "mở đèn / tắt đèn" sang "open/close the light". Thiết bị điện luôn dùng "turn on / turn off".'
      },
      {
        regex: /\bi\s+(am|'m)\s+boring\b/i,
        category: 'Word Choice / Bí từ',
        saidMatch: (m) => m[0],
        better: () => "I'm bored (hoặc: That feels boring)",
        why: '"I am boring" nghĩa là "Tôi là người tẻ nhạt". Muốn nói mình thấy chán phải dùng tính từ đuôi -ed: "I’m bored".'
      },
      {
        regex: /\bgo\s+to\s+home\b/i,
        category: 'Grammar',
        saidMatch: (m) => m[0],
        better: () => 'go home / head home',
        why: 'Không dùng "to" trước "home" khi đi với động từ di chuyển ("go home", "head home", "get home").'
      },
      {
        regex: /\b(many|a lot of)\s+(works|informations|advices|equipments)\b/i,
        category: 'Grammar',
        saidMatch: (m) => m[0],
        better: () => 'a lot of work / a lot on my plate / pieces of advice',
        why: '"Work" (công việc nói chung), "information", "advice" là danh từ không đếm được — không thêm "-s".'
      },
      {
        regex: /\bwait\s+me\b/i,
        category: 'Grammar',
        saidMatch: (m) => m[0],
        better: () => 'wait for me / give me a quick second',
        why: '"Wait" cần giới từ "for" trước tân ngữ, hoặc tự nhiên hơn trong hội thoại là "give me a second".'
      },
      {
        regex: /\bin\s+the\s+(morning|afternoon|evening)\b.*\bevery\s+day\b|\bi\s+(very|quite)\s+(busy|tired|happy)\b/i,
        category: 'Grammar',
        saidMatch: (m) => m[0],
        better: () => "I'm pretty busy / I'm usually wiped out",
        why: 'Kiểm tra đừng quên động từ "to be" (am/is/are) trước tính từ khi nói nhanh!'
      },
      {
        regex: /\b(yesterday|last\s+(?:night|week|month|year)|ago)\b[^.!?]{0,35}\b(go|come|see|buy|make|eat|meet|have|do)\b/i,
        category: 'Grammar',
        saidMatch: (m) => m[0],
        better: (m) => {
          const pastMap = { go: 'went', come: 'came', see: 'saw', buy: 'bought', make: 'made', eat: 'ate', meet: 'met', have: 'had', do: 'did' };
          return `Dùng thì Quá khứ đơn (${pastMap[m[2].toLowerCase()] || m[2] + 'ed'}) với "${m[1]}"`;
        },
        why: 'Khi có dấu hiệu quá khứ ("yesterday", "last week", "ago"), nhớ chia động từ sang V2/V-ed!'
      }
    ];

    rules.forEach((rule) => {
      const m = text.match(rule.regex);
      if (m) {
        findings.push({
          source: 'VN-L1 Guard',
          category: rule.category,
          excerpt: rule.saidMatch(m),
          suggestion: rule.better(m),
          message: rule.why
        });
      }
    });

    return findings;
  },

  // Kiểm tra ngữ pháp qua LanguageTool Open API + VN-L1 Guard
  async checkGrammarAndNaturalness(text) {
    const cleanText = (text || '').trim();
    if (!cleanText) {
      return { vnFindings: [], ltMatches: [], apiAvailable: true };
    }

    const vnFindings = this.analyzeVnInterference(cleanText);
    let ltMatches = [];
    let apiAvailable = true;

    try {
      const body = new URLSearchParams({
        text: cleanText,
        language: 'en-US'
      });
      const res = await this.fetchWithTimeout(
        'https://api.languagetool.org/v2/check',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: body.toString()
        },
        6500
      );
      if (res.ok) {
        const data = await res.json();
        ltMatches = (data.matches || []).map((m) => ({
          source: 'LanguageTool Open API',
          category: m.rule?.issueType === 'misspelling' ? 'Pronunciation / Spelling' : 'Grammar',
          message: m.message,
          excerpt: cleanText.slice(m.offset, m.offset + m.length),
          replacements: (m.replacements || []).slice(0, 4).map((r) => r.value),
          offset: m.offset,
          length: m.length
        }));
      } else {
        apiAvailable = false;
      }
    } catch (_) {
      apiAvailable = false;
    }

    return { vnFindings, ltMatches, apiAvailable };
  }
};
