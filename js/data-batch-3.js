(function () {
  "use strict";

  if (!window.N2Data || typeof window.N2Data.registerBatch !== "function") {
    console.error("[N2Data] Cần nạp js/data-139.js trước js/data-batch-3.js");
    return;
  }

  function toPlain(tagged) {
    return String(tagged || "").replace(/\[([^\]]+)\]/g, "");
  }

  function toRuby(tagged) {
    return String(tagged || "").replace(
      /([一-龯々ヶ〆]+)\[([^\]]+)\]/g,
      "<ruby>$1<rt>$2</rt></ruby>",
    );
  }

  window.N2Data.hydrate = function (raw) {
    const catMeta = window.N2Data.categories[raw.category] || {
      label: "Ngữ pháp N2",
    };
    const examples = (raw.examples || []).map((e) => ({
      context: e.c || e.context || "Thực tế",
      jp: toPlain(e.j || e.jp),
      rubyHtml: e.rubyHtml || toRuby(e.j || e.jp),
      vi: e.v || e.vi,
    }));
    const dlgA = raw.dialogue?.a || raw.dialogue?.speakerA || {};
    const dlgB = raw.dialogue?.b || raw.dialogue?.speakerB || {};
    const firstEx = examples[0] || { jp: raw.g, vi: raw.m, context: "Thực tế" };

    const mergedSpec = Object.assign(
      {
        actor: "Nhân vật",
        causeShort: firstEx.context,
        effectShort: raw.m,
        acts: [
          { title: `Bối cảnh (${firstEx.context})`, caption: firstEx.vi },
          { title: `Cấu trúc ${raw.g}`, caption: raw.fm },
          { title: "Ý nghĩa & Cách dùng", caption: raw.nu },
        ],
      },
      raw.spec || {},
    );

    return {
      id: `grammar_${String(raw.n).padStart(3, "0")}`,
      number: raw.n,
      grammar: raw.g,
      kana: raw.k,
      meaning: raw.m,
      category: raw.category,
      categoryLabel: catMeta.label,
      formality: raw.f || "Trung tính · Hội thoại & Văn viết",
      formation: raw.fm,
      memoryCore: raw.mc,
      memoryTip: raw.mt,
      nuance: raw.nu,
      commonMistake: raw.cm,
      anim: raw.anim || `Minh họa ví dụ: ${raw.g}`,
      situation: raw.sit || firstEx.vi,
      example: firstEx.jp,
      animSpec: mergedSpec,
      examples,
      dialogue: {
        speakerA: {
          jp: toPlain(dlgA.j || dlgA.jp),
          rubyHtml: dlgA.rubyHtml || toRuby(dlgA.j || dlgA.jp),
          vi: dlgA.v || dlgA.vi,
        },
        speakerB: {
          jp: toPlain(dlgB.j || dlgB.jp),
          rubyHtml: dlgB.rubyHtml || toRuby(dlgB.j || dlgB.jp),
          vi: dlgB.v || dlgB.vi,
        },
      },
      comparisons: (raw.comp || []).map((c) => ({
        grammar: c[0],
        meaning: c[1],
        nuance: c[2],
      })),
    };
  };

  const batch3Raw = [
    {
      n: 46,
      g: "〜かねる",
      k: "かねる",
      m: "Khó lòng mà / Không thể... (từ chối lịch sự vì khó xử)",
      category: "emotion",
      f: "Trang trọng · Kinh doanh & Dịch vụ",
      fm: "Vます (bỏ ます) + かねる",
      mc: "Muốn đáp ứng nhưng vì quy định hoặc hoàn cảnh khó xử nên đành từ chối khéo.",
      mt: "Trái nghĩa với 〜かねない. Hay gặp: わかりかねます, いたしかねます.",
      nu: "Diễn tả người nói thấy khó khăn về mặt tâm lý, đạo đức hoặc quy định nên không thể thực hiện hành động.",
      cm: "Không dùng để chỉ năng lực thể chất (không nói 'không biết bơi' là 泳ぎかねる).",
      spec: {
        actor: "Nhân viên",
        effectShort: "Từ chối lịch sự",
        acts: [
          {
            title: "Nhận yêu cầu",
            caption: "Khách hàng hỏi thông tin bảo mật.",
          },
          {
            title: "Cân nhắc quy định",
            caption: "Khó lòng đáp ứng (～かねる).",
          },
          { title: "Từ chối khéo léo", caption: "Xin phép không thể trả lời." },
        ],
      },
      examples: [
        {
          c: "Dịch vụ",
          j: "申[もう]し訳[わけ]ございませんが、その件[けん]についてはお答[こた]えしかねます。",
          v: "Thành thật xin lỗi quý khách, về vấn đề đó chúng tôi khó lòng trả lời được ạ.",
        },
        {
          c: "Công sở",
          j: "個人[こじん]の判断[はんだん]だけでは決定[けってい]しかねますので、上司[じょうし]と相談[そうだん]いたします。",
          v: "Vì chỉ dựa vào phán đoán cá nhân thì khó lòng quyết định được nên tôi sẽ bàn với cấp trên.",
        },
        {
          c: "Thảo luận",
          j: "彼[かれ]の意見[いけん]にはどうしても賛成[さんせい]しかねる点[てん]が多[おお]い。",
          v: "Trong ý kiến của anh ấy có nhiều điểm tôi khó lòng tán thành được.",
        },
      ],
      dialogue: {
        a: {
          j: "この商品[しょうひん]の割引[わりびき]はできますか？",
          v: "Sản phẩm này có giảm giá được không ạ?",
        },
        b: {
          j: "恐[おそ]れ入[い]りますが、セール品[ひん]のためこれ以上[いじょう]の値下[ねさ]げはいたしかねます。",
          v: "Xin thứ lỗi, vì là hàng giảm giá nên chúng tôi không thể giảm thêm được nữa ạ.",
        },
      },
      comp: [
        [
          "〜かねる",
          "Khó lòng / Không thể",
          "Từ chối lịch sự vì lý do tâm lý hoặc quy định.",
        ],
        [
          "〜かねない",
          "Có nguy cơ dẫn tới...",
          "Lo ngại hành động bất cẩn gây hậu quả xấu.",
        ],
      ],
    },
    {
      n: 47,
      g: "〜ざるを得ない（ざるをえない）",
      k: "ざるをえない",
      m: "Đành phải / Buộc phải làm... (dù trong lòng không muốn)",
      category: "emotion",
      f: "Trang trọng · Văn viết & Phát biểu",
      fm: "Vない (bỏ ない) + ざるを得ない （※する → せざるを得ない）",
      mc: "Bản thân không hề muốn làm A nhưng hoàn cảnh ép buộc nên đành phải làm.",
      mt: "Chú ý bất quy tắc: する → せざるを得ない.",
      nu: "Diễn tả sự lựa chọn bất đắc dĩ: dù không mong muốn nhưng vì tình thế bắt buộc nên không còn cách nào khác.",
      cm: "Không dùng cho việc vặt hằng ngày; động từ する phải đổi thành せざるを得ない.",
      spec: {
        actor: "Người quyết định",
        effectShort: "Chấp nhận bất đắc dĩ",
        acts: [
          {
            title: "Không mong muốn",
            caption: "Trong lòng muốn tiếp tục kế hoạch.",
          },
          {
            title: "Hoàn cảnh ép buộc",
            caption: "Không còn lựa chọn khác (～ざるを得ない).",
          },
          {
            title: "Đành phải thực hiện",
            caption: "Buộc phải quyết định hủy bỏ.",
          },
        ],
      },
      examples: [
        {
          c: "Sự kiện",
          j: "台風[たいふう]が接近[せっきん]しているため、イベントは中止[ちゅうし]せざるを得[え]ない。",
          v: "Do bão đang áp sát nên sự kiện đành phải hủy bỏ.",
        },
        {
          c: "Công sở",
          j: "証拠[しょうこ]がそろっている以上[いじょう]、彼[かれ]のミスを認[みと]めざるを得[え]なかった。",
          v: "Một khi chứng cứ đã đầy đủ thì tôi đành phải thừa nhận sai sót của anh ấy.",
        },
        {
          c: "Kinh doanh",
          j: "原材料[げんざいりょう]の高騰[こうとう]により、商品[しょうひん]を値上[ねあ]げせざるを得[え]なくなった。",
          v: "Do giá nguyên liệu tăng vọt nên công ty buộc phải tăng giá sản phẩm.",
        },
      ],
      dialogue: {
        a: {
          j: "来月[らいげつ]の旅行[りょこう]、キャンセルするんですか？",
          v: "Chuyến du lịch tháng tới bạn hủy thật à?",
        },
        b: {
          j: "ええ、急[きゅう]な出張[しゅっちょう]が入[はい]ってしまったので、諦[あきら]めざるを得[え]ません。",
          v: "Ừ, có chuyến công tác đột xuất nên mình đành phải từ bỏ thôi.",
        },
      },
      comp: [
        [
          "〜ざるを得ない",
          "Đành phải / Buộc phải",
          "Trang trọng, nhấn mạnh sự bất đắc dĩ trái ý muốn.",
        ],
        [
          "〜なければならない",
          "Phải...",
          "Nghĩa vụ thông thường trong đời sống.",
        ],
      ],
    },
    {
      n: 48,
      g: "〜ないではいられない",
      k: "ないではいられない",
      m: "Không thể nhịn được / Không thể không làm... (thôi thúc tự nhiên)",
      category: "emotion",
      fm: "Vない (bỏ ない) + ないではいられない （※する → しないではいられない）",
      mc: "Cảm xúc hoặc phản xạ tự nhiên mạnh đến mức không thể kìm lại được.",
      mt: "Giống nghĩa với 〜ずにはいられない. Hay đi với 笑う, 泣く, 心配する.",
      nu: "Diễn tả hành động bộc phát tự nhiên do cảm xúc trào dâng hoặc lương tâm thúc giục.",
      cm: "Không dùng cho hành động mang tính nghĩa vụ pháp lý hay quy định công ty.",
      spec: {
        actor: "Người xem",
        effectShort: "Bộc phát không kìm được",
        acts: [
          { title: "Nhận kích thích", caption: "Xem cảnh phim hài hước." },
          {
            title: "Không thể kìm nén",
            caption: "Cảm xúc tự nhiên trào lên (～ないではいられない).",
          },
          {
            title: "Hành động bộc phát",
            caption: "Bật cười thành tiếng không nhịn nổi.",
          },
        ],
      },
      examples: [
        {
          c: "Giải trí",
          j: "あのコメディ映画[えいが]はあまりに面白[おもしろ]くて、笑[わら]わないではいられなかった。",
          v: "Bộ phim hài đó buồn cười quá mức nên tôi không thể nhịn cười nổi.",
        },
        {
          c: "Tin tức",
          j: "被災地[ひさいち]の映像[えいぞう]を見[み]て、誰[だれ]もが同情[どうじょう]しないではいられなかった。",
          v: "Xem hình ảnh vùng thiên tai, ai nấy đều không khỏi thương cảm.",
        },
        {
          c: "Gia đình",
          j: "夜遅[よるおそ]くまで子供[こども]が帰[かえ]らないと、親[おや]としては心配[しんぱい]しないではいられない。",
          v: "Con cái tối muộn chưa về thì làm cha mẹ không thể nào không lo lắng.",
        },
      ],
      dialogue: {
        a: {
          j: "昨日[きのう]の送別会[そうべつかい]、感動的[かんどうてき]でしたね。",
          v: "Tiệc chia tay hôm qua cảm động thật đấy nhỉ.",
        },
        b: {
          j: "ええ、部長[ぶちょう]の挨拶[あいさつ]を聞[き]いて、みんな涙[なみだ]を流[なが]さないではいられませんでした。",
          v: "Vâng, nghe lời phát biểu của trưởng phòng xong ai cũng không kìm được nước mắt.",
        },
      },
      comp: [
        [
          "〜ないではいられない",
          "Không thể không / Không nhịn được",
          "Thôi thúc cảm xúc tự nhiên bộc phát.",
        ],
        [
          "〜ざるを得ない",
          "Đành phải / Buộc phải",
          "Hoàn cảnh bên ngoài ép buộc dù không muốn.",
        ],
      ],
    },
    {
      n: 49,
      g: "〜てならない",
      k: "てならない",
      m: "Vô cùng / Hết sức... (cảm xúc tự nhiên sâu lắng dâng lên)",
      category: "emotion",
      f: "Trang trọng · Văn viết & Tâm sự",
      fm: "Vて / Aい(くて) / Aな(で) + ならない",
      mc: "Cảm xúc sâu sắc tự nhiên trỗi dậy trong lòng người nói một cách mãnh liệt.",
      mt: "Hay đi với: 残念でならない (vô cùng đáng tiếc), 感謝してならない, 気になってならない.",
      nu: "Trang trọng và giàu chất văn viết hơn 〜てたまらない; thường diễn tả nỗi buồn, tiếc nuối, lo âu hoặc lòng biết ơn sâu sắc.",
      cm: "Không dùng cho ham muốn hành động như 食べたい (không nói 食べたくてならない — phải dùng 食べたくてたまらない).",
      spec: {
        actor: "Người nói",
        effectShort: "Cảm xúc sâu lắng dâng trào",
        acts: [
          {
            title: "Sự việc chạm tâm lý",
            caption: "Nhận tin người bạn cũ chuyển đi xa.",
          },
          {
            title: "Cảm xúc trỗi dậy",
            caption: "Nỗi buồn và tiếc nuối lớn dần (～てならない).",
          },
          { title: "Tình cảm sâu sắc", caption: "Cảm thấy vô cùng lưu luyến." },
        ],
      },
      examples: [
        {
          c: "Cảm xúc",
          j: "長年[ながねん]続[つづ]いた老舗[しにせ]の閉店[へいてん]を知[し]り、残念[ざんねん]でならない。",
          v: "Hay tin cửa hàng lâu đời đóng cửa, tôi cảm thấy vô cùng đáng tiếc.",
        },
        {
          c: "Gia đình",
          j: "一人暮[ひとりぐ]らしを始[はじ]めた娘[むすめ]のことが心配[しんぱい]でならない。",
          v: "Tôi vô cùng lo lắng cho cô con gái mới bắt đầu sống tự lập một mình.",
        },
        {
          c: "Xã hội",
          j: "環境問題[かんきょうもんだい]の悪化[あっか]が将来[しょうらい]の世代[せだい]に与[あた]える影響[えいきょう]が気[き]になってならない。",
          v: "Tôi hết sức bận tâm về ảnh hưởng của sự suy thoái môi trường đối với thế hệ tương lai.",
        },
      ],
      dialogue: {
        a: {
          j: "来月[らいげつ]から海外[かいがい]へ転勤[てんきん]されるそうですね。",
          v: "Nghe nói tháng sau anh chuyển công tác ra nước ngoài ạ.",
        },
        b: {
          j: "ええ、皆[みな]さんと離[はな]れるのは寂[さび]しくてなりませんが、頑張[がんば]ってきます。",
          v: "Vâng, phải xa mọi người tôi thấy buồn vô cùng, nhưng tôi sẽ cố gắng hết mình.",
        },
      },
      comp: [
        [
          "〜てならない",
          "Vô cùng / Hết sức",
          "Trang trọng, cảm xúc tự nhiên sâu lắng (tiếc nuối, lo âu).",
        ],
        [
          "〜てたまらない",
          "Không chịu nổi / Vô cùng",
          "Khẩu ngữ, dùng được cả cảm giác thể chất (đau, buồn ngủ, thèm ăn).",
        ],
      ],
    },
    {
      n: 50,
      g: "〜に決まっている（にきまっている）",
      k: "にきまっている",
      m: "Chắc chắn là / Nhất định là... (khẳng định chủ quan mạnh mẽ)",
      category: "probability",
      fm: "V (thể thông thường) / Aい / Aな / N + に決まっている",
      mc: "Tin chắc mười mươi theo suy nghĩ chủ quan của bản thân người nói.",
      mt: "Aな và N đi trực tiếp với に決まっている (không thêm だ).",
      nu: "Thể hiện niềm tin chắc chắn mang tính chủ quan, cảm tính mạnh hơn 〜に違いない.",
      cm: "Ít dùng trong báo cáo khoa học trang trọng; thường dùng trong hội thoại hằng ngày.",
      spec: {
        actor: "Người phán đoán",
        effectShort: "Tin chắc 100% theo cảm tính",
        acts: [
          {
            title: "Tình huống rõ ràng",
            caption: "Anh ấy là người yêu thích bóng đá cuồng nhiệt.",
          },
          {
            title: "Khẳng định chủ quan",
            caption: "Tin chắc kết quả (～に決まっている).",
          },
          {
            title: "Kết luận chắc nịch",
            caption: "Nhất định tối nay anh ấy sẽ xem trận chung kết.",
          },
        ],
      },
      examples: [
        {
          c: "Bạn bè",
          j: "サッカーが大好[だいす]きな彼[かれ]のことだから、今夜[こんや]の試合[しあい]も見[み]るに決[き]まっている。",
          v: "Vì là anh ấy vốn mê bóng đá nên chắc chắn tối nay cũng sẽ xem trận đấu.",
        },
        {
          c: "Học tập",
          j: "全[まった]く勉強[べんきょう]しないで試験[しけん]を受[う]けたら、落ちるに決[き]まっている。",
          v: "Không học hành gì mà đi thi thì chắc chắn là trượt rồi.",
        },
        {
          c: "Đời sống",
          j: "あんなに辛[から]い料理[りょうり]、子供[こども]が食[た]べられるわけがない。嫌[いや]がるに決[き]まっている。",
          v: "Món cay thế kia trẻ con sao ăn nổi. Chắc chắn là chúng sẽ không thích rồi.",
        },
      ],
      dialogue: {
        a: {
          j: "プレゼントにこの時計[とけい]を選[えら]んだんだけど、喜[よろこ]んでくれるかな？",
          v: "Mình chọn chiếc đồng hồ này làm quà, không biết bạn ấy có thích không nhỉ?",
        },
        b: {
          j: "もちろん！ずっと欲[ほ]しがっていたデザインだから、喜[よろこ]ぶに決[き]まっているよ。",
          v: "Tất nhiên rồi! Đó là mẫu bạn ấy thích suốt bấy lâu nên chắc chắn sẽ vui lắm đấy.",
        },
      },
      comp: [
        [
          "〜に決まっている",
          "Chắc chắn là...",
          "Khẩu ngữ, phán đoán chủ quan đầy cảm xúc của người nói.",
        ],
        [
          "〜に違いない",
          "Chắc chắn là...",
          "Dựa trên căn cứ suy luận, dùng được cả văn nói và văn viết.",
        ],
      ],
    },
    {
      n: 51,
      g: "〜にすぎない",
      k: "にすぎない",
      m: "Chỉ là / Chẳng qua chỉ là... (đánh giá mức độ không đáng kể)",
      category: "limit",
      f: "Trang trọng · Văn viết & Khiêm tốn",
      fm: "V (thể thông thường) / Aい / Aな + (である) / N + にすぎない",
      mc: "Hạ thấp quy mô hoặc tầm quan trọng: 'Chỉ dừng ở mức nhỏ bé này thôi, không có gì lớn lao'.",
      mt: "Hay dùng để khiêm tốn hoặc bác bỏ sự phóng đại (単なる噂にすぎない — chỉ là tin đồn thôi).",
      nu: "Đánh giá một sự vật, sự việc chỉ dừng ở mức độ nhỏ, bình thường, không nên quá coi trọng hay lo lắng.",
      cm: "Danh từ đi trực tiếp với にすぎない (không thêm の hay だ).",
      spec: {
        resultBadge: "Chỉ ở mức nhỏ bé",
        acts: [
          {
            title: "Nhìn nhận bên ngoài",
            caption: "Tưởng là vấn đề hoặc thành tích rất lớn.",
          },
          {
            title: "Đánh giá thực chất",
            caption: "Thu nhỏ quy mô (～にすぎない).",
          },
          {
            title: "Kết luận khiêm tốn",
            caption: "Chẳng qua chỉ là một phần rất nhỏ.",
          },
        ],
      },
      examples: [
        {
          c: "Khiêm tốn",
          j: "私[わたし]はただ自分[じぶん]の仕事[しごと]をしたにすぎません。",
          v: "Tôi chẳng qua chỉ làm đúng công việc của mình mà thôi.",
        },
        {
          c: "Tin tức",
          j: "その話[はなし]はまだ噂[うわさ]の段階[だんかい]にすぎず、事実[じじつ]かどうか確認[かくにん]されていない。",
          v: "Câu chuyện đó mới chỉ ở mức tin đồn, chưa được xác nhận có phải sự thật hay không.",
        },
        {
          c: "Học tập",
          j: "試験[しけん]に合格[ごうかく]したのは、まだスタートラインに立[た]ったにすぎない。",
          v: "Việc đỗ kỳ thi mới chỉ là bước đứng ở vạch xuất phát mà thôi.",
        },
      ],
      dialogue: {
        a: {
          j: "今回のプロジェクト成功[せいこう]は、すべて佐藤[さとう]さんのおかげですね。",
          v: "Thành công của dự án lần này tất cả đều nhờ chị Sato đấy nhỉ.",
        },
        b: {
          j: "いいえ、私[わたし]は少しお手伝[てつだ]いしたにすぎません。チーム全員[ぜんいん]の力[ちから]です。",
          v: "Không đâu, tôi chẳng qua chỉ giúp một chút thôi. Là công sức của cả nhóm đấy ạ.",
        },
      },
      comp: [
        [
          "〜にすぎない",
          "Chỉ là / Chẳng qua chỉ là",
          "Nhấn mạnh mức độ nhỏ bé, không đáng kể.",
        ],
        [
          "〜にほかならない",
          "Chính là / Không gì khác ngoài",
          "Khẳng định nguyên nhân/bản chất duy nhất (nghĩa hoàn toàn khác).",
        ],
      ],
    },
    {
      n: 52,
      g: "〜にほかならない",
      k: "にほかならない",
      m: "Chính là / Không gì khác ngoài... (khẳng định bản chất duy nhất)",
      category: "basis",
      f: "Rất trang trọng · Văn viết, Nghị luận & Phát biểu",
      fm: "N + にほかならない （※hoặc ～からにほかならない）",
      mc: "Loại bỏ mọi lý do khác để khẳng định chắc nịch: 'Chính xác là cái này!'",
      mt: "ほか (khác) + ならない (không trở thành) = không phải cái gì khác mà chính là A.",
      nu: "Dùng trong văn nghị luận hoặc phát biểu trang trọng để nhấn mạnh nguyên nhân cốt lõi hoặc bản chất duy nhất của một sự việc.",
      cm: "Không dùng trong hội thoại đời thường suồng sã; đi với danh từ hoặc dạng 〜からにほかならない.",
      spec: {
        actor: "Người phân tích",
        effectShort: "Khẳng định bản chất duy nhất",
        acts: [
          {
            title: "Nhìn nhận thành quả",
            caption: "Đội tuyển giành chiến thắng vang dội.",
          },
          {
            title: "Loại trừ yếu tố phụ",
            caption: "Không phải do may mắn (～にほかならない).",
          },
          {
            title: "Chốt nguyên nhân cốt lõi",
            caption: "Chính là kết quả của sự nỗ lực hằng ngày.",
          },
        ],
      },
      examples: [
        {
          c: "Nghị luận",
          j: "彼[かれ]の成功[せいこう]は、毎日[まいにち]のたゆまぬ努力[どりょく]の結果[けっか]にほかならない。",
          v: "Thành công của anh ấy chính là kết quả của sự nỗ lực không ngừng nghỉ mỗi ngày.",
        },
        {
          c: "Công sở",
          j: "私[わたし]たちが厳[きび]しく指導[しどう]するのは、皆[みな]さんに成長[せいちょう]してほしいからにほかならない。",
          v: "Việc chúng tôi hướng dẫn nghiêm khắc không gì khác ngoài mong muốn các bạn trưởng thành.",
        },
        {
          c: "Xã hội",
          j: "環境破壊[かんきょうはかい]が進[すす]んでいるのは、人間[にんげん]の便利[べんり]さへの追求[ついきゅう]によるものにほかならない。",
          v: "Tình trạng hủy hoại môi trường gia tăng chính là do sự theo đuổi tiện nghi của con người.",
        },
      ],
      dialogue: {
        a: {
          j: "この店[みせ]が長年愛[ながねんあい]され続[つづ]けている理由[りゆう]は何[なん]でしょうか？",
          v: "Lý do cửa hàng này được yêu mến suốt nhiều năm là gì vậy ạ?",
        },
        b: {
          j: "お客様[きゃくさま]一人一人[ひとりひとり]を大切[たいせつ]にする店主[てんしゅ]の姿勢[しせい]にほかなりません。",
          v: "Chính là thái độ trân trọng từng vị khách một của người chủ quán đấy ạ.",
        },
      },
      comp: [
        [
          "〜にほかならない",
          "Chính là / Không gì khác ngoài",
          "Khẳng định nguyên nhân hoặc bản chất cốt lõi nhất.",
        ],
        [
          "〜にすぎない",
          "Chẳng qua chỉ là",
          "Đánh giá thấp mức độ, coi là chuyện nhỏ.",
        ],
      ],
    },
    {
      n: 53,
      g: "〜からいうと／〜からいえば",
      k: "からいうと／からいえば",
      m: "Xét từ góc độ / Nếu nói theo quan điểm... thì...",
      category: "basis",
      fm: "N + からいうと / からいえば / からいって",
      mc: "Đứng ở vị trí hoặc tiêu chuẩn A để đưa ra nhận xét đánh giá.",
      mt: "Hay đi với: 実力からいえば (xét về thực lực), 立場からいうと (xét từ lập trường).",
      nu: "Nêu rõ tiêu chuẩn, lập trường hoặc khía cạnh làm cơ sở để đánh giá sự việc ở vế sau.",
      cm: "Chỉ kết hợp trực tiếp với danh từ (N + からいうと).",
      spec: {
        actor: "Người đánh giá",
        effectShort: "Nhận xét từ góc độ A",
        acts: [
          {
            title: "Chọn góc nhìn A",
            caption: "Xét từ khía cạnh thực lực (実力).",
          },
          {
            title: "Đặt làm tiêu chuẩn",
            caption: "Đánh giá dựa trên A (～からいうと).",
          },
          {
            title: "Đưa ra nhận định",
            caption: "Anh ấy hoàn toàn đủ khả năng đỗ N1.",
          },
        ],
      },
      examples: [
        {
          c: "Học tập",
          j: "彼[かれ]の実力[じつりょく]からいうと、N2どころかN1にも十分合格[じゅうぶんごうかく]できるはずだ。",
          v: "Xét về thực lực của anh ấy thì đừng nói N2, ngay cả N1 cũng hoàn toàn có thể đỗ.",
        },
        {
          c: "Kinh tế",
          j: "現在の収入[しゅうにゅう]からいえば、都心[としん]にマンションを買[か]うのはまだ難[むずか]しい。",
          v: "Nếu xét theo mức thu nhập hiện tại thì việc mua chung cư ở trung tâm thành phố vẫn còn khó.",
        },
        {
          c: "Công sở",
          j: "親[おや]の立場[たちば]からいうと、子供[こども]には安全[あんぜん]な道[みち]を選[えら]んでほしいと思[おも]う。",
          v: "Đứng từ lập trường của cha mẹ mà nói thì ai cũng muốn con chọn con đường an toàn.",
        },
      ],
      dialogue: {
        a: {
          j: "この計画[けいかく]、来月[らいげつ]までに完成[かんせい]させられますか？",
          v: "Kế hoạch này có hoàn thành kịp trước tháng sau không anh?",
        },
        b: {
          j: "今[いま]の人員[じんいん]と予算[よさん]からいうと、スケジュールを少[すこ]し延[の]ばす必要[ひつよう]があります。",
          v: "Xét từ nhân lực và ngân sách hiện tại thì cần phải kéo dài lịch trình thêm một chút.",
        },
      },
      comp: [
        [
          "〜からいうと",
          "Xét từ góc độ / Lập trường",
          "Đánh giá dựa trên tiêu chuẩn, lập trường hoặc điều kiện.",
        ],
        [
          "〜からすると",
          "Căn cứ vào dấu hiệu / Xét từ",
          "Suy đoán dựa trên manh mối quan sát được.",
        ],
      ],
    },
    {
      n: 54,
      g: "〜からすると／〜からすれば",
      k: "からすると／からすれば",
      m: "Căn cứ vào (dấu hiệu) / Xét từ vị trí của... thì...",
      category: "basis",
      fm: "N + からすると / からすれば / からして",
      mc: "Nhìn manh mối nhỏ A để suy đoán toàn bộ sự việc B (hoặc đứng từ vị trí người khác).",
      mt: "Khi nhấn mạnh 'ngay từ cái nhỏ nhất đã thấy rõ' thì dùng 〜からして.",
      nu: "1) Suy đoán sự việc dựa trên bằng chứng, dấu hiệu quan sát. 2) Đứng trên lập trường của một đối tượng nào đó để nêu cảm nhận.",
      cm: "Kết hợp trực tiếp với danh từ.",
      spec: {
        actor: "Người quan sát",
        effectShort: "Suy đoán từ manh mối A",
        acts: [
          {
            title: "Phát hiện dấu hiệu A",
            caption: "Thấy dấu chân và ánh đèn (足跡).",
          },
          {
            title: "Suy luận từ manh mối",
            caption: "Căn cứ vào dấu hiệu đó (～からすると).",
          },
          {
            title: "Đưa ra phán đoán",
            caption: "Chắc chắn có người vừa đi qua đây.",
          },
        ],
      },
      examples: [
        {
          c: "Suy luận",
          j: "この足跡[あしあと]の大きさからすると、犯人[はんにん]は大柄[おおがら]な男性[だんせい]だと思[おも]われる。",
          v: "Căn cứ vào kích thước dấu chân này thì thủ phạm có vẻ là một người đàn ông cao lớn.",
        },
        {
          c: "Quan điểm",
          j: "外国人[がいこくじん]の私[わたし]からすれば、日本[にほん]の電車[でんしゃ]の正確[せいかく]さは驚[おどろ]くばかりだ。",
          v: "Đứng từ góc nhìn của người nước ngoài như tôi thì độ chính xác giờ giấc của tàu điện Nhật thật đáng kinh ngạc.",
        },
        {
          c: "Đánh giá",
          j: "彼[かれ]の普段[ふだん]の態度[たいど]からすると、反省[はんせい]しているとはとても思[おも]えない。",
          v: "Xét từ thái độ thường ngày của anh ta thì khó có thể nghĩ là anh ta đang hối lỗi.",
        },
      ],
      dialogue: {
        a: {
          j: "空[そら]が急[きゅう]に暗[くら]くなってきましたね。",
          v: "Bầu trời bỗng dưng tối sầm lại rồi nhỉ.",
        },
        b: {
          j: "この風[かぜ]の冷[つめ]たさからすると、もうすぐ夕立[ゆうだち]が来[く]るかもしれませんね。",
          v: "Căn cứ vào độ lạnh của cơn gió này thì có lẽ sắp có mưa rào chiều rồi đấy.",
        },
      },
      comp: [
        [
          "〜からすると",
          "Căn cứ vào / Xét từ",
          "Suy đoán dựa trên dấu hiệu hoặc đứng từ vị trí người khác.",
        ],
        [
          "〜から見ると",
          "Nhìn từ góc độ",
          "Đánh giá khách quan từ một khía cạnh quan sát.",
        ],
      ],
    },
    {
      n: 55,
      g: "〜から見ると／〜から見れば",
      k: "からみると／からみれば",
      m: "Nhìn từ góc độ / Xét từ quan điểm... thì...",
      category: "basis",
      fm: "N + から見ると / から見れば / から見て",
      mc: "Đặt ống kính quan sát từ góc độ A để đánh giá tổng thể sự vật.",
      mt: "Hay đi với: 専門家から見ると (nhìn từ góc độ chuyên gia), データから見て (xét từ số liệu).",
      nu: "Đưa ra nhận xét, đánh giá khách quan khi xem xét sự vật từ một góc nhìn hoặc dữ liệu cụ thể.",
      cm: "Không dùng cho hành động nhìn bằng mắt vật lý (nhìn từ cửa sổ dùng 窓から見る).",
      spec: {
        actor: "Chuyên gia",
        effectShort: "Đánh giá từ dữ liệu A",
        acts: [
          {
            title: "Chọn lăng kính A",
            caption: "Nhìn từ số liệu thống kê (データ).",
          },
          {
            title: "Phân tích khách quan",
            caption: "Đánh giá từ góc nhìn này (～から見ると).",
          },
          {
            title: "Kết luận chuyên môn",
            caption: "Kinh tế đang có dấu hiệu phục hồi.",
          },
        ],
      },
      examples: [
        {
          c: "Kinh tế",
          j: "最新[さいしん]の統計[とうけい]データから見[み]ると、観光業[かんこうぎょう]は徐々[じょじょ]に回復[かいふく]している。",
          v: "Nhìn từ số liệu thống kê mới nhất, ngành du lịch đang dần phục hồi.",
        },
        {
          c: "Chuyên môn",
          j: "医師[いし]の目[め]から見[み]れば、彼[かれ]の生活習慣[せいかつしゅうかん]はかなり不健康[ふけんこう]だと言[い]える。",
          v: "Nhìn dưới con mắt của bác sĩ thì có thể nói thói quen sinh hoạt của anh ấy khá thiếu lành mạnh.",
        },
        {
          c: "Văn hóa",
          j: "海外[かいがい]から見[み]た日本[にほん]の魅力[みりょく]についてレポートをまとめた。",
          v: "Tôi đã tổng hợp báo cáo về sức hấp dẫn của Nhật Bản nhìn từ nước ngoài.",
        },
      ],
      dialogue: {
        a: {
          j: "このデザイン案[あん]、どう思[おも]いますか？",
          v: "Phương án thiết kế này anh thấy thế nào?",
        },
        b: {
          j: "消費者[しょうひしゃ]の視点[してん]から見[み]ると、文字[もじ]が少[すこ]し小[ちい]さくて読[よ]みにくいかもしれません。",
          v: "Nhìn từ góc độ người tiêu dùng thì chữ hơi nhỏ nên có lẽ hơi khó đọc.",
        },
      },
      comp: [
        [
          "〜から見ると",
          "Nhìn từ góc độ",
          "Đánh giá khách quan dựa trên góc nhìn hoặc dữ liệu.",
        ],
        [
          "〜からいうと",
          "Nói theo quan điểm / Tiêu chuẩn",
          "Đánh giá theo tiêu chuẩn, điều kiện hoặc lập trường.",
        ],
      ],
    },
    {
      n: 56,
      g: "〜にしては",
      k: "にしては",
      m: "So với mức (tiêu chuẩn thông thường của A) thì lại... (ngạc nhiên)",
      category: "concession",
      fm: "V (thể thông thường) / Aい / Aな / N + にしては",
      mc: "Lấy chuẩn mực thông thường của A làm mốc: thực tế B vượt xa hoặc khác hẳn chuẩn đó.",
      mt: "Khác với 〜わりに: 〜にしては chỉ đi với tiêu chuẩn khách quan rõ ràng (tuổi tác, quốc tịch, lần đầu).",
      nu: "Bày tỏ sự ngạc nhiên vì kết quả thực tế khác hẳn với mức độ mà người ta thường kỳ vọng ở đối tượng A.",
      cm: "Không dùng với tính từ chỉ mức độ biến đổi như 高いにしては (trường hợp này dùng 高いわりに).",
      spec: {
        actor: "Người quan sát",
        causeShort: "Chuẩn của A (lần đầu)",
        effectShort: "Vượt xa dự đoán!",
        acts: [
          {
            title: "Mốc tiêu chuẩn A",
            caption: "Mới học nấu ăn lần đầu (初めて作った).",
          },
          {
            title: "Đối chiếu thực tế",
            caption: "So với chuẩn đó thì... (～にしては).",
          },
          { title: "Ngạc nhiên vượt mức", caption: "Món ăn ngon đến bất ngờ!" },
        ],
      },
      examples: [
        {
          c: "Đời sống",
          j: "初[はじ]めて作[つく]ったにしては、このケーキはとても上手[じょうず]にできている。",
          v: "So với việc lần đầu tự làm thì chiếc bánh kem này làm khéo quá.",
        },
        {
          c: "Học tập",
          j: "彼[かれ]は日本[にほん]に来[き]て半年[はんとし]にしては、敬語[けいご]も自然[しぜん]に使[つか]いこなしている。",
          v: "So với người mới sang Nhật nửa năm thì anh ấy dùng kính ngữ cũng rất tự nhiên.",
        },
        {
          c: "Thể thao",
          j: "80歳[さい]にしては、祖父[そふ]は毎朝[まいあさ]ジョギングをするほど元気[げんき]だ。",
          v: "So với tuổi 80 thì ông tôi khỏe đến mức sáng nào cũng chạy bộ.",
        },
      ],
      dialogue: {
        a: {
          j: "鈴木[すずき]さん、ピアノを習[なら]い始[はじ]めてまだ3ヶ月[かげつ]なんだって。",
          v: "Nghe nói chị Suzuki mới bắt đầu học piano được có 3 tháng đấy.",
        },
        b: {
          j: "えっ、3ヶ月[かげつ]にしてはすごく滑[なめ]らかに弾[ひ]けますね！",
          v: "Hả, so với mới học 3 tháng thì chị ấy đánh mượt mà quá đi mất!",
        },
      },
      comp: [
        [
          "〜にしては",
          "So với mức (chuẩn A) thì...",
          "So sánh với tiêu chuẩn khách quan (tuổi, thời gian, nghề nghiệp).",
        ],
        [
          "〜わりに",
          "Tuy... nhưng (so với mức độ A)",
          "Dùng được rộng rãi hơn, kể cả với tính từ (安いわりに).",
        ],
      ],
    },
    {
      n: 57,
      g: "〜わりに（は）",
      k: "わりに（は）",
      m: "Tuy... nhưng / So với mức độ A thì lại... (trái với tương quan thông thường)",
      category: "concession",
      fm: "V (thể thông thường) / Aい / Aな + な / N + の + わりに（は）",
      mc: "Tỷ lệ nghịch giữa điều kiện A và kết quả B (giá rẻ mà ngon, ăn nhiều mà không béo).",
      mt: "Nhớ cách nối: Aな + な + わりに, N + の + わりに.",
      nu: "Diễn tả kết quả B không tương xứng với mức độ A ở vế trước, thường mang sắc thái khen ngợi hoặc ngạc nhiên.",
      cm: "Danh từ phải có の (tiền ít: お金のわりに), tính từ đuôi な phải có な (rảnh rỗi: 暇なわりに).",
      spec: {
        actor: "Khách hàng",
        causeShort: "Giá thành rẻ (A)",
        effectShort: "Chất lượng cao (B)",
        acts: [
          { title: "Điều kiện A", caption: "Mức giá khá rẻ (値段が安い)." },
          {
            title: "Đảo ngược tỷ lệ",
            caption: "So với mức giá đó thì... (～わりに).",
          },
          {
            title: "Kết quả bất ngờ B",
            caption: "Chất lượng vượt xa mong đợi.",
          },
        ],
      },
      examples: [
        {
          c: "Mua sắm",
          j: "このパソコンは値段[ねだん]が安[やす]いわりに、性能[せいのう]がとても良[よ]い。",
          v: "Chiếc máy tính này tuy giá rẻ nhưng hiệu năng rất tốt.",
        },
        {
          c: "Sức khỏe",
          j: "彼[かれ]はたくさん食[た]べるわりに、全然太[ぜんぜんふと]らない体質[たいしつ]だ。",
          v: "Anh ấy tuy ăn rất nhiều nhưng cơ địa lại chẳng hề béo lên.",
        },
        {
          c: "Học tập",
          j: "あまり勉強[べんきょう]しなかったわりには、テストの点数[てんすう]が良[よ]かった。",
          v: "Tuy không học hành nhiều lắm nhưng điểm bài kiểm tra lại khá cao.",
        },
      ],
      dialogue: {
        a: {
          j: "今日[きょう]は真冬[まふゆ]の割[わり]には暖[あたた]かいですね。",
          v: "Hôm nay so với giữa mùa đông thì ấm áp nhỉ.",
        },
        b: {
          j: "本当[ほんとう]ですね。コートがいらないくらい過[す]ごしやすいです。",
          v: "Đúng thật. Dễ chịu đến mức không cần mặc áo khoác dày luôn.",
        },
      },
      comp: [
        [
          "〜わりに",
          "Tuy... nhưng (tỷ lệ không tương xứng)",
          "Nối được với V, Aい, Aな+な, N+の.",
        ],
        [
          "〜にしては",
          "So với tiêu chuẩn A thì...",
          "Nhấn mạnh sự bất ngờ khi đối chiếu với chuẩn mực cụ thể.",
        ],
      ],
    },
    {
      n: 58,
      g: "〜くせに",
      k: "くせに",
      m: "Thế mà / Tuy... nhưng lại... (sắc thái trách móc, khinh thường, bực bội)",
      category: "concession",
      f: "Khẩu ngữ · Suồng sã (Tránh dùng với cấp trên)",
      fm: "V (thể thông thường) / Aい / Aな + な / N + の + くせに",
      mc: "Chê trách sự mâu thuẫn giữa bản chất/lời nói A và hành động đáng ghét B.",
      mt: "TUYỆT ĐỐI không dùng với người trên hoặc trong văn trang trọng vì mang hàm ý coi thường.",
      nu: "Phê phán, chỉ trích hoặc bực bội trước việc ai đó hành động trái ngược với năng lực, vị trí hay lời nói của chính họ.",
      cm: "Không dùng cho sự vật vô tri hay thời tiết (không nói 'Trời lạnh くせに').",
      spec: {
        actor: "Người phê phán",
        causeShort: "Không biết làm (A)",
        effectShort: "Lại hay chê bai (B)",
        acts: [
          {
            title: "Thực tế A",
            caption: "Bản thân cũng không tự làm được (できない).",
          },
          { title: "Thái độ trách móc", caption: "Thế mà lại... (～くせに)." },
          {
            title: "Hành động mâu thuẫn B",
            caption: "Lại hay phê bình người khác.",
          },
        ],
      },
      examples: [
        {
          c: "Giao tiếp",
          j: "自分[じぶん]では何[なに]もしないくせに、人[ひと]のやり方[かた]に文句[もんく]ばかり言[い]う。",
          v: "Bản thân chẳng làm gì cả thế mà cứ suốt ngày phàn nàn cách làm của người khác.",
        },
        {
          c: "Bạn bè",
          j: "知[し]っているくせに、知[し]らないふりをするのはよくないよ。",
          v: "Biết rõ rồi thế mà lại giả vờ không biết là không hay đâu nhé.",
        },
        {
          c: "Gia đình",
          j: "弟[おとうと]は子供[こども]のくせに、大人[おとな]みたいな口調[くちょう]で話[はな]す。",
          v: "Thằng em tôi còn trẻ con thế mà lại nói chuyện bằng giọng điệu như người lớn.",
        },
      ],
      dialogue: {
        a: {
          j: "山田[やまだ]くん、また遅刻[ちこく]してきたの？",
          v: "Cậu Yamada lại đến muộn nữa à?",
        },
        b: {
          j: "そうだよ。昨日[きのう]「明日[あした]は絶対[ぜったい]早[はや]く来[く]る」と言[い]っていたくせにね。",
          v: "Ừ đấy. Hôm qua rõ ràng bảo 'Ngày mai nhất định sẽ đến sớm' thế mà lại thế.",
        },
      },
      comp: [
        [
          "〜くせに",
          "Thế mà... (trách móc)",
          "Khẩu ngữ, mang sắc thái chê bai, bực bội đối với người.",
        ],
        [
          "〜のに",
          "Thế mà / Mặc dù",
          "Trung tính hơn, dùng được cho cả sự vật và thời tiết.",
        ],
      ],
    },
    {
      n: 59,
      g: "〜ものの",
      k: "ものの",
      m: "Tuy... nhưng... (công nhận A nhưng thực tế B vẫn chưa trọn vẹn)",
      category: "concession",
      f: "Trang trọng · Văn viết & Phát biểu",
      fm: "V (thể thông thường) / Aい / Aな + な・である / N + である + ものの",
      mc: "Bước A đã đạt được rồi, nhưng thực tế B vẫn còn vướng mắc hoặc chưa như ý.",
      mt: "Hay gặp: 買ったものの (tuy đã mua nhưng chưa dùng), 資格を取ったものの (tuy lấy bằng rồi nhưng...).",
      nu: "Thừa nhận sự thật ở vế trước là đúng, nhưng nêu ra một thực tế trái ngược hoặc hạn chế còn tồn tại ở vế sau.",
      cm: "Không dùng cho sự việc chưa xảy ra; vế trước thường là sự thật đã hoàn thành.",
      spec: {
        actor: "Người học",
        causeShort: "Đã mua sách (A)",
        effectShort: "Vẫn chưa đọc (B)",
        acts: [
          {
            title: "Đã thực hiện A",
            caption: "Mua cuốn sách chuyên ngành đắt tiền (買った).",
          },
          {
            title: "Chuyển ý (～ものの)",
            caption: "Tuy đã làm bước A rồi nhưng...",
          },
          {
            title: "Thực tế còn vướng B",
            caption: "Bận quá nên vẫn chưa đọc trang nào.",
          },
        ],
      },
      examples: [
        {
          c: "Học tập",
          j: "難[むずか]しい専門書[せんもんしょ]を買[か]ったものの、忙[いそが]しくてまだ1ページも読[よ]んでいない。",
          v: "Tuy đã mua cuốn sách chuyên ngành khó nhưng vì bận nên tôi vẫn chưa đọc trang nào.",
        },
        {
          c: "Công việc",
          j: "大学[だいがく]を卒業[そつぎょう]したものの、まだ自分[じぶん]のやりたい仕事[しごと]が見[み]つからない。",
          v: "Tuy đã tốt nghiệp đại học nhưng tôi vẫn chưa tìm thấy công việc mình thực sự muốn làm.",
        },
        {
          c: "Đời sống",
          j: "一人暮[ひとりぐ]らしを始[はじ]めたものの、最初[さいしょ]は寂[さび]しくてよく実家[じっか]に電話[でんわ]していた。",
          v: "Tuy đã bắt đầu sống tự lập nhưng thời gian đầu vì buồn nên tôi hay gọi điện về nhà.",
        },
      ],
      dialogue: {
        a: {
          j: "運転免許[うんてんめんきょ]を取[と]ってから、よくドライブに行[い]きますか？",
          v: "Từ sau khi lấy bằng lái xe bạn có hay đi lái xe dạo chơi không?",
        },
        b: {
          j: "それが、免許[めんきょ]は取[と]ったものの、車[くるま]を持[も]っていないのでほとんど運転[うんてん]していないんです。",
          v: "Chuyện là tuy đã lấy bằng rồi nhưng vì chưa có xe nên mình hầu như chưa lái lần nào.",
        },
      },
      comp: [
        [
          "〜ものの",
          "Tuy... nhưng...",
          "Văn viết, công nhận sự việc A đã xảy ra nhưng thực tế B chưa trọn vẹn.",
        ],
        [
          "〜とはいえ",
          "Tuy nói là... nhưng...",
          "Nhấn mạnh thực tế khác với tên gọi hoặc ấn tượng thông thường.",
        ],
      ],
    },
    {
      n: 60,
      g: "〜つつ",
      k: "つつ",
      m: "Vừa... vừa... / Tuy... nhưng... (văn viết trang trọng)",
      category: "concession",
      f: "Trang trọng · Văn viết & Báo chí",
      fm: "Vます (bỏ ます) + つつ",
      mc: "1) Làm song song 2 hành động (giống 〜ながら). 2) Tuy biết/nghĩ A nhưng vẫn B.",
      mt: "Khi dùng với 変化 (thay đổi) như 変わりつつある = đang dần thay đổi.",
      nu: "1) Diễn tả hai hành động diễn ra đồng thời một cách trang trọng. 2) Biểu thị trạng thái đang biến đổi dần (〜つつある).",
      cm: "Chủ ngữ của hai hành động phải là cùng một người/sự vật.",
      spec: {
        actor: "Người suy tư",
        causeShort: "Hành động / Suy nghĩ A",
        effectShort: "Song song với B",
        acts: [
          {
            title: "Hành động A",
            caption: "Nhìn ngắm phong cảnh ngoài cửa sổ.",
          },
          {
            title: "Đồng thời (～つつ)",
            caption: "Diễn ra song song một cách trang trọng.",
          },
          { title: "Hành động B", caption: "Suy ngẫm về kế hoạch tương lai." },
        ],
      },
      examples: [
        {
          c: "Suy tư",
          j: "窓[まど]の外[そと]の景色[けしき]を眺[なが]めつつ、これからの将来[しょうらい]について考[かんが]えた。",
          v: "Vừa ngắm nhìn phong cảnh ngoài cửa sổ, tôi vừa suy nghĩ về tương lai sắp tới.",
        },
        {
          c: "Xã hội",
          j: "日本[にほん]の働[はたら]き方[かた]は、ここ数年[すうねん]で大[おお]きく変[か]わりつつある。",
          v: "Phương thức làm việc tại Nhật Bản đang dần thay đổi mạnh mẽ trong vài năm gần đây.",
        },
        {
          c: "Công sở",
          j: "環境[かんきょう]に配慮[はいりょ]しつつ、経済成長[けいざいせいちょう]を目指[めざ]すことが求[もと]められている。",
          v: "Xã hội đòi hỏi phải vừa quan tâm đến môi trường vừa hướng tới tăng trưởng kinh tế.",
        },
      ],
      dialogue: {
        a: {
          j: "新製品[しんせいひん]の開発[かいはつ]はどこまで進[すす]んでいますか？",
          v: "Việc phát triển sản phẩm mới đã tiến triển đến đâu rồi?",
        },
        b: {
          j: "はい、問題点[もんだいてん]を改善[かいぜん]しつつ、来月[らいげつ]の発売[はつばい]に向[む]けて準備[じゅんび]を進[すす]めています。",
          v: "Vâng, chúng tôi đang vừa cải thiện các điểm tồn đọng vừa tiến hành chuẩn bị cho đợt mở bán tháng tới.",
        },
      },
      comp: [
        [
          "〜つつ",
          "Vừa... vừa... / Đang dần...",
          "Văn viết trang trọng của 〜ながら; đi với ある chỉ xu hướng đang biến đổi.",
        ],
        [
          "〜ながら",
          "Vừa... vừa...",
          "Dùng phổ biến trong hội thoại hằng ngày.",
        ],
      ],
    },
    {
      n: 61,
      g: "〜一方で（いっぽうで）",
      k: "いっぽうで",
      m: "Một mặt... mặt khác... (hai khía cạnh song song hoặc đối lập)",
      category: "contrast",
      f: "Trang trọng · Văn viết, Báo chí & Thuyết trình",
      fm: "V (thể thông thường) / Aい / Aな + な・である / N + の・である + 一方で",
      mc: "Nhìn toàn cảnh từ hai phía: phía A như thế này, đồng thời phía B lại như thế kia.",
      mt: "Có thể đứng đầu câu sau dưới dạng liên từ: 一方で、〜 (Mặt khác,...).",
      nu: "Trình bày hai tình huống hoặc hai đặc điểm tồn tại song song hoặc trái ngược nhau của cùng một vấn đề.",
      cm: "Không nhầm với 〜一方だ (càng ngày càng — đặt ở cuối câu).",
      spec: {
        labelA: "Khía cạnh A",
        sideA: "Nhu cầu tăng cao",
        labelB: "Khía cạnh B",
        sideB: "Thiếu hụt nhân lực",
        acts: [
          {
            title: "Khía cạnh thứ nhất A",
            caption: "Nhu cầu sử dụng dịch vụ tăng mạnh.",
          },
          {
            title: "Chuyển góc nhìn (～一方で)",
            caption: "Song song với đó ở phía bên kia...",
          },
          {
            title: "Khía cạnh thứ hai B",
            caption: "Tình trạng thiếu nhân lực lại ngày càng trầm trọng.",
          },
        ],
      },
      examples: [
        {
          c: "Xã hội",
          j: "都市部[としぶ]に人口[じんこう]が集中[しゅうちゅう]する一方[いっぽう]で、地方[ちほう]の過疎化[かそか]が深刻[しんこく]になっている。",
          v: "Một mặt dân số tập trung vào khu vực đô thị, mặt khác tình trạng thưa dân ở nông thôn lại trở nên nghiêm trọng.",
        },
        {
          c: "Công việc",
          j: "彼[かれ]は会社員[かいしゃいん]として働[はたら]く一方[いっぽう]で、週末[しゅうまつ]はボランティア活動[かつどう]をしている。",
          v: "Anh ấy một mặt làm việc như một nhân viên văn phòng, mặt khác cuối tuần lại tham gia hoạt động tình nguyện.",
        },
        {
          c: "Công nghệ",
          j: "AI技術[ぎじゅつ]が生活[せいかつ]を便利[べんり]にする一方[いっぽう]で、個人情報[こじんじょうほう]の保護[ほご]が課題[かだい]となっている。",
          v: "Một mặt công nghệ AI giúp cuộc sống tiện lợi hơn, mặt khác việc bảo vệ thông tin cá nhân lại trở thành bài toán khó.",
        },
      ],
      dialogue: {
        a: {
          j: "オンライン授業[じゅぎょう]にはどんな特徴[とくちょう]がありますか？",
          v: "Lớp học trực tuyến có những đặc điểm gì vậy ạ?",
        },
        b: {
          j: "自宅[じたく]から気軽[きがる]に参加[さんか]できる一方[いっぽう]で、集中力[しゅうちゅうりょく]を保[たも]つのが難[むずか]しい面[めん]もあります。",
          v: "Một mặt có thể tham gia thoải mái từ nhà, mặt khác cũng có mặt khó là duy trì sự tập trung.",
        },
      },
      comp: [
        [
          "〜一方で",
          "Một mặt... mặt khác...",
          "Nêu hai mặt song song hoặc đối lập, dùng được cho cả 2 chủ thể khác nhau.",
        ],
        [
          "〜反面",
          "Mặt khác / Trái lại",
          "Chỉ hai mặt đối lập của cùng một sự vật/đối tượng.",
        ],
      ],
    },
    {
      n: 62,
      g: "〜に対して（にたいして）",
      k: "にたいして",
      m: "Trái ngược với... / Đối với... (hướng tới đối tượng hoặc đối chiếu)",
      category: "contrast",
      fm: "V (thể thông thường) + の / Aい + の / Aな + なの / N + に対して（・に対し・に対する＋N）",
      mc: "1) So sánh đối lập A vs B. 2) Hành động hoặc thái độ hướng tới đối tượng A.",
      mt: "Khi so sánh đối lập với V/A phải thêm の (ví dụ: 兄が活発なのに対して).",
      nu: "Có 2 nghĩa chính ở N2: (1) Đặt hai đối tượng A và B đối lập nhau để so sánh; (2) Biểu thị thái độ, hành động hướng về phía A.",
      cm: "Bổ nghĩa cho danh từ phía sau phải dùng 〜に対する (ví dụ: お客様に対する態度).",
      spec: {
        labelA: "Đối tượng A",
        sideA: "Miền Bắc lạnh giá",
        labelB: "Đối tượng B",
        sideB: "Miền Nam ấm áp",
        acts: [
          {
            title: "Nêu đối tượng A",
            caption: "Miền Bắc quanh năm khí hậu lạnh giá.",
          },
          {
            title: "Đối chiếu (～に対して)",
            caption: "Đặt đối lập với khu vực khác.",
          },
          {
            title: "Nêu đối tượng B",
            caption: "Miền Nam lại ấm áp suốt bốn mùa.",
          },
        ],
      },
      examples: [
        {
          c: "Địa lý / Đối lập",
          j: "北日本[きたにほん]は冬[ふゆ]に雪[ゆき]が多[おお]いのに対[たい]して、太平洋側[たいへいようがわ]は晴[は]れの日[ひ]が続[つづ]く。",
          v: "Trái ngược với miền Bắc Nhật Bản mùa đông nhiều tuyết, phía Thái Bình Dương lại có những ngày nắng kéo dài.",
        },
        {
          c: "Công sở",
          j: "店員[てんいん]はどんなお客様[きゃくさま]に対[たい]しても、丁寧[ていねい]な言葉遣[ことばづか]いで対応[たいおう]すべきだ。",
          v: "Nhân viên cửa hàng đối với bất kỳ vị khách nào cũng nên tiếp đón bằng lời lẽ lịch sự.",
        },
        {
          c: "Xã hội",
          j: "環境保護[かんきょうほご]に対[たい]する意識[いしき]が年々高[ねんねんたか]まっている。",
          v: "Ý thức đối với việc bảo vệ môi trường đang ngày càng nâng cao qua từng năm.",
        },
      ],
      dialogue: {
        a: {
          j: "双子[ふたご]の兄弟[きょうだい]なのに、性格[せいかく]は似[に]ていますか？",
          v: "Là anh em sinh đôi nhưng tính cách hai bạn có giống nhau không?",
        },
        b: {
          j: "いいえ、兄[あに]が社交的[しゃこうてき]なのに対[たい]して、弟[おとうと]はとても静[しず]かで内気[うちき]なんです。",
          v: "Không đâu, trái ngược với người anh cởi mở hòa đồng, người em lại rất trầm tính và nhút nhát.",
        },
      },
      comp: [
        [
          "〜に対して",
          "Trái ngược với / Đối với",
          "Vừa dùng để so sánh đối lập A-B, vừa chỉ thái độ hướng về đối tượng.",
        ],
        [
          "〜にひきかえ",
          "Trái ngược hẳn với",
          "Chỉ dùng để nhấn mạnh sự đối lập gay gắt giữa A và B.",
        ],
      ],
    },
    {
      n: 63,
      g: "〜をめぐって",
      k: "をめぐって",
      m: "Xoay quanh (một vấn đề tranh cãi, thảo luận của nhiều người)",
      category: "basis",
      f: "Trang trọng · Tin tức, Báo chí & Thảo luận",
      fm: "N + をめぐって（・をめぐる＋N）",
      mc: "Vấn đề A nằm ở tâm vòng tròn, xung quanh có nhiều người tranh luận, cạnh tranh hoặc bàn bạc.",
      mt: "めぐる (tuần hoàn/xoay quanh) -> hay đi với 議論 (tranh luận), 対立 (đối đầu), 問題 (vấn đề).",
      nu: "Diễn tả việc nhiều bên cùng tranh luận, đối lập ý kiến hoặc cạnh tranh xoay quanh một chủ đề trọng tâm.",
      cm: "Không dùng cho cuộc trò chuyện bình thường của 1 người; chủ thể hành động thường là số nhiều.",
      spec: {
        actor: "Các bên liên quan",
        effectShort: "Tranh luận xoay quanh tâm điểm A",
        acts: [
          {
            title: "Chủ đề trọng tâm A",
            caption: "Kế hoạch xây dựng công viên mới.",
          },
          {
            title: "Xoay quanh tâm điểm",
            caption: "Nhiều ý kiến trái chiều xuất hiện (～をめぐって).",
          },
          {
            title: "Thảo luận sôi nổi",
            caption: "Người dân và chính quyền cùng bàn bạc.",
          },
        ],
      },
      examples: [
        {
          c: "Tin tức",
          j: "新[あたら]しいダムの建設[けんせつ]をめぐって、住民[じゅうみん]と行政[ぎょうせい]の間[あいだ]で議論[ぎろん]が続[つづ]いている。",
          v: "Xoay quanh việc xây dựng con đập mới, cuộc tranh luận giữa người dân và chính quyền vẫn đang tiếp diễn.",
        },
        {
          c: "Công sở",
          j: "予算[よさん]の配分[はいぶん]をめぐり、各部署[かくぶしょ]の代表[だいひょう]が意見[いけん]を戦[たたか]わせた。",
          v: "Xoay quanh việc phân bổ ngân sách, đại diện các phòng ban đã tranh luận sôi nổi.",
        },
        {
          c: "Văn hóa",
          j: "遺産相続[いさんそうぞく]をめぐるトラブルを描[えが]いたドラマが大ヒットしている。",
          v: "Bộ phim truyền hình khắc họa rắc rối xoay quanh việc thừa kế tài sản đang rất ăn khách.",
        },
      ],
      dialogue: {
        a: {
          j: "昨日[きのう]の会議[かいぎ]は長引[ながび]きましたね。",
          v: "Cuộc họp hôm qua kéo dài lâu nhỉ.",
        },
        b: {
          j: "ええ、リモートワークの継続[けいぞく]をめぐって、賛成派[さんせいは]と反対派[はんたいは]で意見[いけん]が分[わ]かれたんです。",
          v: "Vâng, xoay quanh việc tiếp tục làm việc từ xa, phe ủng hộ và phe phản đối đã chia rẽ ý kiến.",
        },
      },
      comp: [
        [
          "〜をめぐって",
          "Xoay quanh (tranh cãi/cạnh tranh)",
          "Gắn với vấn đề trọng tâm có nhiều luồng ý kiến đối lập.",
        ],
        [
          "〜について",
          "Về...",
          "Nói hoặc suy nghĩ về một chủ đề nói chung, không hàm ý tranh cãi.",
        ],
      ],
    },
    {
      n: 64,
      g: "〜をはじめ（として）",
      k: "をはじめ",
      m: "Tiêu biểu là / Trước hết phải kể đến... (và nhiều ví dụ khác)",
      category: "addition",
      f: "Trang trọng · Văn viết, Giới thiệu & Tin tức",
      fm: "N + をはじめ（・をはじめとして・をはじめとする＋N）",
      mc: "Nêu ra đại diện số 1 nổi bật nhất để kéo theo cả một danh sách các đối tượng tương tự.",
      mt: "Hay đi với: 東京をはじめ (tiêu biểu là Tokyo), 社長をはじめ (trước hết là giám đốc).",
      nu: "Đưa ra một ví dụ tiêu biểu, đại diện nhất cho nhóm đối tượng được nói tới, hàm ý còn nhiều đối tượng khác nữa.",
      cm: "Bổ nghĩa danh từ phía sau dùng 〜をはじめとする (ví dụ: 富士山をはじめとする日本の名山).",
      spec: {
        actor: "Đại diện tiêu biểu",
        effectShort: "Tiêu biểu là A và nhiều đối tượng khác",
        acts: [
          {
            title: "Chọn đại diện số 1",
            caption: "Nhắc đến núi Phú Sĩ (富士山).",
          },
          {
            title: "Mở rộng danh sách",
            caption: "Lấy A làm tiêu biểu (～をはじめ).",
          },
          {
            title: "Bao quát cả nhóm",
            caption: "Cùng nhiều danh lam thắng cảnh khác của Nhật.",
          },
        ],
      },
      examples: [
        {
          c: "Du lịch",
          j: "日本[にほん]には富士山[ふじさん]をはじめ、世界[せかい]に誇[ほこ]れる美しい自然[しぜん]がたくさんある。",
          v: "Ở Nhật Bản, tiêu biểu là núi Phú Sĩ, có rất nhiều cảnh quan thiên nhiên tươi đẹp đáng tự hào với thế giới.",
        },
        {
          c: "Công sở",
          j: "今回[こんかい]のイベントには、社長[しゃちょう]をはじめ社員全員[しゃいんぜんいん]が参加[さんか]する予定[よてい]だ。",
          v: "Trong sự kiện lần này, trước hết là giám đốc cùng toàn thể nhân viên dự kiến sẽ tham gia.",
        },
        {
          c: "Văn hóa",
          j: "東京[とうきょう]をはじめとする大都市[だいとし]では、交通網[こうつうもう]が非常に発達[はったつ]している。",
          v: "Ở các thành phố lớn tiêu biểu như Tokyo, mạng lưới giao thông phát triển vô cùng mạnh mẽ.",
        },
      ],
      dialogue: {
        a: {
          j: "日本料理[にほんりょうり]は海外[かいがい]でも人気[にんき]がありますよね。",
          v: "Ẩm thực Nhật Bản ở nước ngoài cũng nổi tiếng lắm nhỉ.",
        },
        b: {
          j: "ええ、寿司[すし]やラーメンをはじめ、天[てん]ぷらやうどんも幅広[はばひろ]く愛[あい]されています。",
          v: "Vâng, tiêu biểu là sushi và ramen, ngoài ra tempura hay udon cũng được yêu thích rộng rãi.",
        },
      },
      comp: [
        [
          "〜をはじめ",
          "Tiêu biểu là / Trước hết là",
          "Nêu đại diện nổi bật nhất để mở rộng sang cả nhóm.",
        ],
        [
          "〜だけでなく",
          "Không chỉ... mà còn...",
          "Liệt kê bổ sung 2 yếu tố cụ thể.",
        ],
      ],
    },
    {
      n: 65,
      g: "〜に至るまで（にいたるまで）",
      k: "にいたるまで",
      m: "Cho đến tận... (phạm vi rộng khắp từ chi tiết lớn đến nhỏ nhất)",
      category: "degree",
      f: "Trang trọng · Văn viết & Miêu tả chi tiết",
      fm: "N / V (thể từ điển) + に至るまで",
      mc: "Trải dài từ điểm đầu lớn cho đến tận ngóc ngách cuối cùng không bỏ sót chỗ nào.",
      mt: "Hay đi với cặp 〜から〜に至るまで (từ... cho đến tận...).",
      nu: "Nhấn mạnh mức độ bao quát rộng lớn hoặc sự kỹ lưỡng đến từng chi tiết nhỏ nhất.",
      cm: "Mang sắc thái trang trọng, văn viết; không dùng trong hội thoại suồng sã.",
      spec: {
        acts: [
          {
            title: "Từ điểm khởi đầu",
            caption: "Từ thiết kế tổng thể của tòa nhà.",
          },
          {
            title: "Trải dài toàn diện",
            caption: "Bao phủ không sót chi tiết nào (～に至るまで).",
          },
          {
            title: "Tới tận chi tiết cuối",
            caption: "Cho đến tận từng chiếc tay nắm cửa.",
          },
        ],
      },
      examples: [
        {
          c: "Kiến trúc",
          j: "このホテルは建物[たてもの]のデザインから家具[かぐ]の配置[はいち]に至るまで、すべてが一流[いちりゅう]だ。",
          v: "Khách sạn này từ thiết kế tòa nhà cho đến tận cách bài trí nội thất, tất cả đều thuộc hàng đẳng cấp.",
        },
        {
          c: "Sự kiện",
          j: "文化祭[ぶんかさい]の準備[じゅんび]から後片付[あとかたづ]けに至るまで、学生[がくせい]たちが主体[しゅたい]となって行[おこな]った。",
          v: "Từ khâu chuẩn bị lễ hội văn hóa cho đến tận lúc thu dọn, các sinh viên đều chủ động thực hiện.",
        },
        {
          c: "Nghiên cứu",
          j: "彼[かれ]は歴史[れきし]の大きな流れから細[こま]かいエピソードに至るまでよく知[し]っている。",
          v: "Anh ấy am hiểu tường tận từ dòng chảy lớn của lịch sử cho đến từng giai thoại nhỏ.",
        },
      ],
      dialogue: {
        a: {
          j: "結婚式の準備[じゅんび]は大変[たいへん]でしたか？",
          v: "Việc chuẩn bị cho lễ cưới có vất vả không bạn?",
        },
        b: {
          j: "ええ、会場[かいじょう]の選択[せんたく]から招待状[しょうたいじょう]のデザインに至るまで、二人[ふたり]で一[いち]から決[き]めました。",
          v: "Ừ, từ việc chọn địa điểm cho đến tận thiết kế thiệp mời, hai đứa mình đều tự quyết định từ đầu.",
        },
      },
      comp: [
        [
          "〜に至るまで",
          "Cho đến tận...",
          "Trang trọng, nhấn mạnh phạm vi rộng hoặc sự tỉ mỉ tới chi tiết cuối.",
        ],
        ["〜まで", "Cho đến...", "Dùng thông dụng trong mọi hoàn cảnh."],
      ],
    },
    {
      n: 66,
      g: "〜に限って（にかぎって）",
      k: "にかぎって",
      m: "Đúng vào lúc... lại... (xui xẻo) / Riêng chỉ... thì không bao giờ...",
      category: "limit",
      fm: "N + に限って",
      mc: "1) Đúng ngay cái ngày quan trọng nhất thì gặp sự cố! 2) Tin tưởng tuyệt đối riêng một người.",
      mt: "Phân biệt với 〜に限り (thông báo ưu đãi trang trọng).",
      nu: "1) Bày tỏ sự bực bội, tiếc nuối khi sự cố lại xảy ra đúng vào thời điểm trớ trêu nhất. 2) Khẳng định chắc chắn riêng người/vật A thì không làm điều xấu.",
      cm: "Khi mang nghĩa 'riêng người đó thì không đời nào...', vế sau thường là phủ định (そんなはずはない).",
      spec: {
        resultBadge: "Trớ trêu đúng lúc A!",
        acts: [
          {
            title: "Thời điểm đặc biệt A",
            caption: "Hôm nay đúng ngày mặc áo mới hoặc quên mang ô.",
          },
          {
            title: "Trớ trêu (～に限って)",
            caption: "Đúng ngay lúc đó thì...",
          },
          { title: "Sự cố bất ngờ", caption: "Trời lại đổ mưa rào!" },
        ],
      },
      examples: [
        {
          c: "Đời sống",
          j: "傘[かさ]を持[も]っていない日[ひ]に限[かぎ]って、急[きゅう]に雨[あめ]が降[ふ]り出[だ]すものだ。",
          v: "Cứ đúng vào cái ngày không mang theo ô thì trời lại bất ngờ đổ mưa.",
        },
        {
          c: "Công sở",
          j: "急[いそ]いでいる時[とき]に限[かぎ]って、電車[でんしゃ]が事故[じこ]で遅[おく]れる。",
          v: "Cứ đúng lúc đang vội thì tàu điện lại bị trễ vì sự cố.",
        },
        {
          c: "Tin tưởng",
          j: "真面目[まじめ]なうちの子[こ]に限[かぎ]って、そんな嘘[うそ]をつくはずがありません。",
          v: "Riêng con nhà tôi vốn ngoan ngoãn thì không đời nào nói dối như vậy đâu.",
        },
      ],
      dialogue: {
        a: {
          j: "あれ、コピー機[き]が動[うご]かないよ！",
          v: "Ủa, máy photocopy không chạy kìa!",
        },
        b: {
          j: "本当[ほんとう]だ。会議[かいぎ]の直前[ちょくぜん]に限[かぎ]って故障[こしょう]するなんて困[こま]ったな。",
          v: "Thật luôn. Cứ đúng ngay sát giờ họp thì lại hỏng hóc, rắc rối quá đi.",
        },
      },
      comp: [
        [
          "〜に限って",
          "Đúng vào lúc... lại... / Riêng...",
          "Nhấn mạnh sự trớ trêu hoặc niềm tin ngoại lệ.",
        ],
        [
          "〜に限り",
          "Chỉ riêng / Duy nhất...",
          "Thông báo ưu đãi, quy định trang trọng.",
        ],
      ],
    },
    {
      n: 67,
      g: "〜ばかりだ",
      k: "ばかりだ",
      m: "Chỉ toàn... / Càng ngày càng... (tình trạng xấu đi không phanh)",
      category: "degree",
      fm: "V (thể từ điển biểu thị biến đổi tiêu cực) + ばかりだ",
      mc: "Tình trạng tiêu cực cứ thế trượt dốc không có dấu hiệu dừng lại.",
      mt: "Gần giống 〜一方だ nhưng 〜ばかりだ chuyên dùng cho xu hướng xấu đi (悪化する, 増える, 減る).",
      nu: "Diễn tả một sự biến đổi theo chiều hướng xấu đi liên tục, gây lo ngại cho người nói.",
      cm: "Không dùng cho sự việc tích cực (không nói 'Tiếng Nhật giỏi lên ばかりだ' — phải dùng 一方だ).",
      spec: {
        acts: [
          {
            title: "Bắt đầu suy giảm",
            caption: "Sức khỏe hoặc công việc bắt đầu gặp khó.",
          },
          {
            title: "Trượt dốc liên tục",
            caption: "Tình hình cứ xấu đi (～ばかりだ).",
          },
          { title: "Đáng lo ngại", caption: "Chưa thấy dấu hiệu phục hồi." },
        ],
      },
      examples: [
        {
          c: "Sức khỏe",
          j: "薬[くすり]を飲[の]んでいるのに、症状[しょうじょう]は悪化[あっか]するばかりだ。",
          v: "Mặc dù đang uống thuốc nhưng triệu chứng bệnh cứ ngày một nặng thêm.",
        },
        {
          c: "Kinh tế",
          j: "不景気[ふけいき]の影響[えいきょう]で、会社[かいしゃ]の業績[ぎょうせき]は下[さ]がるばかりだ。",
          v: "Do ảnh hưởng của suy thoái kinh tế, thành tích kinh doanh của công ty cứ thế sụt giảm.",
        },
        {
          c: "Đời sống",
          j: "運動[うんどう]不足[ぶそく]のせいで、体重[たいじゅう]は増[ふ]えるばかりで困[こま]っている。",
          v: "Tại thiếu vận động nên cân nặng cứ ngày một tăng lên khiến tôi rất lo lắng.",
        },
      ],
      dialogue: {
        a: {
          j: "最近[さいきん]、視力[しりょく]が落[お]ちてきた気[き]がするんです。",
          v: "Dạo này mình cảm giác thị lực bị giảm đi.",
        },
        b: {
          j: "パソコンを見[み]る時間[じかん]が長[なが]いと、目[め]は悪[わる]くなるばかりだから休憩[きゅうけい]を取[と]ったほうがいいよ。",
          v: "Nhìn máy tính lâu thì mắt chỉ càng ngày càng kém đi thôi nên bạn hãy nghỉ giải lao nhé.",
        },
      },
      comp: [
        [
          "〜ばかりだ",
          "Càng ngày càng (xấu đi)",
          "Chuyên dùng cho biến đổi tiêu cực.",
        ],
        [
          "〜一方だ",
          "Càng ngày càng...",
          "Dùng được cho cả xu hướng tiêu cực lẫn biến đổi khách quan.",
        ],
      ],
    },
    {
      n: 68,
      g: "〜まい",
      k: "まい",
      m: "Chắc là không... / Quyết không bao giờ... (văn viết trang trọng)",
      category: "probability",
      f: "Trang trọng · Văn viết & Quyết tâm",
      fm: "V1: Vない (bỏ ない) + まい / V2: Vる・Vない(bỏ ない) + まい / V3: する → すまい・しまい / 来る → こまい",
      mc: "1) Phỏng đoán phủ định (= 〜ないだろう). 2) Ý chí quyết không làm (= 〜ないつもりだ).",
      mt: "Hay gặp dạng: 二度とするまい (quyết không bao giờ tái phạm nữa).",
      nu: "Biểu thị 2 nghĩa trang trọng: sự phủ định mạnh mẽ trong suy đoán hoặc lời thề quyết tâm không làm điều gì đó nữa.",
      cm: "Không dùng trong hội thoại thân mật hằng ngày; chú ý cách chia động từ nhóm 3 (すまい / しまい).",
      spec: {
        actor: "Người quyết tâm",
        effectShort: "Quyết không tái phạm / Chắc không",
        acts: [
          {
            title: "Bài học đắt giá",
            caption: "Trải qua sai lầm hoặc tình huống khó khăn.",
          },
          { title: "Lời thề phủ định", caption: "Tự nhủ trong lòng (～まい)." },
          {
            title: "Quyết tâm vững vàng",
            caption: "Quyết không bao giờ lặp lại nữa.",
          },
        ],
      },
      examples: [
        {
          c: "Quyết tâm",
          j: "あんな危険[きけん]な場所[ばしょ]には、二度[にど]と近[ちか]づくまいと決心[けっしん]した。",
          v: "Tôi đã hạ quyết tâm rằng sẽ không bao giờ đến gần nơi nguy hiểm như thế nữa.",
        },
        {
          c: "Phỏng đoán",
          j: "これほど説明[せつめい]したのだから、彼[かれ]ももう誤解[ごかい]するまい。",
          v: "Đã giải thích cặn kẽ đến mức này rồi thì chắc anh ấy cũng không hiểu lầm nữa đâu.",
        },
        {
          c: "Học tập",
          j: "今度[こんど]こそ後悔[こうかい]すまいと、毎日[まいにち]コツコツ勉強[べんきょう]を続[つづ]けている。",
          v: "Tự nhủ lần này quyết không để phải hối hận, tôi vẫn kiên trì học tập từng chút mỗi ngày.",
        },
      ],
      dialogue: {
        a: {
          j: "お酒[さけ]の飲[の]み過[す]ぎで体調[たいちょう]を崩[くず]したそうですね。",
          v: "Nghe nói anh uống quá chén nên đổ bệnh à.",
        },
        b: {
          j: "ええ、今朝[けさ]の辛[つら]さを経験[けいけん]して、もう二度[にど]と飲[の]み過[す]ぎるまいと誓[ちか]いました。",
          v: "Vâng, trải qua sự mệt mỏi sáng nay xong, tôi thề sẽ không bao giờ uống quá chén nữa.",
        },
      },
      comp: [
        [
          "〜まい",
          "Chắc không / Quyết không",
          "Trang trọng, dùng trong văn viết hoặc độc thoại nội tâm.",
        ],
        [
          "〜ないだろう",
          "Chắc là không...",
          "Phỏng đoán phủ định thông thường.",
        ],
      ],
    },
    {
      n: 69,
      g: "〜得る（うる／える）",
      k: "うる／える",
      m: "Có thể / Có khả năng xảy ra... (khả năng khách quan)",
      category: "probability",
      f: "Trang trọng · Văn viết, Khoa học & Phân tích",
      fm: "Vます (bỏ ます) + 得る（うる・える）",
      mc: "Xét về mặt logic hoặc thực tế thì khả năng đó hoàn toàn có thể xảy ra.",
      mt: "Thể từ điển đọc là うる hoặc える; khi chia sang 〜得ない thì LUÔN đọc là えない.",
      nu: "Diễn tả khả năng khách quan một sự việc có thể phát sinh hoặc một điều gì đó có thể thực hiện được.",
      cm: "Khi chia phủ định không đọc là うらない mà phải là えない (あり得ない — không thể nào có chuyện đó).",
      spec: {
        actor: "Nhà phân tích",
        effectShort: "Hoàn toàn có khả năng xảy ra",
        acts: [
          {
            title: "Xem xét điều kiện",
            caption: "Phân tích các yếu tố thực tế.",
          },
          { title: "Đánh giá khả năng", caption: "Có thể xảy ra (～得る)." },
          {
            title: "Kết luận mở",
            caption: "Sự cố tương tự hoàn toàn có thể phát sinh.",
          },
        ],
      },
      examples: [
        {
          c: "Phân tích",
          j: "どんなに優秀[ゆうしゅう]な人[ひと]でも、ミスをすることは十分[じゅうぶん]あり得[う]る。",
          v: "Cho dù là người xuất sắc đến đâu thì việc mắc sai sót cũng hoàn toàn có thể xảy ra.",
        },
        {
          c: "Khoa học",
          j: "この計画[けいかく]は時間[じかん]と予算[よさん]さえあれば、実現[じつげん]し得[う]るものだ。",
          v: "Kế hoạch này chỉ cần có thời gian và ngân sách là hoàn toàn có thể thực hiện được.",
        },
        {
          c: "Thông tin",
          j: "現在[げんざい]入手[にゅうしゅ]し得[う]るすべてのデータをもとに分析[ぶんせき]を行[おこな]った。",
          v: "Chúng tôi đã tiến hành phân tích dựa trên toàn bộ dữ liệu có thể thu thập được hiện nay.",
        },
      ],
      dialogue: {
        a: {
          j: "明日のシステム移行[いこう]でトラブルが起[お]きる可能性[かのうせい]はありますか？",
          v: "Liệu có khả năng xảy ra sự cố khi chuyển đổi hệ thống ngày mai không?",
        },
        b: {
          j: "万全[ばんぜん]の準備[じゅんび]をしていますが、想定外[そうていがい]のエラーが起[お]こり得[う]ることも考慮[こうりょ]しています。",
          v: "Chúng tôi đã chuẩn bị kỹ lưỡng nhưng cũng tính đến việc có thể phát sinh lỗi ngoài dự kiến.",
        },
      },
      comp: [
        [
          "〜得る（うる／える）",
          "Có thể / Có khả năng",
          "Khả năng khách quan có thể phát sinh.",
        ],
        [
          "〜ことができる",
          "Có thể (năng lực/cho phép)",
          "Chỉ khả năng thực hiện hành động thông thường.",
        ],
      ],
    },
    {
      n: 70,
      g: "〜得ない（えない）",
      k: "えない",
      m: "Không thể nào / Tuyệt đối không có khả năng xảy ra",
      category: "probability",
      f: "Trang trọng · Văn viết & Phản bác",
      fm: "Vます (bỏ ます) + 得ない（えない）",
      mc: "Phủ định tuyệt đối khả năng xảy ra: 'Chuyện đó không đời nào có thể xảy ra!'",
      mt: "Cụm kinh điển: あり得ない (không thể tin nổi / vô lý!).",
      nu: "Phủ định hoàn toàn khả năng tồn tại hoặc phát sinh của một sự việc về mặt logic hay thực tế.",
      cm: "Cách đọc duy nhất là えない (không đọc là うらない).",
      spec: {
        actor: "Người phản bác",
        effectShort: "Tuyệt đối không thể xảy ra",
        acts: [
          {
            title: "Giả thiết nêu ra",
            caption: "Có ý kiến cho rằng máy móc không bao giờ hỏng.",
          },
          {
            title: "Bác bỏ tuyệt đối",
            caption: "Phủ định khả năng (～得ない).",
          },
          {
            title: "Kết luận chắc chắn",
            caption: "Điều đó hoàn toàn không thể xảy ra.",
          },
        ],
      },
      examples: [
        {
          c: "Phản bác",
          j: "鍵[かぎ]が中[なか]からかかっていたのだから、外[そと]から入[はい]ることはあり得[え]ない。",
          v: "Vì cửa đã được khóa từ bên trong nên việc xâm nhập từ bên ngoài là không thể nào xảy ra.",
        },
        {
          c: "Công sở",
          j: "彼[かれ]に限[かぎ]って、締[し]め切[き]りを忘[わす]れるなどということは考[かんが]え得[え]ない。",
          v: "Riêng anh ấy thì chuyện quên hạn chót là điều không thể nào nghĩ tới được.",
        },
        {
          c: "Tin tức",
          j: "現状[げんじょう]の設備[せつび]では、これ以上[いじょう]の生産量[せいさんりょう]の拡大[かくだい]は望[のぞ]み得[え]ない。",
          v: "Với trang thiết bị hiện tại thì không thể nào kỳ vọng mở rộng sản lượng hơn nữa.",
        },
      ],
      dialogue: {
        a: {
          j: "テストで0点[てん]を取[と]ったって本当[ほんとう]？",
          v: "Cậu bị 0 điểm bài kiểm tra là thật à?",
        },
        b: {
          j: "そんなことあり得[え]ないよ！見[み]間違[まちが]いに決[き]まっている。",
          v: "Làm gì có chuyện đó được! Chắc chắn là nhìn nhầm rồi.",
        },
      },
      comp: [
        [
          "〜得ない（えない）",
          "Không thể nào xảy ra",
          "Phủ định hoàn toàn khả năng khách quan.",
        ],
        [
          "〜かねる",
          "Khó lòng mà làm",
          "Từ chối lịch sự vì khó xử chứ không phải bất khả thi về vật lý.",
        ],
      ],
    },
    {
      n: 71,
      g: "〜次第（しだい）",
      k: "しだい",
      m: "Ngay sau khi... (thì sẽ lập tức thực hiện hành động B)",
      category: "time",
      f: "Trang trọng · Kinh doanh, Thông báo & Email",
      fm: "Vます (bỏ ます) + 次第",
      mc: "Vừa hoàn thành xong việc A là lập tức bắt tay vào việc B ngay không chậm trễ.",
      mt: "Vế sau LUÔN là hành động có chủ ý trong tương lai (連絡します, 始めます). Không dùng cho quá khứ.",
      nu: "Diễn tả hành động B sẽ được tiến hành ngay lập tức sau khi điều kiện hoặc hành động A hoàn tất. Rất hay dùng trong email công việc.",
      cm: "Không dùng cho sự việc đã xảy ra trong quá khứ (quá khứ dùng 〜た途端に).",
      spec: {
        causeShort: "Hoàn thành A (đến ga)",
        effectShort: "Lập tức làm B (gọi điện)",
        acts: [
          {
            title: "Chờ hoàn tất A",
            caption: "Khi tàu tới nhà ga (駅に着き).",
          },
          {
            title: "Chuyển tiếp ngay (～次第)",
            caption: "Không chậm trễ dù một phút.",
          },
          {
            title: "Hành động tương lai B",
            caption: "Sẽ gọi điện liên lạc ngay lập tức.",
          },
        ],
      },
      examples: [
        {
          c: "Công sở",
          j: "会議[かいぎ]が終[お]わり次第[しだい]、すぐにお電話[でんわ]いたします。",
          v: "Ngay sau khi cuộc họp kết thúc, tôi sẽ gọi điện cho anh/chị ngay ạ.",
        },
        {
          c: "Dịch vụ",
          j: "商品[しょうひん]が入荷[にゅうか]し次第[しだい]、メールにてご連絡[れんらく]差[さ]し上[あ]げます。",
          v: "Ngay khi hàng về kho, chúng tôi sẽ thông báo tới quý khách qua email.",
        },
        {
          c: "Đời sống",
          j: "準備[じゅんび]ができ次第[しだい]、出発[しゅっぱつ]しましょう。",
          v: "Ngay sau khi chuẩn bị xong, chúng ta hãy xuất phát nhé.",
        },
      ],
      dialogue: {
        a: {
          j: "見積書[みつもりしょ]はいつ頃[ごろ]いただけますか？",
          v: "Khoảng bao giờ thì bên anh gửi bảng báo giá được ạ?",
        },
        b: {
          j: "担当者[たんとうしゃ]の確認[かくにん]が取[と]れ次第[しだい]、本日中[ほんじつちゅう]にお送[おく]りします。",
          v: "Ngay sau khi có xác nhận của người phụ trách, chúng tôi sẽ gửi trong hôm nay ạ.",
        },
      },
      comp: [
        [
          "〜次第",
          "Ngay sau khi... (sẽ làm B)",
          "Trang trọng, vế sau luôn là ý chí/kế hoạch tương lai.",
        ],
        [
          "〜た途端に",
          "Vừa mới... thì bất ngờ...",
          "Dùng cho quá khứ, vế sau là biến cố ngoài ý muốn.",
        ],
      ],
    },
    {
      n: 72,
      g: "〜次第だ／〜次第で（しだいだ）",
      k: "しだいだ／しだいで",
      m: "Tùy thuộc vào... / Là do... (kết quả phụ thuộc hoàn toàn vào A)",
      category: "basis",
      fm: "N + 次第だ / 次第で（は）",
      mc: "Chìa khóa quyết định kết quả B nằm hoàn toàn trong tay yếu tố A.",
      mt: "Hay gặp: 努力次第だ (tùy vào nỗ lực), 考え方次第で (tùy theo cách suy nghĩ).",
      nu: "Nhấn mạnh rằng kết quả hoặc diễn biến tiếp theo thay đổi linh hoạt tùy thuộc hoàn toàn vào danh từ A đứng trước.",
      cm: "Khác với Vます + 次第 (ngay sau khi); ở đây là Danh từ + 次第だ/次第で.",
      spec: {
        actor: "Người quyết định",
        effectShort: "Kết quả tùy thuộc vào A",
        acts: [
          {
            title: "Nhân tố quyết định A",
            caption: "Sự nỗ lực của chính bản thân (努力).",
          },
          { title: "Cơ chế phụ thuộc", caption: "Tùy thuộc vào A (～次第で)." },
          {
            title: "Kết quả tương ứng",
            caption: "Tương lai có thể thay đổi hoàn toàn.",
          },
        ],
      },
      examples: [
        {
          c: "Học tập",
          j: "試験[しけん]に合格[ごうかく]できるかどうかは、これからの努力次第[どりょくしだい]だ。",
          v: "Có đỗ được kỳ thi hay không là tùy thuộc vào sự nỗ lực từ bây giờ.",
        },
        {
          c: "Tâm lý",
          j: "同じ出来事[できごと]でも、考[かんが]え方次第[かたしだい]でプラスにもマイナスにもなる。",
          v: "Cùng một sự việc nhưng tùy theo cách suy nghĩ mà có thể trở thành tích cực hay tiêu cực.",
        },
        {
          c: "Kinh doanh",
          j: "条件次第[じょうけんしだい]では、その契約[けいやく]を引[ひ]き受[う]けてもよいと考[かんが]えている。",
          v: "Tùy theo điều kiện thế nào mà chúng tôi nghĩ có thể nhận bản hợp đồng đó.",
        },
      ],
      dialogue: {
        a: {
          j: "明日[あした]のピクニック、行[い]けるかな？",
          v: "Chuyến dã ngoại ngày mai không biết có đi được không nhỉ?",
        },
        b: {
          j: "天気次第[てんきしだい]だね。晴[は]れたら予定通[よていどお]り出発[しゅっぱつ]しよう。",
          v: "Tùy thuộc vào thời tiết đấy. Nếu trời nắng thì cứ xuất phát đúng kế hoạch nhé.",
        },
      },
      comp: [
        [
          "N + 次第だ／次第で",
          "Tùy thuộc vào...",
          "Kết quả thay đổi phụ thuộc vào yếu tố N.",
        ],
        [
          "Vます + 次第",
          "Ngay sau khi...",
          "Chỉ trình tự thời gian hành động trong tương lai.",
        ],
      ],
    },
    {
      n: 73,
      g: "〜を機に（して）（をきに）",
      k: "をきに（して）",
      m: "Nhân cơ hội / Nhân dịp... (để bắt đầu một bước chuyển mới)",
      category: "time",
      f: "Trang trọng · Văn viết & Tiểu sử",
      fm: "N + を機に（して） / を機として",
      mc: "Nắm bắt dịp tốt A để mở ra giai đoạn mới B (thường mang ý nghĩa tích cực).",
      mt: "Gần giống 〜を契機に nhưng 〜を機に ngắn gọn hơn và thường gắn với sự khởi đầu thuận lợi.",
      nu: "Diễn tả việc tận dụng một sự kiện hoặc thời điểm đặc biệt làm cơ hội để thay đổi lối sống, phương thức hoặc bắt đầu điều mới.",
      cm: "Chỉ kết hợp trực tiếp với danh từ (N + を機に).",
      spec: {
        causeShort: "Cơ hội đổi mới (A)",
        effectShort: "Khởi đầu giai đoạn mới (B)",
        acts: [
          {
            title: "Thời điểm thuận lợi",
            caption: "Dịp chuyển nhà hoặc thăng chức (引っ越し).",
          },
          { title: "Nắm bắt cơ hội", caption: "Nhân dịp đó (～を機に)." },
          {
            title: "Đổi mới tích cực",
            caption: "Bắt đầu thói quen sống gọn gàng hơn.",
          },
        ],
      },
      examples: [
        {
          c: "Đời sống",
          j: "引[ひ]っ越[こ]しを機[き]に、不要[ふよう]な荷物[にもつ]を思[おも]い切[き]って処分[しょぶん]した。",
          v: "Nhân dịp chuyển nhà, tôi đã mạnh dạn vứt bỏ những đồ đạc không cần thiết.",
        },
        {
          c: "Công sở",
          j: "創立[そうりつ]50周年[しゅうねん]を機[き]に、会社[かいしゃ]のロゴマークを新[あたら]しくした。",
          v: "Nhân dịp kỷ niệm 50 năm thành lập, công ty đã đổi mới biểu trưng logo.",
        },
        {
          c: "Gia đình",
          j: "結婚[けっこん]を機[き]にして、二人[ふたり]で貯金[ちょきん]を始[はじ]めることにした。",
          v: "Nhân dịp kết hôn, hai vợ chồng tôi quyết định cùng nhau bắt đầu tiết kiệm tiền.",
        },
      ],
      dialogue: {
        a: {
          j: "最近[さいきん]、料理[りょうり]を始[はじ]めたんですか？",
          v: "Dạo này bạn mới bắt đầu nấu ăn à?",
        },
        b: {
          j: "ええ、一人暮[ひとりぐ]らしを始[はじ]めたのを機[き]に、自炊[じすい]に挑戦[ちょうせん]しています。",
          v: "Ừ, nhân dịp bắt đầu sống tự lập một mình, mình đang thử sức với việc tự nấu ăn.",
        },
      },
      comp: [
        [
          "〜を機に",
          "Nhân cơ hội / Nhân dịp",
          "Tận dụng một cột mốc làm cơ hội đổi mới tích cực.",
        ],
        [
          "〜を契機に",
          "Lấy... làm bước ngoặt",
          "Nhấn mạnh bước ngoặt lớn làm thay đổi cục diện.",
        ],
      ],
    },
    {
      n: 74,
      g: "〜うちに",
      k: "うちに",
      m: "Tranh thủ lúc / Trong khi (trạng thái A còn chưa thay đổi)",
      category: "time",
      fm: "Vる・Vている・Vない / Aい / Aな + な / N + の + うちに",
      mc: "Đồng hồ cát đang chảy: tranh thủ làm B trước khi trạng thái A biến mất!",
      mt: "Hay gặp: 冷めないうちに (lúc còn nóng), 若いうちに (lúc còn trẻ), 明るいうちに (lúc trời còn sáng).",
      nu: "1) Tranh thủ thực hiện hành động B trong khoảng thời gian trạng thái A còn duy trì. 2) Trong quá trình A diễn ra thì B tự nhiên xảy ra.",
      cm: "Không dùng cho khoảng thời gian cố định trên đồng hồ (như 'trong lúc 2 tiếng' phải dùng 間に).",
      spec: {
        causeShort: "Còn đang nóng / sáng (A)",
        effectShort: "Tranh thủ làm B ngay!",
        acts: [
          {
            title: "Trạng thái hiện tại A",
            caption: "Món ăn còn đang nóng hổi (冷めない).",
          },
          {
            title: "Khoảng thời gian vàng",
            caption: "Tranh thủ trước khi nguội (～うちに).",
          },
          {
            title: "Hành động kịp thời B",
            caption: "Thưởng thức ngay lúc ngon nhất.",
          },
        ],
      },
      examples: [
        {
          c: "Ẩm thực",
          j: "料理[りょうり]が冷[さ]めないうちに、どうぞ温[あたた]かいうちに召[め]し上[あ]がってください。",
          v: "Tranh thủ lúc món ăn chưa nguội, xin mời anh/chị dùng ngay khi còn nóng ạ.",
        },
        {
          c: "Tuổi trẻ",
          j: "若[わか]いうちに、いろいろな国[くに]へ行[い]って視野[しや]を広[ひろ]げておきたい。",
          v: "Tranh thủ lúc còn trẻ, tôi muốn đi nhiều quốc gia để mở rộng tầm nhìn.",
        },
        {
          c: "Học tập",
          j: "何回[なんかい]も声[こえ]に出[だ]して練習[れんしゅう]しているうちに、自然[しぜん]に覚[おぼ]えられるようになった。",
          v: "Trong lúc luyện đọc thành tiếng nhiều lần, tôi đã tự nhiên ghi nhớ được lúc nào không hay.",
        },
      ],
      dialogue: {
        a: {
          j: "暗[くら]くなる前[まえ]に山[やま]を下[お]りましょうか。",
          v: "Chúng ta xuống núi trước khi trời tối nhé?",
        },
        b: {
          j: "そうですね。まだ明[あか]るいうちに下山[げざん]したほうが安全[あんぜん]ですね。",
          v: "Đúng đấy. Tranh thủ lúc trời còn sáng mà xuống núi thì an toàn hơn.",
        },
      },
      comp: [
        [
          "〜うちに",
          "Tranh thủ lúc / Trong khi",
          "Làm B trước khi trạng thái A thay đổi.",
        ],
        [
          "〜最中に",
          "Đúng lúc đang cao trào",
          "Sự việc khác bất ngờ xen ngang đúng lúc đang làm A.",
        ],
      ],
    },
    {
      n: 75,
      g: "〜ないうちに",
      k: "ないうちに",
      m: "Trước khi (kịp xảy ra điều gì đó) / Nhân lúc chưa...",
      category: "time",
      fm: "Vない + うちに",
      mc: "Hành động nhanh ở B trước khi sự việc bất lợi A kịp diễn ra.",
      mt: "Hay gặp: 忘れないうちに (tranh thủ lúc chưa quên), 雨が降らないうちに (trước khi trời đổ mưa).",
      nu: "Nhấn mạnh việc thực hiện hành động B sớm trước khi một sự thay đổi hoặc sự việc không mong muốn A kịp xảy ra.",
      cm: "Động từ đứng trước luôn ở thể phủ định Vない (trừ những động từ mang nghĩa trạng thái chưa hoàn tất).",
      spec: {
        causeShort: "Chưa quên / Chưa mưa (A)",
        effectShort: "Ghi chép / Về nhà ngay (B)",
        acts: [
          {
            title: "Trước khi biến cố A tới",
            caption: "Ký ức vẫn còn mới, chưa kịp quên (忘れない).",
          },
          {
            title: "Hành động đón đầu",
            caption: "Tranh thủ trước lúc đó (～ないうちに).",
          },
          {
            title: "Hoàn thành an toàn B",
            caption: "Ghi chép ngay vào sổ tay.",
          },
        ],
      },
      examples: [
        {
          c: "Học tập",
          j: "忘[わす]れないうちに、今日習[きょうなら]った文法[ぶんぽう]をノートにメモしておこう。",
          v: "Tranh thủ lúc chưa quên, hãy ghi chú ngay mẫu ngữ pháp học hôm nay vào vở.",
        },
        {
          c: "Thời tiết",
          j: "雨[あめ]が降[ふ]り出[だ]さないうちに、急[いそ]いで家[いえ]に帰[かえ]りましょう。",
          v: "Trước khi trời kịp đổ mưa, chúng ta hãy mau về nhà thôi.",
        },
        {
          c: "Đời sống",
          j: "道[みち]が込[こ]まないうちに、朝早[あさはや]く出発[しゅっぱつ]することにした。",
          v: "Trước khi đường kịp tắc, tôi quyết định xuất phát từ sáng sớm.",
        },
      ],
      dialogue: {
        a: {
          j: "旅行[りょこう]の予約[よやく]、もう済[す]ませましたか？",
          v: "Bạn đã đặt vé cho chuyến du lịch chưa?",
        },
        b: {
          j: "うん、連休前[れんきゅうまえ]で満室[まんしつ]にならないうちに、昨日[きのう]予約[よやく]しておいたよ。",
          v: "Ừ, trước khi hết phòng dịp nghỉ lễ, hôm qua mình đã đặt trước rồi.",
        },
      },
      comp: [
        [
          "〜ないうちに",
          "Trước khi kịp... / Lúc chưa...",
          "Nhấn mạnh tính kịp thời để tránh bất lợi.",
        ],
        [
          "〜前に",
          "Trước khi...",
          "Trình tự thời gian trung tính thông thường.",
        ],
      ],
    },
    {
      n: 76,
      g: "〜てはじめて",
      k: "てはじめて",
      m: "Phải đến sau khi... mới (nhận ra giá trị hoặc sự thật)",
      category: "time",
      fm: "Vて + はじめて",
      mc: "Trước khi trải qua A thì không hề biết; chỉ sau khi thực sự trải nghiệm A mới ngộ ra B!",
      mt: "Hay đi với động từ nhận thức: 分かる (hiểu ra), 気づく (nhận ra), 知る (biết được).",
      nu: "Nhấn mạnh rằng một sự trải nghiệm trực tiếp ở vế trước là điều kiện mở mắt giúp người nói nhận ra sự thật ở vế sau.",
      cm: "Vế sau thường là các động từ chỉ sự nhận thức, cảm nhận (分かる, 知る, ありがたみを感じる).",
      spec: {
        causeShort: "Trải nghiệm thực tế (A)",
        effectShort: "Lần đầu ngộ ra (B)",
        acts: [
          {
            title: "Trước khi trải nghiệm",
            caption: "Chưa từng sống xa gia đình nên chưa hiểu.",
          },
          {
            title: "Trải qua cột mốc A",
            caption: "Sau khi tự lập một mình (一人暮らしをして).",
          },
          {
            title: "Nhận thức sâu sắc B",
            caption: "Mới thấu hiểu sự vất vả của cha mẹ.",
          },
        ],
      },
      examples: [
        {
          c: "Gia đình",
          j: "一人暮[ひとりぐ]らしをしてはじめて、親[おや]のありがたみがよく分[わ]かった。",
          v: "Phải đến sau khi sống tự lập một mình, tôi mới thấu hiểu được công ơn của cha mẹ.",
        },
        {
          c: "Sức khỏe",
          j: "病気[びょうき]になってはじめて、健康[けんこう]の大切[たいせつ]さに気[き]づく人[ひと]が多[おお]い。",
          v: "Nhiều người phải đến khi mắc bệnh rồi mới nhận ra tầm quan trọng của sức khỏe.",
        },
        {
          c: "Ngôn ngữ",
          j: "日本[にほん]に住[す]んでみてはじめて、教科書[きょうかしょ]には載[の]っていない表現[ひょうげん]をたくさん知[し]った。",
          v: "Phải đến khi sống thử ở Nhật, tôi mới biết nhiều cách diễn đạt không có trong sách giáo khoa.",
        },
      ],
      dialogue: {
        a: {
          j: "子育ては想像[そうぞう]していたより大変[たいへん]ですか？",
          v: "Nuôi con nhỏ vất vả hơn những gì bạn tưởng tượng à?",
        },
        b: {
          j: "ええ、実際[じっさい]に自分[じぶん]が親[おや]になってはじめて、毎日[まいにち]の大変[たいへん]さが分[わ]かりました。",
          v: "Vâng, phải đến khi thực sự làm cha mẹ rồi mới hiểu được nỗi vất vả mỗi ngày.",
        },
      },
      comp: [
        [
          "〜てはじめて",
          "Phải đến sau khi... mới...",
          "Nhấn mạnh nhận thức mới nảy sinh sau trải nghiệm.",
        ],
        ["〜てから", "Sau khi...", "Chỉ trình tự hành động thông thường."],
      ],
    },
    {
      n: 77,
      g: "〜か〜ないかのうちに",
      k: "か〜ないかのうちに",
      m: "Vừa mới... thì gần như đồng thời... (hai việc nối tiếp sát nút)",
      category: "time",
      fm: "Vる / Vた + か + Vない + かのうちに",
      mc: "Hành động A vừa mới chạm vạch kết thúc thì hành động B đã nổ ra ngay tích tắc!",
      mt: "Lặp lại cùng một động từ: ベルが鳴るか鳴らないかのうちに (chuông vừa reo lên đã...).",
      nu: "Diễn tả khoảng cách thời gian giữa hai sự việc gần như bằng không, sự việc sau diễn ra ngay khoảnh khắc sự việc trước vừa dứt.",
      cm: "Không dùng ý chí của người nói ở vế sau; hai động từ ở vế trước phải là cùng một động từ.",
      spec: {
        causeShort: "Chuông vừa reo (A)",
        effectShort: "Học sinh ùa ra ngay (B)",
        acts: [
          {
            title: "Khoảnh khắc A",
            caption: "Tiếng chuông hết giờ vừa cất lên (鳴るか鳴らないか).",
          },
          {
            title: "Độ trễ bằng 0",
            caption: "Gần như cùng một tích tắc (～のうちに).",
          },
          {
            title: "Hành động B tức thì",
            caption: "Học sinh đã ào ra khỏi lớp.",
          },
        ],
      },
      examples: [
        {
          c: "Trường học",
          j: "チャイムが鳴[な]るか鳴[な]らないかのうちに、生徒[せいと]たちは教室[きょうしつ]を飛[と]び出[だ]した。",
          v: "Tiếng chuông vừa mới reo lên thì gần như ngay lập tức học sinh đã chạy ùa ra khỏi lớp.",
        },
        {
          c: "Đời sống",
          j: "彼[かれ]はベッドに横[よこ]になるかならないかのうちに、ぐっすり眠[ねむ]ってしまった。",
          v: "Anh ấy vừa mới ngả lưng xuống giường thì gần như ngay lập tức đã ngủ say sưa.",
        },
        {
          c: "Giao thông",
          j: "ドアが閉[し]まるか閉[し]まらないかのうちに、電車[でんしゃ]が動[うご]き出[だ]した。",
          v: "Cửa vừa mới khép lại thì tàu điện đã lập tức lăn bánh.",
        },
      ],
      dialogue: {
        a: {
          j: "人気[にんき]コンサートのチケット、買[か]えましたか？",
          v: "Vé buổi hòa nhạc nổi tiếng bạn có mua được không?",
        },
        b: {
          j: "いいえ、発売開始[はつばいかいし]の10時[じ]になるかならないかのうちに完売[かんばい]してしまいました。",
          v: "Không, vừa mới điểm đúng 10 giờ mở bán thì vé đã bán hết sạch ngay lập tức.",
        },
      },
      comp: [
        [
          "〜か〜ないかのうちに",
          "Vừa mới... thì gần như đồng thời...",
          "Nhấn mạnh độ trễ gần như bằng 0 giữa A và B.",
        ],
        [
          "〜た途端に",
          "Vừa mới... thì bất ngờ...",
          "Dùng một động từ thể た, nhấn mạnh sự bất ngờ.",
        ],
      ],
    },
    {
      n: 78,
      g: "〜が早いか（がはやいか）",
      k: "がはやいか",
      m: "Vừa mới... đã lập tức... (hành động nối tiếp cực nhanh)",
      category: "time",
      f: "Trang trọng · Văn viết & Tường thuật sinh động",
      fm: "Vる + が早いか",
      mc: "Động tác A vừa dứt là chủ thể lập tức bật sang hành động B nhanh như chớp.",
      mt: "Đi trực tiếp với động từ thể từ điển Vる (起きるが早いか — vừa thức dậy đã...).",
      nu: "Miêu tả một chuỗi hành động diễn ra liên tiếp với tốc độ cực nhanh của người khác hoặc hiện tượng.",
      cm: "Không dùng cho chính bản thân người nói hay câu mệnh lệnh; trước が早いか luôn là Vる.",
      spec: {
        causeShort: "Vừa thức dậy (A)",
        effectShort: "Lập tức chạy ra khỏi nhà (B)",
        acts: [
          {
            title: "Động tác khởi đầu A",
            caption: "Nhìn đồng hồ thấy muộn giờ (起きる).",
          },
          {
            title: "Tốc độ chớp nhoáng",
            caption: "Vừa mới... đã lập tức (～が早いか).",
          },
          {
            title: "Hành động tiếp theo B",
            caption: "Vơ vội chiếc cặp chạy ra khỏi nhà.",
          },
        ],
      },
      examples: [
        {
          c: "Đời sống",
          j: "息子[むすこ]は「ただいま」と言[い]うが早[はや]いか、カバンを置[お]いて遊[あそ]びに出[で]かけてしまった。",
          v: "Con trai tôi vừa mới nói 'Con đã về' là đã quăng cặp chạy đi chơi mất rồi.",
        },
        {
          c: "Thời tiết",
          j: "空[そら]がピカッと光[ひか]るが早[はや]いか、ものすごい雷[かみなり]の音[おと]が響[ひび]いた。",
          v: "Bầu trời vừa lóe sáng lên là tiếng sấm vang rền đã dội xuống ngay lập tức.",
        },
        {
          c: "Công sở",
          j: "彼[かれ]は電話[でんわ]を切[き]るが早[はや]いか、慌[あわ]てて会議室[かいぎしつ]へ走[はし]って行[い]った。",
          v: "Anh ấy vừa gác máy điện thoại là đã vội vàng chạy ngay vào phòng họp.",
        },
      ],
      dialogue: {
        a: {
          j: "田中[たなか]さん、もう帰[かえ]ってしまったんですか？",
          v: "Anh Tanaka đã về mất rồi à?",
        },
        b: {
          j: "ええ、終業[しゅうぎょう]のベルが鳴[な]るが早[はや]いか、オフィスを飛[と]び出[だ]していきましたよ。",
          v: "Ừ, chuông hết giờ làm vừa reo lên là anh ấy đã lao vút ra khỏi văn phòng rồi.",
        },
      },
      comp: [
        [
          "〜が早いか",
          "Vừa mới... đã lập tức...",
          "Văn viết sinh động, nhấn mạnh tốc độ hành động nhanh.",
        ],
        [
          "〜や否や",
          "Vừa mới... thì ngay sau đó...",
          "Trang trọng hơn, hay dùng trong tiểu thuyết, tường thuật.",
        ],
      ],
    },
    {
      n: 79,
      g: "〜や否や（やいなや）",
      k: "やいなや",
      m: "Vừa mới... thì ngay lập tức... (văn viết trang trọng)",
      category: "time",
      f: "Rất trang trọng · Văn viết & Báo chí",
      fm: "Vる + や否や",
      mc: "Sự việc A vừa mới xảy ra thì sự việc B lập tức ập đến ngay sau đó.",
      mt: "否や (phủ định hay không) = vừa mới A hay chưa kịp gì thì đã B.",
      nu: "Cách diễn đạt trang trọng của 〜たとたんに trong văn viết, miêu tả hai sự việc diễn ra nối tiếp tức thì.",
      cm: "Không dùng cho hành động chủ ý của người nói ở vế sau.",
      spec: {
        causeShort: "Tin tức vừa công bố (A)",
        effectShort: "Cổ phiếu lập tức biến động (B)",
        acts: [
          {
            title: "Sự kiện A phát sinh",
            caption: "Tin tức quan trọng vừa được đăng tải (発表される).",
          },
          { title: "Phản ứng tức thời", caption: "Ngay lập tức (～や否や)." },
          {
            title: "Diễn biến B xảy ra",
            caption: "Thị trường lập tức phản ứng mạnh.",
          },
        ],
      },
      examples: [
        {
          c: "Tin tức",
          j: "そのニュースが報道[ほうどう]されるや否[いな]や、テレビ局[きょく]に問い合わせの電話[でんわ]が殺到[さっとう]した。",
          v: "Bản tin đó vừa được phát sóng thì ngay lập tức các cuộc gọi hỏi thăm đã đổ dồn về đài truyền hình.",
        },
        {
          c: "Văn học",
          j: "彼[かれ]は部屋[へや]に駆け込[か]むや否[いな]や、机[つくえ]の上[うえ]の書類[しょるい]を掴[つか]み取[と]った。",
          v: "Anh ấy vừa lao vào phòng thì ngay lập tức chộp lấy tập tài liệu trên bàn.",
        },
        {
          c: "Thời tiết",
          j: "飛行機[ひこうき]が離陸[りりく]するや否[いな]や、窓[まど]の外[そと]は一面[いちめん]の雲海[うんかい]になった。",
          v: "Máy bay vừa cất cánh thì ngay lập tức ngoài cửa sổ đã biến thành biển mây trắng xóa.",
        },
      ],
      dialogue: {
        a: {
          j: "新サービスへの反響[はんきょう]はどうでしたか？",
          v: "Phản hồi đối với dịch vụ mới thế nào ạ?",
        },
        b: {
          j: "サイトを公開[こうかい]するや否[いな]や、数千件[すうせんけん]のアクセスが集中[しゅうちゅう]しました。",
          v: "Ngay khi vừa công khai trang web, hàng nghìn lượt truy cập đã đổ dồn về ngay lập tức.",
        },
      },
      comp: [
        [
          "〜や否や",
          "Vừa mới... thì ngay lập tức...",
          "Rất trang trọng, chuyên dùng trong văn viết, tường thuật.",
        ],
        [
          "〜が早いか",
          "Vừa mới... đã vội...",
          "Nhấn mạnh động tác nhanh chóng của chủ thể.",
        ],
      ],
    },
    {
      n: 80,
      g: "〜そばから",
      k: "そばから",
      m: "Hễ cứ vừa mới... thì lại... (sự việc lặp đi lặp lại không dứt)",
      category: "time",
      fm: "Vる / Vた + そばから",
      mc: "Vừa mới làm xong việc A ở bên này thì bên kia lại hỏng/quên ngay lập tức — lặp lại mãi!",
      mt: "Hay gặp: 覚えるそばから忘れる (hễ cứ vừa học thuộc xong lại quên ngay).",
      nu: "Diễn tả hành động A vừa mới thực hiện xong thì sự việc B (thường trái mong đợi) lại xảy ra liên tiếp nhiều lần, gây cảm giác chán nản, bất lực.",
      cm: "Không dùng cho sự việc chỉ xảy ra một lần duy nhất.",
      spec: {
        causeShort: "Vừa dọn / Vừa học (A)",
        effectShort: "Lại bày / Lại quên (B)",
        acts: [
          {
            title: "Hành động A hoàn tất",
            caption: "Vừa mới dọn dẹp đồ chơi gọn gàng (片付ける).",
          },
          {
            title: "Vòng lặp không dứt",
            caption: "Ngay bên cạnh đó lại... (～そばから).",
          },
          {
            title: "Trạng thái lặp lại B",
            caption: "Đứa trẻ lại bày bừa ra ngay lập tức.",
          },
        ],
      },
      examples: [
        {
          c: "Học tập",
          j: "新[あたら]しい英単語[えいたんご]を覚[おぼ]えるそばから忘[わす]れてしまうので、なかなか増[ふ]えない。",
          v: "Hễ cứ vừa học thuộc từ vựng tiếng Anh mới xong lại quên ngay nên vốn từ mãi chẳng tăng.",
        },
        {
          c: "Gia đình",
          j: "部屋[へや]を片付[かたづ]けるそばから、子供[こども]がおもちゃを散[ち]らかすのできりがない。",
          v: "Hễ cứ vừa dọn phòng xong thì con lại bày bừa đồ chơi ra nên chẳng bao giờ hết việc.",
        },
        {
          c: "Công sở",
          j: "送[おく]られてくるメールに返信[へんしん]するそばから、次[つぎ]のメールが届[とど]く。",
          v: "Hễ cứ vừa trả lời xong email gửi tới thì email tiếp theo lại đến.",
        },
      ],
      dialogue: {
        a: {
          j: "雪かき、本当[ほんとう]に大変[たいへん]そうですね。",
          v: "Việc xúc tuyết vất vả thật đấy nhỉ.",
        },
        b: {
          j: "ええ、せっかく道[みち]の雪[ゆき]をかいたそばから、また新[あたら]しく積[つ]もってしまうんです。",
          v: "Vâng, mất công xúc tuyết trên đường xong thì tuyết mới lại rơi phủ đầy ngay lập tức.",
        },
      },
      comp: [
        [
          "〜そばから",
          "Hễ cứ vừa... thì lại...",
          "Nhấn mạnh tính lặp đi lặp lại nhiều lần gây mệt mỏi.",
        ],
        [
          "〜た途端に",
          "Vừa mới... thì bất ngờ...",
          "Chỉ biến cố xảy ra một lần tại thời điểm cụ thể.",
        ],
      ],
    },
    {
      n: 81,
      g: "〜たびに",
      k: "たびに",
      m: "Mỗi lần / Cứ mỗi khi... thì lại...",
      category: "time",
      fm: "Vる / N + の + たびに",
      mc: "Cứ hễ lặp lại sự kiện A lần nào là y như rằng B cũng xảy ra lần đó.",
      mt: "Danh từ phải có の (旅行のたびに — mỗi lần đi du lịch).",
      nu: "Diễn tả một quy luật lặp lại: bất cứ khi nào sự việc A diễn ra thì sự việc B cũng luôn đi kèm.",
      cm: "Không dùng cho thói quen hằng ngày cố định như thức dậy hay đánh răng (dùng 毎日 hoặc いつも).",
      spec: {
        causeShort: "Mỗi lần nghe bài hát A",
        effectShort: "Lại nhớ kỷ niệm B",
        acts: [
          {
            title: "Tín hiệu lặp lại A",
            caption: "Cứ mỗi lần nghe lại giai điệu cũ (聞く).",
          },
          { title: "Quy luật gắn kết", caption: "Mỗi lần như thế (～たびに)." },
          {
            title: "Phản ứng lặp lại B",
            caption: "Kỷ niệm thời sinh viên lại ùa về.",
          },
        ],
      },
      examples: [
        {
          c: "Cảm xúc",
          j: "この写真[しゃしん]を見[み]るたびに、学生時代[がくせいじだい]の楽[たの]しい思[おも]い出[で]がよみがえる。",
          v: "Mỗi lần nhìn bức ảnh này, những kỷ niệm vui vẻ thời sinh viên lại ùa về.",
        },
        {
          c: "Đời sống",
          j: "彼[かれ]は出張[しゅっちょう]のたびに、いつも私[わたし]たちにお土産[みやげ]を買[か]ってきてくれる。",
          v: "Mỗi lần đi công tác, anh ấy đều luôn mua quà về cho chúng tôi.",
        },
        {
          c: "Thể thao",
          j: "試合[しあい]を重ねるたびに、チームの団結力[だんけつりょく]が強[つよ]くなっている。",
          v: "Cứ mỗi lần trải qua thêm một trận đấu, tinh thần đoàn kết của đội lại mạnh mẽ hơn.",
        },
      ],
      dialogue: {
        a: {
          j: "この曲[きょく]、よく聴[き]いていますね。",
          v: "Bạn hay nghe bài hát này nhỉ.",
        },
        b: {
          j: "うん、落ち込[おちこ]んだ時にこの曲[きょく]を聴[き]くたびに、元気[げんき]がもらえるんだ。",
          v: "Ừ, mỗi lần nghe bài này lúc chán nản là mình lại được tiếp thêm năng lượng.",
        },
      },
      comp: [
        [
          "〜たびに",
          "Mỗi lần / Cứ mỗi khi...",
          "Sự việc B luôn đi kèm mỗi khi A xảy ra.",
        ],
        [
          "〜おきに",
          "Cứ cách mỗi... (khoảng cách đều)",
          "Chỉ chu kỳ đều đặn về thời gian hoặc không gian (1時間おきに).",
        ],
      ],
    },
    {
      n: 82,
      g: "〜につれて",
      k: "につれて",
      m: "Cùng với / Càng... thì càng... (biến đổi kéo theo một chiều)",
      category: "degree",
      fm: "Vる (động từ biến đổi) / N (danh từ biến đổi) + につれて",
      mc: "Khi đại lượng A tăng/giảm dần thì đại lượng B cũng tự nhiên biến đổi theo.",
      mt: "Hay gặp: 年をとるにつれて (càng lớn tuổi thì...), 近づくにつれて (càng đến gần thì...).",
      nu: "Diễn tả sự biến đổi song song tự nhiên: khi A thay đổi dần thì B cũng thay đổi tương ứng theo một chiều.",
      cm: "Không dùng với câu mệnh lệnh hay ý chí cá nhân ở vế sau.",
      spec: {
        acts: [
          {
            title: "Mức độ A tăng dần",
            caption: "Thời gian trôi qua, tuổi tác lớn dần.",
          },
          {
            title: "Biến đổi kéo theo",
            caption: "Tỷ lệ thuận tự nhiên (～につれて).",
          },
          {
            title: "Mức độ B thay đổi",
            caption: "Suy nghĩ cũng chín chắn hơn.",
          },
        ],
      },
      examples: [
        {
          c: "Cuộc sống",
          j: "年[とし]をとるにつれて、食[しょく]の好[この]みも少[すこ]しずつ変[か]わってきた。",
          v: "Cùng với việc lớn tuổi hơn, khẩu vị ăn uống cũng dần thay đổi.",
        },
        {
          c: "Du lịch",
          j: "山頂[さんちょう]に近[ちか]づくにつれて、気温[きおん]がだんだん低[ひく]くなってきた。",
          v: "Càng tiến gần lên đỉnh núi, nhiệt độ càng dần hạ thấp xuống.",
        },
        {
          c: "Xã hội",
          j: "インターネットの普及[ふきゅう]につれて、生活[せいかつ]スタイルも大[おお]きく変化[へんか]した。",
          v: "Cùng với sự phổ cập của internet, phong cách sống cũng thay đổi mạnh mẽ.",
        },
      ],
      dialogue: {
        a: {
          j: "試験日[しけんび]がもうすぐですね。",
          v: "Ngày thi sắp tới rồi nhỉ.",
        },
        b: {
          j: "ええ、本番[ほんばん]が近[ちか]づくにつれて、だんだん緊張[きんちょう]が高[たか]まってきました。",
          v: "Vâng, càng đến gần ngày thi thật, sự căng thẳng càng dần tăng lên.",
        },
      },
      comp: [
        [
          "〜につれて",
          "Cùng với / Càng... càng...",
          "Biến đổi tự nhiên kéo theo một chiều, không dùng ý chí.",
        ],
        [
          "〜にしたがって",
          "Theo đà / Kéo theo...",
          "Trang trọng hơn, dùng được cả quy tắc hoặc sự biến đổi.",
        ],
      ],
    },
    {
      n: 83,
      g: "〜にしたがって",
      k: "にしたがって",
      m: "Cùng với... / Tuân theo (chỉ thị, quy tắc, kế hoạch)...",
      category: "degree",
      f: "Trang trọng · Văn viết & Hướng dẫn",
      fm: "Vる / N + にしたがって（・にしたがい）",
      mc: "1) Sự biến đổi A kéo theo biến đổi B. 2) Làm đúng theo chỉ dẫn/quy luật A.",
      mt: "従う (tuân theo / đi theo) -> có cả nghĩa 'tuân theo chỉ thị' và 'biến đổi theo đà'.",
      nu: "1) Biến đổi song song (trang trọng hơn 〜につれて). 2) Hành động tuân thủ theo luật lệ, hướng dẫn hoặc mệnh lệnh.",
      cm: "Khi mang nghĩa 'biến đổi theo', vế sau không dùng ý chí cá nhân.",
      spec: {
        acts: [
          {
            title: "Đà biến đổi / Quy tắc A",
            caption: "Tiến sâu vào trong hang động hoặc theo chỉ dẫn.",
          },
          {
            title: "Chuyển biến tương ứng",
            caption: "Kéo theo sự thay đổi (～にしたがって).",
          },
          {
            title: "Trạng thái / Hành động B",
            caption: "Đường đi càng lúc càng hẹp lại.",
          },
        ],
      },
      examples: [
        {
          c: "Thiên nhiên",
          j: "森[もり]の奥[おく]へ進[すす]むにしたがって、道[みち]が細[ほそ]く暗[くら]くなっていった。",
          v: "Càng tiến sâu vào trong rừng, con đường càng trở nên nhỏ hẹp và tối tăm hơn.",
        },
        {
          c: "Công sở",
          j: "マニュアルの指示[しじ]にしたがって、機械[きかい]の初期設定[しょきせってい]を行[おこな]ってください。",
          v: "Vui lòng thực hiện cài đặt ban đầu cho máy móc theo đúng chỉ dẫn của sổ tay hướng dẫn.",
        },
        {
          c: "Kinh tế",
          j: "都市[とし]が発展[はってん]するにしたがい、交通渋滞[こうつうじゅうたい]の問題[もんだい]が深刻化[しんこくか]した。",
          v: "Cùng với sự phát triển của đô thị, vấn đề ùn tắc giao thông ngày càng trầm trọng.",
        },
      ],
      dialogue: {
        a: {
          j: "避難訓練[ひなんくんれん]はどこへ移動[いどう]すればいいですか？",
          v: "Diễn tập sơ tán thì di chuyển tới đâu vậy ạ?",
        },
        b: {
          j: "係員[かかりいん]の誘導[ゆうどう]にしたがって、校庭[こうてい]へ集[あつ]まってください。",
          v: "Mọi người hãy tuân theo sự hướng dẫn của nhân viên phụ trách và tập trung ra sân trường nhé.",
        },
      },
      comp: [
        [
          "〜にしたがって",
          "Cùng với... / Tuân theo...",
          "Có 2 nghĩa: biến đổi song song (trang trọng) và tuân thủ chỉ dẫn.",
        ],
        [
          "〜につれて",
          "Cùng với / Càng... càng...",
          "Chỉ dùng cho sự biến đổi tự nhiên theo một chiều.",
        ],
      ],
    },
    {
      n: 84,
      g: "〜とともに",
      k: "とともに",
      m: "Cùng với / Đồng thời với... (diễn ra song song hoặc cùng đối tượng)",
      category: "addition",
      f: "Trang trọng · Văn viết, Phát biểu & Tin tức",
      fm: "Vる / Aい / Aな + である / N + (である) + とともに",
      mc: "1) Cùng làm với ai đó. 2) Hai trạng thái/biến đổi diễn ra đồng thời.",
      mt: "Hay gặp: 時代の変化とともに (cùng với sự thay đổi của thời đại), 家族とともに (cùng với gia đình).",
      nu: "Có 3 sắc thái: (1) Cùng hành động với ai; (2) Hai đặc điểm cùng tồn tại đồng thời; (3) Biến đổi song song theo thời gian.",
      cm: "Văn phong trang trọng, lịch sự; hội thoại hằng ngày dùng 〜と一緒に.",
      spec: {
        actor: "Cộng đồng",
        effectShort: "Song hành cùng thời gian / con người",
        acts: [
          {
            title: "Yếu tố đồng hành A",
            caption: "Thời đại công nghệ phát triển (時代の変化).",
          },
          {
            title: "Song hành (～とともに)",
            caption: "Diễn ra đồng thời cùng lúc.",
          },
          {
            title: "Kết quả song song B",
            caption: "Cách giao tiếp của con người cũng đổi mới.",
          },
        ],
      },
      examples: [
        {
          c: "Xã hội",
          j: "時代[じだい]の変化[へんか]とともに、家族[かぞく]のあり方[かた]も多様化[たようか]している。",
          v: "Cùng với sự thay đổi của thời đại, mô hình gia đình cũng đang đa dạng hóa.",
        },
        {
          c: "Lễ nghi",
          j: "卒業[そつぎょう]の喜[よろこ]びとともに、友人[ゆうじん]と別[わかれ]れる寂[さび]しさがこみ上[あ]げてきた。",
          v: "Cùng với niềm vui tốt nghiệp, nỗi buồn phải chia tay bạn bè cũng dâng trào.",
        },
        {
          c: "Gia đình",
          j: "年末年始[ねんまつねんし]は故郷[こきょう]に帰[かえ]り、家族[かぞく]とともにゆっくり過[す]ごしたい。",
          v: "Dịp cuối năm đầu năm tôi muốn về quê và nghỉ ngơi thư thái cùng gia đình.",
        },
      ],
      dialogue: {
        a: {
          j: "新製品[しんせいひん]はどんな特徴[とくちょう]を持[も]っていますか？",
          v: "Sản phẩm mới có những đặc điểm gì vậy ạ?",
        },
        b: {
          j: "操作[そうさ]が簡単[かんたん]であるとともに、デザイン性[せい]にも優[すぐ]れています。",
          v: "Sản phẩm vừa dễ thao tác đồng thời cũng vượt trội về mặt thiết kế.",
        },
      },
      comp: [
        [
          "〜とともに",
          "Cùng với / Đồng thời với",
          "Trang trọng, dùng cho cả người đồng hành, tính chất song song và biến đổi.",
        ],
        [
          "〜につれて",
          "Càng... càng...",
          "Chỉ dùng cho sự biến đổi tự nhiên kéo theo.",
        ],
      ],
    },
    {
      n: 85,
      g: "〜に伴って（にともなって）",
      k: "にともなって",
      m: "Kéo theo / Đi kèm với (biến động lớn ở A dẫn tới thay đổi B)",
      category: "degree",
      f: "Trang trọng · Tin tức, Kinh tế & Báo cáo",
      fm: "Vる / N + に伴って（・に伴い・に伴う＋N）",
      mc: "Biến động lớn A xảy ra kéo theo hệ quả tất yếu B đi kèm.",
      mt: "伴う (đi kèm/tháp tùng) -> hay đi với 人口の増加 (tăng dân số), 台風の接近 (bão áp sát).",
      nu: "Diễn tả một sự thay đổi hoặc sự kiện lớn xảy ra kéo theo một thay đổi hoặc ảnh hưởng khác đi kèm.",
      cm: "Bổ nghĩa danh từ phía sau dùng 〜に伴う (ví dụ: 引っ越しに伴う手続き — thủ tục đi kèm việc chuyển nhà).",
      spec: {
        acts: [
          {
            title: "Biến động gốc A",
            caption: "Dân số đô thị tăng nhanh (人口の増加).",
          },
          {
            title: "Kéo theo tất yếu",
            caption: "Đi kèm với biến động đó (～に伴って).",
          },
          {
            title: "Hệ quả đi kèm B",
            caption: "Nhu cầu nhà ở và trường học tăng theo.",
          },
        ],
      },
      examples: [
        {
          c: "Kinh tế",
          j: "経済[けいざい]のグローバル化[か]に伴[ともな]って、英語力[えいごりょく]を重視[じゅうし]する企業[きぎょう]が増[ふ]えた。",
          v: "Cùng với quá trình toàn cầu hóa kinh tế, các doanh nghiệp coi trọng năng lực tiếng Anh đã tăng lên.",
        },
        {
          c: "Giao thông",
          j: "台風[たいふう]の接近[せっきん]に伴[ともな]い、午後[ごご]から新幹線[しんかんせん]の運転[うんてん]が見合[みあ]わされる予定[よてい]だ。",
          v: "Kéo theo việc bão áp sát, tàu Shinkansen dự kiến sẽ tạm ngừng chạy từ buổi chiều.",
        },
        {
          c: "Đời sống",
          j: "転勤[てんきん]に伴[ともな]う引[ひ]っ越[こ]し費用[ひよう]は、すべて会社[かいしゃ]が負担[ふたん]してくれる。",
          v: "Chi phí chuyển nhà đi kèm với việc thuyên chuyển công tác đều được công ty chi trả.",
        },
      ],
      dialogue: {
        a: {
          j: "来月[らいげつ]から新[あたら]しいシステムに切り替[きか]わりますね。",
          v: "Từ tháng sau sẽ chuyển sang hệ thống mới nhỉ.",
        },
        b: {
          j: "はい、システム移行[いこう]に伴[ともな]って、操作[そうさ]マニュアルも改訂[かいてい]されました。",
          v: "Vâng, đi kèm với việc chuyển đổi hệ thống thì sổ tay hướng dẫn thao tác cũng đã được sửa đổi.",
        },
      },
      comp: [
        [
          "〜に伴って",
          "Kéo theo / Đi kèm với",
          "Trang trọng, nhấn mạnh biến động A kéo theo thay đổi B.",
        ],
        [
          "〜につれて",
          "Càng... càng...",
          "Nhấn mạnh tiến trình biến đổi từ từ, liên tục.",
        ],
      ],
    },
    {
      n: 86,
      g: "〜に応じて（におうじて）",
      k: "におうじて",
      m: "Tùy theo / Đáp ứng phù hợp với (nhu cầu, năng lực, hoàn cảnh)",
      category: "basis",
      fm: "N + に応じて（・に応じ・に応じた＋N）",
      mc: "Điều chỉnh phương án B linh hoạt sao cho khớp với từng mức độ A.",
      mt: "Hay gặp: 年齢に応じて (tùy theo độ tuổi), 予算に応じて (tùy theo ngân sách).",
      nu: "Diễn tả hành động hoặc chế độ được điều chỉnh đa dạng, phù hợp với từng đối tượng, hoàn cảnh hoặc yêu cầu cụ thể.",
      cm: "Bổ nghĩa cho danh từ đứng sau dùng 〜に応じた (ví dụ: レベルに応じたクラス).",
      spec: {
        actor: "Người điều chỉnh",
        effectShort: "Linh hoạt khớp với từng mức A",
        acts: [
          {
            title: "Các mức độ khác nhau A",
            caption: "Trình độ sơ cấp, trung cấp, cao cấp (レベル).",
          },
          {
            title: "Điều chỉnh phù hợp",
            caption: "Tùy theo từng đối tượng (～に応じて).",
          },
          {
            title: "Giải pháp tương thích B",
            caption: "Phân chia lớp học và giáo trình phù hợp.",
          },
        ],
      },
      examples: [
        {
          c: "Giáo dục",
          j: "この語学学校[ごがくがっこう]では、学生[がくせい]のレベルに応[おう]じてクラスを分[わ]けている。",
          v: "Tại trường ngoại ngữ này, các lớp học được phân chia tùy theo trình độ của học viên.",
        },
        {
          c: "Dịch vụ",
          j: "お客様[きゃくさま]のご予算[よさん]に応[おう]じた旅行[りょこう]プランをご提案[ていあん]いたします。",
          v: "Chúng tôi sẽ đề xuất kế hoạch du lịch phù hợp với ngân sách của quý khách.",
        },
        {
          c: "Sức khỏe",
          j: "体力[たいりょく]に応[おう]じて無理[むり]のない運動[うんどう]を続[つづ]けることが大切[たいせつ]だ。",
          v: "Điều quan trọng là duy trì vận động vừa sức tùy theo thể lực của bản thân.",
        },
      ],
      dialogue: {
        a: {
          j: "このジムは初心者[しょしんしゃ]でも通[かよ]えますか？",
          v: "Phòng gym này người mới bắt đầu cũng đi tập được chứ ạ?",
        },
        b: {
          j: "はい、一人一人[ひとりひとり]の目的[もくてき]に応[おう]じてトレーナーがメニューを作[つく]ってくれますよ。",
          v: "Được chứ, huấn luyện viên sẽ lên thực đơn tập luyện tùy theo mục tiêu của từng người đấy.",
        },
      },
      comp: [
        [
          "〜に応じて",
          "Tùy theo / Phù hợp với",
          "Điều chỉnh đa dạng để tương thích với từng đối tượng/điều kiện.",
        ],
        [
          "〜にこたえて",
          "Đáp lại (kỳ vọng/yêu cầu)",
          "Hành động đáp ứng mong mỏi từ người khác.",
        ],
      ],
    },
    {
      n: 87,
      g: "〜に沿って（にそって）",
      k: "にそって",
      m: "Dọc theo (con đường, bờ sông) / Tuân theo (kế hoạch, phương châm)",
      category: "basis",
      fm: "N + に沿って（・に沿い・に沿った＋N）",
      mc: "Đi men theo đường ray đã vạch sẵn (đường vật lý hoặc bản kế hoạch, chủ đề).",
      mt: "沿う (dọc theo) -> 方針に沿って (theo đúng phương châm), 川に沿って (dọc theo bờ sông).",
      nu: "1) Di chuyển hoặc bố trí dọc theo một tuyến đường, bờ biển. 2) Thực hiện công việc bám sát theo kế hoạch, chủ đề hoặc phương châm đã định.",
      cm: "Bổ nghĩa danh từ phía sau dùng 〜に沿った (ví dụ: テーマに沿った作文).",
      spec: {
        actor: "Người thực hiện",
        effectShort: "Bám sát tuyến / kế hoạch A",
        acts: [
          {
            title: "Lộ trình định sẵn A",
            caption: "Bản kế hoạch chi tiết đã phê duyệt (計画).",
          },
          {
            title: "Bám sát trục chính",
            caption: "Thực hiện đúng hướng (～に沿って).",
          },
          {
            title: "Triển khai chuẩn xác B",
            caption: "Dự án đi đúng quỹ đạo đề ra.",
          },
        ],
      },
      examples: [
        {
          c: "Công sở",
          j: "最初[さいしょ]に決[き]めた計画[けいかく]に沿[そ]って、プロジェクトを着実[ちゃくじつ]に進[すす]めていこう。",
          v: "Chúng ta hãy triển khai dự án một cách chắc chắn bám sát theo kế hoạch đã định ban đầu.",
        },
        {
          c: "Địa lý",
          j: "川[かわ]に沿[そ]って桜並木[さくらなみき]が続[つづ]いており、春[はる]には多[おお]くの花見客[はなみきゃく]でにぎわう。",
          v: "Hàng cây hoa anh đào trải dài dọc theo bờ sông, mùa xuân thu hút rất đông du khách ngắm hoa.",
        },
        {
          c: "Học tập",
          j: "与えられたテーマに沿[そ]った意見[いけん]を800字以内[じいない]で述[の]べなさい。",
          v: "Hãy trình bày ý kiến bám sát chủ đề được giao trong vòng 800 chữ.",
        },
      ],
      dialogue: {
        a: {
          j: "駅[えき]から美術館[びじゅつかん]まではどうやって行[い]けばいいですか？",
          v: "Từ nhà ga đến bảo tàng mỹ thuật đi đường nào thì được ạ?",
        },
        b: {
          j: "駅[えき]を出[で]て、この大通[おおどお]りに沿[そ]ってまっすぐ10分[ぷん]ほど歩[ある]くと左手[ひだりて]に見[み]えますよ。",
          v: "Ra khỏi ga, bạn cứ đi thẳng dọc theo đại lộ này khoảng 10 phút là thấy ở bên tay trái.",
        },
      },
      comp: [
        [
          "〜に沿って",
          "Dọc theo / Bám sát theo",
          "Bám theo tuyến đường vật lý hoặc kế hoạch, phương châm.",
        ],
        [
          "〜に基づいて",
          "Dựa trên / Căn cứ vào",
          "Lấy sự thật, số liệu hoặc nguyên tắc làm nền tảng.",
        ],
      ],
    },
    {
      n: 88,
      g: "〜に基づいて（にもとづいて）",
      k: "にもとづいて",
      m: "Dựa trên / Căn cứ vào (sự thật, số liệu, quy định, nguyên tác)",
      category: "basis",
      f: "Trang trọng · Văn viết, Nghiên cứu & Pháp lý",
      fm: "N + に基づいて（・に基づき・に基づく＋N）",
      mc: "Xây dựng công trình B vững chắc trên nền móng sự thật hoặc dữ liệu A.",
      mt: "基づく (đặt nền móng) -> 実話に基づいて (dựa trên câu chuyện có thật).",
      nu: "Lấy một dữ liệu khách quan, sự thật lịch sử, luật lệ hoặc nguyên tác làm cơ sở nền tảng để hành động hay sáng tạo.",
      cm: "Bổ nghĩa danh từ đứng sau dùng 〜に基づく (ví dụ: 事実に基づく報道).",
      spec: {
        actor: "Nhà nghiên cứu",
        effectShort: "Xây dựng trên nền tảng A",
        acts: [
          {
            title: "Nền móng dữ liệu A",
            caption: "Kết quả khảo sát thực tế (調査結果).",
          },
          {
            title: "Lấy làm cơ sở",
            caption: "Căn cứ vào dữ liệu đó (～に基づいて).",
          },
          {
            title: "Sản phẩm đáng tin cậy B",
            caption: "Viết nên bản báo cáo chính xác.",
          },
        ],
      },
      examples: [
        {
          c: "Nghiên cứu",
          j: "アンケートの調査結果[ちょうさけっか]に基[もと]づいて、新商品[しんしょうひん]の企画[きかく]を立[た]てた。",
          v: "Dựa trên kết quả khảo sát bảng hỏi, chúng tôi đã lên kế hoạch cho sản phẩm mới.",
        },
        {
          c: "Văn hóa",
          j: "この映画[えいが]は、実際[じっさい]に起[お]きた事件[じけん]に基[もと]づいて制作[せいさく]された。",
          v: "Bộ phim này được sản xuất dựa trên một vụ việc có thật đã xảy ra.",
        },
        {
          c: "Pháp luật",
          j: "法律[ほうりつ]の規定[きてい]に基[もと]づき、公正[こうせい]な審査[しんさ]を行[おこな]います。",
          v: "Căn cứ theo quy định của pháp luật, chúng tôi sẽ tiến hành thẩm định công bằng.",
        },
      ],
      dialogue: {
        a: {
          j: "この小説[しょうせつ]、とてもリアリティがありますね。",
          v: "Cuốn tiểu thuyết này chân thực quá nhỉ.",
        },
        b: {
          j: "ええ、作者自身[さくしゃじしん]の体験[たいけん]に基[もと]づいて書[か]かれた作品[さくひん]だそうですよ。",
          v: "Vâng, nghe nói đây là tác phẩm được viết dựa trên chính trải nghiệm của tác giả đấy.",
        },
      },
      comp: [
        [
          "〜に基づいて",
          "Dựa trên / Căn cứ vào",
          "Lấy sự thật, số liệu, quy định làm cơ sở nền tảng.",
        ],
        [
          "〜を踏まえて",
          "Trên cơ sở xem xét kỹ...",
          "Nhấn mạnh việc cân nhắc tình hình thực tế để đưa ra bước đi tiếp theo.",
        ],
      ],
    },
    {
      n: 89,
      g: "〜を踏まえて（をふまえて）",
      k: "をふまえて",
      m: "Trên cơ sở / Xuất phát từ việc xem xét (tình hình, kinh nghiệm, phản hồi)...",
      category: "basis",
      f: "Trang trọng · Họp bàn, Báo cáo & Kế hoạch",
      fm: "N + を踏まえて（・を踏まえ・を踏まえた＋N）",
      mc: "Đứng vững trên bài học kinh nghiệm A để bước tiếp sang bước B tốt hơn.",
      mt: "踏まえる (giẫm chân vững lên) -> 前回の反省を踏まえて (rút kinh nghiệm từ lần trước).",
      nu: "Xem xét kỹ lưỡng tình hình hiện tại, kinh nghiệm quá khứ hoặc ý kiến đóng góp làm tiền đề để đưa ra quyết định tiếp theo.",
      cm: "Bổ nghĩa danh từ phía sau dùng 〜を踏まえた (ví dụ: 現状を踏まえた対策).",
      spec: {
        actor: "Nhóm dự án",
        effectShort: "Rút kinh nghiệm A để tiến tới B",
        acts: [
          {
            title: "Nhìn nhận thực tế A",
            caption: "Tổng hợp ý kiến phản hồi của khách hàng.",
          },
          {
            title: "Lấy làm tiền đề",
            caption: "Cân nhắc kỹ yếu tố đó (～を踏まえて).",
          },
          {
            title: "Đề xuất bước tiến B",
            caption: "Cải tiến chất lượng dịch vụ.",
          },
        ],
      },
      examples: [
        {
          c: "Công sở",
          j: "前回[ぜんかい]の失敗[しっぱい]の反省[はんせい]を踏[ふ]まえて、今回[こんかい]は入念[にゅうねん]に準備[じゅんび]を進[すす]めた。",
          v: "Trên cơ sở rút kinh nghiệm từ thất bại lần trước, lần này chúng tôi đã chuẩn bị hết sức kỹ lưỡng.",
        },
        {
          c: "Kinh doanh",
          j: "お客様[きゃくさま]からのご意見[いけん]を踏[ふ]まえ、サービスの改善[かいぜん]に取り組んでおります。",
          v: "Trên cơ sở tiếp thu ý kiến của quý khách, chúng tôi đang nỗ lực cải thiện dịch vụ.",
        },
        {
          c: "Xã hội",
          j: "少子高齢化[しょうしこうれいか]の現状[げんじょう]を踏[ふ]まえた社会保障制度[しゃかいほしょうせいど]の改革[かいかく]が求[もと]められている。",
          v: "Xã hội đòi hỏi cải cách chế độ an sinh dựa trên thực trạng già hóa dân số và giảm tỷ lệ sinh.",
        },
      ],
      dialogue: {
        a: {
          j: "来期[らいき]の営業戦略[えいぎょうせんりゃく]はどうなりますか？",
          v: "Chiến lược kinh doanh kỳ tới sẽ thế nào anh?",
        },
        b: {
          j: "今年度[こんねんど]の売上[うりあげ]データを踏[ふ]まえて、来週[らいしゅう]の会議[かいぎ]で最終決定[さいしゅうけってい]します。",
          v: "Trên cơ sở xem xét dữ liệu doanh thu năm nay, chúng tôi sẽ quyết định cuối cùng ở cuộc họp tuần tới.",
        },
      },
      comp: [
        [
          "〜を踏まえて",
          "Trên cơ sở xem xét...",
          "Cân nhắc tình hình, kinh nghiệm, ý kiến để đưa ra quyết định.",
        ],
        [
          "〜に基づいて",
          "Dựa trên / Căn cứ vào",
          "Dựa trực tiếp vào sự thật, nguyên tác, quy định.",
        ],
      ],
    },
    {
      n: 90,
      g: "〜を抜きにして（は）（をぬきにしては）",
      k: "をぬきにしては",
      m: "Nếu thiếu / Gạt bỏ... ra thì không thể (nói chuyện hay thực hiện được)",
      category: "condition",
      fm: "N + を抜きにして（は）",
      mc: "Yếu tố A là linh hồn cốt lõi: rút A ra thì toàn bộ hệ thống B sụp đổ.",
      mt: "Vế sau thường mang nghĩa phủ định/bất khả thi (語れない, 考えられない, 進まない).",
      nu: "Nhấn mạnh vai trò không thể thiếu của danh từ A; nếu loại bỏ A thì sự việc B không thể tồn tại hay tiến hành.",
      cm: "Phân biệt với N + 抜きで (bỏ bớt thành phần thông thường như わさび抜きで — không cho mù tạt).",
      spec: {
        actor: "Người phân tích",
        causeShort: "Nhân tố cốt lõi A",
        effectShort: "Thiếu A thì B bất khả thi",
        acts: [
          {
            title: "Vai trò trung tâm của A",
            caption: "Sự hợp tác của người dân địa phương (住民の協力).",
          },
          {
            title: "Giả sử loại bỏ A",
            caption: "Nếu thiếu đi yếu tố này (～を抜きにしては).",
          },
          {
            title: "Không thể thực hiện B",
            caption: "Dự án không thể thành công.",
          },
        ],
      },
      examples: [
        {
          c: "Xã hội",
          j: "地域住民[ちいきじゅうみん]の協力[きょうりょく]を抜[ぬ]きにしては、この町の活性化[かっせいか]は考[かんが]えられない。",
          v: "Nếu thiếu đi sự hợp tác của người dân địa phương thì không thể nghĩ đến việc phát triển thị trấn này.",
        },
        {
          c: "Văn hóa",
          j: "彼[かれ]の活躍[かつやく]を抜[ぬ]きにして、日本[にほん]のアニメの歴史[れきし]を語[かた]ることはできない。",
          v: "Nếu bỏ qua những đóng góp của ông ấy thì không thể nói về lịch sử hoạt hình Nhật Bản.",
        },
        {
          c: "Công sở",
          j: "部長[ぶちょう]を抜[ぬ]きにして、この重要[じゅうよう]な契約[けいやく]を決[き]めるわけにはいかない。",
          v: "Không thể gạt trưởng phòng ra ngoài để tự quyết định bản hợp đồng quan trọng này được.",
        },
      ],
      dialogue: {
        a: {
          j: "今回のイベント成功[せいこう]の秘訣[ひけつ]は何[なん]ですか？",
          v: "Bí quyết thành công của sự kiện lần này là gì vậy ạ?",
        },
        b: {
          j: "ボランティアスタッフの献身的[けんしんてき]な支[ささ]えを抜[ぬ]きにしては語[かた]れません。",
          v: "Không thể không nhắc tới sự hỗ trợ tận tụy của đội ngũ nhân viên tình nguyện ạ.",
        },
      },
      comp: [
        [
          "〜を抜きにしては",
          "Nếu thiếu... thì không thể",
          "Nhấn mạnh yếu tố quan trọng không thể thiếu.",
        ],
        [
          "〜抜きで",
          "Không có / Bỏ qua...",
          "Bỏ bớt một phần thông thường (朝食抜きで — nhịn ăn sáng).",
        ],
      ],
    },
    {
      n: 91,
      g: "〜抜きで（ぬきで）",
      k: "ぬきで",
      m: "Không có / Bỏ qua... (một phần hoặc nghi thức vốn thường có)",
      category: "limit",
      fm: "N + 抜きで（・抜きの＋N）",
      mc: "Lược bỏ bớt thành phần A (thức ăn, lời chào rườm rà) để đi thẳng vào việc chính.",
      mt: "Hay gặp: お世辞抜きで (không khách sáo/nịnh nọt), 冗談抜きで (không đùa đâu), 朝食抜きで (nhịn ăn sáng).",
      nu: "Diễn tả việc thực hiện hành động mà lược bỏ một thứ vốn dĩ thường đi kèm.",
      cm: "Danh từ kết hợp trực tiếp với 抜きで (không thêm trợ từ を).",
      spec: {
        resultBadge: "Lược bỏ phần A",
        acts: [
          {
            title: "Thành phần thông lệ A",
            caption: "Lời chào hỏi xã giao dài dòng (挨拶).",
          },
          {
            title: "Lược bỏ bớt",
            caption: "Gạt phần đó qua một bên (～抜きで).",
          },
          {
            title: "Đi thẳng vào nội dung B",
            caption: "Bắt đầu ngay vào cuộc họp chính.",
          },
        ],
      },
      examples: [
        {
          c: "Công sở",
          j: "時間[じかん]が限[かぎ]られているので、堅苦[かたくる]しい挨拶[あいさつ]は抜[ぬ]きにして本題[ほんだい]に入[はい]りましょう。",
          v: "Vì thời gian có hạn nên chúng ta hãy bỏ qua lời chào hỏi khách sáo và đi thẳng vào vấn đề chính nhé.",
        },
        {
          c: "Ẩm thực",
          j: "すみません、子供[こども]が食[た]べるので、お寿司[すし]はわさび抜[ぬ]きで作[つく]ってください。",
          v: "Xin lỗi, vì trẻ con ăn nên làm ơn làm sushi không cho mù tạt giúp tôi.",
        },
        {
          c: "Giao tiếp",
          j: "冗談抜[じょうだんぬ]きで、君[きみ]のプレゼンは社内[しゃない]で一番[いちばん]素晴[すば]らしかったよ。",
          v: "Không đùa đâu, bài thuyết trình của cậu xuất sắc nhất công ty đấy.",
        },
      ],
      dialogue: {
        a: {
          j: "朝[あさ]から顔色[かおいろ]が悪[わる]いけど、大丈夫[だいじょうぶ]？",
          v: "Từ sáng sắc mặt cậu kém thế, ổn không đấy?",
        },
        b: {
          j: "寝坊[ねぼう]して朝食抜[ちょうしょくぬ]きで飛[と]び出[だ]してきたから、お腹[なか]が空[す]いて力[ちから]が出[で]ないんだ。",
          v: "Ngủ quên nên nhịn ăn sáng chạy vội tới đây, đói bụng quá chẳng có sức.",
        },
      },
      comp: [
        [
          "〜抜きで",
          "Không có / Bỏ qua...",
          "Lược bỏ một thành phần hoặc nghi thức thường lệ.",
        ],
        [
          "〜を抜きにしては",
          "Nếu thiếu... thì không thể",
          "Nhấn mạnh điều kiện cốt lõi không thể thiếu.",
        ],
      ],
    },
    {
      n: 92,
      g: "〜を込めて（をこめて）",
      k: "をこめて",
      m: "Chứa đựng trọn vẹn (tình cảm, lòng biết ơn, tâm huyết)...",
      category: "emotion",
      fm: "N (tình cảm/tâm tư) + を込めて（・を込めた＋N）",
      mc: "Gói ghém trọn vẹn tình cảm A vào trong món quà, lời nói hoặc hành động B.",
      mt: "Hay gặp: 感謝の気持ちを込めて (chứa đựng lòng biết ơn), 心を込めて (bằng cả tấm lòng).",
      nu: "Diễn tả việc dồn hết tình cảm chân thành, lời chúc hoặc tâm huyết vào một hành động hoặc vật phẩm.",
      cm: "Chỉ kết hợp với danh từ chỉ tình cảm, ý niệm tinh thần (愛, 感謝, 祈り, 願い); không dùng cho vật chất.",
      spec: {
        actor: "Người trao gửi",
        effectShort: "Gói trọn tâm huyết vào B",
        acts: [
          {
            title: "Tình cảm chân thành A",
            caption: "Lòng biết ơn sâu sắc (感謝の気持ち).",
          },
          {
            title: "Gói ghém vào hành động",
            caption: "Dồn trọn tâm tư (～を込めて).",
          },
          {
            title: "Trao gửi trọn vẹn B",
            caption: "Viết lá thư cảm ơn gửi thầy cô.",
          },
        ],
      },
      examples: [
        {
          c: "Giao tiếp",
          j: "お世話[せわ]になった先生[せんせい]に、感謝[かんしゃ]の気持[きも]ちを込[こ]めて花束[はなたば]を贈[おく]った。",
          v: "Tôi đã tặng bó hoa chứa đựng lòng biết ơn tới người thầy đã tận tình giúp đỡ mình.",
        },
        {
          c: "Gia đình",
          j: "母[はは]は毎朝[まいあさ]、家族[かぞく]の健康[けんこう]への願[ねが]いを込[こ]めてお弁当[べんとう]を作[つく]っている。",
          v: "Sáng nào mẹ cũng làm hộp cơm trưa gửi gắm lời chúc sức khỏe cho cả gia đình.",
        },
        {
          c: "Văn hóa",
          j: "職人[しょくにん]が一つ一つ心[ひと]つひとつこころを込[こ]めて作[つく]った伝統工芸品[でんとうこうげいひん]だ。",
          v: "Đây là sản phẩm thủ công truyền thống được nghệ nhân dồn cả tấm lòng làm nên từng chiếc một.",
        },
      ],
      dialogue: {
        a: {
          j: "とても素敵[すてき]なメッセージカードですね。",
          v: "Tấm thiệp chúc mừng đẹp quá nhỉ.",
        },
        b: {
          j: "はい、友人の結婚[けっこん]を祝[いわ]う気持[きも]ちを込[こ]めて、手書[てが]きでメッセージを書[か]きました。",
          v: "Vâng, gửi gắm tình cảm chúc mừng đám cưới của bạn thân nên mình đã viết tay lời chúc.",
        },
      },
      comp: [
        [
          "〜を込めて",
          "Chứa đựng (tình cảm/tâm huyết)",
          "Dồn tình cảm tinh thần vào hành động/vật phẩm.",
        ],
        [
          "〜を通じて",
          "Thông qua...",
          "Chỉ phương tiện truyền tải hoặc suốt khoảng thời gian.",
        ],
      ],
    },
  ];

  window.N2Data.registerBatch(batch3Raw.map(window.N2Data.hydrate));
})();
