(function () {
  "use strict";

  const categories = {
    cause: { label: "Nguyên nhân & Hệ quả", color: "#D96B43", icon: "⚡" },
    condition: { label: "Điều kiện & Giả định", color: "#3D6B5E", icon: "🔑" },
    contrast: { label: "Tương phản & Đối lập", color: "#7A5AF8", icon: "⚖️" },
    concession: {
      label: "Nhượng bộ & Nghịch lý",
      color: "#C27D2C",
      icon: "🛡️",
    },
    time: { label: "Thời gian & Trình tự", color: "#2E7DAF", icon: "⏳" },
    degree: { label: "Mức độ & Tiến triển", color: "#D64545", icon: "📈" },
    limit: { label: "Giới hạn & Ngoại lệ", color: "#5C6B73", icon: "🎯" },
    emotion: { label: "Cảm xúc & Đánh giá", color: "#C84B78", icon: "💓" },
    comparison: { label: "So sánh & Đối chiếu", color: "#2E8B57", icon: "🔍" },
    probability: {
      label: "Khả năng & Phỏng đoán",
      color: "#6941C6",
      icon: "🔮",
    },
    addition: { label: "Bổ sung & Liệt kê", color: "#1570EF", icon: "➕" },
    basis: { label: "Căn cứ & Bối cảnh", color: "#8E6C3E", icon: "🧭" },
  };

  const items = [
    {
      id: "grammar_001",
      number: 1,
      grammar: "〜ばかりに",
      kana: "ばかりに",
      meaning: "Chỉ vì... mà... (dẫn đến kết quả đáng tiếc)",
      category: "cause",
      categoryLabel: "Nguyên nhân & Hệ quả",
      formality: "Trung tính · Văn nói & Văn viết",
      formation:
        "V (thể thông thường) / Aい / Aな + な / N + である + ばかりに",
      memoryCore: "Chỉ vì một lý do duy nhất đó mà dẫn đến hậu quả đáng tiếc.",
      memoryTip:
        "Nhớ mũi tên nhân quả màu đỏ: 1 sai lầm nhỏ ban đầu (ngủ quên / đi tắt) kéo theo chuỗi hậu quả khiến nhân vật ôm đầu hối hận.",
      nuance:
        "Nhấn mạnh rằng chính nguyên nhân đó (và chỉ nguyên nhân đó) đã trực tiếp gây ra một kết quả tiêu cực, ngoài mong muốn. Vế sau luôn mang sắc thái hối tiếc, tự trách hoặc bất mãn; không dùng cho kết quả tốt đẹp hay dự định tương lai.",
      commonMistake:
        "Không dùng 〜ばかりに cho kết quả tích cực (ví dụ: không nói 'Chăm học 〜ばかりに đỗ N2' — phải dùng 〜おかげで). Trước danh từ phải dùng である chứ không dùng の.",
      anim: "Hiệu ứng Domino Hối tiếc",
      situation:
        "Ngủ quên một chút buổi sáng dẫn đến lỡ tàu và trễ cuộc họp quan trọng.",
      example: "昨日、寝坊したばかりに、大切な会議に遅刻してしまった。",
      animSpec: {
        actor: "Nhân vật A",
        propA: "Đồng hồ báo 8:30",
        causeShort: "Ngủ quên (寝坊した)",
        effectShort: "Trễ cuộc họp lớn",
        bubble1Jp: "寝坊した！",
        bubble1Vi: "Ngủ quên mất rồi!",
        bubble3Jp: "遅刻してしまった…",
        bubble3Vi: "Chỉ vì ngủ quên mà trễ họp!",
        resultBadge: "Hối tiếc (～てしまった)",
        acts: [
          {
            title: "Nguyên nhân duy nhất",
            caption:
              "Nhân vật A ngủ quên (寝坊した) vào đúng sáng có cuộc họp quan trọng.",
          },
          {
            title: "Mũi tên hệ quả",
            caption:
              "Chính việc ngủ quên đó (～ばかりに) trực tiếp kéo theo việc lỡ chuyến tàu.",
          },
          {
            title: "Kết quả đáng tiếc",
            caption: "Đến muộn cuộc họp và vô cùng hối hận (遅刻してしまった).",
          },
        ],
      },
      examples: [
        {
          context: "Công sở",
          jp: "昨日、寝坊したばかりに、大切な会議に遅刻してしまった。",
          rubyHtml:
            "<ruby>昨日<rt>きのう</rt></ruby>、<ruby>寝坊<rt>ねぼう</rt></ruby>したばかりに、<ruby>大切<rt>たいせつ</rt></ruby>な<ruby>会議<rt>かいぎ</rt></ruby>に<ruby>遅刻<rt>ちこく</rt></ruby>してしまった。",
          vi: "Chỉ vì hôm qua ngủ quên mà tôi đã đến muộn cuộc họp quan trọng.",
        },
        {
          context: "Đời sống",
          jp: "安物だと思ったばかりに、よく確かめずに買ってすぐ壊れてしまった。",
          rubyHtml:
            "<ruby>安物<rt>やすもの</rt></ruby>だと<ruby>思<rt>おも</rt></ruby>ったばかりに、よく<ruby>確<rt>たし</rt></ruby>かめずに<ruby>買<rt>か</rt></ruby>ってすぐ<ruby>壊<rt>こわ</rt></ruby>れてしまった。",
          vi: "Chỉ vì nghĩ là đồ rẻ nên tôi mua mà không kiểm tra kỹ, kết quả là hỏng ngay lập tức.",
        },
        {
          context: "Giao tiếp xã hội",
          jp: "余計な一言を言ったばかりに、親友と気まずい関係になってしまった。",
          rubyHtml:
            "<ruby>余計<rt>よけい</rt></ruby>な<ruby>一言<rt>ひとこと</rt></ruby>を<ruby>言<rt>い</rt></ruby>ったばかりに、<ruby>親友<rt>しんゆう</rt></ruby>と<ruby>気<rt>き</rt></ruby>まずい<ruby>関係<rt>かんけい</rt></ruby>になってしまった。",
          vi: "Chỉ vì lỡ nói một câu thừa thãi mà mối quan hệ giữa tôi và bạn thân trở nên gượng gạo.",
        },
        {
          context: "Trạng thái / Danh từ",
          jp: "経験不足であるばかりに、大きなチャンスを逃してしまった。",
          rubyHtml:
            "<ruby>経験不足<rt>けいけんぶそく</rt></ruby>であるばかりに、<ruby>大<rt>おお</rt></ruby>きなチャンスを<ruby>逃<rt>のが</rt></ruby>してしまった。",
          vi: "Chỉ vì thiếu kinh nghiệm mà tôi đã đánh mất cơ hội lớn.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "どうして今日のプレゼンに参加できなかったの？",
          rubyHtml:
            "どうして<ruby>今日<rt>きょう</rt></ruby>のプレゼンに<ruby>参加<rt>さんか</rt></ruby>できなかったの？",
          vi: "Tại sao hôm nay bạn không thể tham gia buổi thuyết trình vậy?",
        },
        speakerB: {
          jp: "近道をしようとしたばかりに、道に迷って電車に乗り遅れたんだ。",
          rubyHtml:
            "<ruby>近道<rt>ちかみち</rt></ruby>をしようとしたばかりに、<ruby>道<rt>みち</rt></ruby>に<ruby>迷<rt>まよ</rt></ruby>って<ruby>電車<rt>でんしゃ</rt></ruby>に<ruby>乗<rt>の</rt></ruby>り<ruby>遅<rt>おく</rt></ruby>れたんだ。",
          vi: "Chỉ vì định đi đường tắt mà mình bị lạc đường rồi lỡ mất chuyến tàu.",
        },
      },
      comparisons: [
        {
          grammar: "〜ばかりに",
          meaning: "Chỉ vì... mà...",
          nuance:
            "Nhấn mạnh nguyên nhân duy nhất gây kết quả đáng tiếc, đầy hối hận.",
        },
        {
          grammar: "〜せいで",
          meaning: "Tại vì... nên...",
          nuance:
            "Đổ lỗi cho nguyên nhân gây hậu quả xấu (thường dùng trong hội thoại).",
        },
        {
          grammar: "〜ために",
          meaning: "Vì / Do...",
          nuance:
            "Nguyên nhân khách quan, trung tính (dùng được cho cả kết quả tốt và xấu).",
        },
      ],
    },
    {
      id: "grammar_002",
      number: 2,
      grammar: "〜あまり（に）",
      kana: "あまり（に）",
      meaning:
        "Vì quá... nên... (thái quá dẫn đến hành động/trạng thái bất thường)",
      category: "cause",
      categoryLabel: "Nguyên nhân & Hệ quả",
      formality: "Trang trọng · Văn viết & Phát biểu",
      formation:
        "V (thể từ điển / た) / Aい (bỏ い→さ) / Aな + な・の / N + の + あまり（に）",
      memoryCore:
        "Cảm xúc hoặc trạng thái vượt ngưỡng (quá mức) làm phát sinh phản ứng bất thường.",
      memoryTip:
        "Hình dung nhiệt kế cảm xúc tăng vọt quá vạch đỏ (quá hồi hộp, quá vui, quá lo lắng) khiến nhân vật làm điều ngoài dự kiến.",
      nuance:
        "Diễn tả mức độ tâm lý hoặc trạng thái quá lớn vượt giới hạn thông thường, từ đó dẫn đến một hành động hoặc kết quả ngoài tầm kiểm soát (thường là lúng túng, sai sót hoặc phản ứng mạnh). Không dùng ý chí (～よう, ～たい) ở vế sau.",
      commonMistake:
        "Sau 〜あまり không dùng câu mệnh lệnh, rủ rê hay ý chí của người nói. Với tính từ đuôi い, có thể dùng dạng danh từ hóa 〜さ (ví dụ: 嬉しさのあまり).",
      anim: "Nhiệt kế cảm xúc vượt ngưỡng",
      situation:
        "Vì quá căng thẳng trước buổi phỏng vấn nên quên sạch lời chào.",
      example: "緊張のあまり、面接で用意していた言葉が全部飛んでしまった。",
      animSpec: {
        actor: "Ứng viên",
        propA: "Nhịp tim 150 bpm",
        causeShort: "Quá căng thẳng",
        effectShort: "Quên sạch lời thoại",
        bubble1Jp: "緊張しすぎる…",
        bubble1Vi: "Hồi hộp quá mức...",
        bubble3Jp: "頭が真っ白！",
        bubble3Vi: "Đầu óc trống rỗng luôn!",
        resultBadge: "Vượt ngưỡng tâm lý",
        acts: [
          {
            title: "Cảm xúc dâng cao",
            caption:
              "Đứng trước hội đồng phỏng vấn, sự căng thẳng tăng vọt vượt mức bình thường.",
          },
          {
            title: "Quá ngưỡng (～あまり)",
            caption:
              "Chính vì sự căng thẳng thái quá đó mà khả năng kiểm soát bị ảnh hưởng.",
          },
          {
            title: "Phản ứng ngoài ý muốn",
            caption: "Quên sạch những câu đã chuẩn bị từ trước.",
          },
        ],
      },
      examples: [
        {
          context: "Phỏng vấn",
          jp: "緊張のあまり、面接で用意していた言葉が全部飛んでしまった。",
          rubyHtml:
            "<ruby>緊張<rt>きんちょう</rt></ruby>のあまり、<ruby>面接<rt>めんせつ</rt></ruby>で<ruby>用意<rt>ようい</rt></ruby>していた<ruby>言葉<rt>ことば</rt></ruby>が<ruby>全部<rt>ぜんぶ</rt></ruby><ruby>飛<rt>と</rt></ruby>んでしまった。",
          vi: "Vì quá căng thẳng nên trong buổi phỏng vấn tôi đã quên sạch những lời đã chuẩn bị.",
        },
        {
          context: "Cảm xúc vui mừng",
          jp: "合格の知らせを聞いた彼女は、嬉しさのあまり涙を流した。",
          rubyHtml:
            "<ruby>合格<rt>ごうかく</rt></ruby>の<ruby>知<rt>し</rt></ruby>らせを<ruby>聞<rt>き</rt></ruby>いた<ruby>彼女<rt>かのじょ</rt></ruby>は、<ruby>嬉<rt>うれ</rt></ruby>しさのあまり<ruby>涙<rt>なみだ</rt></ruby>を<ruby>流<rt>なが</rt></ruby>した。",
          vi: "Nghe tin đỗ kỳ thi, cô ấy đã bật khóc vì quá đỗi vui mừng.",
        },
        {
          context: "Công việc",
          jp: "早く仕上げようと焦るあまり、大切なデータを消してしまった。",
          rubyHtml:
            "<ruby>早<rt>はや</rt></ruby>く<ruby>仕上<rt>しあ</rt></ruby>げようと<ruby>焦<rt>あせ</rt></ruby>るあまり、<ruby>大切<rt>たいせつ</rt></ruby>なデータを<ruby>消<rt>け</rt></ruby>してしまった。",
          vi: "Vì quá nóng vội muốn làm xong sớm nên tôi đã lỡ xóa mất dữ liệu quan trọng.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "昨日のスピーチ大会、どうだった？",
          rubyHtml:
            "<ruby>昨日<rt>きのう</rt></ruby>のスピーチ<ruby>大会<rt>たいかい</rt></ruby>、どうだった？",
          vi: "Cuộc thi hùng biện hôm qua thế nào?",
        },
        speakerB: {
          jp: "大勢の観客を前に緊張したあまり、最初は声が震えてしまったよ。",
          rubyHtml:
            "<ruby>大勢<rt>おおぜい</rt></ruby>の<ruby>観客<rt>かんきゃく</rt></ruby>を<ruby>前<rt>まえ</rt></ruby>に<ruby>緊張<rt>きんちょう</rt></ruby>したあまり、<ruby>最初<rt>さいしょ</rt></ruby>は<ruby>声<rt>こえ</rt></ruby>が<ruby>震<rt>ふる</rt></ruby>えてしまったよ。",
          vi: "Vì quá hồi hộp trước đông đảo khán giả nên lúc đầu giọng mình bị run lẩy bẩy.",
        },
      },
      comparisons: [
        {
          grammar: "〜あまり（に）",
          meaning: "Vì quá... nên...",
          nuance:
            "Mức độ cảm xúc/trạng thái thái quá gây ra phản ứng ngoài tầm kiểm soát.",
        },
        {
          grammar: "〜すぎて",
          meaning: "Quá... nên...",
          nuance:
            "Dùng rộng rãi trong hội thoại hằng ngày, dùng được cả với tính từ chỉ tính chất vật lý.",
        },
      ],
    },
    {
      id: "grammar_003",
      number: 3,
      grammar: "〜ないことには",
      kana: "ないことには",
      meaning: "Nếu không... thì không thể...",
      category: "condition",
      categoryLabel: "Điều kiện & Giả định",
      formality: "Trung tính · Hội thoại & Thảo luận",
      formation: "Vない / Aい(くない) / Aな(ではない) / N(ではない) + ことには",
      memoryCore:
        "Điều kiện tiên quyết: Bước 1 chưa làm thì Bước 2 chắc chắn không xảy ra.",
      memoryTip:
        "Cánh cửa khóa chặt: Chỉ khi mở khóa điều kiện A (nếm thử / hỏi trực tiếp) thì kết quả B mới có thể diễn ra.",
      nuance:
        "Nêu lên một điều kiện tiên quyết mang tính giả định. Nếu điều kiện đó không được đáp ứng thì sự việc ở vế sau không thể tiến triển hay kết luận được. Vế sau luôn mang ý nghĩa phủ định hoặc bất khả năng (～ない, ～わからない, ～始まらない).",
      commonMistake:
        "Vế sau của 〜ないことには bắt buộc mang nghĩa phủ định/chưa thể thực hiện; không dùng với câu khẳng định tích cực.",
      anim: "Ổ khóa điều kiện tiên quyết",
      situation:
        "Nếu không ăn thử thì không thể biết món ăn có ngon hay không.",
      example: "実際に食べてみないことには、美味しいかどうかわからない。",
      animSpec: {
        acts: [
          {
            title: "Cánh cửa đang khóa",
            caption:
              "Chưa thực hiện hành động điều kiện (chưa ăn thử / chưa kiểm tra).",
          },
          {
            title: "Mở khóa điều kiện",
            caption: "Phải làm điều kiện A trước (食べてみないことには).",
          },
          {
            title: "Mở ra câu trả lời",
            caption:
              "Nếu không làm A thì không thể biết kết quả B (わからない).",
          },
        ],
      },
      examples: [
        {
          context: "Đời sống",
          jp: "実際に食べてみないことには、美味しいかどうかわからない。",
          rubyHtml:
            "<ruby>実際<rt>じっさい</rt></ruby>に<ruby>食<rt>た</rt></ruby>べてみないことには、<ruby>美味<rt>おい</rt></ruby>しいかどうかわからない。",
          vi: "Nếu không ăn thử thực tế thì không thể biết được có ngon hay không.",
        },
        {
          context: "Công việc",
          jp: "部長の許可が出ないことには、この企画を進めることはできない。",
          rubyHtml:
            "<ruby>部長<rt>ぶちょう</rt></ruby>の<ruby>許可<rt>きょか</rt></ruby>が<ruby>出<rt>で</rt></ruby>ないことには、この<ruby>企画<rt>きかく</rt></ruby>を<ruby>進<rt>すす</rt></ruby>めることはできない。",
          vi: "Nếu không có sự cho phép của trưởng phòng thì không thể triển khai kế hoạch này.",
        },
        {
          context: "Học tập",
          jp: "毎日声に出して練習しないことには、会話力はなかなか伸びない。",
          rubyHtml:
            "<ruby>毎日<rt>まいにち</rt></ruby><ruby>声<rt>こえ</rt></ruby>に<ruby>出<rt>だ</rt></ruby>して<ruby>練習<rt>れんしゅう</rt></ruby>しないことには、<ruby>会話力<rt>かいわりょく</rt></ruby>はなかなか<ruby>伸<rt>の</rt></ruby>びない。",
          vi: "Nếu không luyện phát âm thành tiếng mỗi ngày thì kỹ năng hội thoại khó mà tiến bộ được.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "この新しいパソコン、買ったほうがいいかな？",
          rubyHtml:
            "この<ruby>新<rt>あたら</rt></ruby>しいパソコン、<ruby>買<rt>か</rt></ruby>ったほうがいいかな？",
          vi: "Chiếc máy tính mới này có nên mua không nhỉ?",
        },
        speakerB: {
          jp: "一度お店で触ってみないことには、使いやすさは判断できないよ。",
          rubyHtml:
            "<ruby>一度<rt>いちど</rt></ruby>お<ruby>店<rt>みせ</rt></ruby>で<ruby>触<rt>さわ</rt></ruby>ってみないことには、<ruby>使<rt>つか</rt></ruby>いやすさは<ruby>判断<rt>はんだん</rt></ruby>できないよ。",
          vi: "Nếu không ra cửa hàng dùng thử một lần thì không thể đánh giá độ tiện dụng của nó đâu.",
        },
      },
      comparisons: [
        {
          grammar: "〜ないことには",
          meaning: "Nếu không... thì không thể...",
          nuance:
            "Nhấn mạnh điều kiện tiên quyết, vế sau luôn mang nghĩa phủ định.",
        },
        {
          grammar: "〜なければ",
          meaning: "Nếu không...",
          nuance:
            "Điều kiện phủ định thông thường, vế sau có thể là khẳng định hoặc phủ định.",
        },
      ],
    },
    {
      id: "grammar_004",
      number: 4,
      grammar: "〜ものなら",
      kana: "ものなら",
      meaning: "Nếu có thể... thì... (giả định điều khó thành hiện thực)",
      category: "condition",
      categoryLabel: "Điều kiện & Giả định",
      formality: "Trung tính · Hội thoại & Tâm sự",
      formation: "V (thể khả năng) / V(う・よう) + ものなら",
      memoryCore:
        "Ước muốn giả định một việc gần như không thể thực hiện được.",
      memoryTip:
        "Đi với thể khả năng (戻れるものなら — nếu có thể quay ngược thời gian): ước điều không thể.",
      nuance:
        "1) Đi sau thể khả năng: diễn tả mong ước 'nếu có thể làm được điều đó thì tốt biết mấy' (ngầm hiểu thực tế rất khó hoặc bất khả thi). 2) Đi sau thể ý chí (～ようものなら): cảnh báo 'nếu lỡ làm điều đó thì hậu quả khôn lường'.",
      commonMistake:
        "Phân biệt rõ: V khả năng + ものなら (mong ước khó thành) vs. V ý chí + ものなら (cảnh báo hậu quả nghiêm trọng).",
      anim: "Giả định cánh cổng ước muốn",
      situation:
        "Nếu có thể quay trở lại thời sinh viên thì tôi muốn đi du lịch nhiều hơn.",
      example: "もし学生時代に戻れるものなら、もっといろいろな国を旅したい。",
      animSpec: {
        acts: [
          {
            title: "Thực tại hiện tại",
            caption: "Đang đứng ở hiện tại và nghĩ về điều khó thực hiện.",
          },
          {
            title: "Giả định khả năng",
            caption: "Đặt giả thiết với thể khả năng (戻れるものなら).",
          },
          {
            title: "Bày tỏ ước muốn",
            caption: "Nếu làm được thì nhất định muốn thực hiện (旅したい).",
          },
        ],
      },
      examples: [
        {
          context: "Tâm sự cá nhân",
          jp: "もし学生時代に戻れるものなら、もっといろいろな国を旅したい。",
          rubyHtml:
            "もし<ruby>学生時代<rt>がくせいじだい</rt></ruby>に<ruby>戻<rt>もど</rt></ruby>れるものなら、もっといろいろな<ruby>国<rt>くに</rt></ruby>を<ruby>旅<rt>たび</rt></ruby>したい。",
          vi: "Nếu có thể quay trở lại thời sinh viên, tôi muốn đi du lịch nhiều quốc gia hơn nữa.",
        },
        {
          context: "Cảnh báo (Thể ý chí)",
          jp: "この秘密を誰かに話そうものなら、二度と信用されなくなるだろう。",
          rubyHtml:
            "この<ruby>秘密<rt>ひみつ</rt></ruby>を<ruby>誰<rt>だれ</rt></ruby>かに<ruby>話<rt>はな</rt></ruby>そうものなら、<ruby>二度<rt>にど</rt></ruby>と<ruby>信用<rt>しんよう</rt></ruby>されなくなるだろう。",
          vi: "Nếu mà lỡ kể bí mật này cho ai thì chắc chắn sẽ không bao giờ được tin tưởng nữa.",
        },
        {
          context: "Công việc",
          jp: "一人で解決できるものなら、最初から誰にも相談していない。",
          rubyHtml:
            "<ruby>一人<rt>ひとり</rt></ruby>で<ruby>解決<rt>かいけつ</rt></ruby>できるものなら、<ruby>最初<rt>さいしょ</rt></ruby>から<ruby>誰<rt>だれ</rt></ruby>にも<ruby>相談<rt>そうだん</rt></ruby>していない。",
          vi: "Nếu có thể tự giải quyết một mình thì ngay từ đầu tôi đã chẳng hỏi ý kiến ai.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "仕事が忙しくて、最近ゆっくり休めないんだ。",
          rubyHtml:
            "<ruby>仕事<rt>しごと</rt></ruby>が<ruby>忙<rt>いそが</rt></ruby>しくて、<ruby>最近<rt>さいきん</rt></ruby>ゆっくり<ruby>休<rt>やす</rt></ruby>めないんだ。",
          vi: "Công việc bận rộn nên dạo này mình chẳng được nghỉ ngơi thoải mái.",
        },
        speakerB: {
          jp: "代われるものなら代わってあげたいけれど、僕も来週まで手いっぱいなんだ。",
          rubyHtml:
            "<ruby>代<rt>か</rt></ruby>われるものなら<ruby>代<rt>か</rt></ruby>わってあげたいけれど、<ruby>僕<rt>ぼく</rt></ruby>も<ruby>来週<rt>らいしゅう</rt></ruby>まで<ruby>手<rt>て</rt></ruby>いっぱいなんだ。",
          vi: "Nếu có thể làm thay được thì mình cũng muốn đỡ cho bạn, nhưng mình cũng kín việc tới tuần sau.",
        },
      },
      comparisons: [
        {
          grammar: "〜ものなら",
          meaning: "Nếu có thể... thì...",
          nuance:
            "Giả định điều thực tế rất khó xảy ra, thể hiện khát vọng mạnh mẽ.",
        },
        {
          grammar: "〜としたら",
          meaning: "Giả sử như là...",
          nuance: "Giả định trung tính một tình huống chưa xảy ra để bàn luận.",
        },
      ],
    },
    {
      id: "grammar_005",
      number: 5,
      grammar: "〜反面（はんめん）",
      kana: "はんめん",
      meaning: "Mặt khác / Trái lại (hai mặt đối lập của cùng một sự vật)",
      category: "contrast",
      categoryLabel: "Tương phản & Đối lập",
      formality: "Trang trọng · Văn viết & Bình luận",
      formation:
        "V (thể thông thường) / Aい / Aな + な・である / N + である + 反面",
      memoryCore:
        "Cùng một đồng xu có hai mặt đối lập: mặt lợi và mặt hại tồn tại song song.",
      memoryTip:
        "Nhìn bảng chia đôi trái – phải: cùng một đối tượng (làm việc từ xa) nhưng bên trái tiện lợi, bên phải lại khó giao tiếp.",
      nuance:
        "Trình bày hai khía cạnh trái ngược nhau cùng tồn tại trong một sự vật, sự việc hoặc con người (ví dụ: ưu điểm đi kèm nhược điểm). Chủ ngữ của hai vế thường là cùng một đối tượng.",
      commonMistake:
        "Không dùng 〜反面 để so sánh hai người hoàn toàn khác nhau (trường hợp so sánh A với B phải dùng 〜にひきかえ hoặc 〜のに対して).",
      anim: "Hai mặt của một đồng xu",
      situation:
        "Làm việc tại nhà rất tiện lợi vì không phải đi lại, nhưng mặt khác lại dễ thiếu vận động.",
      example: "在宅勤務は通勤時間がなくて便利な反面、運動不足になりやすい。",
      animSpec: {
        sideA: "Không mất thời gian đi lại",
        sideB: "Dễ thiếu vận động",
        acts: [
          {
            title: "Mặt thứ nhất (Ưu điểm)",
            caption: "Làm việc từ xa tiết kiệm thời gian di chuyển (便利な).",
          },
          {
            title: "Lật sang mặt đối lập",
            caption: "Kết nối bằng 〜反面 để chỉ mặt trái đi kèm.",
          },
          {
            title: "Mặt thứ hai (Nhược điểm)",
            caption:
              "Dễ rơi vào tình trạng thiếu vận động (運動不足になりやすい).",
          },
        ],
      },
      examples: [
        {
          context: "Công việc hiện đại",
          jp: "在宅勤務は通勤時間がなくて便利な反面、運動不足になりやすい。",
          rubyHtml:
            "<ruby>在宅勤務<rt>ざいたくきんむ</rt></ruby>は<ruby>通勤時間<rt>つうきんじかん</rt></ruby>がなくて<ruby>便利<rt>べんり</rt></ruby>な<ruby>反面<rt>はんめん</rt></ruby>、<ruby>運動不足<rt>うんどうぶそく</rt></ruby>になりやすい。",
          vi: "Làm việc tại nhà tiện lợi ở chỗ không tốn thời gian đi lại, nhưng mặt khác lại dễ bị thiếu vận động.",
        },
        {
          context: "Đánh giá tính cách",
          jp: "彼は普段は無口でおとなしい反面、自分の意見ははっきり言う強さがある。",
          rubyHtml:
            "<ruby>彼<rt>かれ</rt></ruby>は<ruby>普段<rt>ふだん</rt></ruby>は<ruby>無口<rt>むくち</rt></ruby>でおとなしい<ruby>反面<rt>はんめん</rt></ruby>、<ruby>自分<rt>じぶん</rt></ruby>の<ruby>意見<rt>いけん</rt></ruby>ははっきり<ruby>言<rt>い</rt></ruby>う<ruby>強<rt>つよ</rt></ruby>さがある。",
          vi: "Bình thường anh ấy ít nói và hiền lành, nhưng trái lại có sự cứng cỏi khi nêu rõ chính kiến.",
        },
        {
          context: "Công nghệ",
          jp: "SNSは遠くの友人とすぐつながれる反面、誤解も生まれやすい。",
          rubyHtml:
            "SNSは<ruby>遠<rt>とお</rt></ruby>くの<ruby>友人<rt>ゆうじん</rt></ruby>とすぐつながれる<ruby>反面<rt>はんめん</rt></ruby>、<ruby>誤解<rt>ごかい</rt></ruby>も<ruby>生<rt>う</rt></ruby>まれやすい。",
          vi: "Mạng xã hội giúp kết nối ngay với bạn bè ở xa, nhưng mặt khác cũng dễ nảy sinh hiểu lầm.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "一人暮らしを始めてみてどうですか？",
          rubyHtml:
            "<ruby>一人暮<rt>ひとりぐ</rt></ruby>らしを<ruby>始<rt>はじ</rt></ruby>めてみてどうですか？",
          vi: "Bạn bắt đầu sống tự lập một mình thấy thế nào?",
        },
        speakerB: {
          jp: "自由気ままに過ごせる反面、家事を全部自分でやるのは大変です。",
          rubyHtml:
            "<ruby>自由気<rt>じゆうき</rt></ruby>ままに<ruby>過<rt>す</rt></ruby>ごせる<ruby>反面<rt>はんめん</rt></ruby>、<ruby>家事<rt>かじ</rt></ruby>を<ruby>全部自分<rt>ぜんぶじぶん</rt></ruby>でやるのは<ruby>大変<rt>たいへん</rt></ruby>です。",
          vi: "Sống tự do thoải mái thật, nhưng mặt khác việc phải tự làm hết mọi việc nhà cũng vất vả.",
        },
      },
      comparisons: [
        {
          grammar: "〜反面",
          meaning: "Mặt khác / Trái lại",
          nuance: "Hai mặt đối lập của cùng một sự vật/đối tượng.",
        },
        {
          grammar: "〜一方で",
          meaning: "Một mặt... mặt khác...",
          nuance:
            "Có thể nêu hai khía cạnh song song không nhất thiết phải trái ngược gay gắt.",
        },
      ],
    },
    {
      id: "grammar_006",
      number: 6,
      grammar: "〜にひきかえ",
      kana: "にひきかえ",
      meaning: "Trái ngược hoàn toàn với... (so sánh đối lập giữa A và B)",
      category: "contrast",
      categoryLabel: "Tương phản & Đối lập",
      formality: "Trang trọng · Văn viết & Nhận xét",
      formation:
        "V (thể thông thường) + の / Aい + の / Aな + なの / N + にひきかえ",
      memoryCore:
        "Đặt hai đối tượng A và B lên bàn cân để thấy sự trái ngược một trời một vực.",
      memoryTip:
        "A đi trực tiếp với danh từ (兄にひきかえ — trái ngược với người anh chăm chỉ, cậu em lại ham chơi).",
      nuance:
        "So sánh hai đối tượng A và B có tính chất hoàn toàn trái ngược nhau, thường hàm ý phê phán, bất mãn hoặc ngạc nhiên trước vế sau (B).",
      commonMistake:
        "Khi đi sau động từ hoặc tính từ phải thêm の (ví dụ: 去年忙しかったのにひきかえ). Vế sau thường mang đánh giá chủ quan của người nói.",
      anim: "Đối chiếu hai đối tượng trái ngược",
      situation:
        "Trái ngược với người anh chăm chỉ, người em suốt ngày chỉ chơi game.",
      example: "真面目な兄にひきかえ、弟は毎日ゲームばかりしている。",
      animSpec: {
        sideA: "Người anh chăm chỉ",
        sideB: "Người em chỉ chơi game",
        acts: [
          {
            title: "Đối tượng A làm chuẩn",
            caption: "Người anh lúc nào cũng chăm chỉ học hành (真面目な兄).",
          },
          {
            title: "Đối chiếu (～にひきかえ)",
            caption: "Đặt đối tượng B bên cạnh để làm nổi bật sự trái ngược.",
          },
          {
            title: "Đối tượng B đối lập",
            caption: "Người em lại ngày nào cũng chỉ chơi game.",
          },
        ],
      },
      examples: [
        {
          context: "Gia đình",
          jp: "真面目な兄にひきかえ、弟は毎日ゲームばかりしている。",
          rubyHtml:
            "<ruby>真面目<rt>まじめ</rt></ruby>な<ruby>兄<rt>あに</rt></ruby>にひきかえ、<ruby>弟<rt>おとうと</rt></ruby>は<ruby>毎日<rt>まいにち</rt></ruby>ゲームばかりしている。",
          vi: "Trái ngược với người anh nghiêm túc, cậu em ngày nào cũng chỉ chơi điện tử.",
        },
        {
          context: "Thời tiết / Thời gian",
          jp: "晴天が続いた昨日にひきかえ、今日は朝から激しい雨が降っている。",
          rubyHtml:
            "<ruby>晴天<rt>せいてん</rt></ruby>が<ruby>続<rt>つづ</rt></ruby>いた<ruby>昨日<rt>きのう</rt></ruby>にひきかえ、<ruby>今日<rt>きょう</rt></ruby>は<ruby>朝<rt>あさ</rt></ruby>から<ruby>激<rt>はげ</rt></ruby>しい<ruby>雨<rt>あめ</rt></ruby>が<ruby>降<rt>ふ</rt></ruby>っている。",
          vi: "Trái ngược với ngày hôm qua trời nắng đẹp cả ngày, hôm nay mưa lớn từ sáng sớm.",
        },
        {
          context: "Kinh doanh",
          jp: "大盛況だった昨年のイベントにひきかえ、今年は来場者が少なかった。",
          rubyHtml:
            "<ruby>大盛況<rt>だいせいきょう</rt></ruby>だった<ruby>昨年<rt>さくねん</rt></ruby>のイベントにひきかえ、<ruby>今年<rt>ことし</rt></ruby>は<ruby>来場者<rt>らいじょうしゃ</rt></ruby>が<ruby>少<rt>すく</rt></ruby>なかった。",
          vi: "Trái ngược với sự kiện năm ngoái đông nghẹt khách, năm nay lượng người tham dự khá ít.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "新しいシステムを導入してから、作業効率はどうなりましたか？",
          rubyHtml:
            "<ruby>新<rt>あたら</rt></ruby>しいシステムを<ruby>導入<rt>どうにゅう</rt></ruby>してから、<ruby>作業効率<rt>さぎょうこうりつ</rt></ruby>はどうなりましたか？",
          vi: "Từ khi áp dụng hệ thống mới, hiệu suất công việc thế nào rồi?",
        },
        speakerB: {
          jp: "手間がかかっていた以前のやり方にひきかえ、今は半分以下の時間で終わります。",
          rubyHtml:
            "<ruby>手間<rt>てま</rt></ruby>がかかっていた<ruby>以前<rt>いぜん</rt></ruby>のやり<ruby>方<rt>かた</rt></ruby>にひきかえ、<ruby>今<rt>いま</rt></ruby>は<ruby>半分以下<rt>はんぶんいか</rt></ruby>の<ruby>時間<rt>じかん</rt></ruby>で<ruby>終<rt>お</rt></ruby>わります。",
          vi: "Trái ngược hẳn với cách làm tốn công trước đây, bây giờ chỉ mất chưa đến một nửa thời gian.",
        },
      },
      comparisons: [
        {
          grammar: "〜にひきかえ",
          meaning: "Trái ngược hẳn với...",
          nuance: "Nhấn mạnh sự đối lập mạnh mẽ giữa hai đối tượng A và B.",
        },
        {
          grammar: "〜反面",
          meaning: "Mặt khác",
          nuance: "Hai mặt đối lập trong cùng một sự việc.",
        },
      ],
    },
    {
      id: "grammar_007",
      number: 7,
      grammar: "〜にもかかわらず",
      kana: "にもかかわらず",
      meaning: "Mặc dù... nhưng vẫn... (kết quả trái với dự đoán thông thường)",
      category: "concession",
      categoryLabel: "Nhượng bộ & Nghịch lý",
      formality: "Trang trọng · Tin tức, Báo cáo & Văn viết",
      formation:
        "V (thể thông thường) / Aい / Aな + (である) / N + (である) + にもかかわらず",
      memoryCore:
        "Bức tường trở ngại A dựng lên nhưng hành động B vẫn xuyên qua.",
      memoryTip:
        "Mưa bão (悪天候にもかかわらず) vẫn không cản được chuyến bay cất cánh đúng giờ.",
      nuance:
        "Diễn tả một sự thật hoặc hành động xảy ra hoàn toàn trái ngược với điều người ta thường suy đoán từ điều kiện A. Trang trọng hơn 〜のに rất nhiều.",
      commonMistake:
        "Tính từ đuôi な và danh từ kết hợp trực tiếp với にもかかわらず (không thêm な hay の; có thể dùng である).",
      anim: "Xuyên qua bức tường nghịch lý",
      situation: "Mặc dù thời tiết xấu nhưng buổi hòa nhạc vẫn được tổ chức.",
      example: "悪天候にもかかわらず、コンサートは予定通り開催された。",
      animSpec: {
        acts: [
          {
            title: "Trở ngại xuất hiện",
            caption: "Thời tiết xấu (悪天候) tưởng như sẽ làm hủy sự kiện.",
          },
          {
            title: "Nghịch lý (～にもかかわらず)",
            caption: "Bất chấp điều kiện bất lợi đó.",
          },
          {
            title: "Vẫn diễn ra",
            caption: "Buổi hòa nhạc vẫn được tổ chức đúng kế hoạch.",
          },
        ],
      },
      examples: [
        {
          context: "Tin tức / Sự kiện",
          jp: "悪天候にもかかわらず、コンサートは予定通り開催された。",
          rubyHtml:
            "<ruby>悪天候<rt>あくてんこう</rt></ruby>にもかかわらず、コンサートは<ruby>予定通<rt>よていどお</rt></ruby>り<ruby>開催<rt>かいさい</rt></ruby>された。",
          vi: "Mặc dù thời tiết xấu, buổi hòa nhạc vẫn được tổ chức đúng như dự kiến.",
        },
        {
          context: "Học tập",
          jp: "彼は十分に準備していたにもかかわらず、試験に落ちてしまった。",
          rubyHtml:
            "<ruby>彼<rt>かれ</rt></ruby>は<ruby>十分<rt>じゅうぶん</rt></ruby>に<ruby>準備<rt>じゅんび</rt></ruby>していたにもかかわらず、<ruby>試験<rt>しけん</rt></ruby>に<ruby>落<rt>お</rt></ruby>ちてしまった。",
          vi: "Mặc dù anh ấy đã chuẩn bị rất kỹ lưỡng nhưng vẫn trượt kỳ thi.",
        },
        {
          context: "Công sở",
          jp: "何度も注意したにもかかわらず、同じミスが繰り返されている。",
          rubyHtml:
            "<ruby>何度<rt>なんど</rt></ruby>も<ruby>注意<rt>ちゅうい</rt></ruby>したにもかかわらず、<ruby>同<rt>おな</rt></ruby>じミスが<ruby>繰<rt>く</rt></ruby>り<ruby>返<rt>かえ</rt></ruby>されている。",
          vi: "Mặc dù đã nhắc nhở nhiều lần nhưng lỗi sai tương tự vẫn cứ lặp lại.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "台風が近づいていますが、明日の出張は中止ですか？",
          rubyHtml:
            "<ruby>台風<rt>たいふう</rt></ruby>が<ruby>近<rt>ちか</rt></ruby>づいていますが、<ruby>明日<rt>あした</rt></ruby>の<ruby>出張<rt>しゅっちょう</rt></ruby>は<ruby>中止<rt>ちゅうし</rt></ruby>ですか？",
          vi: "Bão đang đến gần rồi, chuyến công tác ngày mai có hủy không anh?",
        },
        speakerB: {
          jp: "いいえ、悪条件にもかかわらず、取引先との会議は予定通り行うそうです。",
          rubyHtml:
            "いいえ、<ruby>悪条件<rt>あくじょうけん</rt></ruby>にもかかわらず、<ruby>取引先<rt>とりひきさき</rt></ruby>との<ruby>会議<rt>かいぎ</rt></ruby>は<ruby>予定通<rt>よていどお</rt></ruby>り<ruby>行<rt>おこな</rt></ruby>うそうです。",
          vi: "Không, nghe nói mặc dù điều kiện thời tiết bất lợi, cuộc họp với đối tác vẫn tiến hành đúng kế hoạch.",
        },
      },
      comparisons: [
        {
          grammar: "〜にもかかわらず",
          meaning: "Mặc dù... nhưng...",
          nuance: "Trang trọng, dùng trong văn viết, thông báo, tin tức.",
        },
        {
          grammar: "〜のに",
          meaning: "Thế mà / Mặc dù...",
          nuance:
            "Khẩu ngữ, thường bộc lộ cảm xúc ngạc nhiên hoặc trách móc của người nói.",
        },
      ],
    },
    {
      id: "grammar_008",
      number: 8,
      grammar: "〜つつも",
      kana: "つつも",
      meaning:
        "Tuy biết/nghĩ là... nhưng vẫn... (mâu thuẫn giữa lý trí và hành động)",
      category: "concession",
      categoryLabel: "Nhượng bộ & Nghịch lý",
      formality: "Trang trọng · Văn viết & Tự sự",
      formation: "Vます (bỏ ます) + つつも",
      memoryCore:
        "Đầu nghĩ một đằng (biết là hại) nhưng tay vẫn làm một nẻo (vẫn thức khuya).",
      memoryTip:
        "Đi với các động từ nhận thức như 知りつつも (biết rõ là...), 思いつつも (nghĩ là...).",
      nuance:
        "Thể hiện sự mâu thuẫn nội tâm của chủ thể: trong đầu nhận thức rõ điều nên làm hoặc không nên làm, nhưng hành động thực tế lại trái ngược.",
      commonMistake:
        "Chủ ngữ của hai vế phải là cùng một người, và đứng trước つつも luôn là động từ thể ます bỏ ます.",
      anim: "Mâu thuẫn giữa lý trí và hành động",
      situation:
        "Biết là có hại cho sức khỏe nhưng vẫn thức khuya lướt điện thoại.",
      example: "体に悪いと知りつつも、つい夜遅くまでスマホを見てしまう。",
      animSpec: {
        acts: [
          {
            title: "Lý trí lên tiếng",
            caption:
              "Biết rõ thức khuya có hại cho sức khỏe (悪いと知りつつも).",
          },
          {
            title: "Giằng co nội tâm",
            caption: "Suy nghĩ và hành động kéo về hai phía.",
          },
          {
            title: "Hành động trái ngược",
            caption: "Vẫn vô thức xem điện thoại đến tận khuya.",
          },
        ],
      },
      examples: [
        {
          context: "Thói quen hằng ngày",
          jp: "体に悪いと知りつつも、つい夜遅くまでスマホを見てしまう。",
          rubyHtml:
            "<ruby>体<rt>からだ</rt></ruby>に<ruby>悪<rt>わる</rt></ruby>いと<ruby>知<rt>し</rt></ruby>りつつも、つい<ruby>夜遅<rt>よるおそ</rt></ruby>くまでスマホを<ruby>見<rt>み</rt></ruby>てしまう。",
          vi: "Tuy biết rõ là có hại cho sức khỏe nhưng tôi vẫn cứ lỡ xem điện thoại đến tận khuya.",
        },
        {
          context: "Giao tiếp",
          jp: "早く返事をしなければと思いつつも、忙しくて連絡できずにいる。",
          rubyHtml:
            "<ruby>早<rt>はや</rt></ruby>く<ruby>返事<rt>へんじ</rt></ruby>をしなければと<ruby>思<rt>おも</rt></ruby>いつつも、<ruby>忙<rt>いそが</rt></ruby>しくて<ruby>連絡<rt>れんらく</rt></ruby>できずにいる。",
          vi: "Tuy luôn nghĩ là phải hồi âm sớm nhưng vì bận quá nên tôi vẫn chưa thể liên lạc được.",
        },
        {
          context: "Sức khỏe",
          jp: "ダイエット中だと分かっていつつも、甘いケーキを断れなかった。",
          rubyHtml:
            "ダイエット<ruby>中<rt>ちゅう</rt></ruby>だと<ruby>分<rt>わ</rt></ruby>かっていつつも、<ruby>甘<rt>あま</rt></ruby>いケーキを<ruby>断<rt>ことわ</rt></ruby>れなかった。",
          vi: "Tuy biết bản thân đang ăn kiêng nhưng tôi đã không thể từ chối chiếc bánh ngọt.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "また夜更かししたの？顔色がよくないよ。",
          rubyHtml:
            "また<ruby>夜更<rt>よふ</rt></ruby>かししたの？<ruby>顔色<rt>かおいろ</rt></ruby>がよくないよ。",
          vi: "Lại thức khuya nữa à? Sắc mặt bạn không tốt đâu đấy.",
        },
        speakerB: {
          jp: "早く寝なければと思いつつも、小説の続きが気になって最後まで読んでしまったんだ。",
          rubyHtml:
            "<ruby>早<rt>はや</rt></ruby>く<ruby>寝<rt>ね</rt></ruby>なければと<ruby>思<rt>おも</rt></ruby>いつつも、<ruby>小説<rt>しょうせつ</rt></ruby>の<ruby>続<rt>つづ</rt></ruby>きが<ruby>気<rt>き</rt></ruby>になって<ruby>最後<rt>さいご</rt></ruby>まで<ruby>読<rt>よ</rt></ruby>んでしまったんだ。",
          vi: "Tuy nghĩ là phải đi ngủ sớm nhưng vì tò mò đoạn tiếp theo của cuốn tiểu thuyết nên mình đọc một mạch đến hết.",
        },
      },
      comparisons: [
        {
          grammar: "〜つつも",
          meaning: "Tuy biết/nghĩ... nhưng vẫn...",
          nuance:
            "Mâu thuẫn nội tâm của cùng một người, mang sắc thái văn viết.",
        },
        {
          grammar: "〜ながらも",
          meaning: "Tuy... nhưng...",
          nuance: "Dùng được cả với tính từ và danh từ (ví dụ: 狭いながらも).",
        },
      ],
    },
    {
      id: "grammar_009",
      number: 9,
      grammar: "〜た途端（に）（たとたんに）",
      kana: "たとたん（に）",
      meaning: "Vừa mới... thì ngay lập tức... (biến cố bất ngờ xảy ra)",
      category: "time",
      categoryLabel: "Thời gian & Trình tự",
      formality: "Trung tính · Hội thoại & Tường thuật",
      formation: "Vた + 途端（に）",
      memoryCore:
        "Khoảnh khắc hành động A vừa dứt, biến cố B bất ngờ ập tới ngay tích tắc.",
      memoryTip:
        "Vừa mở cửa sổ (開けた途端) thì gió mạnh ùa vào thổi bay giấy tờ.",
      nuance:
        "Diễn tả một sự thay đổi hoặc sự việc bất ngờ xảy ra ngay lập tức sau khi hành động A hoàn thành. Vế sau không dùng hành động có chủ ý của người nói.",
      commonMistake:
        "Không dùng V từ điển trước 途端に (phải là Vた). Vế sau không dùng mệnh lệnh, rủ rê hay ý định (～よう, ～てください).",
      anim: "Khoảnh khắc tích tắc trên trục thời gian",
      situation: "Vừa bước ra khỏi nhà thì trời đổ mưa rào.",
      example: "家を出た途端、激しい雨が降り出した。",
      animSpec: {
        acts: [
          {
            title: "Vừa hoàn thành A",
            caption: "Vừa mới bước chân ra khỏi cửa nhà (家を出た).",
          },
          {
            title: "Tích tắc (～た途端)",
            caption: "Ngay tại khoảnh khắc chuyển giao không có độ trễ.",
          },
          {
            title: "Biến cố B ập đến",
            caption: "Trời bất ngờ đổ mưa lớn (激しい雨が降り出した).",
          },
        ],
      },
      examples: [
        {
          context: "Thời tiết",
          jp: "家を出た途端、激しい雨が降り出した。",
          rubyHtml:
            "<ruby>家<rt>いえ</rt></ruby>を<ruby>出<rt>で</rt></ruby>た<ruby>途端<rt>とたん</rt></ruby>、<ruby>激<rt>はげ</rt></ruby>しい<ruby>雨<rt>あめ</rt></ruby>が<ruby>降<rt>ふ</rt></ruby>り<ruby>出<rt>だ</rt></ruby>した。",
          vi: "Vừa mới bước ra khỏi nhà thì trời bất ngờ đổ mưa như trút.",
        },
        {
          context: "Đời sống",
          jp: "立ち上がった途端に、めまいがして倒れそうになった。",
          rubyHtml:
            "<ruby>立<rt>た</rt></ruby>ち<ruby>上<rt>あ</rt></ruby>がった<ruby>途端<rt>とたん</rt></ruby>に、めまいがして<ruby>倒<rt>たお</rt></ruby>れそうになった。",
          vi: "Vừa đứng bật dậy thì tôi bị chóng mặt suýt ngã.",
        },
        {
          context: "Công sở",
          jp: "窓を開けた途端、強い風が入ってきて書類が飛んでしまった。",
          rubyHtml:
            "<ruby>窓<rt>まど</rt></ruby>を<ruby>開<rt>あ</rt></ruby>けた<ruby>途端<rt>とたん</rt></ruby>、<ruby>強<rt>つよ</rt></ruby>い<ruby>風<rt>かぜ</rt></ruby>が<ruby>入<rt>はい</rt></ruby>ってきて<ruby>書類<rt>しょるい</rt></ruby>が<ruby>飛<rt>と</rt></ruby>んでしまった。",
          vi: "Vừa mở cửa sổ ra thì cơn gió mạnh thổi ùa vào làm giấy tờ bay tứ tung.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "あ、洋服が濡れていますよ。傘を持っていなかったんですか？",
          rubyHtml:
            "あ、<ruby>洋服<rt>ようふく</rt></ruby>が<ruby>濡<rt>ぬ</rt></ruby>れていますよ。<ruby>傘<rt>かさ</rt></ruby>を<ruby>持<rt>も</rt></ruby>っていなかったんですか？",
          vi: "Ôi, quần áo bạn bị ướt kìa. Bạn không mang theo ô à?",
        },
        speakerB: {
          jp: "駅に着いた途端に降り出したので、傘をさす暇もなかったんです。",
          rubyHtml:
            "<ruby>駅<rt>えき</rt></ruby>に<ruby>着<rt>つ</rt></ruby>いた<ruby>途端<rt>とたん</rt></ruby>に<ruby>降<rt>ふ</rt></ruby>り<ruby>出<rt>だ</rt></ruby>したので、<ruby>傘<rt>かさ</rt></ruby>をさす<ruby>暇<rt>ひま</rt></ruby>もなかったんです。",
          vi: "Vừa tới ga thì trời đổ mưa ngay lập tức nên mình chẳng kịp mở ô nữa.",
        },
      },
      comparisons: [
        {
          grammar: "〜た途端（に）",
          meaning: "Vừa mới... thì ngay lập tức...",
          nuance:
            "Sự việc B bất ngờ, ngoài dự đoán; không dùng ý chí ở vế sau.",
        },
        {
          grammar: "〜次第",
          meaning: "Ngay sau khi...",
          nuance:
            "Mang tính trang trọng, vế sau thường là hành động có chủ ý trong tương lai.",
        },
      ],
    },
    {
      id: "grammar_010",
      number: 10,
      grammar: "〜に先立って（にさきだって）",
      kana: "にさきだって",
      meaning: "Trước khi diễn ra (một sự kiện lớn / quan trọng)...",
      category: "time",
      categoryLabel: "Thời gian & Trình tự",
      formality: "Trang trọng · Thông báo, Lễ nghi & Kinh doanh",
      formation: "N / V (thể từ điển) + に先立って（・に先立ち・に先立つ＋N）",
      memoryCore:
        "Bước chuẩn bị hoặc nghi thức mở màn trước một sự kiện trọng đại.",
      memoryTip:
        "Không dùng cho việc vặt hằng ngày (không nói 'trước khi ăn cơm'); chỉ dùng cho sự kiện lớn như khai trương, thi đấu, khởi công.",
      nuance:
        "Diễn tả một hành động chuẩn bị, khảo sát hoặc nghi lễ được tiến hành trước khi một sự kiện lớn, có kế hoạch chính thức bắt đầu.",
      commonMistake:
        "Không dùng cho sinh hoạt thường ngày nhỏ nhặt như rửa tay trước khi ăn hay đánh răng trước khi ngủ.",
      anim: "Bước đệm trước sự kiện lớn",
      situation:
        "Trước khi khai trương cửa hàng mới, công ty tổ chức buổi giới thiệu cho báo chí.",
      example: "新店舗のオープンに先立って、記者向けの発表会が行われた。",
      animSpec: {
        acts: [
          {
            title: "Họp báo chuẩn bị",
            caption: "Tổ chức buổi giới thiệu trước (発表会が行われた).",
          },
          {
            title: "Mốc trước sự kiện",
            caption: "Đánh dấu bước đệm chính thức (～に先立って).",
          },
          {
            title: "Sự kiện chính khai trương",
            caption: "Cửa hàng mới chính thức mở cửa (新店舗のオープン).",
          },
        ],
      },
      examples: [
        {
          context: "Kinh doanh",
          jp: "新店舗のオープンに先立って、記者向けの発表会が行われた。",
          rubyHtml:
            "<ruby>新店舗<rt>しんてんぽ</rt></ruby>のオープンに<ruby>先立<rt>さきだ</rt></ruby>って、<ruby>記者向<rt>きしゃむ</rt></ruby>けの<ruby>発表会<rt>はっぴょうかい</rt></ruby>が<ruby>行<rt>おこな</rt></ruby>われた。",
          vi: "Trước thềm khai trương cửa hàng mới, một buổi họp báo giới thiệu đã được tổ chức.",
        },
        {
          context: "Thể thao / Sự kiện",
          jp: "試合の開始に先立ち、両チームの代表選手による宣誓が行われた。",
          rubyHtml:
            "<ruby>試合<rt>しあい</rt></ruby>の<ruby>開始<rt>かいし</rt></ruby>に<ruby>先立<rt>さきだ</rt></ruby>ち、<ruby>両<rt>りょう</rt></ruby>チームの<ruby>代表選手<rt>だいひょうせんしゅ</rt></ruby>による<ruby>宣誓<rt>せんせい</rt></ruby>が<ruby>行<rt>おこな</rt></ruby>われた。",
          vi: "Trước khi trận đấu bắt đầu, nghi thức tuyên thệ của đại diện hai đội đã diễn ra.",
        },
        {
          context: "Nghiên cứu",
          jp: "開発を始めるに先立って、まず市場調査を実施する必要がある。",
          rubyHtml:
            "<ruby>開発<rt>かいはつ</rt></ruby>を<ruby>始<rt>はじ</rt></ruby>めるに<ruby>先立<rt>さきだ</rt></ruby>って、まず<ruby>市場調査<rt>しじょうちょうさ</rt></ruby>を<ruby>実施<rt>じっし</rt></ruby>する<ruby>必要<rt>ひつよう</rt></ruby>がある。",
          vi: "Trước khi bắt tay vào phát triển sản phẩm, trước tiên cần tiến hành khảo sát thị trường.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "来月の国際会議の準備は順調ですか？",
          rubyHtml:
            "<ruby>来月<rt>らいげつ</rt></ruby>の<ruby>国際会議<rt>こくさいかいぎ</rt></ruby>の<ruby>準備<rt>じゅんび</rt></ruby>は<ruby>順調<rt>じゅんちょう</rt></ruby>ですか？",
          vi: "Công tác chuẩn bị cho hội nghị quốc tế tháng tới thuận lợi chứ?",
        },
        speakerB: {
          jp: "はい、会議の開催に先立って、今週中に資料を全参加者に送付する予定です。",
          rubyHtml:
            "はい、<ruby>会議<rt>かいぎ</rt></ruby>の<ruby>開催<rt>かいさい</rt></ruby>に<ruby>先立<rt>さきだ</rt></ruby>って、<ruby>今週中<rt>こんしゅうちゅう</rt></ruby>に<ruby>資料<rt>しりょう</rt></ruby>を<ruby>全参加者<rt>ぜんさんかしゃ</rt></ruby>に<ruby>送付<rt>そうふ</rt></ruby>する<ruby>予定<rt>よてい</rt></ruby>です。",
          vi: "Vâng, trước khi hội nghị diễn ra, chúng tôi dự kiến sẽ gửi tài liệu cho toàn bộ người tham dự trong tuần này.",
        },
      },
      comparisons: [
        {
          grammar: "〜に先立って",
          meaning: "Trước khi diễn ra (sự kiện lớn)...",
          nuance:
            "Trang trọng, gắn với mốc sự kiện quan trọng hoặc công việc có quy mô.",
        },
        {
          grammar: "〜前に",
          meaning: "Trước khi...",
          nuance:
            "Dùng cho mọi tình huống từ sinh hoạt hằng ngày đến công việc.",
        },
      ],
    },
    {
      id: "grammar_011",
      number: 11,
      grammar: "〜一方だ（いっぽうだ）",
      kana: "いっぽうだ",
      meaning: "Càng ngày càng... / Cứ thế tiếp diễn theo một chiều",
      category: "degree",
      categoryLabel: "Mức độ & Tiến triển",
      formality: "Trung tính · Báo chí & Nhận xét xu hướng",
      formation: "V (thể từ điển biểu thị sự biến đổi) + 一方だ",
      memoryCore:
        "Đồ thị chỉ đi theo một chiều duy nhất (tăng vọt hoặc giảm sâu) không quay đầu.",
      memoryTip:
        "Đi với các động từ biến đổi như 増える (tăng), 減る (giảm), 悪化する (xấu đi), 進む (tiến triển).",
      nuance:
        "Diễn tả một xu hướng biến đổi liên tục theo một chiều hướng nhất định (thường dùng nhiều cho các xu hướng đáng lo ngại hoặc tiêu cực, nhưng cũng dùng được cho xu hướng tăng tiến khách quan).",
      commonMistake:
        "Chỉ dùng với động từ diễn tả sự thay đổi dần theo thời gian; không dùng với động từ hành động tức thời như 食べる hay 行く.",
      anim: "Đồ thị biến đổi một chiều",
      situation: "Tỷ lệ sinh giảm khiến dân số ngày càng sụt giảm.",
      example: "少子化が進み、この町の人口は減少する一方だ。",
      animSpec: {
        acts: [
          {
            title: "Giai đoạn đầu",
            caption: "Xu hướng biến đổi bắt đầu hình thành.",
          },
          {
            title: "Tiếp diễn một chiều",
            caption: "Không có dấu hiệu dừng lại (～一方だ).",
          },
          {
            title: "Mức độ ngày càng rõ",
            caption:
              "Dân số hoặc chi phí tiếp tục biến đổi mạnh theo một hướng.",
          },
        ],
      },
      examples: [
        {
          context: "Xã hội",
          jp: "少子化が進み、この町の人口は減少する一方だ。",
          rubyHtml:
            "<ruby>少子化<rt>しょうしか</rt></ruby>が<ruby>進<rt>すす</rt></ruby>み、この<ruby>町<rt>まち</rt></ruby>の<ruby>人口<rt>じんこう</rt></ruby>は<ruby>減少<rt>げんしょう</rt></ruby>する<ruby>一方<rt>いっぽう</rt></ruby>だ。",
          vi: "Tình trạng giảm tỷ lệ sinh ngày càng tiến triển, dân số thị trấn này cứ thế giảm dần.",
        },
        {
          context: "Kinh tế",
          jp: "原材料の価格が上がり、商品の値段は高くなる一方だ。",
          rubyHtml:
            "<ruby>原材料<rt>げんざいりょう</rt></ruby>の<ruby>価格<rt>かかく</rt></ruby>が<ruby>上<rt>あ</rt></ruby>がり、<ruby>商品<rt>しょうひん</rt></ruby>の<ruby>値段<rt>ねだん</rt></ruby>は<ruby>高<rt>たか</rt></ruby>くなる<ruby>一方<rt>いっぽう</rt></ruby>だ。",
          vi: "Giá nguyên vật liệu tăng khiến giá cả hàng hóa ngày càng đắt đỏ.",
        },
        {
          context: "Công việc",
          jp: "年末が近づくにつれて、仕事は忙しくなる一方だ。",
          rubyHtml:
            "<ruby>年末<rt>ねんまつ</rt></ruby>が<ruby>近<rt>ちか</rt></ruby>づくにつれて、<ruby>仕事<rt>しごと</rt></ruby>は<ruby>忙<rt>いそが</rt></ruby>しくなる<ruby>一方<rt>いっぽう</rt></ruby>だ。",
          vi: "Càng gần cuối năm, công việc càng ngày càng bận rộn hơn.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "最近はキャッシュレス決済を使う人が本当に増えましたね。",
          rubyHtml:
            "<ruby>最近<rt>さいきん</rt></ruby>はキャッシュレス<ruby>決済<rt>けっさい</rt></ruby>を<ruby>使<rt>つか</rt></ruby>う<ruby>人<rt>ひと</rt></ruby>が<ruby>本当<rt>ほんとう</rt></ruby>に<ruby>増<rt>ふ</rt></ruby>えましたね。",
          vi: "Dạo này người dùng thanh toán không tiền mặt tăng lên thật đấy.",
        },
        speakerB: {
          jp: "ええ、便利なサービスが次々に登場して、利用者は増える一方ですね。",
          rubyHtml:
            "ええ、<ruby>便利<rt>べんり</rt></ruby>なサービスが<ruby>次々<rt>つぎつぎ</rt></ruby>に<ruby>登場<rt>とうじょう</rt></ruby>して、<ruby>利用者<rt>りようしゃ</rt></ruby>は<ruby>増<rt>ふ</rt></ruby>える<ruby>一方<rt>いっぽう</rt></ruby>ですね。",
          vi: "Vâng, các dịch vụ tiện lợi liên tục ra mắt nên lượng người sử dụng cứ ngày một tăng.",
        },
      },
      comparisons: [
        {
          grammar: "〜一方だ",
          meaning: "Càng ngày càng...",
          nuance: "Nhấn mạnh xu hướng diễn tiến một chiều không dừng lại.",
        },
        {
          grammar: "〜ばかりだ",
          meaning: "Chỉ toàn... / Càng lúc càng...",
          nuance: "Thường nhấn mạnh tình trạng xấu đi một cách tiêu cực.",
        },
      ],
    },
    {
      id: "grammar_012",
      number: 12,
      grammar: "〜に限り（にかぎり）",
      kana: "にかぎり",
      meaning:
        "Chỉ riêng... / Duy nhất trong... (ưu đãi hoặc ngoại lệ đặc biệt)",
      category: "limit",
      categoryLabel: "Giới hạn & Ngoại lệ",
      formality: "Trang trọng · Thông báo, Quảng cáo & Quy định",
      formation: "N + に限り（・に限って・に限らず）",
      memoryCore:
        "Đèn spotlight chiếu duy nhất vào một nhóm đối tượng hoặc thời điểm đặc biệt.",
      memoryTip:
        "Thường gặp trên biển hiệu cửa hàng: 本日に限り半額 (Duy nhất hôm nay giảm nửa giá).",
      nuance:
        "Giới hạn phạm vi áp dụng của một ưu đãi, dịch vụ hoặc ngoại lệ chỉ dành riêng cho danh từ đứng trước. Mang sắc thái thông báo chính thức, lịch sự.",
      commonMistake:
        "Phân biệt với 〜に限って (có thể mang nghĩa 'đúng vào lúc/riêng người đó lại gặp chuyện xui'). 〜に限り dùng trong thông báo trang trọng về giới hạn phạm vi.",
      anim: "Đèn sân khấu chiếu phạm vi đặc biệt",
      situation:
        "Duy nhất trong ngày hôm nay, tất cả các mặt hàng được giảm 30%.",
      example: "本日に限り、店内の全商品が30％割引になります。",
      animSpec: {
        acts: [
          {
            title: "Phạm vi thông thường",
            caption: "Ngày thường giá cả áp dụng theo quy định chung.",
          },
          {
            title: "Khoanh vùng đặc biệt",
            caption: "Đặt giới hạn duy nhất (本日に限り / 女性に限り).",
          },
          {
            title: "Áp dụng ưu đãi riêng",
            caption:
              "Chỉ đối tượng/thời điểm đó được hưởng quyền lợi đặc biệt.",
          },
        ],
      },
      examples: [
        {
          context: "Thông báo cửa hàng",
          jp: "本日に限り、店内の全商品が30％割引になります。",
          rubyHtml:
            "<ruby>本日<rt>ほんじつ</rt></ruby>に<ruby>限<rt>かぎ</rt></ruby>り、<ruby>店内<rt>てんない</rt></ruby>の<ruby>全商品<rt>ぜんしょうひん</rt></ruby>が30％<ruby>割引<rt>わりびき</rt></ruby>になります。",
          vi: "Duy nhất trong ngày hôm nay, toàn bộ sản phẩm trong cửa hàng được giảm giá 30%.",
        },
        {
          context: "Dịch vụ / Đăng ký",
          jp: "初回のご利用に限り、送料は無料とさせていただきます。",
          rubyHtml:
            "<ruby>初回<rt>しょかい</rt></ruby>のご<ruby>利用<rt>りよう</rt></ruby>に<ruby>限<rt>かぎ</rt></ruby>り、<ruby>送料<rt>そうりょう</rt></ruby>は<ruby>無料<rt>むりょう</rt></ruby>とさせていただきます。",
          vi: "Chỉ riêng lần sử dụng đầu tiên, phí vận chuyển sẽ được miễn phí.",
        },
        {
          context: "Quy định",
          jp: "学生証をお持ちの方に限り、美術館の入場料が半額になります。",
          rubyHtml:
            "<ruby>学生証<rt>がくせいしょう</rt></ruby>をお<ruby>持<rt>も</rt></ruby>ちの<ruby>方<rt>かた</rt></ruby>に<ruby>限<rt>かぎ</rt></ruby>り、<ruby>美術館<rt>びじゅつかん</rt></ruby>の<ruby>入場料<rt>にゅうじょうりょう</rt></ruby>が<ruby>半額<rt>はんがく</rt></ruby>になります。",
          vi: "Chỉ dành riêng cho những người có thẻ sinh viên, vé vào bảo tàng sẽ được giảm một nửa.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "この体験レッスンは誰でも無料で受けられますか？",
          rubyHtml:
            "この<ruby>体験<rt>たいけん</rt></ruby>レッスンは<ruby>誰<rt>だれ</rt></ruby>でも<ruby>無料<rt>むりょう</rt></ruby>で<ruby>受<rt>う</rt></ruby>けられますか？",
          vi: "Buổi học trải nghiệm này ai cũng được tham gia miễn phí ạ?",
        },
        speakerB: {
          jp: "はい、初めてお申し込みの方に限り、1回無料でご参加いただけます。",
          rubyHtml:
            "はい、<ruby>初<rt>はじ</rt></ruby>めてお<ruby>申<rt>もう</rt></ruby>し<ruby>込<rt>こ</rt></ruby>みの<ruby>方<rt>かた</rt></ruby>に<ruby>限<rt>かぎ</rt></ruby>り、1<ruby>回無料<rt>かいむりょう</rt></ruby>でご<ruby>参加<rt>さんか</rt></ruby>いただけます。",
          vi: "Vâng, chỉ dành riêng cho quý khách đăng ký lần đầu, quý khách có thể tham gia miễn phí 1 buổi.",
        },
      },
      comparisons: [
        {
          grammar: "〜に限り",
          meaning: "Chỉ riêng / Duy nhất...",
          nuance:
            "Văn phong thông báo lịch sự, khoanh vùng ưu đãi hoặc ngoại lệ.",
        },
        {
          grammar: "〜だけ",
          meaning: "Chỉ...",
          nuance: "Dùng phổ biến trong mọi ngữ cảnh giao tiếp thông thường.",
        },
      ],
    },
    {
      id: "grammar_013",
      number: 13,
      grammar: "〜てたまらない",
      kana: "てたまらない",
      meaning: "...không chịu nổi / vô cùng... (cảm xúc tự nhiên trào dâng)",
      category: "emotion",
      categoryLabel: "Cảm xúc & Đánh giá",
      formality: "Trung tính · Hội thoại & Tâm trạng cá nhân",
      formation: "Vて / Aい(くて) / Aな(で) + たまらない",
      memoryCore:
        "Cảm xúc hoặc cảm giác cơ thể dâng tràn không thể kìm nén nổi.",
      memoryTip:
        "Đi với tính từ cảm xúc/cảm giác (嬉しい, 寂しい, 痛い, 眠い) và động từ mong muốn (会いたい, 行きたい).",
      nuance:
        "Diễn tả cảm giác sinh lý hoặc cảm xúc tự nhiên của bản thân người nói mạnh đến mức không thể chịu đựng hay kìm nén được. Không dùng để ra lệnh hoặc nói trực tiếp về cảm xúc người khác nếu không có dấu hiệu suy đoán.",
      commonMistake:
        "Không dùng với tính từ khách quan không phải cảm xúc/cảm giác (ví dụ: không nói 'Căn phòng này rộng 〜てたまらない').",
      anim: "Trái tim cảm xúc trào dâng",
      situation: "Lâu rồi chưa về quê nên nhớ gia đình vô cùng.",
      example:
        "久しぶりに家族の声を聞いたら、急に国へ帰りたくてたまらなくなった。",
      animSpec: {
        acts: [
          {
            title: "Khơi gợi cảm xúc",
            caption:
              "Nghe giọng gia đình qua điện thoại sau thời gian dài xa nhà.",
          },
          {
            title: "Cảm xúc dâng trào",
            caption: "Nỗi nhớ nhà lớn dần (帰りたくてたまらない).",
          },
          {
            title: "Không thể kìm nén",
            caption: "Cảm xúc đạt đỉnh điểm khiến người nói bày tỏ thành lời.",
          },
        ],
      },
      examples: [
        {
          context: "Gia đình / Xa quê",
          jp: "久しぶりに家族の声を聞いたら、急に国へ帰りたくてたまらなくなった。",
          rubyHtml:
            "<ruby>久<rt>ひさ</rt></ruby>しぶりに<ruby>家族<rt>かぞく</rt></ruby>の<ruby>声<rt>こえ</rt></ruby>を<ruby>聞<rt>き</rt></ruby>いたら、<ruby>急<rt>きゅう</rt></ruby>に<ruby>国<rt>くに</rt></ruby>へ<ruby>帰<rt>かえ</rt></ruby>りたくてたまらなくなった。",
          vi: "Sau bao lâu mới nghe lại giọng của gia đình, tự nhiên tôi thấy nhớ nhà muốn về nước vô cùng.",
        },
        {
          context: "Học tập / Thi cử",
          jp: "試験の結果が気になってたまらず、何度もホームページを確認した。",
          rubyHtml:
            "<ruby>試験<rt>しけん</rt></ruby>の<ruby>結果<rt>けっか</rt></ruby>が<ruby>気<rt>き</rt></ruby>になってたまらず、<ruby>何度<rt>なんど</rt></ruby>もホームページを<ruby>確認<rt>かくにん</rt></ruby>した。",
          vi: "Tôi hồi hộp lo lắng về kết quả kỳ thi không chịu nổi nên đã kiểm tra trang web không biết bao nhiêu lần.",
        },
        {
          context: "Cảm giác cơ thể",
          jp: "昨日から歯が痛くてたまらないので、これから歯医者に行ってきます。",
          rubyHtml:
            "<ruby>昨日<rt>きのう</rt></ruby>から<ruby>歯<rt>は</rt></ruby>が<ruby>痛<rt>いた</rt></ruby>くてたまらないので、これから<ruby>歯医者<rt>はいしゃ</rt></ruby>に<ruby>行<rt>い</rt></ruby>ってきます。",
          vi: "Từ hôm qua răng đau không chịu nổi nên bây giờ tôi phải đi nha sĩ đây.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "来月から念願の東京勤務が決まったんだって？おめでとう！",
          rubyHtml:
            "<ruby>来月<rt>らいげつ</rt></ruby>から<ruby>念願<rt>ねんがん</rt></ruby>の<ruby>東京勤務<rt>とうきょうきんむ</rt></ruby>が<ruby>決<rt>き</rt></ruby>まったんだって？おめでとう！",
          vi: "Nghe nói từ tháng sau bạn được chuyển công tác lên Tokyo đúng như nguyện vọng rồi à? Chúc mừng nhé!",
        },
        speakerB: {
          jp: "ありがとう！新しい生活が始まると思うと、今から楽しみでたまらないよ。",
          rubyHtml:
            "ありがとう！<ruby>新<rt>あたら</rt></ruby>しい<ruby>生活<rt>せいかつ</rt></ruby>が<ruby>始<rt>はじ</rt></ruby>まると<ruby>思<rt>おも</rt></ruby>うと、<ruby>今<rt>いま</rt></ruby>から<ruby>楽<rt>たの</rt></ruby>しみでたまらないよ。",
          vi: "Cảm ơn bạn! Nghĩ đến việc sắp bắt đầu cuộc sống mới là từ bây giờ mình đã thấy háo hức không chịu nổi rồi.",
        },
      },
      comparisons: [
        {
          grammar: "〜てたまらない",
          meaning: "...không chịu nổi / vô cùng...",
          nuance: "Cảm xúc, cảm giác tự nhiên bộc phát mạnh mẽ của người nói.",
        },
        {
          grammar: "〜てならない",
          meaning: "Vô cùng... / Hết sức...",
          nuance:
            "Trang trọng hơn, thường dùng cho cảm xúc tự nhiên sâu lắng (残念でならない).",
        },
      ],
    },
    {
      id: "grammar_014",
      number: 14,
      grammar: "〜に違いない（にちがいない）",
      kana: "にちがいない",
      meaning: "Chắc chắn là... / Nhất định là...",
      category: "probability",
      categoryLabel: "Khả năng & Phỏng đoán",
      formality: "Trung tính · Hội thoại & Văn viết",
      formation: "V (thể thông thường) / Aい / Aな / N + に違いない",
      memoryCore:
        "Phỏng đoán có căn cứ vững chắc khiến người nói tin chắc 99%.",
      memoryTip:
        "Aな và N kết hợp trực tiếp với に違いない (không thêm な hay の).",
      nuance:
        "Bày tỏ sự phán đoán mang tính khẳng định cao của người nói dựa trên quan sát, kinh nghiệm hoặc bằng chứng cụ thể.",
      commonMistake:
        "Không thêm だ trước に違いない đối với tính từ đuôi な và danh từ (nói 犯人だに違いない là sai — phải là 犯人に違いない).",
      anim: "Quả cầu phán đoán chắc chắn",
      situation:
        "Đèn trong phòng sáng trưng nên chắc chắn anh ấy đã về nhà rồi.",
      example: "部屋の電気がついているから、彼はもう帰宅しているに違いない。",
      animSpec: {
        acts: [
          {
            title: "Thu thập dấu hiệu",
            caption: "Nhìn thấy ánh đèn trong phòng đang bật sáng.",
          },
          {
            title: "Suy luận chắc chắn",
            caption: "Kết nối bằng chứng với phán đoán (～に違いない).",
          },
          {
            title: "Kết luận tin chắc",
            caption: "Khẳng định chắc chắn anh ấy đã về nhà.",
          },
        ],
      },
      examples: [
        {
          context: "Quan sát đời sống",
          jp: "部屋の電気がついているから、彼はもう帰宅しているに違いない。",
          rubyHtml:
            "<ruby>部屋<rt>へや</rt></ruby>の<ruby>電気<rt>でんき</rt></ruby>がついているから、<ruby>彼<rt>かれ</rt></ruby>はもう<ruby>帰宅<rt>きたく</rt></ruby>しているに<ruby>違<rt>ちが</rt></ruby>いない。",
          vi: "Vì đèn trong phòng đang bật sáng nên chắc chắn anh ấy đã về nhà rồi.",
        },
        {
          context: "Công sở",
          jp: "あれだけ努力した彼女なら、今回のプロジェクトも成功させるに違いない。",
          rubyHtml:
            "あれだけ<ruby>努力<rt>どりょく</rt></ruby>した<ruby>彼女<rt>かのじょ</rt></ruby>なら、<ruby>今回<rt>こんかい</rt></ruby>のプロジェクトも<ruby>成功<rt>せいこう</rt></ruby>させるに<ruby>違<rt>ちが</rt></ruby>いない。",
          vi: "Với người nỗ lực như cô ấy thì nhất định dự án lần này cũng sẽ thành công.",
        },
        {
          context: "Suy luận",
          jp: "鍵がかかっているところを見ると、みんなもう帰ったに違いない。",
          rubyHtml:
            "<ruby>鍵<rt>かぎ</rt></ruby>がかかっているところを<ruby>見<rt>み</rt></ruby>ると、みんなもう<ruby>帰<rt>かえ</rt></ruby>ったに<ruby>違<rt>ちが</rt></ruby>いない。",
          vi: "Nhìn cửa đã khóa thế này thì chắc chắn mọi người đã về hết rồi.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "田中さん、まだ会議室に来ませんね。",
          rubyHtml:
            "<ruby>田中<rt>たなか</rt></ruby>さん、まだ<ruby>会議室<rt>かいぎしつ</rt></ruby>に<ruby>来<rt>き</rt></ruby>ませんね。",
          vi: "Anh Tanaka vẫn chưa tới phòng họp nhỉ.",
        },
        speakerB: {
          jp: "さっき駅で人身事故があったそうだから、電車が遅れているに違いないよ。",
          rubyHtml:
            "さっき<ruby>駅<rt>えき</rt></ruby>で<ruby>人身事故<rt>じんしんじこ</rt></ruby>があったそうだから、<ruby>電車<rt>でんしゃ</rt></ruby>が<ruby>遅<rt>おく</rt></ruby>れているに<ruby>違<rt>ちが</rt></ruby>いないよ。",
          vi: "Nghe nói lúc nãy ở ga có sự cố nên chắc chắn tàu đang bị trễ rồi.",
        },
      },
      comparisons: [
        {
          grammar: "〜に違いない",
          meaning: "Chắc chắn là...",
          nuance: "Phán đoán chủ quan nhưng độ tin cậy rất cao của người nói.",
        },
        {
          grammar: "〜に相違ない",
          meaning: "Không sai vào đâu được / Chắc chắn là...",
          nuance:
            "Văn phong trang trọng, cứng rắn hơn (thường dùng trong văn viết, điều tra).",
        },
      ],
    },
    {
      id: "grammar_015",
      number: 15,
      grammar: "〜のみならず",
      kana: "のみならず",
      meaning: "Không chỉ... mà còn... (mở rộng phạm vi sang yếu tố lớn hơn)",
      category: "addition",
      categoryLabel: "Bổ sung & Liệt kê",
      formality: "Trang trọng · Văn viết, Tin tức & Thuyết trình",
      formation:
        "V (thể thông thường) / Aい / Aな + (である) / N + (である) + のみならず",
      memoryCore:
        "Không dừng lại ở vòng tròn nhỏ A mà mở rộng sang cả vòng tròn lớn B.",
      memoryTip:
        "Trang trọng hơn 〜だけでなく; vế sau thường đi kèm 〜も hoặc 〜までも.",
      nuance:
        "Nhấn mạnh rằng sự việc không chỉ giới hạn ở phạm vi A mà còn lan rộng sang cả phạm vi B. Thường dùng trong bài báo, phát biểu trang trọng.",
      commonMistake:
        "Ít dùng trong hội thoại thân mật hằng ngày (hội thoại thường dùng 〜だけでなく).",
      anim: "Mở rộng vòng tròn phạm vi",
      situation:
        "Bộ phim này không chỉ nổi tiếng trong nước mà còn được yêu thích ở nước ngoài.",
      example: "この映画は日本国内のみならず、海外でも高く評価されている。",
      animSpec: {
        acts: [
          {
            title: "Phạm vi ban đầu A",
            caption: "Được đánh giá cao ở trong nước (日本国内).",
          },
          {
            title: "Mở rộng (～のみならず)",
            caption: "Không chỉ dừng lại ở phạm vi A.",
          },
          {
            title: "Lan rộng sang B",
            caption: "Còn vươn ra cả thị trường quốc tế (海外でも).",
          },
        ],
      },
      examples: [
        {
          context: "Tin tức / Văn hóa",
          jp: "この映画は日本国内のみならず、海外でも高く評価されている。",
          rubyHtml:
            "この<ruby>映画<rt>えいが</rt></ruby>は<ruby>日本国内<rt>にほんこくない</rt></ruby>のみならず、<ruby>海外<rt>かいがい</rt></ruby>でも<ruby>高<rt>たか</rt></ruby>く<ruby>評価<rt>ひょうか</rt></ruby>されている。",
          vi: "Bộ phim này không chỉ ở trong nước Nhật mà còn được đánh giá cao ở cả nước ngoài.",
        },
        {
          context: "Môi trường",
          jp: "異常気象は農業のみならず、私たちの日常生活にも大きな影響を与えている。",
          rubyHtml:
            "<ruby>異常気象<rt>いじょうきしょう</rt></ruby>は<ruby>農業<rt>のうぎょう</rt></ruby>のみならず、<ruby>私<rt>わたし</rt></ruby>たちの<ruby>日常生活<rt>にちじょうせいかつ</rt></ruby>にも<ruby>大<rt>おお</rt></ruby>きな<ruby>影響<rt>えいきょう</rt></ruby>を<ruby>与<rt>あた</rt></ruby>えている。",
          vi: "Thời tiết cực đoan không chỉ tác động đến nông nghiệp mà còn ảnh hưởng lớn đến đời sống hằng ngày của chúng ta.",
        },
        {
          context: "Giáo dục",
          jp: "彼女は英語のみならず、フランス語と中国語も流暢に話せる。",
          rubyHtml:
            "<ruby>彼女<rt>かのじょ</rt></ruby>は<ruby>英語<rt>えいご</rt></ruby>のみならず、フランス<ruby>語<rt>ご</rt></ruby>と<ruby>中国語<rt>ちゅうごくご</rt></ruby>も<ruby>流暢<rt>りゅうちょう</rt></ruby>に<ruby>話<rt>はな</rt></ruby>せる。",
          vi: "Cô ấy không chỉ nói trôi chảy tiếng Anh mà còn cả tiếng Pháp và tiếng Trung.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "新しい環境キャンペーンには、学生も参加できますか？",
          rubyHtml:
            "<ruby>新<rt>あたら</rt></ruby>しい<ruby>環境<rt>かんきょう</rt></ruby>キャンペーンには、<ruby>学生<rt>がくせい</rt></ruby>も<ruby>参加<rt>さんか</rt></ruby>できますか？",
          vi: "Chiến dịch môi trường mới này sinh viên cũng tham gia được chứ ạ?",
        },
        speakerB: {
          jp: "はい、社会人の方のみならず、学生や地域の皆様にも広くご参加いただけます。",
          rubyHtml:
            "はい、<ruby>社会人<rt>しゃかいじん</rt></ruby>の<ruby>方<rt>かた</rt></ruby>のみならず、<ruby>学生<rt>がくせい</rt></ruby>や<ruby>地域<rt>ちいき</rt></ruby>の<ruby>皆様<rt>みなさま</rt></ruby>にも<ruby>広<rt>ひろ</rt></ruby>くご<ruby>参加<rt>さんか</rt></ruby>いただけます。",
          vi: "Vâng, không chỉ người đi làm mà cả học sinh, sinh viên và người dân địa phương đều có thể tham gia rộng rãi.",
        },
      },
      comparisons: [
        {
          grammar: "〜のみならず",
          meaning: "Không chỉ... mà còn...",
          nuance: "Trang trọng, dùng nhiều trong văn viết và phát biểu.",
        },
        {
          grammar: "〜だけでなく",
          meaning: "Không chỉ... mà còn...",
          nuance: "Thông dụng trong cả văn nói và văn viết.",
        },
      ],
    },
    {
      id: "grammar_016",
      number: 16,
      grammar: "〜のもとで／〜のもとに",
      kana: "のもとで／のもとに",
      meaning: "Dưới sự (hướng dẫn, ảnh hưởng, điều kiện)...",
      category: "basis",
      categoryLabel: "Căn cứ & Bối cảnh",
      formality: "Trang trọng · Văn viết & Học thuật",
      formation: "N + のもとで / のもとに",
      memoryCore:
        "Đứng dưới một mái vòm ảnh hưởng hoặc sự chỉ đạo của người/điều kiện A.",
      memoryTip:
        "Thường đi với người thầy/huấn luyện viên (厳格な監督のもとで) hoặc điều kiện (平等な条件のもとに).",
      nuance:
        "Diễn tả trạng thái hoặc hành động diễn ra dưới sự chỉ đạo, bảo trợ, ảnh hưởng của một người, hoặc trong một hoàn cảnh, điều kiện nhất định.",
      commonMistake:
        "Chỉ kết hợp với danh từ thông qua trợ từ の (N + のもとで). Không kết hợp trực tiếp với động từ.",
      anim: "Mái vòm chỉ đạo & bối cảnh",
      situation:
        "Dưới sự hướng dẫn tận tình của giáo sư, tôi đã hoàn thành luận văn.",
      example: "経験豊富な教授の指導のもとで、卒業論文を書き上げた。",
      animSpec: {
        acts: [
          {
            title: "Người dẫn dắt / Điều kiện",
            caption: "Sự hướng dẫn của giáo sư giàu kinh nghiệm (教授の指導).",
          },
          {
            title: "Môi trường bao trùm",
            caption: "Học tập và nghiên cứu dưới sự dìu dắt đó (～のもとで).",
          },
          {
            title: "Thành quả đạt được",
            caption: "Hoàn thành xuất sắc luận văn tốt nghiệp.",
          },
        ],
      },
      examples: [
        {
          context: "Học thuật",
          jp: "経験豊富な教授の指導のもとで、卒業論文を書き上げた。",
          rubyHtml:
            "<ruby>経験豊富<rt>けいけんほうふ</rt></ruby>な<ruby>教授<rt>きょうじゅ</rt></ruby>の<ruby>指導<rt>しどう</rt></ruby>のもとで、<ruby>卒業論文<rt>そつぎょうろんぶん</rt></ruby>を<ruby>書<rt>か</rt></ruby>き<ruby>上<rt>あ</rt></ruby>げた。",
          vi: "Dưới sự hướng dẫn của vị giáo sư giàu kinh nghiệm, tôi đã hoàn thành luận văn tốt nghiệp.",
        },
        {
          context: "Thể thao",
          jp: "厳しい監督のもとで練習を積んだチームが、ついに全国優勝を果たした。",
          rubyHtml:
            "<ruby>厳<rt>きび</rt></ruby>しい<ruby>監督<rt>かんとく</rt></ruby>のもとで<ruby>練習<rt>れんしゅう</rt></ruby>を<ruby>積<rt>つ</rt></ruby>んだチームが、ついに<ruby>全国優勝<rt>ぜんこくゆうしょう</rt></ruby>を<ruby>果<rt>は</rt></ruby>たした。",
          vi: "Đội tuyển rèn luyện dưới sự dẫn dắt của huấn luyện viên nghiêm khắc cuối cùng đã giành chức vô địch toàn quốc.",
        },
        {
          context: "Pháp luật / Xã hội",
          jp: "すべての国民は法のもとに平等であるべきだ。",
          rubyHtml:
            "すべての<ruby>国民<rt>こくみん</rt></ruby>は<ruby>法<rt>ほう</rt></ruby>のもとに<ruby>平等<rt>びょうどう</rt></ruby>であるべきだ。",
          vi: "Mọi công dân đều phải bình đẳng trước pháp luật.",
        },
      ],
      dialogue: {
        speakerA: {
          jp: "料理の腕がすごく上がりましたね！どこで習ったんですか？",
          rubyHtml:
            "<ruby>料理<rt>りょうり</rt></ruby>の<ruby>腕<rt>うで</rt></ruby>がすごく<ruby>上<rt>あ</rt></ruby>がりましたね！どこで<ruby>習<rt>なら</rt></ruby>ったんですか？",
          vi: "Tay nghề nấu ăn của bạn tiến bộ vượt bậc đấy! Bạn học ở đâu vậy?",
        },
        speakerB: {
          jp: "有名なシェフのもとで2年間修業させてもらったんです。",
          rubyHtml:
            "<ruby>有名<rt>ゆうめい</rt></ruby>なシェフのもとで2<ruby>年間修業<rt>ねんかんしゅぎょう</rt></ruby>させてもらったんです。",
          vi: "Mình đã được theo học việc 2 năm dưới sự chỉ dạy của một đầu bếp nổi tiếng.",
        },
      },
      comparisons: [
        {
          grammar: "〜のもとで",
          meaning: "Dưới sự hướng dẫn / ảnh hưởng của...",
          nuance:
            "Nhấn mạnh môi trường, sự chỉ đạo của người dẫn dắt hoặc hoàn cảnh.",
        },
        {
          grammar: "〜によって",
          meaning: "Nhờ vào / Bởi...",
          nuance: "Nhấn mạnh phương tiện, nguyên nhân hoặc tác nhân trực tiếp.",
        },
      ],
    },
  ];

  window.N2Data = {
    categories,
    items,
    registerBatch(newItems) {
      if (!Array.isArray(newItems)) return;
      const seen = new Set(items.map((x) => x.id));
      newItems.forEach((entry) => {
        if (entry && entry.id && !seen.has(entry.id)) {
          items.push(entry);
          seen.add(entry.id);
        }
      });
    },
  };
})();
