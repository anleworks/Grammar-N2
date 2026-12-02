(function () {
  "use strict";

  if (!window.N2Data || typeof window.N2Data.registerBatch !== "function") {
    console.error("[N2Data] Cần nạp js/data-139.js trước js/data-batch-2.js");
    return;
  }

  window.N2Data.registerBatch([
    {
      id: "grammar_017",
      number: 17,
      grammar: "〜ことだから",
      kana: "ことだから",
      meaning: "Vì vốn dĩ là (người/tính cách) như vậy nên chắc chắn...",
      category: "cause",
      categoryLabel: "Nguyên nhân & Hệ quả",
      formality: "Trung tính · Hội thoại & Nhận xét cá nhân",
      formation: "N + の + ことだから",
      memoryCore:
        "Hiểu rõ tính cách vốn có của ai đó nên đoán chắc hành động của họ.",
      memoryTip:
        "Luôn đi sau danh từ chỉ người hoặc đặc tính của người (真面目な彼のことだから — vì vốn là anh ấy nghiêm túc nên...).",
      nuance:
        "Dựa trên sự hiểu biết sâu sắc về tính cách, thói quen vốn có của một người để suy đoán chắc chắn về hành động hoặc kết quả liên quan đến người đó.",
      commonMistake:
        "Chỉ dùng với danh từ chỉ người (hoặc sự vật được nhân cách hóa) kèm trợ từ の; không dùng với sự vật vô tri.",
      anim: "Suy đoán từ tính cách vốn có",
      situation:
        "Vì vốn là người cẩn thận như anh Tanaka nên chắc chắn đã chuẩn bị xong tài liệu.",
      example:
        "真面目な田中さんのことだから、もう資料の準備は終わっているだろう。",
      animSpec: {
        actor: "Anh Tanaka",
        propA: "Tính cách: Nghiêm túc",
        causeShort: "Vốn tính cẩn thận",
        effectShort: "Chắc chắn chuẩn bị xong",
        bubble1Jp: "田中さんなら…",
        bubble1Vi: "Nếu là anh Tanaka thì...",
        bubble3Jp: "もう準備完了！",
        bubble3Vi: "Chắc chắn đã xong rồi!",
        resultBadge: "Suy đoán từ bản tính",
        acts: [
          {
            title: "Bản tính vốn có",
            caption:
              "Anh Tanaka vốn là người cực kỳ nghiêm túc (真面目な田中さん).",
          },
          {
            title: "Suy luận (～ことだから)",
            caption: "Vì hiểu rõ tính cách đó nên người nói tin chắc.",
          },
          {
            title: "Kết luận chắc chắn",
            caption: "Tài liệu chắc hẳn đã được chuẩn bị chu đáo.",
          },
        ],
      },
      examples: [
        {
          context: "Công sở",
          jp: "真面目な田中さんのことだから、もう資料の準備は終わっているだろう。",
          rubyHtml:
            "<ruby>真面目<rt>まじめ</rt></ruby>な<ruby>田中<rt>たなか</rt></ruby>さんのことだから、もう<ruby>資料<rt>しりょう</rt></ruby>の<ruby>準備<rt>じゅんび</rt></ruby>は<ruby>終<rt>お</rt></ruby>わっているだろう。",
          vi: "Vì vốn là người nghiêm túc như anh Tanaka nên chắc hẳn việc chuẩn bị tài liệu đã xong rồi.",
        },
        {
          context: "Bạn bè",
          jp: "約束を絶対に守る彼女のことだから、必ず時間通りに来るはずだ。",
          rubyHtml:
            "<ruby>約束<rt>やくそく</rt></ruby>を<ruby>絶対<rt>ぜったい</rt></ruby>に<ruby>守<rt>まも</rt></ruby>る<ruby>彼女<rt>かのじょ</rt></ruby>のことだから、<ruby>必<rt>かなら</rt></ruby>ず<ruby>時間通<rt>じかんどお</rt></ruby>りに<ruby>来<rt>く</rt></ruby>るはずだ。",
          vi: "Vì vốn là người luôn giữ lời hứa như cô ấy nên nhất định sẽ đến đúng giờ.",
        },
        {
          context: "Đời sống",
          jp: "慌てん坊の弟のことだから、また傘を電車に忘れてきたに違いない。",
          rubyHtml:
            "<ruby>慌<rt>あわ</rt></ruby>てん<ruby>坊<rt>ぼう</rt></ruby>の<ruby>弟<rt>おとうと</rt></ruby>のことだから、また<ruby>傘<rt>かさ</rt></ruby>を<ruby>電車<rt>でんしゃ</rt></ruby>に<ruby>忘<rt>わす</rt></ruby>れてきたに<ruby>違<rt>ちが</rt></ruby>いない。",
          vi: "Vì vốn là đứa hậu đậu như cậu em tôi nên chắc chắn lại để quên ô trên tàu rồi.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "佐藤さん、初めてのプレゼンで緊張していないかな？",
          rubyHtml:
            "<ruby>佐藤<rt>さとう</rt></ruby>さん、<ruby>初<rt>はじ</rt></ruby>めてのプレゼンで<ruby>緊張<rt>きんちょう</rt></ruby>していないかな？",
          vi: "Không biết chị Sato thuyết trình lần đầu có bị căng thẳng không nhỉ?",
        },
        speakerB: {
          jp: "何事にも前向きな彼女のことだから、きっと堂々とやり遂げるよ。",
          rubyHtml:
            "<ruby>何事<rt>なにごと</rt></ruby>にも<ruby>前向<rt>まえむ</rt></ruby>きな<ruby>彼女<rt>かのじょ</rt></ruby>のことだから、きっと<ruby>堂々<rt>どうどう</rt></ruby>とやり<ruby>遂<rt>と</rt></ruby>げるよ。",
          vi: "Vì vốn là người luôn tích cực với mọi việc như cô ấy nên chắc chắn sẽ hoàn thành một cách tự tin thôi.",
        },
      },
      comparisons: [
        {
          grammar: "〜ことだから",
          meaning: "Vì vốn là (người đó) nên...",
          nuance:
            "Suy đoán dựa trên tính cách, thói quen vốn có của một người.",
        },
        {
          grammar: "〜ものだから",
          meaning: "Tại vì... nên... (bào chữa)",
          nuance: "Giải thích lý do mang tính thanh minh của người nói.",
        },
      ],
    },
    {
      id: "grammar_018",
      number: 18,
      grammar: "〜ばかりか",
      kana: "ばかりか",
      meaning: "Không chỉ... mà thậm chí còn...",
      category: "addition",
      categoryLabel: "Bổ sung & Liệt kê",
      formality: "Trung tính · Văn viết & Hội thoại trang trọng",
      formation:
        "V (thể thông thường) / Aい / Aな + な・である / N + (である) + ばかりか",
      memoryCore:
        "Không dừng ở mức độ A mà còn vượt sang mức độ B đáng kinh ngạc hơn.",
      memoryTip:
        "Vế sau thường đi kèm 〜も hoặc 〜まで để nhấn mạnh mức độ tăng tiến.",
      nuance:
        "Nêu ra một sự việc A vốn đã đáng chú ý, sau đó bổ sung thêm sự việc B ở mức độ cao hơn hoặc bất ngờ hơn.",
      commonMistake:
        "Trước ばかりか không dùng の sau danh từ (nói 英語のばかりか là sai — phải là 英語ばかりか).",
      anim: "Nấc thang mở rộng tăng tiến",
      situation:
        "Anh ấy không chỉ đọc được chữ Hán khó mà còn viết được tiểu thuyết bằng tiếng Nhật.",
      example: "彼は難しい漢字が読めるばかりか、日本語で小説まで書ける。",
      animSpec: {
        actor: "Du học sinh",
        effectShort: "Không chỉ A mà còn cả B!",
        acts: [
          {
            title: "Mức độ A",
            caption: "Đọc thông thạo chữ Hán khó (漢字が読める).",
          },
          {
            title: "Vượt ngưỡng (～ばかりか)",
            caption: "Không chỉ dừng lại ở kỹ năng đọc.",
          },
          {
            title: "Mức độ B cao hơn",
            caption: "Viết được cả tiểu thuyết bằng tiếng Nhật.",
          },
        ],
      },
      examples: [
        {
          context: "Học tập",
          jp: "彼は難しい漢字が読めるばかりか、日本語で小説まで書ける。",
          rubyHtml:
            "<ruby>彼<rt>かれ</rt></ruby>は<ruby>難<rt>むずか</rt></ruby>しい<ruby>漢字<rt>かんじ</rt></ruby>が<ruby>読<rt>よ</rt></ruby>めるばかりか、<ruby>日本語<rt>にほんご</rt></ruby>で<ruby>小説<rt>しょうせつ</rt></ruby>まで<ruby>書<rt>か</rt></ruby>ける。",
          vi: "Anh ấy không chỉ đọc được chữ Hán khó mà thậm chí còn viết được cả tiểu thuyết bằng tiếng Nhật.",
        },
        {
          context: "Đời sống",
          jp: "風邪をひいて熱があるばかりか、喉まで痛くなってきた。",
          rubyHtml:
            "<ruby>風邪<rt>かぜ</rt></ruby>をひいて<ruby>熱<rt>ねつ</rt></ruby>があるばかりか、<ruby>喉<rt>のど</rt></ruby>まで<ruby>痛<rt>いた</rt></ruby>くなってきた。",
          vi: "Bị cảm nên không chỉ sốt mà ngay cả cổ họng cũng bắt đầu đau rồi.",
        },
        {
          context: "Kinh doanh",
          jp: "その店は味がいいばかりか、店員の接客態度も素晴らしい。",
          rubyHtml:
            "その<ruby>店<rt>みせ</rt></ruby>は<ruby>味<rt>あじ</rt></ruby>がいいばかりか、<ruby>店員<rt>てんいん</rt></ruby>の<ruby>接客態度<rt>せっきゃくたいど</rt></ruby>も<ruby>素晴<rt>すば</rt></ruby>らしい。",
          vi: "Quán đó không chỉ đồ ăn ngon mà thái độ phục vụ của nhân viên cũng tuyệt vời.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "新しいマネージャーは仕事が速いですね。",
          rubyHtml:
            "<ruby>新<rt>あたら</rt></ruby>しいマネージャーは<ruby>仕事<rt>しごと</rt></ruby>が<ruby>速<rt>はや</rt></ruby>いですね。",
          vi: "Quản lý mới làm việc nhanh thật đấy nhỉ.",
        },
        speakerB: {
          jp: "ええ、判断が的確なばかりか、部下への気配りも完璧なんです。",
          rubyHtml:
            "ええ、<ruby>判断<rt>はんだん</rt></ruby>が<ruby>的確<rt>てきかく</rt></ruby>なばかりか、<ruby>部下<rt>ぶか</rt></ruby>への<ruby>気配<rt>きくば</rt></ruby>りも<ruby>完璧<rt>かんぺき</rt></ruby>なんです。",
          vi: "Vâng, không chỉ phán đoán chuẩn xác mà sự quan tâm của anh ấy dành cho cấp dưới cũng hoàn hảo.",
        },
      },
      comparisons: [
        {
          grammar: "〜ばかりか",
          meaning: "Không chỉ... mà thậm chí còn...",
          nuance: "Nhấn mạnh yếu tố bổ sung bất ngờ hoặc vượt trội hơn.",
        },
        {
          grammar: "〜のみならず",
          meaning: "Không chỉ... mà còn...",
          nuance: "Trang trọng hơn, hay dùng trong văn viết báo chí.",
        },
      ],
    },
    {
      id: "grammar_019",
      number: 19,
      grammar: "〜にこたえて",
      kana: "にこたえて",
      meaning: "Đáp lại (kỳ vọng, yêu cầu, sự ủng hộ)...",
      category: "basis",
      categoryLabel: "Căn cứ & Bối cảnh",
      formality: "Trang trọng · Phát biểu, Tin tức & Kinh doanh",
      formation:
        "N (期待・要望・声援・リクエスト) + にこたえて（・にこたえ・にこたえる＋N）",
      memoryCore:
        "Nhận được kỳ vọng/yêu cầu từ người khác và hành động để đáp ứng lại.",
      memoryTip:
        "Thường đi với các danh từ: 期待 (kỳ vọng), 要望 (yêu cầu), 声援 (sự cổ vũ).",
      nuance:
        "Diễn tả hành động tích cực nhằm đáp ứng mong đợi, nguyện vọng hoặc sự cổ vũ của khách hàng, khán giả, gia đình.",
      commonMistake:
        "Chỉ kết hợp với danh từ mang nghĩa mong đợi, yêu cầu, cổ vũ; không dùng với câu hỏi thông thường (trả lời câu hỏi dùng 質問に答える).",
      anim: "Hồi đáp kỳ vọng & cổ vũ",
      situation:
        "Đáp lại sự cổ vũ nồng nhiệt của khán giả, đội tuyển đã giành chiến thắng.",
      example: "ファンの熱い声援にこたえて、選手たちは見事な勝利を収めた。",
      animSpec: {
        actor: "Vận động viên",
        effectShort: "Đáp lại kỳ vọng & cổ vũ",
        acts: [
          {
            title: "Nhận sự kỳ vọng",
            caption: "Khán giả cổ vũ nhiệt tình (熱い声援).",
          },
          {
            title: "Nỗ lực đáp ứng",
            caption: "Hành động để đáp lại (～にこたえて).",
          },
          {
            title: "Thành quả xứng đáng",
            caption: "Giành chiến thắng ngoạn mục.",
          },
        ],
      },
      examples: [
        {
          context: "Thể thao",
          jp: "ファンの熱い声援にこたえて、選手たちは見事な勝利を収めた。",
          rubyHtml:
            "ファンの<ruby>熱<rt>あつ</rt></ruby>い<ruby>声援<rt>せいえん</rt></ruby>にこたえて、<ruby>選手<rt>せんしゅ</rt></ruby>たちは<ruby>見事<rt>みごと</rt></ruby>な<ruby>勝利<rt>しょうり</rt></ruby>を<ruby>収<rt>おさ</rt></ruby>めた。",
          vi: "Đáp lại sự cổ vũ nồng nhiệt của người hâm mộ, các vận động viên đã giành chiến thắng ngoạn mục.",
        },
        {
          context: "Kinh doanh",
          jp: "お客様のご要望にこたえ、営業時間を1時間延長することにしました。",
          rubyHtml:
            "お<ruby>客様<rt>きゃくさま</rt></ruby>のご<ruby>要望<rt>ようぼう</rt></ruby>にこたえ、<ruby>営業時間<rt>えいぎょうじかん</rt></ruby>を1<ruby>時間延長<rt>じかんえんちょう</rt></ruby>することにしました。",
          vi: "Đáp ứng yêu cầu của quý khách, chúng tôi quyết định kéo dài giờ mở cửa thêm 1 tiếng.",
        },
        {
          context: "Gia đình",
          jp: "両親の期待にこたえるために、毎日遅くまで受験勉強を頑張っている。",
          rubyHtml:
            "<ruby>両親<rt>りょうしん</rt></ruby>の<ruby>期待<rt>きたい</rt></ruby>にこたえるために、<ruby>毎日遅<rt>まいにちおそ</rt></ruby>くまで<ruby>受験勉強<rt>じゅけんべんきょう</rt></ruby>を<ruby>頑張<rt>がんば</rt></ruby>っている。",
          vi: "Để đáp lại kỳ vọng của bố mẹ, ngày nào tôi cũng cố gắng ôn thi đến khuya.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "アンコール公演が決まったそうですね！",
          rubyHtml:
            "アンコール<ruby>公演<rt>こうえん</rt></ruby>が<ruby>決<rt>き</rt></ruby>まったそうですね！",
          vi: "Nghe nói buổi diễn tăng cường đã được quyết định rồi ạ!",
        },
        speakerB: {
          jp: "はい、全国のファンの声にこたえて、追加公演を行うことになりました。",
          rubyHtml:
            "はい、<ruby>全国<rt>ぜんこく</rt></ruby>のファンの<ruby>声<rt>こえ</rt></ruby>にこたえて、<ruby>追加公演<rt>ついかこうえん</rt></ruby>を<ruby>行<rt>おこな</rt></ruby>うことになりました。",
          vi: "Vâng, đáp lại tiếng lòng của người hâm mộ cả nước, chúng tôi quyết định tổ chức thêm suất diễn.",
        },
      },
      comparisons: [
        {
          grammar: "〜にこたえて",
          meaning: "Đáp lại (kỳ vọng/yêu cầu)",
          nuance: "Đáp ứng mong mỏi, sự cổ vũ từ người khác.",
        },
        {
          grammar: "〜に応じて",
          meaning: "Tùy theo / Phù hợp với",
          nuance: "Điều chỉnh linh hoạt theo nhu cầu, năng lực hoặc hoàn cảnh.",
        },
      ],
    },
    {
      id: "grammar_020",
      number: 20,
      grammar: "〜を契機に（して）／〜を契機として",
      kana: "をけいきに（して）",
      meaning: "Nhân cơ hội / Lấy... làm bước ngoặt để...",
      category: "time",
      categoryLabel: "Thời gian & Trình tự",
      formality: "Trang trọng · Văn viết, Tiểu sử & Tin tức",
      formation: "N + を契機に（して） / を契機として",
      memoryCore:
        "Một biến cố hoặc sự kiện A trở thành điểm bẻ lái tạo ra thay đổi lớn B.",
      memoryTip:
        "契機 (khế cơ) = cơ hội/bước ngoặt quan trọng (nhập viện, chuyển việc, kết hôn).",
      nuance:
        "Diễn tả một sự kiện lớn đóng vai trò là bước ngoặt hoặc động lực trực tiếp dẫn đến một sự thay đổi rõ rệt sau đó.",
      commonMistake:
        "Không dùng cho các hành động nhỏ hằng ngày; chỉ dùng cho bước ngoặt có ý nghĩa lâu dài.",
      anim: "Bước ngoặt bẻ lái cuộc sống",
      situation:
        "Lấy lần bị ốm phải nhập viện làm bước ngoặt, anh ấy bắt đầu chú ý đến sức khỏe.",
      example: "入院を契機に、彼はお酒をやめて健康的な生活を始めた。",
      animSpec: {
        causeShort: "Biến cố nhập viện",
        effectShort: "Thay đổi lối sống",
        acts: [
          {
            title: "Sự kiện bước ngoặt",
            caption: "Trải qua lần nhập viện (入院).",
          },
          {
            title: "Điểm chuyển hướng",
            caption: "Lấy biến cố đó làm động lực (～を契機に).",
          },
          { title: "Hành động mới", caption: "Bỏ rượu và sống lành mạnh hơn." },
        ],
      },
      examples: [
        {
          context: "Sức khỏe",
          jp: "入院を契機に、彼はお酒をやめて健康的な生活を始めた。",
          rubyHtml:
            "<ruby>入院<rt>にゅういん</rt></ruby>を<ruby>契機<rt>けいき</rt></ruby>に、<ruby>彼<rt>かれ</rt></ruby>はお<ruby>酒<rt>さけ</rt></ruby>をやめて<ruby>健康的<rt>けんこうてき</rt></ruby>な<ruby>生活<rt>せいかつ</rt></ruby>を<ruby>始<rt>はじ</rt></ruby>めた。",
          vi: "Lấy lần nhập viện làm bước ngoặt, anh ấy đã bỏ rượu và bắt đầu cuộc sống lành mạnh.",
        },
        {
          context: "Xã hội",
          jp: "その事件を契機として、新しい法律が制定されることになった。",
          rubyHtml:
            "その<ruby>事件<rt>じけん</rt></ruby>を<ruby>契機<rt>けいき</rt></ruby>として、<ruby>新<rt>あたら</rt></ruby>しい<ruby>法律<rt>ほうりつ</rt></ruby>が<ruby>制定<rt>せいてい</rt></ruby>されることになった。",
          vi: "Lấy vụ việc đó làm bước ngoặt, một đạo luật mới đã được ban hành.",
        },
        {
          context: "Sự nghiệp",
          jp: "海外留学を契機に、国際協力の仕事に携わりたいと強く思うようになった。",
          rubyHtml:
            "<ruby>海外留学<rt>かいがいりゅうがく</rt></ruby>を<ruby>契機<rt>けいき</rt></ruby>に、<ruby>国際協力<rt>こくさいきょうりょく</rt></ruby>の<ruby>仕事<rt>しごと</rt></ruby>に<ruby>携<rt>たずさ</rt></ruby>わりたいと<ruby>強<rt>つよ</rt></ruby>く<ruby>思<rt>おも</rt></ruby>うようになった。",
          vi: "Nhân bước ngoặt du học nước ngoài, tôi bắt đầu mong muốn mạnh mẽ được làm công việc hợp tác quốc tế.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "いつから環境ボランティアに参加しているんですか？",
          rubyHtml:
            "いつから<ruby>環境<rt>かんきょう</rt></ruby>ボランティアに<ruby>参加<rt>さんか</rt></ruby>しているんですか？",
          vi: "Bạn tham gia tình nguyện viên môi trường từ bao giờ thế?",
        },
        speakerB: {
          jp: "去年の大きな水害を契機に、地域のために何かしたいと思って始めました。",
          rubyHtml:
            "<ruby>去年<rt>きょねん</rt></ruby>の<ruby>大<rt>おお</rt></ruby>きな<ruby>水害<rt>すいがい</rt></ruby>を<ruby>契機<rt>けいき</rt></ruby>に、<ruby>地域<rt>ちいき</rt></ruby>のために<ruby>何<rt>なに</rt></ruby>かしたいと<ruby>思<rt>おも</rt></ruby>って<ruby>始<rt>はじ</rt></ruby>めました。",
          vi: "Lấy trận lũ lớn năm ngoái làm bước ngoặt, mình muốn làm điều gì đó cho địa phương nên đã bắt đầu tham gia.",
        },
      },
      comparisons: [
        {
          grammar: "〜を契機に",
          meaning: "Lấy... làm bước ngoặt",
          nuance: "Trang trọng, nhấn mạnh sự chuyển biến lớn từ một cột mốc.",
        },
        {
          grammar: "〜をきっかけに",
          meaning: "Nhân cơ hội / Nhờ dịp...",
          nuance: "Dùng rộng rãi trong cả văn nói và văn viết.",
        },
      ],
    },
    {
      id: "grammar_021",
      number: 21,
      grammar: "〜最中に（さいちゅうに）",
      kana: "さいちゅうに",
      meaning: "Đúng lúc đang... (thì có sự việc khác xen vào)",
      category: "time",
      categoryLabel: "Thời gian & Trình tự",
      formality: "Trung tính · Hội thoại & Tường thuật",
      formation: "Vている / N + の + 最中に（・最中だ）",
      memoryCore: "Đang ở đỉnh điểm của hành động A thì biến cố B chen ngang.",
      memoryTip:
        "最中 (tối trung) = đúng lúc cao trào nhất (会議の最中に — ngay giữa lúc đang họp).",
      nuance:
        "Nhấn mạnh sự việc B xảy ra đúng vào thời điểm hành động A đang diễn ra sôi nổi hoặc tập trung nhất, thường là sự việc gây gián đoạn hoặc bất ngờ.",
      commonMistake:
        "Danh từ phải thêm の (食事の最中に). Không dùng với động từ diễn tả trạng thái tĩnh kéo dài như 知っている.",
      anim: "Sự cố chen ngang đúng lúc cao trào",
      situation: "Đúng lúc đang họp quan trọng thì mất điện đột ngột.",
      example: "重要な会議の最中に、突然停電になってしまった。",
      animSpec: {
        causeShort: "Đang họp cao trào",
        effectShort: "Mất điện chen ngang",
        acts: [
          {
            title: "Đang diễn ra cao trào",
            caption: "Cuộc họp đang diễn ra tập trung (会議の最中).",
          },
          {
            title: "Đúng thời điểm đó",
            caption: "Ngay giữa tiến trình chưa kết thúc (～最中に).",
          },
          {
            title: "Biến cố xen vào",
            caption: "Đột nhiên mất điện làm gián đoạn.",
          },
        ],
      },
      examples: [
        {
          context: "Công sở",
          jp: "重要な会議の最中に、突然停電になってしまった。",
          rubyHtml:
            "<ruby>重要<rt>じゅうよう</rt></ruby>な<ruby>会議<rt>かいぎ</rt></ruby>の<ruby>最中<rt>さいちゅう</rt></ruby>に、<ruby>突然停電<rt>とつぜんていでん</rt></ruby>になってしまった。",
          vi: "Đúng lúc đang giữa cuộc họp quan trọng thì đột nhiên bị mất điện.",
        },
        {
          context: "Đời sống",
          jp: "お風呂に入っている最中に電話が鳴ったが、出られなかった。",
          rubyHtml:
            "お<ruby>風呂<rt>ふろ</rt></ruby>に<ruby>入<rt>はい</rt></ruby>っている<ruby>最中<rt>さいちゅう</rt></ruby>に<ruby>電話<rt>でんわ</rt></ruby>が<ruby>鳴<rt>な</rt></ruby>ったが、<ruby>出<rt>で</rt></ruby>られなかった。",
          vi: "Đúng lúc đang tắm thì điện thoại reo nhưng tôi không nghe máy được.",
        },
        {
          context: "Học tập",
          jp: "スピーチをしている最中に頭が真っ白になってしまった。",
          rubyHtml:
            "スピーチをしている<ruby>最中<rt>さいちゅう</rt></ruby>に<ruby>頭<rt>あたま</rt></ruby>が<ruby>真<rt>ま</rt></ruby>っ<ruby>白<rt>しろ</rt></ruby>になってしまった。",
          vi: "Đúng giữa lúc đang phát biểu thì đầu óc tôi bỗng trống rỗng.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "さっき連絡したのに、どうして返信がなかったの？",
          rubyHtml:
            "さっき<ruby>連絡<rt>れんらく</rt></ruby>したのに、どうして<ruby>返信<rt>へんしん</rt></ruby>がなかったの？",
          vi: "Lúc nãy mình nhắn tin mà sao bạn không trả lời thế?",
        },
        speakerB: {
          jp: "ごめん、ちょうど運転している最中だったから気づかなかったんだ。",
          rubyHtml:
            "ごめん、ちょうど<ruby>運転<rt>うんてん</rt></ruby>している<ruby>最中<rt>さいちゅう</rt></ruby>だったから<ruby>気<rt>き</rt></ruby>づかなかったんだ。",
          vi: "Xin lỗi nhé, đúng lúc đó mình đang lái xe nên không để ý.",
        },
      },
      comparisons: [
        {
          grammar: "〜最中に",
          meaning: "Đúng lúc đang...",
          nuance: "Nhấn mạnh đúng thời điểm cao trào thì có việc khác xen vào.",
        },
        {
          grammar: "〜うちに",
          meaning: "Trong lúc... / Tranh thủ lúc...",
          nuance:
            "Chỉ khoảng thời gian trạng thái còn duy trì trước khi thay đổi.",
        },
      ],
    },
    {
      id: "grammar_022",
      number: 22,
      grammar: "〜きり",
      kana: "きり",
      meaning: "Từ sau lần... đó đến nay vẫn chưa... (trạng thái tiếp diễn)",
      category: "time",
      categoryLabel: "Thời gian & Trình tự",
      formality: "Trung tính · Hội thoại & Kể chuyện",
      formation: "Vた + きり（・っきり）",
      memoryCore:
        "Hành động A xảy ra một lần cuối rồi đóng băng luôn trạng thái từ đó tới nay.",
      memoryTip:
        "Đi với Vた (会ったきり — từ lần gặp đó đến giờ không gặp lại nữa).",
      nuance:
        "Diễn tả một hành động đã diễn ra trong quá khứ và từ sau thời điểm đó đến nay không có lần tiếp theo hoặc trạng thái không hề thay đổi. Vế sau thường là phủ định.",
      commonMistake:
        "Phân biệt với N + きり (mang nghĩa 'chỉ có một mình/một ít', ví dụ: 二人きり). Với động từ quá khứ Vた + きり mới mang nghĩa thời gian.",
      anim: "Dòng thời gian đóng băng từ lần cuối",
      situation:
        "Từ ngày tốt nghiệp đại học đến nay vẫn chưa gặp lại người bạn thân.",
      example: "大学を卒業したきり、親友とは一度も会っていない。",
      animSpec: {
        causeShort: "Tốt nghiệp (lần cuối)",
        effectShort: "Chưa gặp lại đến nay",
        acts: [
          {
            title: "Mốc quá khứ Vた",
            caption: "Tốt nghiệp đại học (卒業した).",
          },
          {
            title: "Đóng băng (～きり)",
            caption: "Không có sự kiện mới nào xảy ra thêm.",
          },
          {
            title: "Hiện tại vẫn vậy",
            caption: "Đến tận bây giờ vẫn chưa gặp lại.",
          },
        ],
      },
      examples: [
        {
          context: "Bạn bè",
          jp: "大学を卒業したきり、親友とは一度も会っていない。",
          rubyHtml:
            "<ruby>大学<rt>だいがく</rt></ruby>を<ruby>卒業<rt>そつぎょう</rt></ruby>したきり、<ruby>親友<rt>しんゆう</rt></ruby>とは<ruby>一度<rt>いちど</rt></ruby>も<ruby>会<rt>あ</rt></ruby>っていない。",
          vi: "Từ hồi tốt nghiệp đại học đến nay, tôi vẫn chưa gặp lại người bạn thân lần nào.",
        },
        {
          context: "Đời sống",
          jp: "朝、部屋を出たきり、息子はまだ帰ってこない。",
          rubyHtml:
            "<ruby>朝<rt>あさ</rt></ruby>、<ruby>部屋<rt>へや</rt></ruby>を<ruby>出<rt>で</rt></ruby>たきり、<ruby>息子<rt>むすこ</rt></ruby>はまだ<ruby>帰<rt>かえ</rt></ruby>ってこない。",
          vi: "Từ sáng bước ra khỏi phòng đến giờ con trai tôi vẫn chưa về.",
        },
        {
          context: "Sức khỏe",
          jp: "祖父は先週入院したきり、ずっとベッドで寝ている。",
          rubyHtml:
            "<ruby>祖父<rt>そふ</rt></ruby>は<ruby>先週入院<rt>せんしゅうにゅういん</rt></ruby>したきり、ずっとベッドで<ruby>寝<rt>ね</rt></ruby>ている。",
          vi: "Ông tôi từ lúc nhập viện tuần trước đến giờ vẫn nằm suốt trên giường.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "貸した本、もう読み終わった？",
          rubyHtml:
            "<ruby>貸<rt>か</rt></ruby>した<ruby>本<rt>ほん</rt></ruby>、もう<ruby>読<rt>よ</rt></ruby>み<ruby>終<rt>お</rt></ruby>わった？",
          vi: "Cuốn sách mình cho mượn, bạn đọc xong chưa?",
        },
        speakerB: {
          jp: "ごめん、忙しくて机の上に置いたきり、まだ1ページも読んでいないんだ。",
          rubyHtml:
            "ごめん、<ruby>忙<rt>いそが</rt></ruby>しくて<ruby>机<rt>つくえ</rt></ruby>の<ruby>上<rt>うえ</rt></ruby>に<ruby>置<rt>お</rt></ruby>いたきり、まだ1ページも<ruby>読<rt>よ</rt></ruby>んでいないんだ。",
          vi: "Xin lỗi nhé, bận quá nên từ lúc đặt lên bàn đến giờ mình vẫn chưa đọc trang nào.",
        },
      },
      comparisons: [
        {
          grammar: "〜きり",
          meaning: "Từ lần... đó đến giờ chưa...",
          nuance:
            "Thường nhấn mạnh việc không lặp lại hành động như mong đợi, mang sắc thái khẩu ngữ.",
        },
        {
          grammar: "〜て以来",
          meaning: "Kể từ khi...",
          nuance:
            "Trang trọng hơn, diễn tả trạng thái mới kéo dài liên tục từ mốc quá khứ.",
        },
      ],
    },
    {
      id: "grammar_023",
      number: 23,
      grammar: "〜て以来（ていらい）",
      kana: "ていらい",
      meaning: "Kể từ khi... đến nay (trạng thái mới kéo dài liên tục)",
      category: "time",
      categoryLabel: "Thời gian & Trình tự",
      formality: "Trang trọng · Văn viết & Phát biểu",
      formation: "Vて / N + 以来",
      memoryCore:
        "Cột mốc thời gian A mở ra một trạng thái liên tục kéo dài mãi tới hiện tại.",
      memoryTip:
        "以来 (dĩ lai) = từ đó trở lại đây (来日して以来 — kể từ khi sang Nhật đến nay).",
      nuance:
        "Diễn tả một sự việc hoặc trạng thái bắt đầu từ thời điểm A trong quá khứ và duy trì liên tục không đổi cho đến tận hiện tại.",
      commonMistake:
        "Không dùng cho sự việc mới xảy ra hôm qua hay vài tiếng trước; mốc A phải có khoảng cách thời gian tương đối với hiện tại.",
      anim: "Dải băng thời gian kéo dài tới hiện tại",
      situation:
        "Kể từ khi đến Nhật Bản đến nay, ngày nào tôi cũng viết nhật ký.",
      example: "日本に来て以来、毎日欠かさず日記を書いている。",
      animSpec: {
        causeShort: "Mốc sang Nhật",
        effectShort: "Viết nhật ký mỗi ngày",
        acts: [
          {
            title: "Mốc khởi đầu",
            caption: "Thời điểm đặt chân đến Nhật Bản (日本に来て).",
          },
          {
            title: "Duy trì liên tục",
            caption: "Trạng thái kéo dài không gián đoạn (～て以来).",
          },
          {
            title: "Tới tận hôm nay",
            caption: "Vẫn viết nhật ký đều đặn mỗi ngày.",
          },
        ],
      },
      examples: [
        {
          context: "Cuộc sống ở Nhật",
          jp: "日本に来て以来、毎日欠かさず日記を書いている。",
          rubyHtml:
            "<ruby>日本<rt>にほん</rt></ruby>に<ruby>来<rt>き</rt></ruby>て<ruby>以来<rt>いらい</rt></ruby>、<ruby>毎日欠<rt>まいにちか</rt></ruby>かさず<ruby>日記<rt>にっき</rt></ruby>を<ruby>書<rt>か</rt></ruby>いている。",
          vi: "Kể từ khi đến Nhật đến nay, ngày nào tôi cũng viết nhật ký không bỏ sót buổi nào.",
        },
        {
          context: "Xã hội",
          jp: "この地域は10年前の震災以来、防災訓練に力を入れている。",
          rubyHtml:
            "この<ruby>地域<rt>ちいき</rt></ruby>は10<ruby>年前<rt>ねんまえ</rt></ruby>の<ruby>震災以来<rt>しんさいいらい</rt></ruby>、<ruby>防災訓練<rt>ぼうさいくんれん</rt></ruby>に<ruby>力<rt>ちから</rt></ruby>を<ruby>入<rt>い</rt></ruby>れている。",
          vi: "Khu vực này kể từ trận động đất 10 năm trước đến nay luôn chú trọng diễn tập phòng chống thiên tai.",
        },
        {
          context: "Cá nhân",
          jp: "高校卒業以来、ずっとこの会社で働いている。",
          rubyHtml:
            "<ruby>高校卒業以来<rt>こうこうそつぎょういらい</rt></ruby>、ずっとこの<ruby>会社<rt>かいしゃ</rt></ruby>で<ruby>働<rt>はたら</rt></ruby>いている。",
          vi: "Kể từ khi tốt nghiệp cấp ba đến nay, tôi vẫn luôn làm việc tại công ty này.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "ギターがとても上手ですね。どのくらい弾いているんですか？",
          rubyHtml:
            "ギターがとても<ruby>上手<rt>じょうず</rt></ruby>ですね。どのくらい<ruby>弾<rt>ひ</rt></ruby>いているんですか？",
          vi: "Bạn chơi guitar giỏi thật đấy. Bạn chơi được bao lâu rồi?",
        },
        speakerB: {
          jp: "中学生の時に父に買ってもらって以来、ずっと趣味で続けています。",
          rubyHtml:
            "<ruby>中学生<rt>ちゅうがくせい</rt></ruby>の<ruby>時<rt>とき</rt></ruby>に<ruby>父<rt>ちち</rt></ruby>に<ruby>買<rt>か</rt></ruby>ってもらって<ruby>以来<rt>いらい</rt></ruby>、ずっと<ruby>趣味<rt>しゅみ</rt></ruby>で<ruby>続<rt>つづ</rt></ruby>けています。",
          vi: "Kể từ khi được bố mua cho hồi cấp hai đến nay, mình vẫn duy trì như một sở thích.",
        },
      },
      comparisons: [
        {
          grammar: "〜て以来",
          meaning: "Kể từ khi... đến nay",
          nuance:
            "Nhấn mạnh sự tiếp diễn liên tục từ một cột mốc trong quá khứ.",
        },
        {
          grammar: "〜てから",
          meaning: "Sau khi...",
          nuance:
            "Chỉ trình tự trước sau thông thường, không nhất thiết kéo dài tới hiện tại.",
        },
      ],
    },
    {
      id: "grammar_024",
      number: 24,
      grammar: "〜かと思うと／〜かと思ったら",
      kana: "かとおもうと",
      meaning:
        "Vừa mới tưởng là... thì ngay lập tức đã... (biến đổi chớp nhoáng)",
      category: "time",
      categoryLabel: "Thời gian & Trình tự",
      formality: "Trung tính · Tường thuật & Miêu tả",
      formation: "Vた + かと思うと / かと思ったら",
      memoryCore:
        "Trạng thái A vừa xuất hiện đã lập tức đảo chiều sang trạng thái B.",
      memoryTip:
        "Thường dùng để miêu tả thời tiết thất thường hoặc tâm trạng trẻ con thay đổi chóng mặt.",
      nuance:
        "Diễn tả sự biến đổi liên tiếp, nhanh chóng khiến người quan sát (ngôi thứ 3) ngạc nhiên vì chưa kịp định thần đã chuyển sang trạng thái khác.",
      commonMistake:
        "Không dùng cho hành động của chính bản thân người nói; chủ thể của câu là hiện tượng tự nhiên hoặc người khác.",
      anim: "Biến đổi thời tiết chớp nhoáng",
      situation: "Đứa bé vừa mới khóc òa lên thì ngay sau đó đã cười toe toét.",
      example: "赤ちゃんが泣き出したかと思うと、もう笑っている。",
      animSpec: {
        causeShort: "Vừa mới khóc (A)",
        effectShort: "Lập tức cười (B)",
        acts: [
          {
            title: "Trạng thái A vừa hiện",
            caption: "Em bé vừa mới bật khóc (泣き出した).",
          },
          {
            title: "Đảo chiều chớp nhoáng",
            caption: "Chưa đầy vài giây (～かと思うと).",
          },
          {
            title: "Trạng thái B xuất hiện",
            caption: "Đã nhoẻn miệng cười ngay lập tức.",
          },
        ],
      },
      examples: [
        {
          context: "Đời sống",
          jp: "赤ちゃんが泣き出したかと思うと、もう笑っている。",
          rubyHtml:
            "<ruby>赤<rt>あか</rt></ruby>ちゃんが<ruby>泣<rt>な</rt></ruby>き<ruby>出<rt>だ</rt></ruby>したかと<ruby>思<rt>おも</rt></ruby>うと、もう<ruby>笑<rt>わら</rt></ruby>っている。",
          vi: "Em bé vừa mới khóc òa lên đấy thì ngay lập tức đã cười rồi.",
        },
        {
          context: "Thời tiết",
          jp: "空が急に暗くなったかと思ったら、大粒の雨が降り始めた。",
          rubyHtml:
            "<ruby>空<rt>そら</rt></ruby>が<ruby>急<rt>きゅう</rt></ruby>に<ruby>暗<rt>くら</rt></ruby>くなったかと<ruby>思<rt>おも</rt></ruby>ったら、<ruby>大粒<rt>おおつぶ</rt></ruby>の<ruby>雨<rt>あめ</rt></ruby>が<ruby>降<rt>ふ</rt></ruby>り<ruby>始<rt>はじ</rt></ruby>めた。",
          vi: "Bầu trời vừa mới tối sầm lại thì ngay lập tức mưa nặng hạt bắt đầu trút xuống.",
        },
        {
          context: "Giao tiếp",
          jp: "彼は部屋に入ってきたかと思うと、かばんだけ置いてすぐに出て行った。",
          rubyHtml:
            "<ruby>彼<rt>かれ</rt></ruby>は<ruby>部屋<rt>へや</rt></ruby>に<ruby>入<rt>はい</rt></ruby>ってきたかと<ruby>思<rt>おも</rt></ruby>うと、かばんだけ<ruby>置<rt>お</rt></ruby>いてすぐに出て<ruby>行<rt>い</rt></ruby>った。",
          vi: "Anh ấy vừa mới bước vào phòng thì chỉ đặt mỗi chiếc cặp xuống rồi đi ra ngay.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "山の天気は本当に変わりやすいですね。",
          rubyHtml:
            "<ruby>山<rt>やま</rt></ruby>の<ruby>天気<rt>てんき</rt></ruby>は<ruby>本当<rt>ほんとう</rt></ruby>に<ruby>変<rt>か</rt></ruby>わりやすいですね。",
          vi: "Thời tiết trên núi dễ thay đổi thật đấy nhỉ.",
        },
        speakerB: {
          jp: "ええ、さっきまで晴れていたかと思うと、あっという間に霧が出てきますからね。",
          rubyHtml:
            "ええ、さっきまで<ruby>晴<rt>は</rt></ruby>れていたかと<ruby>思<rt>おも</rt></ruby>うと、あっという<ruby>間<rt>ま</rt></ruby>に<ruby>霧<rt>きり</rt></ruby>が<ruby>出<rt>で</rt></ruby>てきますからね。",
          vi: "Vâng, vừa mới nắng đẹp lúc nãy thôi mà thoáng cái sương mù đã kéo tới rồi.",
        },
      },
      comparisons: [
        {
          grammar: "〜かと思うと",
          meaning: "Vừa mới... thì đã...",
          nuance:
            "Miêu tả sự thay đổi nhanh đến bất ngờ của người khác hoặc tự nhiên.",
        },
        {
          grammar: "〜た途端に",
          meaning: "Vừa mới... thì ngay lập tức...",
          nuance: "Dùng được cho cả hành động của bản thân người nói.",
        },
      ],
    },
    {
      id: "grammar_025",
      number: 25,
      grammar: "〜に際して（にさいして）",
      kana: "にさいして",
      meaning: "Nhân dịp / Khi bước vào (một sự kiện, thời điểm đặc biệt)...",
      category: "time",
      categoryLabel: "Thời gian & Trình tự",
      formality: "Rất trang trọng · Lễ nghi, Diễn văn & Thông báo",
      formation: "N / V (thể từ điển) + に際して（・に際し・に際しての＋N）",
      memoryCore:
        "Đứng tại thời điểm trang trọng của một sự kiện để phát biểu, lưu ý hoặc hành động.",
      memoryTip:
        "際 (tế) = dịp/thời điểm đặc biệt (帰国に際して — nhân dịp về nước; 開会に際して — nhân dịp khai mạc).",
      nuance:
        "Cách nói rất trang trọng của 〜ときに, dùng khi bắt đầu hoặc thực hiện một sự kiện quan trọng, mang tính nghi thức.",
      commonMistake:
        "Không dùng trong sinh hoạt đời thường suồng sã; trước danh từ phải dùng に際しての.",
      anim: "Nghi thức tại cột mốc trang trọng",
      situation:
        "Nhân dịp về nước, tôi xin gửi lời cảm ơn chân thành tới thầy cô.",
      example: "帰国に際して、お世話になった先生方に感謝の気持ちを伝えたい。",
      animSpec: {
        causeShort: "Thời điểm về nước",
        effectShort: "Gửi lời tri ân trang trọng",
        acts: [
          {
            title: "Cột mốc đặc biệt",
            caption: "Chuẩn bị về nước sau thời gian học tập (帰国).",
          },
          {
            title: "Tại thời điểm đó",
            caption: "Trang trọng bày tỏ (～に際して).",
          },
          {
            title: "Thông điệp chính thức",
            caption: "Gửi lời cảm ơn tới các thầy cô.",
          },
        ],
      },
      examples: [
        {
          context: "Lễ nghi / Học tập",
          jp: "帰国に際して、お世話になった先生方に感謝の気持ちを伝えたい。",
          rubyHtml:
            "<ruby>帰国<rt>きこく</rt></ruby>に<ruby>際<rt>さい</rt></ruby>して、お<ruby>世話<rt>せわ</rt></ruby>になった<ruby>先生方<rt>せんせいがた</rt></ruby>に<ruby>感謝<rt>かんしゃ</rt></ruby>の<ruby>気持<rt>きも</rt></ruby>ちを<ruby>伝<rt>つた</rt></ruby>えたい。",
          vi: "Nhân dịp về nước, tôi muốn gửi lời cảm ơn chân thành đến các thầy cô đã giúp đỡ mình.",
        },
        {
          context: "Kinh doanh",
          jp: "お申し込みに際しては、必ず利用規約をよくお読みください。",
          rubyHtml:
            "お<ruby>申<rt>もう</rt></ruby>し<ruby>込<rt>こ</rt></ruby>みに<ruby>際<rt>さい</rt></ruby>しては、<ruby>必<rt>かなら</rt></ruby>ず<ruby>利用規約<rt>りようきやく</rt></ruby>をよくお<ruby>読<rt>よ</rt></ruby>みください。",
          vi: "Khi đăng ký, quý khách vui lòng đọc kỹ điều khoản sử dụng.",
        },
        {
          context: "Sự kiện",
          jp: "大会の開催に際し、多くの方々から温かいご支援をいただきました。",
          rubyHtml:
            "<ruby>大会<rt>たいかい</rt></ruby>の<ruby>開催<rt>かいさい</rt></ruby>に<ruby>際<rt>さい</rt></ruby>し、<ruby>多<rt>おお</rt></ruby>くの<ruby>方々<rt>かたがた</rt></ruby>から<ruby>温<rt>あたた</rt></ruby>かいご<ruby>支援<rt>しえん</rt></ruby>をいただきました。",
          vi: "Nhân dịp tổ chức đại hội, chúng tôi đã nhận được sự hỗ trợ nhiệt tình từ rất nhiều quý vị.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "来月、新しい支店がオープンしますね。",
          rubyHtml:
            "<ruby>来月<rt>らいげつ</rt></ruby>、<ruby>新<rt>あたら</rt></ruby>しい<ruby>支店<rt>してん</rt></ruby>がオープンしますね。",
          vi: "Tháng tới chi nhánh mới sẽ khai trương anh nhỉ.",
        },
        speakerB: {
          jp: "ええ、開店に際して、記念の挨拶状を取引先に送る準備をしています。",
          rubyHtml:
            "ええ、<ruby>開店<rt>かいてん</rt></ruby>に<ruby>際<rt>さい</rt></ruby>して、<ruby>記念<rt>きねん</rt></ruby>の<ruby>挨拶状<rt>あいさつじょう</rt></ruby>を<ruby>取引先<rt>とりひきさき</rt></ruby>に<ruby>送<rt>おく</rt></ruby>る<ruby>準備<rt>じゅんび</rt></ruby>をしています。",
          vi: "Vâng, nhân dịp khai trương, chúng tôi đang chuẩn bị gửi thiệp chào mừng tới các đối tác.",
        },
      },
      comparisons: [
        {
          grammar: "〜に際して",
          meaning: "Nhân dịp / Khi...",
          nuance:
            "Rất trang trọng, dùng tại thời điểm diễn ra sự kiện đặc biệt.",
        },
        {
          grammar: "〜にあたって",
          meaning: "Nhân dịp / Trước thềm...",
          nuance: "Mang sắc thái hướng về tương lai, đầy quyết tâm khởi đầu.",
        },
      ],
    },
    {
      id: "grammar_026",
      number: 26,
      grammar: "〜にあたって",
      kana: "にあたって",
      meaning:
        "Nhân dịp / Trước thềm bắt đầu (một giai đoạn mới đầy ý nghĩa)...",
      category: "time",
      categoryLabel: "Thời gian & Trình tự",
      formality: "Trang trọng · Diễn văn, Khai mạc & Dự án",
      formation: "N / V (thể từ điển) + にあたって（・にあたり）",
      memoryCore:
        "Đứng trước ngưỡng cửa của một khởi đầu mới để bày tỏ quyết tâm hoặc chuẩn bị.",
      memoryTip:
        "Thường đi với từ mang tính khởi đầu tích cực: 開始 (bắt đầu), 出発 (xuất phát), 結婚 (kết hôn).",
      nuance:
        "Diễn tả cảm xúc trang trọng, sự chuẩn bị hoặc lời chúc mừng khi đứng trước một sự kiện mở đầu quan trọng.",
      commonMistake:
        "Không dùng cho sự việc tiêu cực như tai nạn hay thất bại (không nói 事故にあたって).",
      anim: "Khởi hành trước ngưỡng cửa mới",
      situation:
        "Nhân dịp bắt đầu dự án mới, các thành viên đã cùng nhau họp bàn.",
      example:
        "新しいプロジェクトを始めるにあたって、メンバー全員で意見を出し合った。",
      animSpec: {
        causeShort: "Khởi động dự án mới",
        effectShort: "Họp bàn thống nhất",
        acts: [
          {
            title: "Trước ngưỡng cửa mới",
            caption: "Chuẩn bị khởi động dự án (始める).",
          },
          {
            title: "Tập hợp lực lượng",
            caption: "Nhân thời điểm quan trọng đó (～にあたって).",
          },
          {
            title: "Sẵn sàng xuất phát",
            caption: "Toàn bộ thành viên đóng góp ý kiến.",
          },
        ],
      },
      examples: [
        {
          context: "Công việc",
          jp: "新しいプロジェクトを始めるにあたって、メンバー全員で意見を出し合った。",
          rubyHtml:
            "<ruby>新<rt>あたら</rt></ruby>しいプロジェクトを<ruby>始<rt>はじ</rt></ruby>めるにあたって、メンバー<ruby>全員<rt>ぜんいん</rt></ruby>で<ruby>意見<rt>いけん</rt></ruby>を<ruby>出<rt>だ</rt></ruby>し<ruby>合<rt>あ</rt></ruby>った。",
          vi: "Nhân dịp bắt đầu dự án mới, toàn bộ thành viên đã cùng nhau trao đổi ý kiến.",
        },
        {
          context: "Giáo dục",
          jp: "卒業にあたり、校長先生から温かいお祝いの言葉をいただいた。",
          rubyHtml:
            "<ruby>卒業<rt>そつぎょう</rt></ruby>にあたり、<ruby>校長先生<rt>こうちょうせんせい</rt></ruby>から<ruby>温<rt>あたた</rt></ruby>かいお<ruby>祝<rt>いわ</rt></ruby>いの<ruby>言葉<rt>ことば</rt></ruby>をいただいた。",
          vi: "Nhân dịp tốt nghiệp, chúng tôi đã nhận được những lời chúc mừng ấm áp từ thầy hiệu trưởng.",
        },
        {
          context: "Đời sống",
          jp: "新生活を始めるにあたって、必要な家具を一通りそろえた。",
          rubyHtml:
            "<ruby>新生活<rt>しんせいかつ</rt></ruby>を<ruby>始<rt>はじ</rt></ruby>めるにあたって、<ruby>必要<rt>ひつよう</rt></ruby>な<ruby>家具<rt>かぐ</rt></ruby>を<ruby>一通<rt>ひととお</rt></ruby>りそろえた。",
          vi: "Trước thềm bắt đầu cuộc sống mới, tôi đã sắm sửa đầy đủ đồ nội thất cần thiết.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "いよいよ来週から海外支社への赴任ですね。",
          rubyHtml:
            "いよいよ<ruby>来週<rt>らいしゅう</rt></ruby>から<ruby>海外支社<rt>かいがいししゃ</rt></ruby>への<ruby>赴任<rt>ふにん</rt></ruby>ですね。",
          vi: "Cuối cùng thì tuần sau anh sẽ sang nhận nhiệm vụ ở chi nhánh nước ngoài rồi nhỉ.",
        },
        speakerB: {
          jp: "はい、新しい環境で働くにあたって、現地語の勉強も続けています。",
          rubyHtml:
            "はい、<ruby>新<rt>あたら</rt></ruby>しい<ruby>環境<rt>かんきょう</rt></ruby>で<ruby>働<rt>はたら</rt></ruby>くにあたって、<ruby>現地語<rt>げんちご</rt></ruby>の<ruby>勉強<rt>べんきょう</rt></ruby>も<ruby>続<rt>つづ</rt></ruby>けています。",
          vi: "Vâng, nhân dịp làm việc ở môi trường mới, tôi cũng đang tiếp tục học ngôn ngữ bản địa.",
        },
      },
      comparisons: [
        {
          grammar: "〜にあたって",
          meaning: "Nhân dịp / Trước thềm...",
          nuance: "Hướng tới sự khởi đầu tích cực, trang trọng.",
        },
        {
          grammar: "〜に先立って",
          meaning: "Trước khi diễn ra...",
          nuance:
            "Nhấn mạnh bước chuẩn bị hoàn tất trước mốc thời gian sự kiện.",
        },
      ],
    },
    {
      id: "grammar_027",
      number: 27,
      grammar: "〜てからというもの",
      kana: "てからというもの",
      meaning: "Kể từ sau khi... thì (mọi thứ thay đổi hoàn toàn và kéo dài)",
      category: "time",
      categoryLabel: "Thời gian & Trình tự",
      formality: "Trung tính · Kể chuyện & Hồi tưởng",
      formation: "Vて + からというもの",
      memoryCore:
        "Trước mốc A thì bình thường, nhưng từ sau mốc A thì bước sang trạng thái mới hẳn.",
      memoryTip:
        "Nhấn mạnh sự thay đổi rõ rệt so với trước khi sự việc A diễn ra.",
      nuance:
        "Diễn tả một sự kiện A làm thay đổi hoàn toàn tình hình hoặc thói quen, và trạng thái mới đó kéo dài liên tục cho tới hiện tại.",
      commonMistake:
        "Không dùng cho khoảng thời gian quá ngắn (như vài phút trước).",
      anim: "Bước chuyển trạng thái kéo dài",
      situation:
        "Từ sau khi nuôi chó, cuộc sống gia đình trở nên rộn ràng hẳn lên.",
      example: "犬を飼い始めてからというもの、家の中が急ににぎやかになった。",
      animSpec: {
        causeShort: "Bắt đầu nuôi chó",
        effectShort: "Nhà vui vẻ hẳn lên",
        acts: [
          {
            title: "Sự kiện mở đầu",
            caption: "Bắt đầu nuôi một chú chó (犬を飼い始めて).",
          },
          {
            title: "Thay đổi rõ rệt",
            caption: "Từ sau mốc đó (～てからというもの).",
          },
          {
            title: "Trạng thái mới duy trì",
            caption: "Không khí gia đình lúc nào cũng rộn ràng.",
          },
        ],
      },
      examples: [
        {
          context: "Gia đình",
          jp: "犬を飼い始めてからというもの、家の中が急ににぎやかになった。",
          rubyHtml:
            "<ruby>犬<rt>いぬ</rt></ruby>を<ruby>飼<rt>か</rt></ruby>い<ruby>始<rt>はじ</rt></ruby>めてからというもの、<ruby>家<rt>いえ</rt></ruby>の<ruby>中<rt>なか</rt></ruby>が<ruby>急<rt>きゅう</rt></ruby>ににぎやかになった。",
          vi: "Kể từ sau khi bắt đầu nuôi chó, trong nhà bỗng trở nên rộn ràng hẳn lên.",
        },
        {
          context: "Đời sống",
          jp: "駅前に大型スーパーができてからというもの、商店街の客が減ってしまった。",
          rubyHtml:
            "<ruby>駅前<rt>えきまえ</rt></ruby>に<ruby>大型<rt>おおがた</rt></ruby>スーパーができてからというもの、<ruby>商店街<rt>しょうてんがい</rt></ruby>の<ruby>客<rt>きゃく</rt></ruby>が<ruby>減<rt>へ</rt></ruby>ってしまった。",
          vi: "Kể từ khi siêu thị lớn mọc lên trước nhà ga, khách của khu phố mua sắm giảm hẳn đi.",
        },
        {
          context: "Sức khỏe",
          jp: "毎朝ジョギングを始めてからというもの、体の調子がとてもいい。",
          rubyHtml:
            "<ruby>毎朝<rt>まいあさ</rt></ruby>ジョギングを<ruby>始<rt>はじ</rt></ruby>めてからというもの、<ruby>体<rt>からだ</rt></ruby>の<ruby>調子<rt>ちょうし</rt></ruby>がとてもいい。",
          vi: "Kể từ khi bắt đầu chạy bộ mỗi sáng, tình trạng sức khỏe của tôi tốt lên rất nhiều.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "最近、山田さんはいつも笑顔で楽しそうですね。",
          rubyHtml:
            "<ruby>最近<rt>さいきん</rt></ruby>、<ruby>山田<rt>やまだ</rt></ruby>さんはいつも<ruby>笑顔<rt>えがお</rt></ruby>で<ruby>楽<rt>たの</rt></ruby>しそうですね。",
          vi: "Dạo này anh Yamada lúc nào cũng cười tươi vẻ vui vẻ nhỉ.",
        },
        speakerB: {
          jp: "ええ、希望していた部署に異動してからというもの、毎日やりがいを感じているそうです。",
          rubyHtml:
            "ええ、<ruby>希望<rt>きぼう</rt></ruby>していた<ruby>部署<rt>ぶしょ</rt></ruby>に<ruby>異動<rt>いどう</rt></ruby>してからというもの、<ruby>毎日<rt>まいにち</rt></ruby>やりがいを<ruby>感<rt>かん</rt></ruby>じているそうです。",
          vi: "Vâng, nghe nói kể từ sau khi chuyển sang bộ phận mong muốn, ngày nào anh ấy cũng thấy đầy hứng khởi.",
        },
      },
      comparisons: [
        {
          grammar: "〜てからというもの",
          meaning: "Kể từ sau khi...",
          nuance: "Nhấn mạnh sự thay đổi lớn trước và sau mốc thời gian đó.",
        },
        {
          grammar: "〜て以来",
          meaning: "Kể từ khi...",
          nuance:
            "Nhấn mạnh tính liên tục kéo dài đến nay, văn phong trang trọng hơn.",
        },
      ],
    },
    {
      id: "grammar_028",
      number: 28,
      grammar: "〜を問わず（をとわず）",
      kana: "をとわず",
      meaning: "Bất kể / Không phân biệt (tuổi tác, giới tính, kinh nghiệm)...",
      category: "limit",
      categoryLabel: "Giới hạn & Ngoại lệ",
      formality: "Trang trọng · Tuyển dụng, Thông báo & Quy định",
      formation: "N + を問わず（・は問わず）",
      memoryCore: "Gỡ bỏ mọi rào cản phân loại: ai cũng có thể tham gia.",
      memoryTip:
        "Thường đi với danh từ chỉ tiêu chuẩn phân loại hoặc cặp đối lập: 年齢・性別を問わず (bất kể tuổi tác, giới tính), 昼夜を問わず (bất kể ngày đêm).",
      nuance:
        "Khẳng định một điều kiện hoặc tiêu chí nào đó không gây ảnh hưởng hay hạn chế đến sự việc ở vế sau.",
      commonMistake:
        "Chỉ kết hợp với danh từ (N + を問わず); không kết hợp với động từ hay tính từ.",
      anim: "Mở rộng cửa không phân biệt điều kiện",
      situation: "Công ty tuyển nhân viên bất kể tuổi tác hay kinh nghiệm.",
      example: "この仕事は年齢や経験を問わず、やる気のある人を募集している。",
      animSpec: {
        resultBadge: "Không giới hạn điều kiện",
        acts: [
          {
            title: "Các tiêu chí thông thường",
            caption: "Tuổi tác, giới tính, kinh nghiệm (年齢・経験).",
          },
          {
            title: "Xóa bỏ rào cản",
            caption: "Áp dụng quy tắc bình đẳng (～を問わず).",
          },
          {
            title: "Mở rộng cho tất cả",
            caption: "Ai có nhiệt huyết đều có thể ứng tuyển.",
          },
        ],
      },
      examples: [
        {
          context: "Tuyển dụng",
          jp: "この仕事は年齢や経験を問わず、やる気のある人を募集している。",
          rubyHtml:
            "この<ruby>仕事<rt>しごと</rt></ruby>は<ruby>年齢<rt>ねんれい</rt></ruby>や<ruby>経験<rt>けいけん</rt></ruby>を<ruby>問<rt>と</rt></ruby>わず、やる<ruby>気<rt>き</rt></ruby>のある<ruby>人<rt>ひと</rt></ruby>を<ruby>募集<rt>ぼしゅう</rt></ruby>している。",
          vi: "Công việc này tuyển dụng những người có nhiệt huyết bất kể tuổi tác hay kinh nghiệm.",
        },
        {
          context: "Dịch vụ",
          jp: "このコンビニは昼夜を問わず、いつでも買い物ができるので便利だ。",
          rubyHtml:
            "このコンビニは<ruby>昼夜<rt>ちゅうや</rt></ruby>を<ruby>問<rt>と</rt></ruby>わず、いつでも<ruby>買<rt>か</rt></ruby>い<ruby>物<rt>もの</rt></ruby>ができるので<ruby>便利<rt>べんり</rt></ruby>だ。",
          vi: "Cửa hàng tiện lợi này bất kể ngày đêm đều có thể mua sắm bất cứ lúc nào nên rất tiện.",
        },
        {
          context: "Văn hóa",
          jp: "この音楽は国籍を問わず、世界中の人々に愛されている。",
          rubyHtml:
            "この<ruby>音楽<rt>おんがく</rt></ruby>は<ruby>国籍<rt>こくせき</rt></ruby>を<ruby>問<rt>と</rt></ruby>わず、<ruby>世界中<rt>せかいじゅう</rt></ruby>の<ruby>人々<rt>ひとびと</rt></ruby>に<ruby>愛<rt>あい</rt></ruby>されている。",
          vi: "Âm nhạc này được mọi người trên khắp thế giới yêu thích bất kể quốc tịch.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "地域のマラソン大会は、初心者でも参加できますか？",
          rubyHtml:
            "<ruby>地域<rt>ちいき</rt></ruby>のマラソン<ruby>大会<rt>たいかい</rt></ruby>は、<ruby>初心者<rt>しょしんしゃ</rt></ruby>でも<ruby>参加<rt>さんか</rt></ruby>できますか？",
          vi: "Giải chạy marathon địa phương người mới bắt đầu cũng tham gia được chứ ạ?",
        },
        speakerB: {
          jp: "はい、性別や経験の有無を問わず、健康な方ならどなたでも参加できます。",
          rubyHtml:
            "はい、<ruby>性別<rt>せいべつ</rt></ruby>や<ruby>経験<rt>けいけん</rt></ruby>の<ruby>有無<rt>うむ</rt></ruby>を<ruby>問<rt>と</rt></ruby>わず、<ruby>健康<rt>けんこう</rt></ruby>な<ruby>方<rt>かた</rt></ruby>ならどなたでも<ruby>参加<rt>さんか</rt></ruby>できます。",
          vi: "Vâng, bất kể giới tính hay có kinh nghiệm hay không, ai có sức khỏe đều tham gia được hết.",
        },
      },
      comparisons: [
        {
          grammar: "〜を問わず",
          meaning: "Bất kể / Không phân biệt...",
          nuance:
            "Chỉ đi với danh từ chỉ tiêu chuẩn phân loại (tuổi tác, giới tính, ngày đêm).",
        },
        {
          grammar: "〜にかかわらず",
          meaning: "Bất kể / Cho dù có... hay không",
          nuance:
            "Đi được với cả động từ khẳng định + phủ định (する・しないにかかわらず).",
        },
      ],
    },
    {
      id: "grammar_029",
      number: 29,
      grammar: "〜にかかわらず",
      kana: "にかかわらず",
      meaning: "Bất kể / Cho dù... hay không (vẫn tiến hành như nhau)",
      category: "limit",
      categoryLabel: "Giới hạn & Ngoại lệ",
      formality: "Trang trọng · Thông báo, Quy định & Văn viết",
      formation:
        "V (thể từ điển) + Vない / N (cặp đối lập・有無) + にかかわらず",
      memoryCore:
        "Dù kết quả hay điều kiện là Có hay Không thì hành động B vẫn không thay đổi.",
      memoryTip:
        "Thường đi với cặp đối lập: 参加する・しないにかかわらず (dù tham gia hay không), 天候にかかわらず (bất kể thời tiết).",
      nuance:
        "Diễn tả việc một hành động hoặc quy định được áp dụng đồng nhất mà không chịu tác động bởi việc điều kiện đứng trước xảy ra hay không.",
      commonMistake:
        "Không nhầm với 〜にもかかわらず (mặc dù — mang nghĩa nghịch lý trái dự đoán).",
      anim: "Hai lựa chọn đều dẫn về một quy tắc",
      situation:
        "Bất kể thời tiết thế nào, giải đấu ngày mai vẫn được tổ chức.",
      example: "明日の運動会は、天候にかかわらず予定通り実施します。",
      animSpec: {
        resultBadge: "Áp dụng đồng nhất",
        acts: [
          {
            title: "Hai khả năng đối lập",
            caption: "Trời nắng hay trời mưa (天候にかかわらず).",
          },
          {
            title: "Không bị chi phối",
            caption: "Kế hoạch không thay đổi theo điều kiện.",
          },
          {
            title: "Thực hiện thống nhất",
            caption: "Hội thao vẫn diễn ra đúng lịch trình.",
          },
        ],
      },
      examples: [
        {
          context: "Thông báo",
          jp: "明日の運動会は、天候にかかわらず予定通り実施します。",
          rubyHtml:
            "<ruby>明日<rt>あした</rt></ruby>の<ruby>運動会<rt>うんどうかい</rt></ruby>は、<ruby>天候<rt>てんこう</rt></ruby>にかかわらず<ruby>予定通<rt>よていどお</rt></ruby>り<ruby>実施<rt>じっし</rt></ruby>します。",
          vi: "Hội thao ngày mai sẽ được tổ chức đúng kế hoạch bất kể thời tiết thế nào.",
        },
        {
          context: "Quy định",
          jp: "テストの結果がいいか悪いかにもかかわらず、最後まで諦めないでほしい。",
          rubyHtml:
            "テストの<ruby>結果<rt>けっか</rt></ruby>がいいか<ruby>悪<rt>わる</rt></ruby>いかにもかかわらず、<ruby>最後<rt>さいご</rt></ruby>まで<ruby>諦<rt>あきら</rt></ruby>めないでほしい。",
          vi: "Bất kể kết quả bài kiểm tra tốt hay xấu, tôi mong bạn đừng bỏ cuộc cho đến phút cuối.",
        },
        {
          context: "Công sở",
          jp: "出席するしないにかかわらず、金曜日までに必ず連絡してください。",
          rubyHtml:
            "<ruby>出席<rt>しゅっせき</rt></ruby>するしないにかかわらず、<ruby>金曜日<rt>きんようび</rt></ruby>までに<ruby>必<rt>かなら</rt></ruby>ず<ruby>連絡<rt>れんらく</rt></ruby>してください。",
          vi: "Bất kể có tham dự hay không, vui lòng nhất định liên lạc lại trước thứ Sáu.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "この講座は途中で休んだ場合、受講料は返金されますか？",
          rubyHtml:
            "この<ruby>講座<rt>こうざ</rt></ruby>は<ruby>途中<rt>とちゅう</rt></ruby>で<ruby>休<rt>やす</rt></ruby>んだ<ruby>場合<rt>ばあい</rt></ruby>、<ruby>受講料<rt>じゅこうりょう</rt></ruby>は<ruby>返金<rt>へんきん</rt></ruby>されますか？",
          vi: "Khóa học này nếu nghỉ giữa chừng thì học phí có được hoàn lại không ạ?",
        },
        speakerB: {
          jp: "申し訳ありませんが、理由にかかわらず、お支払い後の返金はいたしかねます。",
          rubyHtml:
            "<ruby>申<rt>もう</rt></ruby>し<ruby>訳<rt>わけ</rt></ruby>ありませんが、<ruby>理由<rt>りゆう</rt></ruby>にかかわらず、お<ruby>支払<rt>しはら</rt></ruby>い<ruby>後<rt>ご</rt></ruby>の<ruby>返金<rt>へんきん</rt></ruby>はいたしかねます。",
          vi: "Rất xin lỗi quý khách, bất kể lý do gì thì sau khi thanh toán chúng tôi không thể hoàn tiền ạ.",
        },
      },
      comparisons: [
        {
          grammar: "〜にかかわらず",
          meaning: "Bất kể / Dù... hay không",
          nuance: "Không phụ thuộc vào hai thái cực hay điều kiện đứng trước.",
        },
        {
          grammar: "〜にもかかわらず",
          meaning: "Mặc dù...",
          nuance:
            "Chỉ sự nghịch lý giữa một sự thật đã xảy ra và kết quả trái ngược.",
        },
      ],
    },
    {
      id: "grammar_030",
      number: 30,
      grammar: "〜に限らず（にかぎらず）",
      kana: "にかぎらず",
      meaning:
        "Không chỉ giới hạn ở... mà còn (rộng khắp ở nhiều đối tượng khác)...",
      category: "addition",
      categoryLabel: "Bổ sung & Liệt kê",
      formality: "Trang trọng · Văn viết, Bình luận & Phát biểu",
      formation: "N + に限らず",
      memoryCore:
        "Phá vỡ ranh giới chỉ dành cho nhóm A để mở rộng ra toàn bộ cộng đồng.",
      memoryTip: "Trái nghĩa trực tiếp với 〜に限り (chỉ riêng ở A).",
      nuance:
        "Diễn tả phạm vi áp dụng không chỉ bó hẹp ở danh từ A tiêu biểu mà còn mở rộng ra nhiều đối tượng, thời điểm hoặc địa điểm khác.",
      commonMistake:
        "Chỉ kết hợp với danh từ (N + に限らず). Vế sau thường đi kèm 〜も.",
      anim: "Phá vỡ rào cản phạm vi A",
      situation:
        "Bộ truyện tranh này không chỉ trẻ em mà cả người lớn cũng yêu thích.",
      example: "この漫画は子供に限らず、大人にも広く読まれている。",
      animSpec: {
        actor: "Độc giả mọi lứa tuổi",
        effectShort: "Không chỉ trẻ em mà cả người lớn",
        acts: [
          {
            title: "Nhóm tiêu biểu A",
            caption: "Vốn phổ biến với trẻ em (子供).",
          },
          {
            title: "Mở rộng ranh giới",
            caption: "Không chỉ giới hạn ở nhóm A (～に限らず).",
          },
          {
            title: "Lan tỏa rộng rãi",
            caption: "Người lớn cũng yêu thích đón đọc.",
          },
        ],
      },
      examples: [
        {
          context: "Văn hóa",
          jp: "この漫画は子供に限らず、大人にも広く読まれている。",
          rubyHtml:
            "この<ruby>漫画<rt>まんが</rt></ruby>は<ruby>子供<rt>こども</rt></ruby>に<ruby>限<rt>かぎ</rt></ruby>らず、<ruby>大人<rt>おとな</rt></ruby>にも<ruby>広<rt>ひろ</rt></ruby>く<ruby>読<rt>よ</rt></ruby>まれている。",
          vi: "Bộ truyện tranh này không chỉ giới hạn ở trẻ em mà còn được cả người lớn đón đọc rộng rãi.",
        },
        {
          context: "Đời sống",
          jp: "この観光地は週末に限らず、平日も多くの旅行者でにぎわっている。",
          rubyHtml:
            "この<ruby>観光地<rt>かんこうち</rt></ruby>は<ruby>週末<rt>しゅうまつ</rt></ruby>に<ruby>限<rt>かぎ</rt></ruby>らず、<ruby>平日<rt>へいじつ</rt></ruby>も<ruby>多<rt>おお</rt></ruby>くの<ruby>旅行者<rt>りょこうしゃ</rt></ruby>でにぎわっている。",
          vi: "Địa điểm du lịch này không chỉ cuối tuần mà ngay cả ngày thường cũng đông nghẹt du khách.",
        },
        {
          context: "Kinh doanh",
          jp: "サービス業に限らず、どんな仕事でもコミュニケーション能力は大切だ。",
          rubyHtml:
            "サービス<ruby>業<rt>ぎょう</rt></ruby>に<ruby>限<rt>かぎ</rt></ruby>らず、どんな<ruby>仕事<rt>しごと</rt></ruby>でもコミュニケーション<ruby>能力<rt>のうりょく</rt></ruby>は<ruby>大切<rt>たいせつ</rt></ruby>だ。",
          vi: "Không chỉ riêng ngành dịch vụ mà trong bất kỳ công việc nào kỹ năng giao tiếp cũng quan trọng.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "この料理教室は女性ばかりですか？",
          rubyHtml:
            "この<ruby>料理教室<rt>りょうりきょうしつ</rt></ruby>は<ruby>女性<rt>じょせい</rt></ruby>ばかりですか？",
          vi: "Lớp học nấu ăn này toàn là nữ giới thôi ạ?",
        },
        speakerB: {
          jp: "いいえ、最近は女性に限らず、料理を学びたい男性の生徒さんも増えていますよ。",
          rubyHtml:
            "いいえ、<ruby>最近<rt>さいきん</rt></ruby>は<ruby>女性<rt>じょせい</rt></ruby>に<ruby>限<rt>かぎ</rt></ruby>らず、<ruby>料理<rt>りょうり</rt></ruby>を<ruby>学<rt>まな</rt></ruby>びたい<ruby>男性<rt>だんせい</rt></ruby>の<ruby>生徒<rt>せいと</rt></ruby>さんも<ruby>増<rt>ふ</rt></ruby>えていますよ。",
          vi: "Không đâu, dạo này không chỉ nữ giới mà học viên nam muốn học nấu ăn cũng đang tăng lên đấy.",
        },
      },
      comparisons: [
        {
          grammar: "〜に限らず",
          meaning: "Không chỉ giới hạn ở...",
          nuance: "Mở rộng phạm vi ra ngoài đối tượng tiêu biểu.",
        },
        {
          grammar: "〜に限り",
          meaning: "Chỉ riêng ở...",
          nuance:
            "Giới hạn phạm vi duy nhất vào đối tượng đó (nghĩa ngược lại).",
        },
      ],
    },
    {
      id: "grammar_031",
      number: 31,
      grammar: "〜を除いて（をのぞいて）",
      kana: "をのぞいて",
      meaning: "Ngoại trừ / Trừ... ra...",
      category: "limit",
      categoryLabel: "Giới hạn & Ngoại lệ",
      formality: "Trung tính · Thông báo & Giải thích",
      formation: "N + を除いて（・を除いたら・を除く＋N）",
      memoryCore: "Tách riêng một phần tử ngoại lệ A ra khỏi tập hợp chung.",
      memoryTip:
        "除く (trừ bỏ) = nhấc A ra khỏi nhóm (日曜日を除いて — trừ Chủ nhật ra thì ngày nào cũng mở cửa).",
      nuance:
        "Loại trừ một đối tượng hoặc trường hợp ngoại lệ đặc biệt ra khỏi toàn bộ tập hợp được đề cập.",
      commonMistake:
        "Khi bổ nghĩa trực tiếp cho danh từ đứng sau phải dùng 〜を除く (ví dụ: 一部を除く全商品).",
      anim: "Tách ngoại lệ ra khỏi tập hợp",
      situation:
        "Ngoại trừ ngày lễ, thư viện mở cửa tất cả các ngày trong tuần.",
      example: "この図書館は祝日を除いて、毎日開館している。",
      animSpec: {
        resultBadge: "Loại trừ ngoại lệ A",
        acts: [
          { title: "Toàn bộ tập hợp", caption: "Tất cả các ngày trong tuần." },
          {
            title: "Tách riêng ngoại lệ",
            caption: "Loại trừ ngày lễ (祝日を除いて).",
          },
          {
            title: "Áp dụng cho phần còn lại",
            caption: "Mở cửa phục vụ tất cả các ngày khác.",
          },
        ],
      },
      examples: [
        {
          context: "Thông báo",
          jp: "この図書館は祝日を除いて、毎日開館している。",
          rubyHtml:
            "この<ruby>図書館<rt>としょかん</rt></ruby>は<ruby>祝日<rt>しゅくじつ</rt></ruby>を<ruby>除<rt>のぞ</rt></ruby>いて、<ruby>毎日開館<rt>まいにちかいかん</rt></ruby>している。",
          vi: "Thư viện này mở cửa hằng ngày, ngoại trừ các ngày lễ.",
        },
        {
          context: "Công sở",
          jp: "風邪で休んだ田中さんを除いて、社員全員が会議に出席した。",
          rubyHtml:
            "<ruby>風邪<rt>かぜ</rt></ruby>で<ruby>休<rt>やす</rt></ruby>んだ<ruby>田中<rt>たなか</rt></ruby>さんを<ruby>除<rt>のぞ</rt></ruby>いて、<ruby>社員全員<rt>しゃいんぜんいん</rt></ruby>が<ruby>会議<rt>かいぎ</rt></ruby>に<ruby>出席<rt>しゅっせき</rt></ruby>した。",
          vi: "Ngoại trừ anh Tanaka nghỉ ốm, toàn bộ nhân viên đều đã tham dự cuộc họp.",
        },
        {
          context: "Mua sắm",
          jp: "一部の商品を除き、店内の品物はすべてセール対象です。",
          rubyHtml:
            "<ruby>一部<rt>いちぶ</rt></ruby>の<ruby>商品<rt>しょうひん</rt></ruby>を<ruby>除<rt>のぞ</rt></ruby>き、<ruby>店内<rt>てんない</rt></ruby>の<ruby>品物<rt>しなもの</rt></ruby>はすべてセール<ruby>対象<rt>たいしょう</rt></ruby>です。",
          vi: "Ngoại trừ một số mặt hàng, toàn bộ sản phẩm trong cửa hàng đều được giảm giá.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "このマンションはペットを飼ってもいいんですか？",
          rubyHtml:
            "このマンションはペットを<ruby>飼<rt>か</rt></ruby>ってもいいんですか？",
          vi: "Chung cư này có được nuôi thú cưng không ạ?",
        },
        speakerB: {
          jp: "大型犬を除いて、猫や小型犬なら飼うことができますよ。",
          rubyHtml:
            "<ruby>大型犬<rt>おおがたけん</rt></ruby>を<ruby>除<rt>のぞ</rt></ruby>いて、<ruby>猫<rt>ねこ</rt></ruby>や<ruby>小型犬<rt>こがたけん</rt></ruby>なら<ruby>飼<rt>か</rt></ruby>うことができますよ。",
          vi: "Ngoại trừ chó cỡ lớn, nếu là mèo hoặc chó cỡ nhỏ thì có thể nuôi được bạn nhé.",
        },
      },
      comparisons: [
        {
          grammar: "〜を除いて",
          meaning: "Ngoại trừ...",
          nuance: "Tách một phần tử ra khỏi tập hợp chung.",
        },
        {
          grammar: "〜はともかく",
          meaning: "Tạm gác... sang một bên",
          nuance:
            "Chưa bàn đến vấn đề A để tập trung vào vấn đề B quan trọng hơn.",
        },
      ],
    },
    {
      id: "grammar_032",
      number: 32,
      grammar: "〜はともかく（として）",
      kana: "はともかく",
      meaning:
        "Tạm gác chuyện... sang một bên (để xét việc khác quan trọng hơn)",
      category: "limit",
      categoryLabel: "Giới hạn & Ngoại lệ",
      formality: "Trung tính · Hội thoại & Thảo luận",
      formation: "N + はともかく（として）",
      memoryCore:
        "Đặt yếu tố A sang một góc bàn để tập trung đánh giá yếu tố B.",
      memoryTip:
        "ともかく = dù sao đi nữa / tạm gác lại (勝敗はともかく — thắng thua tính sau, quan trọng là chơi hết mình).",
      nuance:
        "Tạm thời không bàn luận hay đánh giá đến khía cạnh A (vì chưa rõ hoặc kém quan trọng hơn) để nhấn mạnh khía cạnh B.",
      commonMistake:
        "Không dùng trợ từ を hay が trước はともかく (danh từ kết hợp trực tiếp với はともかく).",
      anim: "Gác yếu tố A sang bên để xét B",
      situation:
        "Thắng thua tạm gác sang một bên, điều quan trọng là mọi người đã thi đấu hết sức.",
      example: "試合の勝敗はともかく、全員が力を出し切ったことが素晴らしい。",
      animSpec: {
        resultBadge: "Ưu tiên xét vế B",
        acts: [
          {
            title: "Hai yếu tố A và B",
            caption: "Kết quả thắng thua (勝敗) và tinh thần thi đấu.",
          },
          {
            title: "Gác A sang bên",
            caption: "Tạm chưa bàn tới thắng thua (～はともかく).",
          },
          {
            title: "Nhấn mạnh B",
            caption: "Trân trọng việc cả đội đã nỗ lực hết mình.",
          },
        ],
      },
      examples: [
        {
          context: "Thể thao",
          jp: "試合の勝敗はともかく、全員が力を出し切ったことが素晴らしい。",
          rubyHtml:
            "<ruby>試合<rt>しあい</rt></ruby>の<ruby>勝敗<rt>しょうはい</rt></ruby>はともかく、<ruby>全員<rt>ぜんいん</rt></ruby>が<ruby>力<rt>ちから</rt></ruby>を<ruby>出<rt>だ</rt></ruby>し<ruby>切<rt>き</rt></ruby>ったことが<ruby>素晴<rt>すば</rt></ruby>らしい。",
          vi: "Thắng thua của trận đấu tạm gác sang một bên, việc tất cả đã dốc hết sức mình mới thật đáng quý.",
        },
        {
          context: "Đời sống",
          jp: "値段はともかくとして、このカバンはとても軽くて使いやすそうだ。",
          rubyHtml:
            "<ruby>値段<rt>ねだん</rt></ruby>はともかくとして、このカバンはとても<ruby>軽<rt>かる</rt></ruby>くて<ruby>使<rt>つか</rt></ruby>いやすそうだ。",
          vi: "Giá cả tạm chưa tính tới, chiếc cặp này trông rất nhẹ và dễ dùng.",
        },
        {
          context: "Ẩm thực",
          jp: "見た目はともかく、母が作ってくれた料理はどれも美味しい。",
          rubyHtml:
            "<ruby>見<rt>み</rt></ruby>た<ruby>目<rt>め</rt></ruby>はともかく、<ruby>母<rt>はは</rt></ruby>が<ruby>作<rt>つく</rt></ruby>ってくれた<ruby>料理<rt>りょうり</rt></ruby>はどれも<ruby>美味<rt>おい</rt></ruby>しい。",
          vi: "Hình thức bên ngoài tạm gác sang một bên, món nào mẹ nấu cũng đều ngon tuyệt.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "新しくオープンしたレストラン、もう行きましたか？",
          rubyHtml:
            "<ruby>新<rt>あたら</rt></ruby>しくオープンしたレストラン、もう<ruby>行<rt>い</rt></ruby>きましたか？",
          vi: "Nhà hàng mới khai trương bạn đã đi ăn thử chưa?",
        },
        speakerB: {
          jp: "ええ、サービスはともかく、料理の味は本当に本格的でしたよ。",
          rubyHtml:
            "ええ、サービスはともかく、<ruby>料理<rt>りょうり</rt></ruby>の<ruby>味<rt>あじ</rt></ruby>は<ruby>本当<rt>ほんとう</rt></ruby>に<ruby>本格的<rt>ほんかくてき</rt></ruby>でしたよ。",
          vi: "Rồi, dịch vụ thì tạm chưa bàn tới nhưng hương vị món ăn thực sự rất chuẩn vị đấy.",
        },
      },
      comparisons: [
        {
          grammar: "〜はともかく",
          meaning: "Tạm gác... sang một bên",
          nuance: "Chưa xét tới A để tập trung vào B.",
        },
        {
          grammar: "〜はもとより",
          meaning: "A thì đương nhiên rồi, mà B cũng...",
          nuance: "Công nhận cả A và B (không gạt bỏ A).",
        },
      ],
    },
    {
      id: "grammar_033",
      number: 33,
      grammar: "〜はもとより",
      kana: "はもとより",
      meaning: "A thì đương nhiên rồi, mà ngay cả B cũng...",
      category: "addition",
      categoryLabel: "Bổ sung & Liệt kê",
      formality: "Trang trọng · Văn viết, Giới thiệu & Diễn văn",
      formation: "N + はもとより",
      memoryCore:
        "Nền tảng A là điều hiển nhiên không cần bàn, mở rộng thêm cả B.",
      memoryTip:
        "もとより = vốn dĩ / đương nhiên (nâng cấp trang trọng của 〜はもちろん).",
      nuance:
        "Đưa ra một đối tượng A mang tính hiển nhiên, từ đó mở rộng sang đối tượng B cũng có cùng tính chất. Văn phong trang trọng hơn 〜はもちろん.",
      commonMistake:
        "Không dùng trong hội thoại suồng sã; vế sau thường đi kèm 〜も hoặc 〜まで.",
      anim: "Từ nền tảng hiển nhiên mở rộng sang B",
      situation:
        "Khách sạn này trang thiết bị thì đương nhiên hiện đại rồi, mà cảnh quan cũng tuyệt đẹp.",
      example: "このホテルは設備の充実はもとより、窓からの景色も素晴らしい。",
      animSpec: {
        actor: "Khách sạn cao cấp",
        effectShort: "A đương nhiên + B cũng tuyệt",
        acts: [
          {
            title: "Điều hiển nhiên A",
            caption: "Trang thiết bị đầy đủ là đương nhiên (設備の充実).",
          },
          {
            title: "Mở rộng trang trọng",
            caption: "Thêm yếu tố nổi bật khác (～はもとより).",
          },
          {
            title: "Yếu tố B ấn tượng",
            caption: "Cảnh đẹp nhìn từ cửa sổ cũng tuyệt vời.",
          },
        ],
      },
      examples: [
        {
          context: "Du lịch",
          jp: "このホテルは設備の充実はもとより、窓からの景色も素晴らしい。",
          rubyHtml:
            "このホテルは<ruby>設備<rt>せつび</rt></ruby>の<ruby>充実<rt>じゅうじつ</rt></ruby>はもとより、<ruby>窓<rt>まど</rt></ruby>からの<ruby>景色<rt>けしき</rt></ruby>も<ruby>素晴<rt>すば</rt></ruby>らしい。",
          vi: "Khách sạn này trang thiết bị đầy đủ thì đương nhiên rồi, mà phong cảnh nhìn từ cửa sổ cũng tuyệt đẹp.",
        },
        {
          context: "Giáo dục",
          jp: "留学生活では語学力はもとより、異文化を理解する力も身につく。",
          rubyHtml:
            "<ruby>留学生活<rt>りゅうがくせいかつ</rt></ruby>では<ruby>語学力<rt>ごがくりょく</rt></ruby>はもとより、<ruby>異文化<rt>いぶんか</rt></ruby>を<ruby>理解<rt>りかい</rt></ruby>する<ruby>力<rt>ちから</rt></ruby>も<ruby>身<rt>み</rt></ruby>につく。",
          vi: "Trong cuộc sống du học, năng lực ngoại ngữ thì đương nhiên rồi, mà khả năng thấu hiểu văn hóa khác cũng được trau dồi.",
        },
        {
          context: "Xã hội",
          jp: "大都市はもとより、最近は地方でも交通の便が良くなっている。",
          rubyHtml:
            "<ruby>大都市<rt>だいとし</rt></ruby>はもとより、<ruby>最近<rt>さいきん</rt></ruby>は<ruby>地方<rt>ちほう</rt></ruby>でも<ruby>交通<rt>こうつう</rt></ruby>の<ruby>便<rt>べん</rt></ruby>が<ruby>良<rt>よ</rt></ruby>くなっている。",
          vi: "Các thành phố lớn thì đương nhiên rồi, dạo gần đây ngay cả ở vùng địa phương giao thông cũng thuận tiện hơn.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "新しい図書館はとても評判がいいですね。",
          rubyHtml:
            "<ruby>新<rt>あたら</rt></ruby>しい<ruby>図書館<rt>としょかん</rt></ruby>はとても<ruby>評判<rt>ひょうばん</rt></ruby>がいいですね。",
          vi: "Thư viện mới được đánh giá cao lắm nhỉ.",
        },
        speakerB: {
          jp: "ええ、蔵書の豊富さはもとより、静かで学習しやすい環境が人気なんです。",
          rubyHtml:
            "ええ、<ruby>蔵書<rt>ぞうしょ</rt></ruby>の<ruby>豊富<rt>ほうふ</rt></ruby>さはもとより、<ruby>静<rt>しず</rt></ruby>かで<ruby>学習<rt>がくしゅう</rt></ruby>しやすい<ruby>環境<rt>かんきょう</rt></ruby>が<ruby>人気<rt>にんき</rt></ruby>なんです。",
          vi: "Vâng, kho sách phong phú thì đương nhiên rồi, môi trường yên tĩnh dễ học tập cũng rất được yêu thích.",
        },
      },
      comparisons: [
        {
          grammar: "〜はもとより",
          meaning: "A thì đương nhiên, mà B cũng...",
          nuance:
            "Trang trọng, dùng trong văn viết, giới thiệu sản phẩm hoặc phát biểu.",
        },
        {
          grammar: "〜はもちろん",
          meaning: "Đương nhiên là... mà còn...",
          nuance: "Dùng phổ biến trong cả hội thoại hằng ngày lẫn văn viết.",
        },
      ],
    },
    {
      id: "grammar_034",
      number: 34,
      grammar: "〜上に（うえに）",
      kana: "うえに",
      meaning:
        "Hơn nữa / Không những... mà còn... (chồng thêm đặc điểm cùng chiều)",
      category: "addition",
      categoryLabel: "Bổ sung & Liệt kê",
      formality: "Trung tính · Hội thoại & Văn viết",
      formation:
        "V (thể thông thường) / Aい / Aな + な・である / N + の・である + 上に",
      memoryCore:
        "Xếp chồng thêm gạch tốt (hoặc gạch xấu) lên trên nền có sẵn.",
      memoryTip:
        "Hai vế phải cùng chiều (tốt + tốt hoặc xấu + xấu); không ghép một vế khen với một vế chê.",
      nuance:
        "Bổ sung thêm một tính chất hoặc tình huống cùng chiều hướng đánh giá (cùng tích cực hoặc cùng tiêu cực) để nhấn mạnh mức độ.",
      commonMistake:
        "Không dùng 〜上に để nối hai vế trái chiều (ví dụ: 'Giá rẻ nhưng không ngon' phải dùng 〜のに hoặc 〜が, không dùng 〜上に).",
      anim: "Xếp chồng đặc điểm cùng chiều",
      situation: "Quán này giá cả phải chăng, hơn nữa món ăn lại rất ngon.",
      example: "この店は値段が安い上に、料理もとても美味しい。",
      animSpec: {
        actor: "Thực khách",
        effectShort: "Tốt + Tốt chồng lên nhau",
        acts: [
          {
            title: "Điểm cộng thứ nhất",
            caption: "Giá cả rất hợp lý (値段が安い).",
          },
          {
            title: "Xếp chồng thêm (～上に)",
            caption: "Cộng thêm một ưu điểm cùng chiều.",
          },
          {
            title: "Điểm cộng thứ hai",
            caption: "Hương vị món ăn cũng cực kỳ ngon.",
          },
        ],
      },
      examples: [
        {
          context: "Ẩm thực",
          jp: "この店は値段が安い上に、料理もとても美味しい。",
          rubyHtml:
            "この<ruby>店<rt>みせ</rt></ruby>は<ruby>値段<rt>ねだん</rt></ruby>が<ruby>安<rt>やす</rt></ruby>い<ruby>上<rt>うえ</rt></ruby>に、<ruby>料理<rt>りょうり</rt></ruby>もとても<ruby>美味<rt>おい</rt></ruby>しい。",
          vi: "Quán này giá đã rẻ, hơn nữa đồ ăn lại còn rất ngon.",
        },
        {
          context: "Tình huống xấu chồng chất",
          jp: "今日は電車が遅れた上に、傘まで忘れて散々な一日だった。",
          rubyHtml:
            "<ruby>今日<rt>きょう</rt></ruby>は<ruby>電車<rt>でんしゃ</rt></ruby>が<ruby>遅<rt>おく</rt></ruby>れた<ruby>上<rt>うえ</rt></ruby>に、<ruby>傘<rt>かさ</rt></ruby>まで<ruby>忘<rt>わす</rt></ruby>れて<ruby>散々<rt>さんざん</rt></ruby>な<ruby>一日<rt>いちにち</rt></ruby>だった。",
          vi: "Hôm nay tàu đã bị trễ, hơn nữa lại còn quên cả ô, đúng là một ngày xui xẻo.",
        },
        {
          context: "Đánh giá năng lực",
          jp: "彼女は英語が堪能な上に、パソコンのスキルも高い。",
          rubyHtml:
            "<ruby>彼女<rt>かのじょ</rt></ruby>は<ruby>英語<rt>えいご</rt></ruby>が<ruby>堪能<rt>たんのう</rt></ruby>な<ruby>上<rt>うえ</rt></ruby>に、パソコンのスキルも<ruby>高<rt>たか</rt></ruby>い。",
          vi: "Cô ấy không những giỏi tiếng Anh mà kỹ năng tin học cũng rất tốt.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "新しく引っ越したマンションの住み心地はどうですか？",
          rubyHtml:
            "<ruby>新<rt>あたら</rt></ruby>しく<ruby>引<rt>ひ</rt></ruby>っ<ruby>越<rt>こ</rt></ruby>したマンションの<ruby>住<rt>す</rt></ruby>み<ruby>心地<rt>ごこち</rt></ruby>はどうですか？",
          vi: "Căn hộ chung cư bạn mới chuyển đến ở thấy thoải mái không?",
        },
        speakerB: {
          jp: "駅から近い上に、周りがとても静かなので大満足です。",
          rubyHtml:
            "<ruby>駅<rt>えき</rt></ruby>から<ruby>近<rt>ちか</rt></ruby>い<ruby>上<rt>うえ</rt></ruby>に、<ruby>周<rt>まわ</rt></ruby>りがとても<ruby>静<rt>しず</rt></ruby>かなので<ruby>大満足<rt>だいまんぞく</rt></ruby>です。",
          vi: "Gần nhà ga, hơn nữa xung quanh lại rất yên tĩnh nên mình hoàn toàn hài lòng.",
        },
      },
      comparisons: [
        {
          grammar: "〜上に",
          meaning: "Hơn nữa / Không những... mà còn...",
          nuance: "Nối hai đặc điểm cùng chiều (tốt + tốt hoặc xấu + xấu).",
        },
        {
          grammar: "〜反面",
          meaning: "Mặt khác / Trái lại",
          nuance: "Nối hai đặc điểm trái chiều (tốt + xấu).",
        },
      ],
    },
    {
      id: "grammar_035",
      number: 35,
      grammar: "〜どころか",
      kana: "どころか",
      meaning: "Đừng nói là A, ngay cả... cũng không / Trái lại còn B!",
      category: "contrast",
      categoryLabel: "Tương phản & Đối lập",
      formality: "Trung tính · Hội thoại & Văn viết",
      formation:
        "V (thể thông thường) / Aい / Aな + (な・である) / N + どころか",
      memoryCore:
        "Phủ nhận sạch trơn mức A: thực tế khác xa hoặc tệ/tốt hơn gấp bội ở mức B.",
      memoryTip:
        "漢字どころか、ひらがなも書けない (Đừng nói chữ Hán, ngay cả Hiragana cũng không viết được).",
      nuance:
        "Phủ nhận mạnh mẽ mức độ A được nêu ra và nhấn mạnh rằng thực tế ở vế B còn khác xa hoặc đi theo chiều ngược lại hoàn toàn.",
      commonMistake:
        "Danh từ kết hợp trực tiếp với どころか (không thêm の hay だ).",
      anim: "Bác bỏ mức A, thực tế khác xa ở B",
      situation:
        "Đừng nói là chữ Hán, ngay cả bảng chữ cái Hiragana cậu ấy cũng chưa nhớ hết.",
      example: "彼は漢字どころか、ひらがなさえ満足に書けない。",
      animSpec: {
        labelA: "Kỳ vọng A",
        sideA: "Viết được chữ Hán",
        labelB: "Thực tế B",
        sideB: "Hiragana cũng chưa viết được",
        acts: [
          {
            title: "Mức độ A nêu ra",
            caption: "Tưởng rằng có thể viết chữ Hán (漢字).",
          },
          {
            title: "Bác bỏ mạnh (～どころか)",
            caption: "Thực tế hoàn toàn không đạt tới mức đó.",
          },
          {
            title: "Thực tế trái ngược B",
            caption: "Ngay cả Hiragana cũng chưa viết thạo.",
          },
        ],
      },
      examples: [
        {
          context: "Học tập",
          jp: "彼は漢字どころか、ひらがなさえ満足に書けない。",
          rubyHtml:
            "<ruby>彼<rt>かれ</rt></ruby>は<ruby>漢字<rt>かんじ</rt></ruby>どころか、ひらがなさえ<ruby>満足<rt>まんぞく</rt></ruby>に<ruby>書<rt>か</rt></ruby>けない。",
          vi: "Anh ấy đừng nói là chữ Hán, ngay cả Hiragana cũng không viết cho ra hồn.",
        },
        {
          context: "Công việc",
          jp: "ボーナスが増えるどころか、今年はカットされてしまった。",
          rubyHtml:
            "ボーナスが<ruby>増<rt>ふ</rt></ruby>えるどころか、<ruby>今年<rt>ことし</rt></ruby>はカットされてしまった。",
          vi: "Đừng nói là tiền thưởng tăng, năm nay còn bị cắt giảm mất rồi.",
        },
        {
          context: "Đời sống",
          jp: "独身時代より楽になるどころか、結婚してからの方が忙しくなった。",
          rubyHtml:
            "<ruby>独身時代<rt>どくしんじだい</rt></ruby>より<ruby>楽<rt>らく</rt></ruby>になるどころか、<ruby>結婚<rt>けっこん</rt></ruby>してからの方が<ruby>忙<rt>いそが</rt></ruby>しくなった。",
          vi: "Đừng nói là nhàn hơn thời độc thân, từ sau khi kết hôn tôi còn bận rộn hơn.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "風邪はもう良くなりましたか？",
          rubyHtml:
            "<ruby>風邪<rt>かぜ</rt></ruby>はもう<ruby>良<rt>よ</rt></ruby>くなりましたか？",
          vi: "Bệnh cảm của bạn đã đỡ hơn chưa?",
        },
        speakerB: {
          jp: "良くなるどころか、今朝から咳までひどくなってしまいました。",
          rubyHtml:
            "<ruby>良<rt>よ</rt></ruby>くなるどころか、<ruby>今朝<rt>けさ</rt></ruby>から<ruby>咳<rt>せき</rt></ruby>までひどくなってしまいました。",
          vi: "Đừng nói là đỡ hơn, từ sáng nay ngay cả ho cũng nặng thêm rồi.",
        },
      },
      comparisons: [
        {
          grammar: "〜どころか",
          meaning: "Đừng nói là... mà còn...",
          nuance: "Phủ nhận mạnh vế trước, thực tế khác xa hoặc ngược lại.",
        },
        {
          grammar: "〜ばかりか",
          meaning: "Không chỉ... mà còn...",
          nuance: "Công nhận vế trước đúng và bổ sung thêm vế sau.",
        },
      ],
    },
    {
      id: "grammar_036",
      number: 36,
      grammar: "〜ながらも",
      kana: "ながらも",
      meaning:
        "Tuy... nhưng... / Mặc dù... (vẫn giữ trạng thái hoặc hành động B)",
      category: "concession",
      categoryLabel: "Nhượng bộ & Nghịch lý",
      formality: "Trang trọng · Văn viết & Đánh giá",
      formation: "Vます (bỏ ます) / Aい / Aな / N + ながらも",
      memoryCore:
        "Tuy mang đặc điểm hạn chế A nhưng vẫn có điểm sáng hoặc nỗ lực B.",
      memoryTip:
        "Kết hợp trực tiếp với Vます bỏ ます, Aい, Aな (không な) và N (không の): 狭いながらも楽しい我が家.",
      nuance:
        "Thừa nhận thực tế A ở vế trước nhưng nhấn mạnh vế sau B vẫn tồn tại hoặc diễn ra trái với kỳ vọng thông thường.",
      commonMistake:
        "Tính từ đuôi な và danh từ đi trực tiếp với ながらも (không thêm な hay の).",
      anim: "Vượt qua giới hạn nhỏ để vươn lên",
      situation:
        "Tuy căn phòng hơi chật nhưng được bài trí gọn gàng nên sống rất thoải mái.",
      example: "狭いながらも、工夫して家具を配置しているので快適に暮らせる。",
      animSpec: {
        actor: "Chủ nhà",
        causeShort: "Diện tích nhỏ (A)",
        effectShort: "Vẫn sống thoải mái (B)",
        acts: [
          {
            title: "Hạn chế ban đầu A",
            caption: "Căn phòng có diện tích khiêm tốn (狭い).",
          },
          {
            title: "Nhượng bộ (～ながらも)",
            caption: "Tuy có điểm hạn chế đó.",
          },
          {
            title: "Kết quả tích cực B",
            caption: "Sắp xếp khéo léo nên sống rất thoải mái.",
          },
        ],
      },
      examples: [
        {
          context: "Đời sống",
          jp: "狭いながらも、工夫して家具を配置しているので快適に暮らせる。",
          rubyHtml:
            "<ruby>狭<rt>せま</rt></ruby>いながらも、<ruby>工夫<rt>くふう</rt></ruby>して<ruby>家具<rt>かぐ</rt></ruby>を<ruby>配置<rt>はいち</rt></ruby>しているので<ruby>快適<rt>かいてき</rt></ruby>に<ruby>暮<rt>く</rt></ruby>らせる。",
          vi: "Tuy chật nhưng nhờ bài trí nội thất khéo léo nên vẫn có thể sống rất thoải mái.",
        },
        {
          context: "Cảm xúc",
          jp: "残念ながらも、今回の企画は不採用という結果になった。",
          rubyHtml:
            "<ruby>残念<rt>ざんねん</rt></ruby>ながらも、<ruby>今回<rt>こんかい</rt></ruby>の<ruby>企画<rt>きかく</rt></ruby>は<ruby>不採用<rt>ふさいよう</rt></ruby>という<ruby>結果<rt>けっか</rt></ruby>になった。",
          vi: "Tuy đáng tiếc nhưng kế hoạch lần này đành nhận kết quả không được thông qua.",
        },
        {
          context: "Học tập",
          jp: "彼は初心者ながらも、驚くほど流暢な日本語を話す。",
          rubyHtml:
            "<ruby>彼<rt>かれ</rt></ruby>は<ruby>初心者<rt>しょしんしゃ</rt></ruby>ながらも、<ruby>驚<rt>おどろ</rt></ruby>くほど<ruby>流暢<rt>りゅうちょう</rt></ruby>な<ruby>日本語<rt>にほんご</rt></ruby>を<ruby>話<rt>はな</rt></ruby>す。",
          vi: "Tuy là người mới bắt đầu nhưng anh ấy nói tiếng Nhật trôi chảy đến kinh ngạc.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "お子さんはまだ小さいのに、よくお手伝いをしますね。",
          rubyHtml:
            "お<ruby>子<rt>こ</rt></ruby>さんはまだ<ruby>小<rt>ちい</rt></ruby>さいのに、よくお<ruby>手伝<rt>てつだ</rt></ruby>いをしますね。",
          vi: "Bé nhà chị còn nhỏ mà chăm giúp mẹ việc nhà quá nhỉ.",
        },
        speakerB: {
          jp: "ええ、子供ながらも親の忙しさを理解してくれているようです。",
          rubyHtml:
            "ええ、<ruby>子供<rt>こども</rt></ruby>ながらも<ruby>親<rt>おや</rt></ruby>の<ruby>忙<rt>いそが</rt></ruby>しさを<ruby>理解<rt>りかい</rt></ruby>してくれているようです。",
          vi: "Vâng, tuy còn trẻ con nhưng dường như bé cũng hiểu được sự bận rộn của bố mẹ.",
        },
      },
      comparisons: [
        {
          grammar: "〜ながらも",
          meaning: "Tuy... nhưng...",
          nuance:
            "Dùng được với Vます, Aい, Aな, N; thường mang sắc thái khen ngợi hoặc trang trọng.",
        },
        {
          grammar: "〜つつも",
          meaning: "Tuy biết/nghĩ... nhưng vẫn...",
          nuance: "Chỉ đi với Vます, diễn tả mâu thuẫn nội tâm.",
        },
      ],
    },
    {
      id: "grammar_037",
      number: 37,
      grammar: "〜たところで",
      kana: "たところで",
      meaning:
        "Cho dù có làm... đi chăng nữa thì cũng (chẳng ích gì / không thay đổi được)",
      category: "concession",
      categoryLabel: "Nhượng bộ & Nghịch lý",
      formality: "Trung tính · Hội thoại & Nhận định",
      formation: "Vた + ところで",
      memoryCore:
        "Giả sử có cố gắng làm A thì kết quả B vẫn vô ích hoặc không kịp nữa.",
      memoryTip:
        "Vế sau luôn mang nghĩa phủ định, vô ích hoặc đã quá muộn (今さら急いだところで間に合わない).",
      nuance:
        "Giả định rằng dù có thực hiện hành động A đi nữa thì cũng không mang lại kết quả tích cực hay thay đổi được cục diện.",
      commonMistake:
        "Vế sau không dùng câu khẳng định tích cực; luôn đi với biểu hiện phủ định hoặc bất khả thi (～ない, ～無理だ, ～無駄だ).",
      anim: "Nỗ lực không đổi được kết quả",
      situation:
        "Bây giờ có vội vàng chạy ra ga đi chăng nữa thì cũng không kịp chuyến tàu cuối.",
      example:
        "今さら急いで駅へ行ったところで、終電にはもう間に合わないだろう。",
      animSpec: {
        actor: "Người lỡ tàu",
        causeShort: "Dù có chạy vội (A)",
        effectShort: "Vẫn không kịp tàu (B)",
        acts: [
          {
            title: "Giả định hành động A",
            caption: "Giả sử bây giờ chạy vội ra ga (急いで行った).",
          },
          {
            title: "Rào cản thực tế",
            caption: "Cho dù có làm vậy (～たところで).",
          },
          {
            title: "Kết quả không đổi",
            caption: "Chuyến tàu cuối cũng đã rời bến rồi.",
          },
        ],
      },
      examples: [
        {
          context: "Đời sống",
          jp: "今さら急いで駅へ行ったところで、終電にはもう間に合わないだろう。",
          rubyHtml:
            "<ruby>今<rt>いま</rt></ruby>さら<ruby>急<rt>いそ</rt></ruby>いで<ruby>駅<rt>えき</rt></ruby>へ<ruby>行<rt>い</rt></ruby>ったところで、<ruby>終電<rt>しゅうでん</rt></ruby>にはもう<ruby>間<rt>ま</rt></ruby>に<ruby>合<rt>あ</rt></ruby>わないだろう。",
          vi: "Bây giờ có vội vàng chạy ra ga đi chăng nữa thì chắc cũng không kịp chuyến tàu cuối rồi.",
        },
        {
          context: "Tâm lý",
          jp: "起きてしまったことを後悔したところで、過去は変えられない。",
          rubyHtml:
            "<ruby>起<rt>お</rt></ruby>きてしまったことを<ruby>後悔<rt>こうかい</rt></ruby>したところで、<ruby>過去<rt>かこ</rt></ruby>は<ruby>変<rt>か</rt></ruby>えられない。",
          vi: "Cho dù có hối hận về chuyện đã lỡ xảy ra đi nữa thì cũng không thể thay đổi quá khứ.",
        },
        {
          context: "Công việc",
          jp: "彼に相談したところで、具体的な解決策は出てこないと思う。",
          rubyHtml:
            "<ruby>彼<rt>かれ</rt></ruby>に<ruby>相談<rt>そうだん</rt></ruby>したところで、<ruby>具体的<rt>ぐたいてき</rt></ruby>な<ruby>解決策<rt>かいけつさく</rt></ruby>は<ruby>出<rt>で</rt></ruby>てこないと思う。",
          vi: "Tôi nghĩ cho dù có bàn bạc với anh ấy đi chăng nữa thì cũng chẳng ra giải pháp cụ thể nào đâu.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "明日の試験、今から徹夜で勉強しようかな。",
          rubyHtml:
            "<ruby>明日<rt>あした</rt></ruby>の<ruby>試験<rt>しけん</rt></ruby>、<ruby>今<rt>いま</rt></ruby>から<ruby>徹夜<rt>てつや</rt></ruby>で<ruby>勉強<rt>べんきょう</rt></ruby>しようかな。",
          vi: "Kỳ thi ngày mai, hay là từ giờ mình thức trắng đêm để học nhỉ?",
        },
        speakerB: {
          jp: "今から無理をしたところで、明日の試験中に眠くなるだけだよ。",
          rubyHtml:
            "<ruby>今<rt>いま</rt></ruby>から<ruby>無理<rt>むり</rt></ruby>をしたところで、<ruby>明日<rt>あした</rt></ruby>の<ruby>試験中<rt>しけんちゅう</rt></ruby>に<ruby>眠<rt>ねむ</rt></ruby>くなるだけだよ。",
          vi: "Từ giờ có cố quá sức đi nữa thì ngày mai trong lúc thi chỉ thêm buồn ngủ thôi.",
        },
      },
      comparisons: [
        {
          grammar: "〜たところで",
          meaning: "Cho dù có... thì cũng vô ích",
          nuance: "Vế sau luôn mang nghĩa phủ định/không có tác dụng.",
        },
        {
          grammar: "〜ても",
          meaning: "Cho dù...",
          nuance: "Dùng được cho cả kết quả tích cực lẫn tiêu cực.",
        },
      ],
    },
    {
      id: "grammar_038",
      number: 38,
      grammar: "〜にしても／〜にしろ",
      kana: "にしても／にしろ",
      meaning: "Cho dù là... đi nữa / Dù... hay... thì cũng...",
      category: "concession",
      categoryLabel: "Nhượng bộ & Nghịch lý",
      formality: "Trung tính · Hội thoại & Thảo luận",
      formation:
        "V (thể thông thường) / Aい / Aな / N + にしても（・にしろ・にせよ）",
      memoryCore:
        "Dù đứng ở phương án A hay phương án B thì kết luận chung C vẫn không đổi.",
      memoryTip:
        "Thường dùng đơn lẻ (冗談にしても — dù là nói đùa đi nữa) hoặc cặp (行くにしろ行かないにしろ — dù đi hay không đi).",
      nuance:
        "Thừa nhận một giả thiết hoặc đưa ra hai lựa chọn đối lập để nhấn mạnh rằng trong mọi trường hợp, kết luận hoặc yêu cầu ở vế sau vẫn giữ nguyên.",
      commonMistake:
        "Tính từ đuôi な và danh từ kết hợp trực tiếp với にしても (không thêm な hay の).",
      anim: "Mọi nhánh lựa chọn đều dẫn về một kết luận",
      situation:
        "Cho dù có bận rộn đến đâu đi nữa thì cũng không nên bỏ bữa sáng.",
      example: "どんなに忙しいにしても、朝食はきちんと食べたほうがいい。",
      animSpec: {
        actor: "Người đi làm",
        causeShort: "Dù bận đến đâu (A)",
        effectShort: "Vẫn phải ăn sáng (B)",
        acts: [
          {
            title: "Thừa nhận hoàn cảnh A",
            caption: "Công việc rất bận rộn (忙しい).",
          },
          {
            title: "Nhượng bộ (～にしても)",
            caption: "Cho dù có như vậy đi nữa.",
          },
          { title: "Nguyên tắc không đổi", caption: "Vẫn nên ăn sáng đầy đủ." },
        ],
      },
      examples: [
        {
          context: "Sức khỏe",
          jp: "どんなに忙しいにしても、朝食はきちんと食べたほうがいい。",
          rubyHtml:
            "どんなに<ruby>忙<rt>いそが</rt></ruby>しいにしても、<ruby>朝食<rt>ちょうしょく</rt></ruby>はきちんと<ruby>食<rt>た</rt></ruby>べたほうがいい。",
          vi: "Cho dù có bận rộn đến mấy đi nữa thì vẫn nên ăn sáng đầy đủ.",
        },
        {
          context: "Quyết định",
          jp: "転職するにしろ今の会社に残るにしろ、よく考えて決めるべきだ。",
          rubyHtml:
            "<ruby>転職<rt>てんしょく</rt></ruby>するにしろ<ruby>今<rt>いま</rt></ruby>の<ruby>会社<rt>かいしゃ</rt></ruby>に<ruby>残<rt>のこ</rt></ruby>るにしろ、よく<ruby>考<rt>かんが</rt></ruby>えて<ruby>決<rt>き</rt></ruby>めるべきだ。",
          vi: "Cho dù là chuyển việc hay ở lại công ty hiện tại thì cũng nên suy nghĩ kỹ rồi quyết định.",
        },
        {
          context: "Giao tiếp",
          jp: "冗談にしても、そんな失礼なことを言ってはいけない。",
          rubyHtml:
            "<ruby>冗談<rt>じょうだん</rt></ruby>にしても、そんな<ruby>失礼<rt>しつれい</rt></ruby>なことを<ruby>言<rt>い</rt></ruby>ってはいけない。",
          vi: "Cho dù chỉ là nói đùa đi chăng nữa thì cũng không được nói điều thất lễ như vậy.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "来月の旅行、まだ参加するかどうか迷っているんです。",
          rubyHtml:
            "<ruby>来月<rt>らいげつ</rt></ruby>の<ruby>旅行<rt>りょこう</rt></ruby>、まだ<ruby>参加<rt>さんか</rt></ruby>するかどうか<ruby>迷<rt>まよ</rt></ruby>っているんです。",
          vi: "Chuyến du lịch tháng tới mình vẫn đang phân vân không biết có tham gia hay không.",
        },
        speakerB: {
          jp: "参加するにしても不参加にするにしても、明日までに幹事に伝えてね。",
          rubyHtml:
            "<ruby>参加<rt>さんか</rt></ruby>するにしても<ruby>不参加<rt>ふさんか</rt></ruby>にするにしても、<ruby>明日<rt>あした</rt></ruby>までに<ruby>幹事<rt>かんじ</rt></ruby>に<ruby>伝<rt>つた</rt></ruby>えてね。",
          vi: "Dù tham gia hay không tham gia thì cũng báo cho người phụ trách trước ngày mai nhé.",
        },
      },
      comparisons: [
        {
          grammar: "〜にしても／〜にしろ",
          meaning: "Cho dù... / Dù... hay...",
          nuance:
            "Thừa nhận giả thiết hoặc đưa ra cặp lựa chọn trước khi kết luận.",
        },
        {
          grammar: "〜にせよ",
          meaning: "Cho dù...",
          nuance: "Biến thể trang trọng hơn, thường dùng trong văn viết.",
        },
      ],
    },
    {
      id: "grammar_039",
      number: 39,
      grammar: "〜とはいえ",
      kana: "とはいえ",
      meaning:
        "Tuy nói là... nhưng... (thực tế lại khác với tên gọi/trạng thái đó)",
      category: "concession",
      categoryLabel: "Nhượng bộ & Nghịch lý",
      formality: "Trang trọng · Văn viết, Tin tức & Bình luận",
      formation:
        "V (thể thông thường) / Aい / Aな + (だ) / N + (だ) + とはいえ",
      memoryCore:
        "Công nhận sự thật A là đúng, nhưng thực tế trải nghiệm B lại không như hình dung.",
      memoryTip:
        "春になったとはいえ、まだ寒い (Tuy nói là đã sang xuân nhưng trời vẫn còn rét).",
      nuance:
        "Thừa nhận vế trước A là một sự thật khách quan, sau đó nêu ra thực tế B trái ngược với ấn tượng thông thường gắn liền với A.",
      commonMistake:
        "Có thể dùng だ trước とはいえ sau danh từ và tính từ đuôi な (ví dụ: 休日だとはいえ).",
      anim: "Thực tế khác với nhãn gọi bên ngoài",
      situation:
        "Tuy nói trên lịch đã sang xuân nhưng buổi sáng và tối vẫn còn rất lạnh.",
      example: "暦の上では春になったとはいえ、朝晩はまだ冷え込む。",
      animSpec: {
        actor: "Người đi đường",
        causeShort: "Đã sang mùa xuân (A)",
        effectShort: "Sáng tối vẫn rét buốt (B)",
        acts: [
          {
            title: "Sự thật công nhận A",
            caption: "Trên lịch đã bước sang mùa xuân (春になった).",
          },
          {
            title: "Chuyển ý (～とはいえ)",
            caption: "Tuy nói là như vậy nhưng...",
          },
          {
            title: "Thực tế cảm nhận B",
            caption: "Sáng sớm và tối muộn trời vẫn lạnh cóng.",
          },
        ],
      },
      examples: [
        {
          context: "Thời tiết",
          jp: "暦の上では春になったとはいえ、朝晩はまだ冷え込む。",
          rubyHtml:
            "<ruby>暦<rt>こよみ</rt></ruby>の<ruby>上<rt>うえ</rt></ruby>では<ruby>春<rt>はる</rt></ruby>になったとはいえ、<ruby>朝晩<rt>あさばん</rt></ruby>はまだ<ruby>冷<rt>ひ</rt></ruby>え<ruby>込<rt>こ</rt></ruby>む。",
          vi: "Tuy nói trên lịch đã sang xuân nhưng sáng sớm và ban đêm trời vẫn còn rét.",
        },
        {
          context: "Công việc",
          jp: "日本語が話せるとはいえ、ビジネス敬語を使うのはまだ難しい。",
          rubyHtml:
            "<ruby>日本語<rt>にほんご</rt></ruby>が<ruby>話<rt>はな</rt></ruby>せるとはいえ、ビジネス<ruby>敬語<rt>けいご</rt></ruby>を<ruby>使<rt>つか</rt></ruby>うのはまだ<ruby>難<rt>むずか</rt></ruby>しい。",
          vi: "Tuy nói là biết nói tiếng Nhật nhưng việc sử dụng kính ngữ thương mại vẫn còn khó.",
        },
        {
          context: "Đời sống",
          jp: "小さな町とはいえ、必要な店は一通りそろっていて生活に不便はない。",
          rubyHtml:
            "<ruby>小<rt>ちい</rt></ruby>さな<ruby>町<rt>まち</rt></ruby>とはいえ、<ruby>必要<rt>ひつよう</rt></ruby>な<ruby>店<rt>みせ</rt></ruby>は<ruby>一通<rt>ひととお</rt></ruby>りそろっていて<ruby>生活<rt>せいかつ</rt></ruby>に<ruby>不便<rt>ふべん</rt></ruby>はない。",
          vi: "Tuy nói là thị trấn nhỏ nhưng các cửa hàng cần thiết đều có đủ nên sinh hoạt không có gì bất tiện.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "試験に合格したから、もう勉強しなくても安心ですね。",
          rubyHtml:
            "<ruby>試験<rt>しけん</rt></ruby>に<ruby>合格<rt>ごうかく</rt></ruby>したから、もう<ruby>勉強<rt>べんきょう</rt></ruby>しなくても<ruby>安心<rt>あんしん</rt></ruby>ですね。",
          vi: "Đỗ kỳ thi rồi nên không cần học nữa cũng yên tâm nhỉ.",
        },
        speakerB: {
          jp: "合格したとはいえ、実際に仕事で使いこなすにはまだまだ練習が必要です。",
          rubyHtml:
            "<ruby>合格<rt>ごうかく</rt></ruby>したとはいえ、<ruby>実際<rt>じっさい</rt></ruby>に<ruby>仕事<rt>しごと</rt></ruby>で<ruby>使<rt>つか</rt></ruby>いこなすにはまだまだ<ruby>練習<rt>れんしゅう</rt></ruby>が<ruby>必要<rt>ひつよう</rt></ruby>です。",
          vi: "Tuy nói là đã đỗ nhưng để sử dụng thành thạo trong công việc thực tế thì vẫn cần luyện tập nhiều.",
        },
      },
      comparisons: [
        {
          grammar: "〜とはいえ",
          meaning: "Tuy nói là... nhưng...",
          nuance:
            "Trang trọng, thừa nhận sự thật A nhưng nhấn mạnh thực tế B khác biệt.",
        },
        {
          grammar: "〜ものの",
          meaning: "Tuy... nhưng...",
          nuance:
            "Thường diễn tả cảm giác chưa thỏa mãn trọn vẹn dù đã đạt được A.",
        },
      ],
    },
    {
      id: "grammar_040",
      number: 40,
      grammar: "〜からといって",
      kana: "からといって",
      meaning:
        "Không phải cứ nói rằng vì... mà... (bác bỏ suy luận phiến diện)",
      category: "concession",
      categoryLabel: "Nhượng bộ & Nghịch lý",
      formality: "Trung tính · Hội thoại & Tranh luận",
      formation:
        "V (thể thông thường) / Aい / Aな + だ / N + だ + からといって",
      memoryCore:
        "Chặn đứng lối suy nghĩ quy chụp: 'Đừng tưởng cứ có A là suy ra được B!'",
      memoryTip:
        "Vế sau hầu như luôn đi với phủ định từng phần: 〜わけではない, 〜とは限らない, 〜てはいけない.",
      nuance:
        "Bác bỏ một kết luận vội vàng hoặc hành động thái quá dựa trên lý do A.",
      commonMistake:
        "Vế sau không dùng câu khẳng định thông thường; thường kết thúc bằng 〜わけではない hoặc 〜とは限らない.",
      anim: "Chặn đứng suy luận quy chụp",
      situation:
        "Không phải cứ là người Nhật thì ai cũng biết rõ về văn hóa truyền thống.",
      example: "日本人だからといって、全員が伝統文化に詳しいわけではない。",
      animSpec: {
        actor: "Người phản biện",
        causeShort: "Chỉ vì lý do A",
        effectShort: "Không thể suy ra B!",
        acts: [
          {
            title: "Giả định quy chụp A",
            caption: "Nếu là người Nhật (日本人だから).",
          },
          {
            title: "Phản biện (～からといって)",
            caption: "Không phải cứ vì lý do đó mà suy ra...",
          },
          {
            title: "Bác bỏ kết luận B",
            caption: "Không phải ai cũng rành văn hóa truyền thống.",
          },
        ],
      },
      examples: [
        {
          context: "Văn hóa",
          jp: "日本人だからといって、全員が伝統文化に詳しいわけではない。",
          rubyHtml:
            "<ruby>日本人<rt>にほんじん</rt></ruby>だからといって、<ruby>全員<rt>ぜんいん</rt></ruby>が<ruby>伝統文化<rt>でんとうぶんか</rt></ruby>に<ruby>詳<rt>くわ</rt></ruby>しいわけではない。",
          vi: "Không phải cứ là người Nhật thì ai cũng am hiểu tường tận về văn hóa truyền thống.",
        },
        {
          context: "Sức khỏe",
          jp: "若いからといって、無理をして夜更かしばかりしていると体を壊すよ。",
          rubyHtml:
            "<ruby>若<rt>わか</rt></ruby>いからといって、<ruby>無理<rt>むり</rt></ruby>をして<ruby>夜更<rt>よふ</rt></ruby>かしばかりしていると<ruby>体<rt>からだ</rt></ruby>を<ruby>壊<rt>こわ</rt></ruby>すよ。",
          vi: "Đừng ỷ mình còn trẻ mà cứ cố sức thức khuya suốt, sẽ hỏng người đấy.",
        },
        {
          context: "Tiêu dùng",
          jp: "値段が高いからといって、必ずしも品質が良いとは限らない。",
          rubyHtml:
            "<ruby>値段<rt>ねだん</rt></ruby>が<ruby>高<rt>たか</rt></ruby>いからといって、<ruby>必<rt>かなら</rt></ruby>ずしも<ruby>品質<rt>ひんしつ</rt></ruby>が<ruby>良<rt>よ</rt></ruby>いとは<ruby>限<rt>かぎ</rt></ruby>らない。",
          vi: "Không phải cứ giá đắt thì nhất thiết chất lượng cũng tốt.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "明日は日曜日だから、朝までゲームをしても大丈夫だよね。",
          rubyHtml:
            "<ruby>明日<rt>あした</rt></ruby>は<ruby>日曜日<rt>にちようび</rt></ruby>だから、<ruby>朝<rt>あさ</rt></ruby>までゲームをしても<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>だよね。",
          vi: "Ngày mai là Chủ nhật nên chơi game tới sáng cũng không sao nhỉ.",
        },
        speakerB: {
          jp: "休日だからといって、生活リズムを崩すのはよくないよ。",
          rubyHtml:
            "<ruby>休日<rt>きゅうじつ</rt></ruby>だからといって、<ruby>生活<rt>せいかつ</rt></ruby>リズムを<ruby>崩<rt>くず</rt></ruby>すのはよくないよ。",
          vi: "Không phải cứ ngày nghỉ là làm đảo lộn nhịp sinh hoạt đâu nhé.",
        },
      },
      comparisons: [
        {
          grammar: "〜からといって",
          meaning: "Không phải cứ vì... mà...",
          nuance:
            "Bác bỏ suy luận hoặc hành động thái quá dựa trên nguyên nhân A.",
        },
        {
          grammar: "〜にもかかわらず",
          meaning: "Mặc dù...",
          nuance: "Nêu sự thật nghịch lý đã xảy ra chứ không bác bỏ lập luận.",
        },
      ],
    },
    {
      id: "grammar_041",
      number: 41,
      grammar: "〜に越したことはない（にこしたことはない）",
      kana: "にこしたことはない",
      meaning: "Không gì bằng... / Tốt nhất là nên... (lời khuyên phòng xa)",
      category: "comparison",
      categoryLabel: "So sánh & Đối chiếu",
      formality: "Trung tính · Hội thoại & Khuyên nhủ",
      formation: "V (thể từ điển / ない) / Aい / Aな / N + に越したことはない",
      memoryCore:
        "Đặt phương án A lên đỉnh cao nhất: có hoặc làm được A vẫn là tốt nhất.",
      memoryTip:
        "越す (vượt qua) -> không có gì vượt qua được A = A là tốt nhất.",
      nuance:
        "Đưa ra lời khuyên hoặc nhận định rằng tuy không bắt buộc tuyệt đối nhưng nếu có hoặc chuẩn bị được A thì vẫn tốt hơn cả.",
      commonMistake:
        "Tính từ đuôi な và danh từ kết hợp trực tiếp với に越したことはない (ví dụ: 健康に越したことはない).",
      anim: "Đặt phương án tối ưu lên vị trí cao nhất",
      situation:
        "Khi đi du lịch nước ngoài, chuẩn bị dư tiền một chút vẫn là tốt nhất.",
      example:
        "海外旅行に行くときは、お金は多めに持っていくに越したことはない。",
      animSpec: {
        labelA: "Mức tối thiểu",
        sideA: "Vừa đủ dùng",
        labelB: "Lựa chọn tối ưu",
        sideB: "Chuẩn bị dư vẫn tốt nhất!",
        acts: [
          {
            title: "So sánh các mức độ",
            caption: "Giữa việc mang ít hay mang dư tiền dự phòng.",
          },
          {
            title: "Chọn đỉnh tối ưu",
            caption:
              "Không gì tốt bằng việc chuẩn bị kỹ (～に越したことはない).",
          },
          {
            title: "An tâm trọn vẹn",
            caption: "Phòng ngừa được mọi tình huống phát sinh.",
          },
        ],
      },
      examples: [
        {
          context: "Du lịch",
          jp: "海外旅行に行くときは、お金は多めに持っていくに越したことはない。",
          rubyHtml:
            "<ruby>海外旅行<rt>かいがいりょこう</rt></ruby>に<ruby>行<rt>い</rt></ruby>くときは、お<ruby>金<rt>かね</rt></ruby>は<ruby>多<rt>おお</rt></ruby>めに<ruby>持<rt>も</rt></ruby>っていくに<ruby>越<rt>こ</rt></ruby>したことはない。",
          vi: "Khi đi du lịch nước ngoài, mang theo nhiều tiền một chút vẫn là tốt nhất.",
        },
        {
          context: "Sức khỏe",
          jp: "病気になってから治すより、普段から健康に気をつけるに越したことはない。",
          rubyHtml:
            "<ruby>病気<rt>びょうき</rt></ruby>になってから<ruby>治<rt>なお</rt></ruby>すより、<ruby>普段<rt>ふだん</rt></ruby>から<ruby>健康<rt>けんこう</rt></ruby>に<ruby>気<rt>き</rt></ruby>をつけるに<ruby>越<rt>こ</rt></ruby>したことはない。",
          vi: "Thay vì đợi mắc bệnh rồi mới chữa, hằng ngày chú ý giữ gìn sức khỏe vẫn là tốt nhất.",
        },
        {
          context: "Công việc",
          jp: "大切なデータは、念のためバックアップを取っておくに越したことはない。",
          rubyHtml:
            "<ruby>大切<rt>たいせつ</rt></ruby>なデータは、<ruby>念<rt>ねん</rt></ruby>のためバックアップを<ruby>取<rt>と</rt></ruby>っておくに<ruby>越<rt>こ</rt></ruby>したことはない。",
          vi: "Dữ liệu quan trọng thì để đề phòng, sao lưu dự phòng trước vẫn là tốt nhất.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "明日の面接、30分前に着くように行けば大丈夫でしょうか？",
          rubyHtml:
            "<ruby>明日<rt>あした</rt></ruby>の<ruby>面接<rt>めんせつ</rt></ruby>、30<ruby>分前<rt>ぷんまえ</rt></ruby>に<ruby>着<rt>つ</rt></ruby>くように<ruby>行<rt>い</rt></ruby>けば<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>でしょうか？",
          vi: "Buổi phỏng vấn ngày mai, mình đi sao cho đến trước 30 phút thì ổn chứ nhỉ?",
        },
        speakerB: {
          jp: "ええ、電車の遅延もあるかもしれないから、早めに行くに越したことはないよ。",
          rubyHtml:
            "ええ、<ruby>電車<rt>でんしゃ</rt></ruby>の<ruby>遅延<rt>ちえん</rt></ruby>もあるかもしれないから、<ruby>早<rt>はや</rt></ruby>めに<ruby>行<rt>い</rt></ruby>くに<ruby>越<rt>こ</rt></ruby>したことはないよ。",
          vi: "Ừ, có thể tàu bị trễ nên đi sớm một chút vẫn là tốt nhất đấy.",
        },
      },
      comparisons: [
        {
          grammar: "〜に越したことはない",
          meaning: "Tốt nhất là nên / Không gì bằng...",
          nuance: "Lời khuyên mang tính phòng xa, tối ưu.",
        },
        {
          grammar: "〜べきだ",
          meaning: "Nên / Phải...",
          nuance: "Nhấn mạnh nghĩa vụ, trách nhiệm đạo đức hoặc quy chuẩn.",
        },
      ],
    },
    {
      id: "grammar_042",
      number: 42,
      grammar: "〜というより",
      kana: "というより",
      meaning:
        "Nói là A thì đúng hơn là B / Thay vì gọi là A thì phải gọi là B...",
      category: "comparison",
      categoryLabel: "So sánh & Đối chiếu",
      formality: "Trung tính · Hội thoại & Diễn đạt tinh tế",
      formation: "V (thể thông thường) / Aい / Aな + (だ) / N + というより",
      memoryCore:
        "Điều chỉnh cách gọi tên cho chính xác hơn: không hẳn là A mà nghiêng về B hơn.",
      memoryTip:
        "Thường đi kèm từ nhấn mạnh ở vế sau như むしろ (đúng hơn là) hoặc かえって.",
      nuance:
        "Dùng khi người nói muốn chỉnh sửa lại cách miêu tả ban đầu để tìm ra một từ ngữ chính xác, sát nghĩa hơn.",
      commonMistake:
        "Vế A và vế B phải cùng loại từ hoặc cùng chức năng miêu tả một đối tượng.",
      anim: "Điều chỉnh thước đo cho sát nghĩa hơn",
      situation:
        "Hôm nay trời nóng đến mức nói là mùa xuân thì đúng hơn là như giữa mùa hè.",
      example: "今日は春というより、まるで真夏のように暑い。",
      animSpec: {
        labelA: "Cách gọi A",
        sideA: "Mùa xuân (春)",
        labelB: "Cách gọi chuẩn hơn B",
        sideB: "Như giữa mùa hè (真夏)",
        acts: [
          {
            title: "Nhận định ban đầu A",
            caption: "Theo lịch thì đang là mùa xuân (春).",
          },
          {
            title: "Điều chỉnh (～というより)",
            caption: "So sánh lại để mô tả chính xác hơn.",
          },
          {
            title: "Mô tả sát thực B",
            caption: "Nóng bức hệt như giữa mùa hè.",
          },
        ],
      },
      examples: [
        {
          context: "Thời tiết",
          jp: "今日は春というより、まるで真夏のように暑い。",
          rubyHtml:
            "<ruby>今日<rt>きょう</rt></ruby>は<ruby>春<rt>はる</rt></ruby>というより、まるで<ruby>真夏<rt>まなつ</rt></ruby>のように<ruby>暑<rt>あつ</rt></ruby>い。",
          vi: "Hôm nay nói là mùa xuân thì đúng hơn là nóng hệt như giữa mùa hè.",
        },
        {
          context: "Quan hệ xã hội",
          jp: "彼は上司というより、頼れるお兄さんのような存在だ。",
          rubyHtml:
            "<ruby>彼<rt>かれ</rt></ruby>は<ruby>上司<rt>じょうし</rt></ruby>というより、<ruby>頼<rt>たよ</rt></ruby>れるお<ruby>兄<rt>にい</rt></ruby>さんのような<ruby>存在<rt>そんざい</rt></ruby>だ。",
          vi: "Anh ấy nói là cấp trên thì đúng hơn là giống một người anh trai đáng tin cậy.",
        },
        {
          context: "Học tập",
          jp: "あの試験は難しいというより、問題数が多すぎて時間が足りなかった。",
          rubyHtml:
            "あの<ruby>試験<rt>しけん</rt></ruby>は<ruby>難<rt>むずか</rt></ruby>しいというより、<ruby>問題数<rt>もんだいすう</rt></ruby>が<ruby>多<rt>おお</rt></ruby>すぎて<ruby>時間<rt>じかん</rt></ruby>が<ruby>足<rt>た</rt></ruby>りなかった。",
          vi: "Kỳ thi đó nói là khó thì đúng hơn là số lượng câu hỏi quá nhiều khiến không đủ thời gian.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "駅前の新しいカフェ、静かで落ち着いた雰囲気ですね。",
          rubyHtml:
            "<ruby>駅前<rt>えきまえ</rt></ruby>の<ruby>新<rt>あたら</rt></ruby>しいカフェ、<ruby>静<rt>しず</rt></ruby>かで<ruby>落<rt>お</rt></ruby>ち<ruby>着<rt>つ</rt></ruby>いた<ruby>雰囲気<rt>ふんいき</rt></ruby>ですね。",
          vi: "Quán cà phê mới trước ga có không gian yên tĩnh và thư thái nhỉ.",
        },
        speakerB: {
          jp: "ええ、カフェというより、おしゃれな図書館みたいな場所ですよね。",
          rubyHtml:
            "ええ、カフェというより、おしゃれな<ruby>図書館<rt>としょかん</rt></ruby>みたいな<ruby>場所<rt>ばしょ</rt></ruby>ですよね。",
          vi: "Vâng, nói là quán cà phê thì đúng hơn là giống một thư viện sang trọng ấy.",
        },
      },
      comparisons: [
        {
          grammar: "〜というより",
          meaning: "Nói là... thì đúng hơn là...",
          nuance: "Điều chỉnh cách diễn đạt cho sát với thực tế hơn.",
        },
        {
          grammar: "〜よりむしろ",
          meaning: "Đúng hơn là / Thà... còn hơn",
          nuance: "Nhấn mạnh sự ưu tiên hoặc tính chính xác của vế sau.",
        },
      ],
    },
    {
      id: "grammar_043",
      number: 43,
      grammar: "〜に相違ない（にそういない）",
      kana: "にそういない",
      meaning: "Không sai vào đâu được / Chắc chắn là... (phán đoán logic cao)",
      category: "probability",
      categoryLabel: "Khả năng & Phỏng đoán",
      formality: "Rất trang trọng · Văn viết, Điều tra & Báo cáo",
      formation: "V (thể thông thường) / Aい / Aな / N + に相違ない",
      memoryCore:
        "Không có bất kỳ sự sai khác nào (相違ない) -> 100% là sự thật.",
      memoryTip:
        "Cách chia giống hệt 〜に違いない (không thêm だ trước に相違ない).",
      nuance:
        "Biểu thị sự khẳng định chắc chắn dựa trên suy luận logic, bằng chứng điều tra hoặc lập luận chặt chẽ. Trang trọng và cứng rắn hơn 〜に違いない.",
      commonMistake:
        "Ít dùng trong hội thoại hằng ngày thân mật; chủ yếu dùng trong bài viết, phát biểu hoặc báo cáo.",
      anim: "Chứng cứ khớp 100% không sai lệch",
      situation:
        "Dựa vào dấu vết để lại tại hiện trường, chắc chắn thủ phạm đã trốn qua cửa sau.",
      example: "現場に残された証拠から見て、犯人は裏口から逃げたに相違ない。",
      animSpec: {
        actor: "Nhà điều tra",
        effectShort: "Không sai lệch — Chắc chắn là B",
        acts: [
          {
            title: "Phân tích chứng cứ",
            caption: "Kiểm tra dấu vết tại hiện trường (残された証拠).",
          },
          {
            title: "Đối chiếu logic",
            caption: "Không có điểm nào mâu thuẫn (～に相違ない).",
          },
          {
            title: "Kết luận chắc chắn",
            caption: "Khẳng định thủ phạm đã thoát qua cửa sau.",
          },
        ],
      },
      examples: [
        {
          context: "Điều tra / Tin tức",
          jp: "現場に残された証拠から見て、犯人は裏口から逃げたに相違ない。",
          rubyHtml:
            "<ruby>現場<rt>げんば</rt></ruby>に<ruby>残<rt>のこ</rt></ruby>された<ruby>証拠<rt>しょうこ</rt></ruby>から<ruby>見<rt>み</rt></ruby>て、<ruby>犯人<rt>はんにん</rt></ruby>は<ruby>裏口<rt>うらぐち</rt></ruby>から<ruby>逃<rt>に</rt></ruby>げたに<ruby>相違<rt>そうい</rt></ruby>ない。",
          vi: "Xét từ chứng cứ để lại tại hiện trường, chắc chắn thủ phạm đã tẩu thoát qua cửa sau.",
        },
        {
          context: "Kinh doanh",
          jp: "この新技術が実用化されれば、医療分野に大きな革命をもたらすに相違ない。",
          rubyHtml:
            "この<ruby>新技術<rt>しんぎじゅつ</rt></ruby>が<ruby>実用化<rt>じつようか</rt></ruby>されれば、<ruby>医療分野<rt>いりょうぶんや</rt></ruby>に<ruby>大<rt>おお</rt></ruby>きな<ruby>革命<rt>かくめい</rt></ruby>をもたらすに<ruby>相違<rt>そうい</rt></ruby>ない。",
          vi: "Nếu công nghệ mới này được đưa vào thực tiễn, chắc chắn sẽ mang lại cuộc cách mạng lớn cho lĩnh vực y tế.",
        },
        {
          context: "Nhận định",
          jp: "これほど正確な翻訳ができるのは、専門家が担当したに相違ない。",
          rubyHtml:
            "これほど<ruby>正確<rt>せいかく</rt></ruby>な<ruby>翻訳<rt>ほんやく</rt></ruby>ができるのは、<ruby>専門家<rt>せんもんか</rt></ruby>が<ruby>担当<rt>たんとう</rt></ruby>したに<ruby>相違<rt>そうい</rt></ruby>ない。",
          vi: "Bản dịch chính xác đến mức này thì chắc chắn là do chuyên gia đảm nhận.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "システムの不具合の原因は特定できましたか？",
          rubyHtml:
            "システムの<ruby>不具合<rt>ふぐあい</rt></ruby>の<ruby>原因<rt>げんいん</rt></ruby>は<ruby>特定<rt>とくてい</rt></ruby>できましたか？",
          vi: "Đã xác định được nguyên nhân trục trặc của hệ thống chưa anh?",
        },
        speakerB: {
          jp: "ログを解析した結果、昨夜のアップデート時の設定ミスに相違ありません。",
          rubyHtml:
            "ログを<ruby>解析<rt>かいせき</rt></ruby>した<ruby>結果<rt>けっか</rt></ruby>、<ruby>昨夜<rt>さくや</rt></ruby>のアップデート<ruby>時<rt>じ</rt></ruby>の<ruby>設定<rt>せってい</rt></ruby>ミスに<ruby>相違<rt>そうい</rt></ruby>ありません。",
          vi: "Kết quả phân tích nhật ký hệ thống cho thấy chắc chắn là do lỗi cài đặt khi cập nhật tối qua.",
        },
      },
      comparisons: [
        {
          grammar: "〜に相違ない",
          meaning: "Chắc chắn là / Không sai vào đâu được",
          nuance: "Văn phong trang trọng, lập luận chặt chẽ.",
        },
        {
          grammar: "〜に違いない",
          meaning: "Chắc chắn là...",
          nuance: "Dùng được trong cả văn nói lẫn văn viết.",
        },
      ],
    },
    {
      id: "grammar_044",
      number: 44,
      grammar: "〜恐れがある（おそれがある）",
      kana: "おそれがある",
      meaning:
        "Có nguy cơ / E rằng có khả năng xảy ra (điều tiêu cực, nguy hiểm)",
      category: "probability",
      categoryLabel: "Khả năng & Phỏng đoán",
      formality: "Trang trọng · Dự báo thời tiết, Tin tức & Cảnh báo",
      formation: "V (thể từ điển / ない) / N + の + 恐れがある",
      memoryCore:
        "Cảnh báo rủi ro tiêu cực có khả năng xảy ra nếu không đề phòng.",
      memoryTip:
        "Chỉ dùng cho kết quả xấu (bão đổ bộ, tuyệt chủng, rò rỉ thông tin); không dùng cho tin vui.",
      nuance:
        "Diễn tả khả năng phát sinh một sự cố, thiên tai hoặc hậu quả bất lợi. Mang sắc thái cảnh báo khách quan, trang trọng.",
      commonMistake:
        "Không dùng cho kết quả tốt đẹp (không nói 合格する恐れがある — phải dùng 可能性がある).",
      anim: "Biển cảnh báo rủi ro tiềm ẩn",
      situation:
        "Cơn bão lớn đang tiến gần, có nguy cơ đổ bộ vào khu vực Kanto tối nay.",
      example: "大型の台風が近づいており、今夜関東地方に上陸する恐れがある。",
      animSpec: {
        actor: "Dự báo viên",
        effectShort: "Cảnh báo nguy cơ rủi ro",
        acts: [
          {
            title: "Dấu hiệu nguy hiểm",
            caption: "Bão lớn đang di chuyển áp sát (大型の台風).",
          },
          {
            title: "Đánh giá rủi ro",
            caption: "Cảnh báo khả năng xấu (～恐れがある).",
          },
          { title: "Đề phòng hậu quả", caption: "Nguy cơ đổ bộ vào tối nay." },
        ],
      },
      examples: [
        {
          context: "Dự báo thời tiết",
          jp: "大型の台風が近づいており、今夜関東地方に上陸する恐れがある。",
          rubyHtml:
            "<ruby>大型<rt>おおがた</rt></ruby>の<ruby>台風<rt>たいふう</rt></ruby>が<ruby>近<rt>ちか</rt></ruby>づいており、<ruby>今夜関東地方<rt>こんやかんとうちほう</rt></ruby>に<ruby>上陸<rt>じょうりく</rt></ruby>する<ruby>恐<rt>おそ</rt></ruby>れがある。",
          vi: "Cơn bão lớn đang tiến đến gần và có nguy cơ đổ bộ vào vùng Kanto tối nay.",
        },
        {
          context: "Môi trường",
          jp: "このまま森林伐採が続けば、多くの動物が絶滅する恐れがある。",
          rubyHtml:
            "このまま<ruby>森林伐採<rt>しんりんばっさい</rt></ruby>が<ruby>続<rt>つづ</rt></ruby>けば、<ruby>多<rt>おお</rt></ruby>くの<ruby>動物<rt>どうぶつ</rt></ruby>が<ruby>絶滅<rt>ぜつめつ</rt></ruby>する<ruby>恐<rt>おそ</rt></ruby>れがある。",
          vi: "Nếu tình trạng chặt phá rừng cứ tiếp diễn thế này thì nhiều loài động vật có nguy cơ tuyệt chủng.",
        },
        {
          context: "Bảo mật",
          jp: "パスワードを単純なものにすると、個人情報が漏洩する恐れがある。",
          rubyHtml:
            "パスワードを<ruby>単純<rt>たんじゅん</rt></ruby>なものにすると、<ruby>個人情報<rt>こじんじょうほう</rt></ruby>が<ruby>漏洩<rt>ろうえい</rt></ruby>する<ruby>恐<rt>おそ</rt></ruby>れがある。",
          vi: "Nếu đặt mật khẩu quá đơn giản thì có nguy cơ bị rò rỉ thông tin cá nhân.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "山のハイキングコースは今日も通れますか？",
          rubyHtml:
            "<ruby>山<rt>やま</rt></ruby>のハイキングコースは<ruby>今日<rt>きょう</rt></ruby>も<ruby>通<rt>とお</rt></ruby>れますか？",
          vi: "Cung đường leo núi hôm nay vẫn đi qua được chứ ạ?",
        },
        speakerB: {
          jp: "昨日の大雨で土砂崩れが起きる恐れがあるため、現在通行止めになっています。",
          rubyHtml:
            "<ruby>昨日<rt>きのう</rt></ruby>の<ruby>大雨<rt>おおあめ</rt></ruby>で<ruby>土砂崩<rt>どしゃくず</rt></ruby>れが<ruby>起<rt>お</rt></ruby>きる<ruby>恐<rt>おそ</rt></ruby>れがあるため、<ruby>現在通行止<rt>げんざいつうこうど</rt></ruby>めになっています。",
          vi: "Do trận mưa lớn hôm qua có nguy cơ gây sạt lở đất nên hiện tại đường đang bị phong tỏa.",
        },
      },
      comparisons: [
        {
          grammar: "〜恐れがある",
          meaning: "Có nguy cơ...",
          nuance: "Trang trọng, dùng trong tin tức, cảnh báo thiên tai/rủi ro.",
        },
        {
          grammar: "〜かねない",
          meaning: "Có thể dẫn tới (hậu quả xấu)...",
          nuance: "Thường gắn với hành động bất cẩn của con người.",
        },
      ],
    },
    {
      id: "grammar_045",
      number: 45,
      grammar: "〜かねない",
      kana: "かねない",
      meaning: "Có khả năng / E rằng sẽ dẫn đến (hậu quả xấu do bất cẩn)",
      category: "probability",
      categoryLabel: "Khả năng & Phỏng đoán",
      formality: "Trung tính · Hội thoại & Cảnh báo hành vi",
      formation: "Vます (bỏ ます) + かねない",
      memoryCore:
        "Nếu cứ giữ thái độ/hành vi bất cẩn A thì rất dễ gây ra sự cố B.",
      memoryTip:
        "Đi với Vます bỏ ます (事故を起こしかねない — rất có thể gây ra tai nạn).",
      nuance:
        "Bày tỏ sự lo ngại rằng một hành động thiếu thận trọng hoặc tình trạng hiện tại có thể dẫn đến một kết quả xấu ngoài ý muốn.",
      commonMistake:
        "Chỉ dùng cho sự việc tiêu cực; trái nghĩa hoàn toàn với 〜かねる (không thể làm được vì khó xử).",
      anim: "Hành vi bất cẩn dễ dẫn tới sự cố",
      situation:
        "Lái xe trong lúc buồn ngủ rất có thể sẽ gây ra tai nạn nghiêm trọng.",
      example: "眠いまま運転を続けると、大きな事故を起こしかねない。",
      animSpec: {
        actor: "Tài xế buồn ngủ",
        effectShort: "Dễ dẫn tới tai nạn",
        acts: [
          {
            title: "Hành vi thiếu an toàn",
            caption: "Cố lái xe khi đang buồn ngủ (眠いまま運転).",
          },
          {
            title: "Tiềm ẩn rủi ro (～かねない)",
            caption: "Nguy cơ cao phát sinh biến cố.",
          },
          {
            title: "Hậu quả nghiêm trọng",
            caption: "Rất có thể gây ra tai nạn lớn.",
          },
        ],
      },
      examples: [
        {
          context: "An toàn giao thông",
          jp: "眠いまま運転を続けると、大きな事故を起こしかねない。",
          rubyHtml:
            "<ruby>眠<rt>ねむ</rt></ruby>いまま<ruby>運転<rt>うんてん</rt></ruby>を<ruby>続<rt>つづ</rt></ruby>けると、<ruby>大<rt>おお</rt></ruby>きな<ruby>事故<rt>じこ</rt></ruby>を<ruby>起<rt>お</rt></ruby>こしかねない。",
          vi: "Nếu cứ tiếp tục lái xe trong lúc buồn ngủ thì rất có thể sẽ gây ra tai nạn lớn.",
        },
        {
          context: "Giao tiếp",
          jp: "あんな言い方をしたら、相手に誤解を与えかねないよ。",
          rubyHtml:
            "あんな<ruby>言<rt>い</rt></ruby>い<ruby>方<rt>かた</rt></ruby>をしたら、<ruby>相手<rt>あいて</rt></ruby>に<ruby>誤解<rt>ごかい</rt></ruby>を<ruby>与<rt>あた</rt></ruby>えかねないよ。",
          vi: "Nếu nói theo kiểu đó thì rất dễ khiến đối phương hiểu lầm đấy.",
        },
        {
          context: "Công sở",
          jp: "確認を怠ると、会社全体の信用を失いかねないミスにつながる。",
          rubyHtml:
            "<ruby>確認<rt>かくにん</rt></ruby>を<ruby>怠<rt>おこた</rt></ruby>ると、<ruby>会社全体<rt>かいしゃぜんたい</rt></ruby>の<ruby>信用<rt>しんよう</rt></ruby>を<ruby>失<rt>うしな</rt></ruby>いかねないミスにつながる。",
          vi: "Nếu lơ là khâu kiểm tra thì sẽ dẫn tới sai sót có thể làm mất uy tín của cả công ty.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "最近、残業続きで毎日4時間しか寝ていないんだ。",
          rubyHtml:
            "<ruby>最近<rt>さいきん</rt></ruby>、<ruby>残業続<rt>ざんぎょうつづ</rt></ruby>きで<ruby>毎日<rt>まいにち</rt></ruby>4<ruby>時間<rt>じかん</rt></ruby>しか<ruby>寝<rt>ね</rt></ruby>ていないんだ。",
          vi: "Dạo này tăng ca liên miên nên ngày nào mình cũng chỉ ngủ có 4 tiếng.",
        },
        speakerB: {
          jp: "それは危ないよ。無理を続けると、体調を崩して入院しかねないから気をつけて。",
          rubyHtml:
            "それは<ruby>危<rt>あぶ</rt></ruby>ないよ。<ruby>無理<rt>むり</rt></ruby>を<ruby>続<rt>つづ</rt></ruby>けると、<ruby>体調<rt>たいちょう</rt></ruby>を<ruby>崩<rt>くず</rt></ruby>して<ruby>入院<rt>にゅういん</rt></ruby>しかねないから<ruby>気<rt>き</rt></ruby>をつけて。",
          vi: "Nguy hiểm đấy. Nếu cứ cố quá sức thì rất dễ đổ bệnh phải nhập viện nên hãy giữ gìn sức khỏe nhé.",
        },
      },
      comparisons: [
        {
          grammar: "〜かねない",
          meaning: "Có thể dẫn tới (việc xấu)...",
          nuance: "Cảnh báo hậu quả xấu từ hành vi bất cẩn.",
        },
        {
          grammar: "〜かねる",
          meaning: "Khó lòng mà / Không thể...",
          nuance: "Từ chối lịch sự vì thấy khó xử hoặc không đủ khả năng.",
        },
      ],
    },
  ]);
})();
