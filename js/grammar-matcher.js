/* Shared Japanese grammar matcher for the browser and the Local AI backend. */
(function attachN2GrammarMatcher(root) {
  "use strict";

  const KANA_MAP = [
    [/違いない/g, "ちがいない"], [/恐れ/g, "おそれ"], [/際して/g, "さいして"],
    [/問わず/g, "とわず"], [/ざるを得ない/g, "ざるをえない"], [/得ない/g, "えない"],
    [/得る/g, "うる"], [/限り/g, "かぎり"], [/次第/g, "しだい"], [/通り/g, "とおり"],
    [/癖に/g, "くせに"], [/反面/g, "はんめん"], [/一方/g, "いっぽう"],
    [/最中/g, "さいちゅう"], [/途端/g, "とたん"], [/お陰で/g, "おかげで"],
    [/兼ねる/g, "かねる"], [/訳にはいかない/g, "わけにはいかない"],
    [/所ではない/g, "どころではない"], [/決まっている/g, "きまっている"],
    [/相違ない/g, "そういない"], [/過ぎない/g, "すぎない"], [/他ならない/g, "ほかならない"],
    [/巡って/g, "めぐって"], [/始め/g, "はじめ"], [/基づいて/g, "もとづいて"],
    [/応じて/g, "おうじて"], [/沿って/g, "そって"], [/比べて/g, "くらべて"],
    [/対して/g, "たいして"], [/関して/g, "かんして"], [/共に/g, "ともに"],
    [/伴って/g, "ともなって"], [/連れて/g, "つれて"], [/従って/g, "したがって"],
    [/加えて/g, "くわえて"], [/反して/g, "はんして"], [/先立って/g, "さきだって"],
    [/応えて/g, "こたえて"], [/関わらず/g, "かかわらず"], [/抜きで/g, "ぬきで"],
    [/気味/g, "ぎみ"], [/向け/g, "むけ"], [/向き/g, "むき"],
  ];

  function normalize(value) {
    return String(value ?? "").normalize("NFKC").replace(/[\s　・･]/g, "");
  }

  function splitTopLevelAlternatives(value) {
    const result = [];
    let depth = 0;
    let buffer = "";
    for (const char of String(value ?? "")) {
      if (char === "（" || char === "(") depth += 1;
      if ((char === "／" || char === "/" || char === "｜" || char === "|") && depth === 0) {
        if (buffer.trim()) result.push(buffer.trim());
        buffer = "";
        continue;
      }
      buffer += char;
      if (char === "）" || char === ")") depth = Math.max(0, depth - 1);
    }
    if (buffer.trim()) result.push(buffer.trim());
    return result;
  }

  function expandOptionalAndReadings(value) {
    let variants = [String(value ?? "").normalize("NFKC")];
    // Short kana in brackets is normally an optional ending (e.g. あまり（に）).
    // Longer kana-only parentheses are readings (e.g. 違いない（ちがいない）).
    const groups = [...String(value ?? "").normalize("NFKC").matchAll(/[（(]([^）)]*)[）)]/g)];
    for (const group of groups) {
      const content = normalize(group[1]);
      const kanaOnly = /^[\u3040-\u309f\u30a0-\u30ffー／/]+$/u.test(content);
      if (!kanaOnly) continue;
      const pieces = content.split(/[／/]/).filter(Boolean);
      const isShortOptional = pieces.length === 1 && content.length <= 3;
      variants = variants.flatMap((item) => {
        const without = item.replace(group[0], "");
        if (isShortOptional) return [without, item.replace(group[0], content)];
        // A reading may be useful as an alternate spelling, but not concatenated
        // to the kanji form as if it were part of the grammar itself.
        return [without, ...pieces.map((reading) => without.replace(/[一-龯]+$/u, (kanji) => kanji) + reading)];
      });
    }
    return [...new Set(variants.map(normalize).filter(Boolean))];
  }

  function escapeRegex(value) {
    return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function makePatternRegex(pattern) {
    let source = normalize(pattern)
      .replace(/[「」『』【】［］〈〉《》、。，．,!?！？:：]/g, "")
      .replace(/〜/g, "~")
      .replace(/～/g, "~");

    // Keep a leading 〜 as an open verb/noun slot, but do not include that
    // lexical stem in the reported match span. Internal 〜 represents a gap
    // between two required parts (e.g. 〜か〜ないかのうちに).
    const hasLeadingPlaceholder = source.startsWith("~");
    const parts = source.split("~");
    let regexSource = "";
    for (let index = 0; index < parts.length; index += 1) {
      if (index > 0 && !(hasLeadingPlaceholder && index === 1)) {
        regexSource += "[\\u3040-\\u30ff\\u3400-\\u9fff]{0,24}?";
      }
      const literal = parts[index];
      if (!literal) continue;
      // Parenthesized short optional endings are expressed as optional regex groups.
      let cursor = 0;
      const optionalRegex = /[（(]([^）)]*)[）)]/g;
      let match;
      while ((match = optionalRegex.exec(literal))) {
        regexSource += escapeRegex(literal.slice(cursor, match.index));
        const content = normalize(match[1]);
        const kanaOnly = /^[\u3040-\u309f\u30a0-\u30ffー]+$/u.test(content);
        if (kanaOnly && content.length <= 3) regexSource += `(?:${escapeRegex(content)})?`;
        // Long kana-only parentheticals are pronunciation notes; ignore them.
        else if (!kanaOnly) regexSource += escapeRegex(content);
        cursor = match.index + match[0].length;
      }
      regexSource += escapeRegex(literal.slice(cursor).replace(/[（(][^）)]*[）)]/g, ""));
    }

    // Japanese verb compounds in a card's canonical label may occur conjugated
    // in its examples. Cover the common forms without weakening other patterns.
    if (source.endsWith("抜く")) regexSource = regexSource.replace(/抜く$/, "抜(?:く|き|か|け|こ|いた|いて|かない|けない|ける|きます|きたい)");
    if (source.endsWith("得る")) regexSource = regexSource.replace(/得る$/, "得(?:る|た|て|ない|られる|られた|られない)");
    if (source.endsWith("かねる")) regexSource = regexSource.replace(/かねる$/, "かね(?:る|ます|た|ない|ません)");
    if (source.endsWith("抜きで")) regexSource = regexSource.replace(/抜きで$/, "抜き(?:で|にして|にしては)");
    if (source.endsWith("にすぎない")) regexSource = regexSource.replace(/にすぎない$/, "にすぎ(?:ない|ません|ず|なかった)");
    if (source.endsWith("をめぐって")) regexSource = regexSource.replace(/をめぐって$/, "をめぐ(?:って|り|る)");
    if (source.endsWith("にしたがって")) regexSource = regexSource.replace(/にしたがって$/, "にしたが(?:って|い)");
    if (source.endsWith("に伴って")) regexSource = regexSource.replace(/に伴って$/, "に伴(?:って|い|う)");
    if (source.endsWith("に応じて")) regexSource = regexSource.replace(/に応じて$/, "に応じ(?:て|た|)");
    if (source.endsWith("に沿って")) regexSource = regexSource.replace(/に沿って$/, "に沿(?:って|い|った)");
    if (source.endsWith("に基づいて")) regexSource = regexSource.replace(/に基づいて$/, "に基づ(?:いて|き|く)");
    if (source.endsWith("を踏まえて")) regexSource = regexSource.replace(/を踏まえて$/, "を踏まえ(?:て|た|)");
    if (source.endsWith("に先立って")) regexSource = regexSource.replace(/に先立って$/, "に先立(?:って|ち|つ)");
    if (source.endsWith("にこたえて")) regexSource = regexSource.replace(/にこたえて$/, "にこたえ(?:て||る)");
    if (source.endsWith("に際して")) regexSource = regexSource.replace(/に際して$/, "に際し(?:て|)");
    if (source.endsWith("にあたって")) regexSource = regexSource.replace(/にあたって$/, "にあた(?:って|り)");
    if (source.endsWith("を除いて")) regexSource = regexSource.replace(/を除いて$/, "を除(?:いて|き|く)");
    if (source.endsWith("に反して")) regexSource = regexSource.replace(/に反して$/, "に反(?:して|し|する)");
    if (source.endsWith("に代わって")) regexSource = regexSource.replace(/に代わって$/, "に代わ(?:って|り)");
    if (source.endsWith("をきっかけに")) regexSource = regexSource.replace(/をきっかけに$/, "をきっかけ(?:に|として)");
    if (source.endsWith("を皮切りに")) regexSource = regexSource.replace(/を皮切りに$/, "を皮切り(?:に|として)");
    if (source.endsWith("ばかりだ")) regexSource = regexSource.replace(/ばかりだ$/, "ばかり(?:だ|で|だった)");
    if (source.endsWith("たまらない")) regexSource = regexSource.replace(/たまらない$/, "たまら(?:ない|なく|ず|なかった)");
    if (source.endsWith("ざるを得ない")) regexSource = regexSource.replace(/ざるを得ない$/, "ざるを得な(?:い|かった|く|くなった)");
    if (source.endsWith("ないではいられない")) regexSource = regexSource.replace(/ないではいられない$/, "ないではいられな(?:い|かった)");
    if (source.endsWith("ずにはいられない")) regexSource = regexSource.replace(/ずにはいられない$/, "ずにはいられな(?:い|かった|く|くなった)");
    if (source.endsWith("にすぎない")) regexSource = regexSource.replace(/にすぎない$/, "にすぎ(?:ない|ません|なかった|ず)");
    if (source.endsWith("にかかわらず")) regexSource = regexSource.replace(/にかかわらず$/, "に(?:も)?かかわらず");
    if (source.endsWith("から見ると")) regexSource = regexSource.replace(/から見ると$/, "から見(?:ると|た|て|れば|ます|ました)");
    if (source.endsWith("から見れば")) regexSource = regexSource.replace(/から見れば$/, "から見(?:れば|た|ると|て)");
    if (source.endsWith("から見て")) regexSource = regexSource.replace(/から見て$/, "から見(?:て|た|ると|れば)");
    if (source.endsWith("に対して")) regexSource = regexSource.replace(/に対して$/, "に対(?:して|し|する|すること|する意識)");
    if (source.endsWith("だけのことはある")) regexSource = regexSource.replace(/だけのことはある$/, "だけのことは(?:ある|あって|あった|あり)");
    if (source.endsWith("どころではない")) regexSource = regexSource.replace(/どころではない$/, "どころではな(?:い|かった|く)");
    if (source.endsWith("ことはない")) regexSource = regexSource.replace(/ことはない$/, "こと(?:は|も|など(?:全く|まったく)?)な(?:い|かった)");
    if (source.endsWith("切る")) regexSource = regexSource.replace(/切る$/, "切(?:る|った|って|らない|れない|れる|れた|れず|ります|りました)");
    if (source.endsWith("切れる")) regexSource = regexSource.replace(/切れる$/, "切(?:れる|れた|れない|れず|れます)");
    if (source.endsWith("切れない")) regexSource = regexSource.replace(/切れない$/, "切れな(?:い|かった)");
    if (source.endsWith("かける")) regexSource = regexSource.replace(/かける$/, "かけ(?:る|た|て|ている|ていた|てしまう|てしまった|ます)");
    if (source.endsWith("かけだ")) regexSource = regexSource.replace(/かけだ$/, "かけ(?:だ|だった)");
    if (source.endsWith("かけの")) regexSource = regexSource.replace(/かけの$/, "かけの");
    if (source.endsWith("にしても")) regexSource = regexSource.replace(/にしても$/, "にして(?:も|みれば|みても)");
    if (source.endsWith("にすれば")) regexSource = regexSource.replace(/にすれば$/, "にす(?:れば|ると)");
    if (source.endsWith("にしたら")) regexSource = regexSource.replace(/にしたら$/, "にしたら");
    if (source.endsWith("をもって")) regexSource = regexSource.replace(/をもって$/, "をも(?:って|ちまして)");

    if (!regexSource) return null;
    try {
      return new RegExp(regexSource, "gu");
    } catch {
      return null;
    }
  }

  function extractJapaneseFormationPatterns(formation) {
    const source = String(formation ?? "").normalize("NFKC");
    const stop = new Set([
      "普通形", "辞書形", "た形", "ない形", "ます形", "意向形", "可能形", "受身形", "使役形",
      "名詞", "動詞", "形容詞", "い形容詞", "な形容詞", "ない", "ます", "です", "た", "て", "する", "なる", "こと", "もの",
    ]);
    return [...new Set((source.match(/[\u3040-\u30ff\u3400-\u9fff〜～]{2,}/gu) || [])
      .map((part) => part.replace(/^[〜～]+|[〜～]+$/g, ""))
      .filter((part) => part.length >= 2 && !stop.has(part) && !/^(?:V|N|A|する|なる)$/i.test(part)))];
  }

  function buildRegexes(grammar, formation) {
    const grammarValues = Array.isArray(grammar) ? grammar : [grammar];
    const formationValues = Array.isArray(formation) ? formation : [formation];
    const allValues = [
      ...grammarValues.filter(Boolean),
      ...formationValues.flatMap((value) => extractJapaneseFormationPatterns(value)),
    ];
    const expressions = [];
    for (const rawValue of allValues) {
      for (const alternative of splitTopLevelAlternatives(rawValue)) {
        for (const variant of expandOptionalAndReadings(alternative)) {
          const normalizedVariant = normalize(variant).replace(/[「」『』【】［］〈〉《》、。，．,!?！？:：]/g, "");
          const regex = makePatternRegex(normalizedVariant);
          if (regex) expressions.push(regex);
          let kanaVariant = normalizedVariant;
          for (const [pattern, replacement] of KANA_MAP) kanaVariant = kanaVariant.replace(pattern, replacement);
          if (kanaVariant !== normalizedVariant) {
            const kanaRegex = makePatternRegex(kanaVariant);
            if (kanaRegex) expressions.push(kanaRegex);
          }
        }
      }
    }
    return expressions;
  }

  function findGrammarMatchRange(text, grammar, formation) {
    const source = String(text ?? "").normalize("NFKC");
    if (!source) return null;
    const regexes = buildRegexes(grammar, formation);
    const matches = [];
    for (const regex of regexes) {
      regex.lastIndex = 0;
      const match = regex.exec(source);
      if (match && match[0]) matches.push({ start: match.index, end: match.index + match[0].length, text: match[0] });
    }
    if (!matches.length) return null;
    matches.sort((a, b) => (b.text.length - a.text.length) || (a.start - b.start));
    return matches[0];
  }

  function matchesGrammarPattern(text, grammar, formation) {
    return Boolean(findGrammarMatchRange(text, grammar, formation));
  }

  function findGrammarCompletionSlot(chunks, grammar, formation) {
    if (!Array.isArray(chunks) || !chunks.length) return -1;
    let assembled = "";
    for (let index = 0; index < chunks.length; index += 1) {
      assembled += String(chunks[index] ?? "").normalize("NFKC");
      if (matchesGrammarPattern(assembled, grammar, formation)) return index;
    }
    return -1;
  }

  root.N2GrammarMatcher = {
    normalize,
    splitTopLevelAlternatives,
    extractJapaneseFormationPatterns,
    findGrammarMatchRange,
    matchesGrammarPattern,
    findGrammarCompletionSlot,
  };
})(typeof window !== "undefined" ? window : globalThis);
