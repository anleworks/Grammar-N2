(function () {
  "use strict";

  if (
    !window.N2Data ||
    typeof window.N2Data.hydrate !== "function" ||
    typeof window.N2Data.registerBatch !== "function"
  ) {
    console.error("[N2Data] Cần nạp js/data-139.js trước js/data-batch-4.js");
    return;
  }

  const batch4Raw = [
    {
      n: 93,
      g: "〜に反して（にはんして）",
      k: "にはんして",
      m: "Trái ngược với (dự đoán, kỳ vọng, quy định, ý muốn)...",
      category: "contrast",
      f: "Trang trọng · Văn viết & Phân tích",
      fm: "N + に反して（・に反し・に反する＋N）",
      mc: "Kết quả thực tế đi ngược hoàn toàn với dự đoán hoặc mong đợi ban đầu.",
      mt: "Hay gặp: 予想に反して (trái với dự đoán), 期待に反して (trái với kỳ vọng).",
      nu: "Diễn tả một sự việc diễn ra trái ngược với dự báo, mong mỏi của mọi người hoặc vi phạm quy định, đạo đức.",
      cm: "Bổ nghĩa danh từ phía sau dùng 〜に反する (ví dụ: 規則に反する行為).",
      spec: {
        labelA: "Dự đoán A",
        sideA: "Tưởng sẽ thất bại",
        labelB: "Thực tế B",
        sideB: "Thành công rực rỡ!",
        acts: [
          {
            title: "Kỳ vọng / Dự đoán A",
            caption: "Ban đầu mọi người dự đoán đội sẽ thua (予想).",
          },
          {
            title: "Đảo chiều (～に反して)",
            caption: "Thực tế diễn ra trái ngược.",
          },
          {
            title: "Kết quả bất ngờ B",
            caption: "Đội đã giành chiến thắng thuyết phục.",
          },
        ],
      },
      examples: [
        {
          c: "Thể thao",
          j: "試合前[しあいまえ]の予想[よそう]に反[はん]して、新人[しんじん]チームが優勝[ゆうしょう]を果[は]たした。",
          v: "Trái với dự đoán trước trận đấu, đội tân binh đã xuất sắc giành chức vô địch.",
        },
        {
          c: "Gia đình",
          j: "親[おや]の期待[きたい]に反[はん]して、彼[かれ]は大学[だいがく]を辞[や]めて音楽家[おんがくか]の道[みち]を選[えら]んだ。",
          v: "Trái với kỳ vọng của cha mẹ, anh ấy đã bỏ đại học để chọn con đường làm nhạc sĩ.",
        },
        {
          c: "Quy định",
          j: "ルールに反[はん]する行為[こうい]があった場合[ばあい]は、直[ただ]ちに失格[しっかく]となります。",
          v: "Trường hợp có hành vi trái với quy tắc sẽ bị loại ngay lập tức.",
        },
      ],
      dialogue: {
        a: {
          j: "今日[きょう]は一日中雨[いちにちじゅうあめ]の予報[よほう]でしたよね。",
          v: "Hôm nay dự báo thời tiết bảo mưa cả ngày đúng không nhỉ.",
        },
        b: {
          j: "ええ、天気予報[てんきよほう]に反[はん]して、午後[ごご]からはすっかり晴[は]れましたね。",
          v: "Ừ, trái với dự báo thời tiết, từ chiều trời lại nắng đẹp hẳn lên.",
        },
      },
      comp: [
        [
          "〜に反して",
          "Trái ngược với (dự đoán/quy định)",
          "Nhấn mạnh kết quả ngược với mong đợi hoặc vi phạm quy tắc.",
        ],
        [
          "〜に対して",
          "Trái ngược với / Đối với",
          "So sánh 2 đối tượng đối lập hoặc chỉ thái độ hướng tới ai.",
        ],
      ],
    },
    {
      n: 94,
      g: "〜に代わって（にかわって）",
      k: "にかわって",
      m: "Thay mặt cho / Thay thế cho (người hoặc phương tiện khác)...",
      category: "basis",
      fm: "N + に代わって（・に代わり）",
      mc: "Người/vật B đứng vào vị trí của người/vật A để thực hiện vai trò đó.",
      mt: "Hay gặp: 社長に代わってご挨拶します (Tôi xin thay mặt giám đốc phát biểu chào mừng).",
      nu: "1) Đảm nhận vai trò, nhiệm vụ thay cho một người khác. 2) Công nghệ/phương tiện mới thay thế cho cái cũ.",
      cm: "Khi dùng chữ Hán: thay người dùng 代わる, thay đổi trạng thái dùng 変わる.",
      spec: {
        actor: "Người đại diện",
        effectShort: "Đảm nhận vai trò thay cho A",
        acts: [
          {
            title: "Người vốn đảm nhận A",
            caption: "Trưởng phòng bận đi công tác (部長).",
          },
          {
            title: "Chuyển giao vai trò",
            caption: "Thay mặt cho người đó (～に代わって).",
          },
          {
            title: "Thực hiện thay B",
            caption: "Phó phòng chủ trì cuộc họp thay.",
          },
        ],
      },
      examples: [
        {
          c: "Công sở",
          j: "出張中[しゅっちょうちゅう]の部長[ぶちょう]に代[か]わって、私[わたし]が本日の会議[かいぎ]の進行[しんこう]を務[つと]めます。",
          v: "Thay mặt trưởng phòng đang đi công tác, hôm nay tôi sẽ đảm nhận việc điều hành cuộc họp.",
        },
        {
          c: "Công nghệ",
          j: "最近[さいきん]は現金[げんきん]に代[か]わって、スマートフォンで支払[しはら]う人[ひと]が増[ふ]えている。",
          v: "Dạo gần đây, thay thế cho tiền mặt, số người thanh toán bằng điện thoại thông minh đang tăng lên.",
        },
        {
          c: "Gia đình",
          j: "入院中[にゅういんちゅう]の母[はは]に代[か]わり、姉[あね]が毎日家族[まいにちかぞく]の食事[しょくじ]を作[つく]っている。",
          v: "Thay cho mẹ đang nằm viện, chị gái tôi ngày nào cũng nấu bữa ăn cho cả nhà.",
        },
      ],
      dialogue: {
        a: {
          j: "明日の式典[しきてん]には社長[しゃちょう]も出席[しゅっせき]されますか？",
          v: "Buổi lễ ngày mai giám đốc cũng tham dự chứ ạ?",
        },
        b: {
          j: "いえ、急用[きゅうよう]が入ったため、社長[しゃちょう]に代[か]わって副社長[ふくしゃちょう]が出席[しゅっせき]いたします。",
          v: "Không, vì có việc đột xuất nên phó giám đốc sẽ tham dự thay mặt cho giám đốc.",
        },
      },
      comp: [
        [
          "〜に代わって",
          "Thay mặt cho / Thay thế cho",
          "Đảm nhận vai trò thay người khác hoặc công cụ mới thay cái cũ.",
        ],
        [
          "〜の代わりに",
          "Thay cho / Bù lại thì...",
          "Dùng được cả nghĩa trao đổi hoặc bù đắp (làm giúp A để đổi lấy B).",
        ],
      ],
    },
    {
      n: 95,
      g: "〜を通じて／〜を通して（をつうじて）",
      k: "をつうじて／をとおして",
      m: "Thông qua (phương tiện, người trung gian) / Suốt khoảng thời gian...",
      category: "basis",
      fm: "N + を通じて / を通して",
      mc: "1) Cầu nối trung gian A giúp kết nối tới B. 2) Trải dài xuyên suốt cả năm/mùa.",
      mt: "Khi chỉ suốt khoảng thời gian (一年を通じて — suốt cả năm) thì 〜を通じて tự nhiên hơn.",
      nu: "1) Nhờ thông qua một phương tiện, người giới thiệu hoặc trải nghiệm để đạt được kết quả. 2) Liên tục trong suốt một giai đoạn thời gian.",
      cm: "Khi đi qua không gian vật lý (như nhìn qua cửa sổ) chỉ dùng 〜を通して.",
      spec: {
        actor: "Người kết nối",
        effectShort: "Thông qua cầu nối A / Suốt kỳ A",
        acts: [
          {
            title: "Cầu nối trung gian A",
            caption: "Hoạt động tình nguyện hoặc bạn bè giới thiệu.",
          },
          {
            title: "Truyền tải & Kết nối",
            caption: "Thông qua cầu nối đó (～を通じて).",
          },
          {
            title: "Kết quả đạt được B",
            caption: "Kết bạn với nhiều người từ khắp thế giới.",
          },
        ],
      },
      examples: [
        {
          c: "Giao tiếp",
          j: "共通[きょうつう]の友人[ゆうじん]を通[つう]じて、彼[かれ]と知[し]り合[あ]うことができた。",
          v: "Thông qua một người bạn chung, tôi đã có cơ hội quen biết với anh ấy.",
        },
        {
          c: "Du lịch",
          j: "この島[しま]は一年[いちねん]を通[つう]じて気候[きこう]が温暖[おんだん]で、いつ訪[おとず]れても過[す]ごしやすい。",
          v: "Hòn đảo này khí hậu ôn hòa suốt cả năm, đến thăm vào lúc nào cũng dễ chịu.",
        },
        {
          c: "Kinh doanh",
          j: "インターンシップを通[とお]して、実際[じっさい]の職場[しょくば]の雰囲気[ふんいき]を知[し]ることができた。",
          v: "Thông qua kỳ thực tập, tôi đã hiểu được bầu không khí làm việc thực tế.",
        },
      ],
      dialogue: {
        a: {
          j: "ボランティア活動[かつどう]に参加[さんか]してみてどうでしたか？",
          v: "Bạn tham gia hoạt động tình nguyện thấy thế nào?",
        },
        b: {
          j: "活動[かつどう]を通[つう]じて、普段[ふだん]出会[であ]えない多[おお]くの人[ひと]たちと交流[こうりゅう]できて良[よ]かったです。",
          v: "Thông qua hoạt động đó mình được giao lưu với nhiều người mà bình thường khó gặp nên rất vui.",
        },
      },
      comp: [
        [
          "〜を通じて／〜を通して",
          "Thông qua... / Suốt...",
          "Chỉ cầu nối trung gian hoặc xuyên suốt thời gian.",
        ],
        [
          "〜によって",
          "Bằng cách / Nhờ vào...",
          "Nhấn mạnh phương pháp, công cụ hoặc nguyên nhân trực tiếp.",
        ],
      ],
    },
    {
      n: 96,
      g: "〜をきっかけに（して）",
      k: "をきっかけに",
      m: "Nhân cơ hội / Nhờ dịp... (mà bắt đầu một hành động hoặc thay đổi)",
      category: "time",
      fm: "N + をきっかけに（して） / をきっかけとして",
      mc: "Một sự kiện nhỏ ban đầu trở thành ngòi nổ khơi mào cho sở thích hoặc thói quen mới.",
      mt: "Dùng rộng rãi trong cả hội thoại hằng ngày lẫn văn viết.",
      nu: "Diễn tả một sự việc hoặc trải nghiệm cụ thể đóng vai trò là động lực khơi nguồn cho một sự thay đổi.",
      cm: "Nếu đứng trước là mệnh đề động từ thì danh từ hóa bằng の (ví dụ: アニメを見たのをきっかけに).",
      spec: {
        causeShort: "Sự kiện khơi mào A",
        effectShort: "Bắt đầu thói quen mới B",
        acts: [
          {
            title: "Sự kiện khơi nguồn A",
            caption: "Xem một bộ phim Nhật Bản ấn tượng.",
          },
          {
            title: "Tạo động lực",
            caption: "Nhân cơ hội đó (～をきっかけに).",
          },
          {
            title: "Bắt đầu hành trình B",
            caption: "Bắt đầu tự học tiếng Nhật mỗi ngày.",
          },
        ],
      },
      examples: [
        {
          c: "Học tập",
          j: "日本[にほん]のアニメを見[み]たのをきっかけに、日本語[にほんご]の勉強[べんきょう]を始[はじ]めた。",
          v: "Nhân dịp xem hoạt hình Nhật Bản, tôi đã bắt đầu học tiếng Nhật.",
        },
        {
          c: "Sức khỏe",
          j: "健康診断[けんこうしんだん]の結果[けっか]をきっかけに、毎日[まいにち]ウォーキングをするようになった。",
          v: "Từ kết quả khám sức khỏe định kỳ, tôi bắt đầu đi bộ mỗi ngày.",
        },
        {
          c: "Giao tiếp",
          j: "大学[だいがく]のサークル活動をきっかけとして、一生[いっしょう]の友人[ゆうじん]に出会[であ]えた。",
          v: "Nhờ dịp tham gia câu lạc bộ đại học, tôi đã gặp được những người bạn tri kỷ suốt đời.",
        },
      ],
      dialogue: {
        a: {
          j: "料理[りょうり]がとてもお上手[じょうず]ですが、いつから作[つく]っているんですか？",
          v: "Bạn nấu ăn khéo quá, bạn bắt đầu nấu từ khi nào thế?",
        },
        b: {
          j: "海外留学[かいがいりゅうがく]で日本食[にほんしょく]が恋[こい]しくなったのをきっかけに、自分[じぶん]で作[つく]るようになりました。",
          v: "Nhân dịp đi du học thấy nhớ món ăn Nhật nên mình bắt đầu tự nấu đấy.",
        },
      },
      comp: [
        [
          "〜をきっかけに",
          "Nhân cơ hội / Nhờ dịp...",
          "Thông dụng nhất, dùng cho mọi động lực khơi mào.",
        ],
        [
          "〜を契機に",
          "Lấy... làm bước ngoặt",
          "Trang trọng hơn, nhấn mạnh bước ngoặt lớn.",
        ],
      ],
    },
    {
      n: 97,
      g: "〜を皮切りに（して）（をかわきりに）",
      k: "をかわきりに（して）",
      m: "Mở đầu bằng... rồi sau đó liên tiếp (lan rộng ra khắp nơi)",
      category: "time",
      f: "Trang trọng · Tin tức, Sự kiện & Kinh doanh",
      fm: "N + を皮切りに（して） / を皮切りとして",
      mc: "Phát súng mở màn tại điểm A, kéo theo chuỗi sự kiện liên tiếp ở B, C, D...",
      mt: "Hay gặp trong tin tức lưu diễn hoặc mở rộng chuỗi cửa hàng: 東京公演を皮切りに (mở đầu bằng buổi diễn ở Tokyo).",
      nu: "Diễn tả một sự kiện đầu tiên đóng vai trò mở màn, từ đó kéo theo hàng loạt sự việc tương tự diễn ra liên tiếp.",
      cm: "Vế sau luôn là chuỗi sự việc mở rộng liên tiếp chứ không phải một hành động đơn lẻ.",
      spec: {
        causeShort: "Điểm mở màn A (Tokyo)",
        effectShort: "Lan rộng liên tiếp toàn quốc",
        acts: [
          {
            title: "Phát súng mở màn A",
            caption: "Khai mạc buổi diễn đầu tiên tại Tokyo.",
          },
          {
            title: "Hiệu ứng lan tỏa",
            caption: "Mở đầu bằng A rồi tiếp nối (～を皮切りに).",
          },
          {
            title: "Chuỗi sự kiện liên tiếp",
            caption: "Lưu diễn khắp 10 thành phố trên toàn quốc.",
          },
        ],
      },
      examples: [
        {
          c: "Sự kiện",
          j: "人気[にんき]バンドの全国[ぜんこく]ツアーは、来月[らいげつ]の東京公演[とうきょうこうえん]を皮切[かわき]りにスタートする。",
          v: "Chuyến lưu diễn toàn quốc của ban nhạc nổi tiếng sẽ khởi động mở đầu bằng buổi diễn tại Tokyo tháng tới.",
        },
        {
          c: "Kinh doanh",
          j: "大阪[おおさか]での1号店[ごうてん]のオープンを皮切[かわき]りとして、全国[ぜんこく]にチェーン店[てん]を展開[てんかい]した。",
          v: "Mở đầu bằng việc khai trương cửa hàng số 1 tại Osaka, chuỗi cửa hàng đã mở rộng ra toàn quốc.",
        },
        {
          c: "Văn hóa",
          j: "この作品[さくひん]のヒットを皮切[かわき]りに、同じジャンル[じゃんる]の映画[えいが]が次々[つぎつぎ]と制作[せいさく]された。",
          v: "Mở đầu bằng thành công của tác phẩm này, hàng loạt bộ phim cùng thể loại đã liên tiếp được sản xuất.",
        },
      ],
      dialogue: {
        a: {
          j: "新[あたら]しいカフェブランド、すごく勢[いきお]いがありますね。",
          v: "Thương hiệu cà phê mới đang phát triển mạnh mẽ thật đấy nhỉ.",
        },
        b: {
          j: "ええ、昨年[さくねん]の渋谷店[しぶやてん]を皮切[かわき]りに、すでに都内[とない]で10店舗[てんぽ]もオープンしているそうです。",
          v: "Vâng, mở đầu bằng cửa hàng Shibuya năm ngoái, nghe nói họ đã mở tới 10 chi nhánh trong nội đô rồi.",
        },
      },
      comp: [
        [
          "〜を皮切りに",
          "Mở đầu bằng... rồi liên tiếp...",
          "Nhấn mạnh điểm khởi đầu kéo theo chuỗi sự kiện nối tiếp.",
        ],
        [
          "〜をはじめ",
          "Tiêu biểu là...",
          "Nêu ví dụ đại diện nhất cho một nhóm.",
        ],
      ],
    },
    {
      n: 98,
      g: "〜に先駆け（て）（にさきがけて）",
      k: "にさきがけて",
      m: "Đi đầu / Tiên phong trước (các đối thủ hoặc thời đại)...",
      category: "time",
      f: "Trang trọng · Tin tức, Công nghệ & Kinh doanh",
      fm: "N + に先駆け（て） / に先駆ける＋N",
      mc: "Bứt phá chạy lên dẫn đầu trước tất cả những người khác.",
      mt: "先駆け (người tiên phong) -> 他社に先駆けて (tiên phong trước các công ty khác).",
      nu: "Diễn tả việc thực hiện một điều gì đó sớm hơn, đi trước tất cả đối thủ hoặc trước thời điểm chung.",
      cm: "Khác với 〜に先立って (chuẩn bị trước một sự kiện); 〜に先駆けて nhấn mạnh tính tiên phong dẫn đầu.",
      spec: {
        causeShort: "Dẫn đầu trước đối thủ A",
        effectShort: "Tiên phong ra mắt công nghệ B",
        acts: [
          {
            title: "Cuộc đua thị trường",
            caption: "Các công ty cùng nghiên cứu công nghệ mới.",
          },
          {
            title: "Bứt phá dẫn đầu",
            caption: "Đi trước tất cả (～に先駆けて).",
          },
          {
            title: "Vị thế tiên phong",
            caption: "Trở thành đơn vị đầu tiên thương mại hóa.",
          },
        ],
      },
      examples: [
        {
          c: "Kinh doanh",
          j: "わが社[しゃ]は他社[たしゃ]に先駆[さきが]けて、環境[かんきょう]に優[やさ]しい新素材[しんそざい]の開発[かいはつ]に成功[せいこう]した。",
          v: "Công ty chúng tôi đã tiên phong đi trước các đối thủ phát triển thành công vật liệu mới thân thiện môi trường.",
        },
        {
          c: "Sự kiện",
          j: "全国公開[ぜんこくこうかい]に先駆[さきが]けて、今週末[こんしゅうまつ]に特別試写会[とくべつししゃかい]が開催[かいさい]される。",
          v: "Đi trước đợt công chiếu toàn quốc, buổi chiếu thử đặc biệt sẽ được tổ chức vào cuối tuần này.",
        },
        {
          c: "Công nghệ",
          j: "その研究所[けんきゅうじょ]は世界[せかい]に先駆[さきが]ける画期的[かっきてき]な医療技術[いりょうぎじゅつ]を発表[はっぴょう]した。",
          v: "Viện nghiên cứu đó đã công bố công nghệ y tế mang tính đột phá dẫn đầu thế giới.",
        },
      ],
      dialogue: {
        a: {
          j: "あのメーカーの新型[しんがた]スマートフォン、もう予約[よやく]が始[はじ]まったんですか？",
          v: "Điện thoại thông minh mẫu mới của hãng đó đã bắt đầu cho đặt trước rồi à?",
        },
        b: {
          j: "はい、一般発売[いっぱんはつばい]に先駆[さきが]けて、会員限定[かいいんげんてい]の先行予約[せんこうよやく]が今日[きょう]から始[はじ]まりました。",
          v: "Vâng, đi trước đợt mở bán đại trà, đợt đặt trước dành riêng cho hội viên đã bắt đầu từ hôm nay.",
        },
      },
      comp: [
        [
          "〜に先駆けて",
          "Tiên phong / Đi đầu trước...",
          "Nhấn mạnh việc đi trước đối thủ hoặc trước thời điểm chung.",
        ],
        [
          "〜に先立って",
          "Trước khi diễn ra...",
          "Nhấn mạnh bước chuẩn bị trước một sự kiện trọng đại.",
        ],
      ],
    },
    {
      n: 99,
      g: "〜た末に（たすえに）",
      k: "たすえに",
      m: "Sau bao nhiêu (suy nghĩ, nỗ lực, khó khăn) cuối cùng thì...",
      category: "cause",
      fm: "Vた / N + の + 末に（・末の＋N）",
      mc: "Trải qua cả một hành trình dài đầy trăn trở A mới đi đến kết quả cuối cùng B.",
      mt: "Hay gặp: いろいろ考えた末に (sau bao suy nghĩ), 激しい議論の末に (sau hồi tranh luận gay gắt).",
      nu: "Nhấn mạnh quá trình kéo dài, vất vả hoặc đắn đo rất nhiều trước khi đạt tới kết quả cuối cùng (có thể tốt hoặc xấu).",
      cm: "Khác với 〜あげく: 〜た末に dùng được cho cả kết quả tích cực lẫn tiêu cực.",
      spec: {
        actor: "Người quyết định",
        causeShort: "Trăn trở suốt thời gian dài",
        effectShort: "Đi đến quyết định cuối cùng",
        acts: [
          {
            title: "Quá trình dài A",
            caption: "Suy nghĩ và bàn bạc suốt nhiều tháng (考えた).",
          },
          {
            title: "Chạm điểm kết thúc",
            caption: "Sau hành trình đó (～た末に).",
          },
          {
            title: "Kết quả cuối cùng B",
            caption: "Quyết định tự khởi nghiệp.",
          },
        ],
      },
      examples: [
        {
          c: "Sự nghiệp",
          j: "家族[かぞく]と何度[なんど]も相談[そうだん]した末[すえ]に、海外[かいがい]で働[はたら]く決意[けつい]を固[かた]めた。",
          v: "Sau bao lần bàn bạc với gia đình, cuối cùng tôi đã hạ quyết tâm làm việc ở nước ngoài.",
        },
        {
          c: "Nghiên cứu",
          j: "長[なが]い試行錯誤[しこうさくご]の末[すえ]に、ついに新[あたら]しい治療薬[ちりょうやく]が完成[かんせい]した。",
          v: "Sau thời gian dài thử nghiệm và sai sót, cuối cùng loại thuốc điều trị mới đã hoàn thành.",
        },
        {
          c: "Thể thao",
          j: "延長戦[えんちょうせん]まで戦[たたか]った末[すえ]に、惜[お]しくも1点差[てんさ]で敗[やぶ]れてしまった。",
          v: "Sau khi thi đấu đến tận hiệp phụ, đội đã đáng tiếc để thua với cách biệt 1 điểm.",
        },
      ],
      dialogue: {
        a: {
          j: "結局[けっきょく]、どちらの大学[だいがく]に進学[しんがく]することにしたの？",
          v: "Cuối cùng thì bạn quyết định học lên trường đại học nào thế?",
        },
        b: {
          j: "悩[なや]みに悩[なや]んだ末[すえ]に、自分[じぶん]の専門分野[せんもんぶんや]が充実[じゅうじつ]している国立大学[こくりつだいがく]を選[えら]んだよ。",
          v: "Sau bao ngày trăn trở suy nghĩ, cuối cùng mình đã chọn trường đại học quốc lập có thế mạnh về chuyên ngành của mình.",
        },
      },
      comp: [
        [
          "〜た末に",
          "Sau bao... cuối cùng thì...",
          "Dùng được cho cả kết quả thành công lẫn thất bại.",
        ],
        [
          "〜あげく（に）",
          "Sau một hồi... cuối cùng lại...",
          "Thường dẫn tới kết quả tiêu cực, đáng thất vọng.",
        ],
      ],
    },
    {
      n: 100,
      g: "〜あげく（に）",
      k: "あげく（に）",
      m: "Sau một hồi (lưỡng lự, vất vả) cuối cùng lại... (kết quả không như ý)",
      category: "cause",
      fm: "Vた / N + の + あげく（に）",
      mc: "Mất bao công sức làm A, tưởng đâu tốt đẹp ai ngờ cuối cùng lại rơi vào kết quả tệ B.",
      mt: "Vế sau hầu như luôn mang sắc thái tiêu cực, thất vọng hoặc chê trách.",
      nu: "Diễn tả kết cục đáng tiếc hoặc trớ trêu sau một quá trình kéo dài đầy rắc rối, do dự hoặc tranh cãi.",
      cm: "Không dùng cho thành công rực rỡ (thành công phải dùng 〜た末に).",
      spec: {
        actor: "Người mua sắm",
        causeShort: "Đắn đo chọn suốt 2 tiếng",
        effectShort: "Cuối cùng chẳng mua gì",
        acts: [
          {
            title: "Quá trình kéo dài A",
            caption: "Đi khắp trung tâm thương mại chọn đồ (迷った).",
          },
          {
            title: "Kết cục trớ trêu",
            caption: "Sau một hồi như thế (～あげく).",
          },
          {
            title: "Kết quả không như ý B",
            caption: "Cuối cùng tay trắng đi về.",
          },
        ],
      },
      examples: [
        {
          c: "Đời sống",
          j: "2時間[じかん]も迷[まよ]ったあげく、結局[けっきょく]何[なに]も買[か]わずに店[みせ]を出[で]てしまった。",
          v: "Sau một hồi đắn đo suốt 2 tiếng đồng hồ, cuối cùng tôi lại rời cửa hàng mà chẳng mua gì.",
        },
        {
          c: "Giao tiếp",
          j: "激[はげ]しい口論[こうろん]のあげく、二人[ふたり]は連絡[れんらく]を取[と]らなくなってしまった。",
          v: "Sau một trận cãi vã gay gắt, cuối cùng hai người đã cắt đứt liên lạc với nhau.",
        },
        {
          c: "Học tập",
          j: "徹夜[てつや]で勉強[べんきょう]したあげく、試験当日[しけんとうじつ]に寝坊[ねぼう]して遅刻[ちこく]した。",
          v: "Sau một hồi thức trắng đêm ôn bài, cuối cùng vào đúng ngày thi tôi lại ngủ quên và đến muộn.",
        },
      ],
      dialogue: {
        a: {
          j: "あの二人[ふたり]のプロジェクト、どうなりましたか？",
          v: "Dự án của hai người đó thế nào rồi?",
        },
        b: {
          j: "何度[なんど]も会議[かいぎ]を重ねたあげく、予算不足[よさんぶそく]で白紙[はくし]に戻[もど]ってしまったそうです。",
          v: "Nghe nói sau bao lần họp hành, cuối cùng vì thiếu ngân sách nên kế hoạch lại quay về con số không.",
        },
      },
      comp: [
        [
          "〜あげく（に）",
          "Sau một hồi... cuối cùng lại...",
          "Thường đi với kết quả tiêu cực, thất vọng.",
        ],
        [
          "〜た末に",
          "Sau bao... cuối cùng thì...",
          "Trung tính, dùng được cả cho kết quả thành công.",
        ],
      ],
    },
    {
      n: 101,
      g: "〜だけに",
      k: "だけに",
      m: "Chính vì... nên lại càng... (tương xứng với lý do đặc biệt)",
      category: "cause",
      fm: "V (thể thông thường) / Aい / Aな + な・である / N + (である) + だけに",
      mc: "Vì nguyên nhân A mang tính đặc biệt nên mức độ của kết quả B càng tăng lên gấp bội!",
      mt: "Hay gặp: 期待していただけに (chính vì đã kỳ vọng nhiều nên lại càng thất vọng).",
      nu: "Nhấn mạnh rằng vì có lý do A nên hệ quả B xảy ra ở mức độ càng sâu sắc, tương xứng với lý do đó.",
      cm: "Danh từ và tính từ đuôi な không thêm の hay だ (dùng trực tiếp hoặc thêm な/である).",
      spec: {
        actor: "Người trải nghiệm",
        causeShort: "Đã kỳ vọng rất nhiều (A)",
        effectShort: "Càng thất vọng gấp bội (B)",
        acts: [
          {
            title: "Lý do đặc biệt A",
            caption: "Đã chuẩn bị và kỳ vọng rất lớn (期待していた).",
          },
          {
            title: "Khuếch đại cảm xúc",
            caption: "Chính vì thế nên càng... (～だけに).",
          },
          {
            title: "Kết quả tương xứng B",
            caption: "Nỗi thất vọng càng sâu sắc hơn.",
          },
        ],
      },
      examples: [
        {
          c: "Cảm xúc",
          j: "今回[こんかい]の試験[しけん]は一生懸命努力[いっしょうけんめいどりょく]しただけに、不合格[ふごうかく]だったときは本当[ほんとう]に悔[くや]しかった。",
          v: "Kỳ thi lần này chính vì đã nỗ lực hết mình nên lúc nhận kết quả trượt tôi thực sự vô cùng tiếc nuối.",
        },
        {
          c: "Đời sống",
          j: "この地域[ちいき]は交通[こうつう]が便利[べんり]なだけに、家賃[やちん]もかなり高[たか]く設定[せってい]されている。",
          v: "Khu vực này chính vì giao thông thuận tiện nên tiền thuê nhà cũng được định giá khá cao.",
        },
        {
          c: "Công việc",
          j: "責任[せきにん]が重[おも]い仕事[しごと]であるだけに、やり遂[と]げたときの達成感[たっせいかん]も大[おお]きい。",
          v: "Chính vì là công việc có trách nhiệm nặng nề nên cảm giác thành tựu khi hoàn thành cũng rất lớn.",
        },
      ],
      dialogue: {
        a: {
          j: "人気[にんき]レストランの予約[よやく]が取[と]れて嬉[うれ]しいですね。",
          v: "Đặt được bàn ở nhà hàng nổi tiếng vui quá nhỉ.",
        },
        b: {
          j: "ええ、3ヶ月前[かげつまえ]から予約[よやく]が埋[う]まるほどの人気店[にんきてん]だけに、料理[りょうり]の味[あじ]も期待大[きたいだい]ですね。",
          v: "Vâng, chính vì là quán nổi tiếng đến mức kín chỗ từ 3 tháng trước nên hương vị món ăn cũng rất đáng mong đợi.",
        },
      },
      comp: [
        [
          "〜だけに",
          "Chính vì... nên lại càng...",
          "Nhấn mạnh mức độ tương xứng của kết quả với nguyên nhân.",
        ],
        [
          "〜ばかりに",
          "Chỉ vì... mà...",
          "Luôn dẫn đến kết quả tiêu cực, hối tiếc.",
        ],
      ],
    },
    {
      n: 102,
      g: "〜だけあって",
      k: "だけあって",
      m: "Xứng danh là / Quả không hổ danh vì... nên...",
      category: "cause",
      fm: "V (thể thông thường) / Aい / Aな + な / N + だけあって",
      mc: "Danh tiếng hoặc quá trình khổ luyện A hoàn toàn xứng đáng với phong độ đỉnh cao B!",
      mt: "Luôn mang sắc thái khen ngợi, thán phục (trái với 〜だけに dùng được cả cho thất vọng).",
      nu: "Bày tỏ sự thán phục, khen ngợi vì năng lực hay chất lượng thực tế hoàn toàn tương xứng với danh hiệu, kinh nghiệm của đối tượng.",
      cm: "Chỉ dùng cho đánh giá tích cực, khen ngợi; không dùng để chê bai.",
      spec: {
        actor: "Chuyên gia",
        causeShort: "10 năm sống ở Nhật (A)",
        effectShort: "Quả không hổ danh (B)",
        acts: [
          {
            title: "Nền tảng danh tiếng A",
            caption: "Từng học tập và làm việc 10 năm tại Nhật.",
          },
          {
            title: "Xứng đáng thực lực",
            caption: "Quả không hổ danh (～だけあって).",
          },
          {
            title: "Thể hiện xuất sắc B",
            caption: "Nói tiếng Nhật tự nhiên như người bản xứ.",
          },
        ],
      },
      examples: [
        {
          c: "Ngôn ngữ",
          j: "彼[かれ]は日本[にほん]に10年住[ねんす]んでいただけあって、方言[ほうげん]まで自然[しぜん]に話[はな]せる。",
          v: "Anh ấy quả không hổ danh đã sống ở Nhật 10 năm, ngay cả tiếng địa phương cũng nói tự nhiên.",
        },
        {
          c: "Ẩm thực",
          j: "老舗[しにせ]の高級旅館[こうきゅうりょかん]だけあって、料理[りょうり]も接客[せっきゃく]も最高[さいこう]のおもてなしだった。",
          v: "Quả không hổ danh là lữ quán cao cấp lâu đời, từ món ăn đến cách tiếp đón đều tuyệt vời.",
        },
        {
          c: "Thể thao",
          j: "元オリンピック選手[せんしゅ]だけあって、フォームの美[うつく]しさが全く違[ちが]う。",
          v: "Quả không hổ danh là cựu vận động viên Olympic, tư thế kỹ thuật đẹp khác hẳn.",
        },
      ],
      dialogue: {
        a: {
          j: "このチーズケーキ、濃厚[のうこう]で本当[ほんとう]に美味[おい]しいですね！",
          v: "Bánh phô mai này béo ngậy và ngon thật đấy!",
        },
        b: {
          j: "北海道産[ほっかいどうさん]の牛乳[ぎゅうにゅう]をたっぷり使[つか]っているだけあって、風味[ふうみ]が豊[ゆた]かだよね。",
          v: "Quả không hổ danh dùng thật nhiều sữa tươi Hokkaido, hương vị đậm đà hẳn.",
        },
      },
      comp: [
        [
          "〜だけあって",
          "Quả không hổ danh / Xứng danh là",
          "Luôn mang hàm ý khen ngợi, thán phục.",
        ],
        [
          "〜だけに",
          "Chính vì... nên càng...",
          "Dùng được cho cả cảm xúc tích cực lẫn tiêu cực.",
        ],
      ],
    },
    {
      n: 103,
      g: "〜だけのことはある",
      k: "だけのことはある",
      m: "Quả nhiên xứng đáng với... / Không uổng công...",
      category: "cause",
      fm: "V (thể thông thường) / Aい / Aな + な / N + だけのことはある",
      mc: "Đặt ở cuối câu để khen ngợi: bỏ ra công sức/chi phí A thì kết quả B hoàn toàn xứng đáng!",
      mt: "Cấu trúc kết thúc câu (cũng có dạng 〜だけのことはあって ở giữa câu).",
      nu: "Đánh giá cao và công nhận rằng kết quả tốt đẹp đạt được hoàn toàn tương xứng với nỗ lực, thời gian hay giá trị đã bỏ ra.",
      cm: "Thường đứng ở cuối câu để tổng kết nhận xét khen ngợi.",
      spec: {
        actor: "Người thưởng thức",
        causeShort: "Xếp hàng chờ 1 tiếng (A)",
        effectShort: "Không uổng công chờ đợi!",
        acts: [
          {
            title: "Công sức bỏ ra A",
            caption: "Xếp hàng suốt 1 tiếng dưới trời nắng.",
          },
          {
            title: "Đánh giá xứng đáng",
            caption: "Quả nhiên không uổng công (～だけのことはある).",
          },
          {
            title: "Hài lòng trọn vẹn B",
            caption: "Tô mì ramen ngon xuất sắc.",
          },
        ],
      },
      examples: [
        {
          c: "Ẩm thực",
          j: "1時間[じかん]も行列[ぎょうれつ]に並[なら]んだだけのことはある。このラーメンは絶品[ぜっぴん]だ。",
          v: "Quả nhiên không uổng công xếp hàng suốt 1 tiếng đồng hồ. Món ramen này đúng là tuyệt phẩm.",
        },
        {
          c: "Học tập",
          j: "毎日朝早[まいにちあさはや]くから勉強[べんきょう]していただけのことはあって、見事[みごと]にトップで合格[ごうかく]した。",
          v: "Quả nhiên xứng đáng với việc ngày nào cũng dậy sớm học bài, cậu ấy đã xuất sắc đỗ thủ khoa.",
        },
        {
          c: "Mua sắm",
          j: "高価[こうか]な革靴[かわぐつ]だけのことはあって、何年履[なんねんは]いても型崩[かたくず]れしない。",
          v: "Quả nhiên xứng đáng là đôi giày da đắt tiền, đi bao nhiêu năm cũng không hề mất phom.",
        },
      ],
      dialogue: {
        a: {
          j: "夜景[やけい]がすごく綺麗[きれい]ですね！ここまで登[のぼ]ってきた甲斐[かい]がありました。",
          v: "Cảnh đêm đẹp quá đi mất! Bõ công leo lên tận đây rồi.",
        },
        b: {
          j: "本当[ほんとう]だね。日本三大夜景[にほんさんだいやけい]と言[い]われるだけのことはあるよ。",
          v: "Thật vậy. Quả nhiên không hổ danh được mệnh danh là một trong ba cảnh đêm đẹp nhất Nhật Bản.",
        },
      },
      comp: [
        [
          "〜だけのことはある",
          "Quả nhiên xứng đáng / Không uổng công",
          "Thường đặt ở cuối câu để khen ngợi kết quả tương xứng.",
        ],
        [
          "〜だけあって",
          "Xứng danh là...",
          "Nối hai mệnh đề trong câu để khen ngợi.",
        ],
      ],
    },
    {
      n: 104,
      g: "〜どころではない",
      k: "どころではない",
      m: "Không phải lúc để... / Đâu có tâm trí mà... (tình hình bận/tệ hơn nhiều)",
      category: "contrast",
      fm: "Vる / Vている / N + どころではない",
      mc: "Tình trạng hiện tại căng thẳng đến mức hoàn toàn không có thời gian hay tâm trí để làm A.",
      mt: "Hay gặp: 遊びに行くどころではない (đâu phải lúc đi chơi), 笑うどころではない (không thể cười nổi).",
      nu: "Phủ nhận mạnh mẽ khả năng thực hiện việc A vì hoàn cảnh thực tế đang quá bận rộn, khó khăn hoặc nghiêm trọng.",
      cm: "Khác với 〜どころか (so sánh 2 mức độ); 〜どころではない nhấn mạnh tình huống hiện tại không cho phép làm A.",
      spec: {
        labelA: "Việc muốn làm A",
        sideA: "Đi du lịch nghỉ ngơi",
        labelB: "Tình hình thực tế B",
        sideB: "Công việc ngập đầu!",
        acts: [
          {
            title: "Gợi ý việc A",
            caption: "Cuối tuần đi du lịch thư giãn nhé?",
          },
          {
            title: "Phủ nhận hoàn cảnh",
            caption: "Đâu có tâm trí mà làm A (～どころではない).",
          },
          {
            title: "Thực tế căng thẳng B",
            caption: "Báo cáo cuối quý đang chất đống!",
          },
        ],
      },
      examples: [
        {
          c: "Công sở",
          j: "月末[げつまつ]は決算[けっさん]の作業[さぎょう]に追[お]われていて、昼食[ちゅうしょく]をゆっくり食[た]べるどころではない。",
          v: "Cuối tháng bị công việc quyết toán đuổi sát nút nên đâu có thời gian mà ăn trưa thong thả.",
        },
        {
          c: "Sức khỏe",
          j: "高熱[こうねつ]が出て体[からだ]がだるく、勉強[べんきょう]どころではなかった。",
          v: "Sốt cao người mệt rã rời nên chẳng còn tâm trí đâu mà học hành nữa.",
        },
        {
          c: "Kinh tế",
          j: "物価[ぶっか]が上がって生活費[せいかつひ]がギリギリなので、貯金[ちょきん]どころではない。",
          v: "Vật giá leo thang chi phí sinh hoạt vừa khít nên đâu còn dư dả mà tiết kiệm.",
        },
      ],
      dialogue: {
        a: {
          j: "今週末[こんしゅうまつ]、みんなで映画[えいが]を見[み]に行[い]かない？",
          v: "Cuối tuần này cả nhóm đi xem phim không?",
        },
        b: {
          j: "ごめん、来週[らいしゅう]が論文[ろんぶん]の締[し]め切[き]りだから、映画[えいが]どころじゃないんだ。",
          v: "Xin lỗi nhé, tuần sau là hạn nộp luận văn rồi nên mình chẳng có tâm trí nào xem phim đâu.",
        },
      },
      comp: [
        [
          "〜どころではない",
          "Không phải lúc / Đâu có tâm trí...",
          "Tình hình bận rộn hoặc nghiêm trọng khiến không thể làm A.",
        ],
        [
          "〜どころか",
          "Đừng nói là A, ngay cả B cũng...",
          "Bác bỏ mức A để nêu thực tế khác xa ở B.",
        ],
      ],
    },
    {
      n: 105,
      g: "〜ものか／〜もんか",
      k: "ものか／もんか",
      m: "Đời nào / Làm gì có chuyện... (phủ định mạnh mẽ đầy cảm xúc)",
      category: "emotion",
      f: "Khẩu ngữ · Mạnh mẽ (もんか thân mật hơn)",
      fm: "V (thể thông thường) / Aい / Aな + な / N + な + ものか（・もんか）",
      mc: "Phủ định quyết liệt: 'Tuyệt đối không bao giờ! Đời nào tôi chịu thua!'",
      mt: "Aな và N thêm な trước ものか (ví dụ: 嘘なもんか — làm gì có chuyện nói dối!).",
      nu: "Biểu thị sự phủ nhận mạnh mẽ, quyết tâm không bao giờ làm điều gì đó hoặc bác bỏ lời nói của đối phương.",
      cm: "Mang sắc thái cảm xúc mạnh, không dùng trong văn bản hành chính trang trọng.",
      spec: {
        actor: "Người phản kháng",
        effectShort: "Phủ định quyết liệt: Đời nào!",
        acts: [
          {
            title: "Thử thách / Lời nghi ngờ",
            caption: "Gặp thất bại ban đầu trong dự án.",
          },
          { title: "Ý chí phản kháng", caption: "Bác bỏ mạnh mẽ (～ものか)." },
          {
            title: "Quyết tâm sắt đá",
            caption: "Đời nào tôi chịu bỏ cuộc giữa chừng!",
          },
        ],
      },
      examples: [
        {
          c: "Quyết tâm",
          j: "一度失敗[いちどしっぱい]したくらいで諦[あきら]めるものか。何度[なんど]でも挑戦[ちょうせん]してやる。",
          v: "Mới thất bại có một lần mà đời nào tôi chịu bỏ cuộc. Tôi sẽ thử thách bao nhiêu lần cũng được.",
        },
        {
          c: "Cảm xúc",
          j: "あんなサービスが悪[わる]い店[みせ]、二度[にど]と行[い]くもんか。",
          v: "Cái quán phục vụ tệ như thế, đời nào tôi quay lại lần thứ hai.",
        },
        {
          c: "Phản bác",
          j: "彼[かれ]が約束[やくそく]を忘[わす]れるものか。誰[だれ]よりも責任感[せきにんかん]が強[つよ]いんだから。",
          v: "Làm gì có chuyện anh ấy quên lời hứa. Vì anh ấy có tinh thần trách nhiệm cao hơn ai hết mà.",
        },
      ],
      dialogue: {
        a: {
          j: "今回[こんかい]の試合[しあい]、相手[あいて]は全国大会[ぜんこくたいかい]の優勝校[ゆうしょうこう]だから勝[か]つのは無理[むり]かな。",
          v: "Trận đấu lần này đối thủ là trường vô địch toàn quốc nên chắc khó thắng nổi nhỉ.",
        },
        b: {
          j: "戦[たたか]う前[まえ]から負[ま]けるものか！全力[ぜんりょく]を出し切[だしき]ろうよ。",
          v: "Chưa đánh mà đời nào chịu thua! Hãy dốc hết toàn lực đi chứ.",
        },
      },
      comp: [
        [
          "〜ものか／〜もんか",
          "Đời nào / Làm gì có chuyện...",
          "Phủ định chủ quan đầy cảm xúc trong hội thoại.",
        ],
        [
          "〜っこない",
          "Chắc chắn không thể nào...",
          "Khẩu ngữ, nhấn mạnh khả năng xảy ra bằng 0.",
        ],
      ],
    },
    {
      n: 106,
      g: "〜ものだ",
      k: "ものだ",
      m: "Vốn dĩ là... (đạo lý đương nhiên) / Hồi xưa thường... / Thật là... (cảm thán)",
      category: "emotion",
      fm: "V (thể từ điển / ない / た) / Aい / Aな + な + ものだ",
      mc: "1) Quy luật chung của xã hội. 2) Hồi tưởng thói quen xưa (Vた). 3) Cảm thán tự nhiên.",
      mt: "Phân biệt thì: Vる + ものだ (đạo lý chung), Vた + ものだ (kỷ niệm hồi xưa thường làm).",
      nu: "Có 3 sắc thái chính: nêu chân lý/lẽ thường hiển nhiên; hoài niệm thói quen trong quá khứ; bày tỏ sự cảm thán sâu sắc.",
      cm: "Khi hồi tưởng quá khứ chỉ dùng Vた + ものだ cho những việc lặp đi lặp lại, không dùng cho sự việc xảy ra 1 lần.",
      spec: {
        actor: "Người chiêm nghiệm",
        effectShort: "Đạo lý chung & Hoài niệm xưa",
        acts: [
          {
            title: "Quan sát cuộc sống",
            caption: "Nhìn thời gian trôi qua thật nhanh.",
          },
          {
            title: "Đúc kết quy luật",
            caption: "Cảm nhận lẽ tự nhiên (～ものだ).",
          },
          {
            title: "Cảm thán sâu lắng",
            caption: "Thời gian trôi nhanh thật đấy nhỉ.",
          },
        ],
      },
      examples: [
        {
          c: "Cảm thán",
          j: "月日[つきひ]が経[た]つのは本当[ほんとう]に早[はや]いものだ。もう卒業[そつぎょう]の季節[きせつ]になった。",
          v: "Thời gian trôi qua thật sự nhanh quá. Đã lại đến mùa tốt nghiệp rồi.",
        },
        {
          c: "Hồi tưởng",
          j: "子供[こども]のころは、よく暗[くら]くなるまで公園[こうえん]で遊[あそ]んだものだ。",
          v: "Hồi còn nhỏ, tôi thường chơi ở công viên đến tận lúc trời tối mịt.",
        },
        {
          c: "Đạo lý",
          j: "人[ひと]に親切[しんせつ]にしてもらったら、感謝[かんしゃ]の言葉[ことば]を伝[つた]えるものだ。",
          v: "Khi được người khác giúp đỡ tử tế thì lẽ đương nhiên phải nói lời cảm ơn.",
        },
      ],
      dialogue: {
        a: {
          j: "最近[さいきん]、漢字[かんじ]を覚[おぼ]えてもすぐに忘[わす]れてしまうんです。",
          v: "Dạo này chữ Hán cứ học xong là mình lại quên ngay.",
        },
        b: {
          j: "語学[ごがく]は最初[さいしょ]のうちはなかなか覚[おぼ]えられないものだよ。毎日続[まいにちつづ]けることが大切[たいせつ]だね。",
          v: "Học ngoại ngữ thời gian đầu vốn dĩ khó nhớ như thế đấy. Quan trọng là duy trì mỗi ngày nhé.",
        },
      },
      comp: [
        [
          "〜ものだ",
          "Vốn dĩ là... / Hồi xưa thường...",
          "Nêu quy luật tự nhiên, cảm thán hoặc hoài niệm.",
        ],
        [
          "〜ことだ",
          "Nên làm... (lời khuyên cụ thể)",
          "Khuyên nhủ trực tiếp hành động cần thiết cho một tình huống.",
        ],
      ],
    },
    {
      n: 107,
      g: "〜ものではない",
      k: "ものではない",
      m: "Không nên / Không được phép... (khuyên răn theo chuẩn mực đạo đức, lẽ thường)",
      category: "emotion",
      fm: "V (thể từ điển) + ものではない",
      mc: "Nhắc nhở nhẹ nhàng nhưng nghiêm túc về quy tắc ứng xử chung trong xã hội.",
      mt: "Không dùng cho mệnh lệnh cấp bách như cấm hút thuốc trước trạm xăng (lúc đó dùng 〜てはいけない).",
      nu: "Khuyên răn rằng xét theo đạo đức, phép lịch sự hoặc lẽ thường thì không nên làm hành động đó.",
      cm: "Chỉ kết hợp với động từ thể từ điển (Vる + ものではない).",
      spec: {
        actor: "Người nhắc nhở",
        effectShort: "Chuẩn mực đạo đức: Không nên làm",
        acts: [
          {
            title: "Hành vi thiếu chuẩn mực",
            caption: "Nói xấu sau lưng người khác.",
          },
          {
            title: "Đối chiếu lẽ thường",
            caption: "Xét theo đạo lý xã hội (～ものではない).",
          },
          { title: "Lời khuyên răn", caption: "Không nên cư xử như vậy." },
        ],
      },
      examples: [
        {
          c: "Ứng xử",
          j: "人[ひと]の悪口[わるぐち]を陰[かげ]で言[い]うものではない。",
          v: "Không nên nói xấu người khác sau lưng như thế.",
        },
        {
          c: "Công sở",
          j: "仕事[しごと]で失敗[しっぱい]したからといって、すぐに諦[あきら]めるものではない。",
          v: "Không phải cứ thất bại trong công việc là bỏ cuộc ngay như vậy đâu.",
        },
        {
          c: "Giao tiếp",
          j: "お金[かね]の貸[か]し借[か]りは、親[した]しい友人[ゆうじん]の間[あいだ]でも簡単[かんたん]にするものではない。",
          v: "Chuyện vay mượn tiền bạc ngay cả giữa bạn bè thân thiết cũng không nên làm một cách tùy tiện.",
        },
      ],
      dialogue: {
        a: {
          j: "先輩[せんぱい]のアドバイス、厳[きび]しすぎてちょっと腹[はら]が立[た]ちました。",
          v: "Lời khuyên của tiền bối nghiêm khắc quá khiến em hơi bực mình.",
        },
        b: {
          j: "まあまあ、せっかく心配[しんぱい]して言ってくれたのだから、そう怒[おこ]るものではないよ。",
          v: "Thôi nào, người ta đã có lòng lo lắng nên mới góp ý cho em, không nên giận dỗi như thế đâu.",
        },
      },
      comp: [
        [
          "〜ものではない",
          "Không nên... (theo lẽ thường)",
          "Khuyên răn mang tính đạo lý, chuẩn mực xã hội.",
        ],
        [
          "〜てはいけない",
          "Không được phép...",
          "Cấm đoán trực tiếp theo quy định hoặc tình huống cụ thể.",
        ],
      ],
    },
    {
      n: 108,
      g: "〜ものがある",
      k: "ものがある",
      m: "Có cảm giác / Thật sự cảm thấy có điều gì đó... (ấn tượng sâu sắc)",
      category: "emotion",
      f: "Trang trọng · Văn viết & Bình luận",
      fm: "V (thể từ điển / ている) / Aい / Aな + な + ものがある",
      mc: "Cảm nhận rõ rệt một nét đặc biệt khó diễn tả hết bằng lời ở đối tượng.",
      mt: "Hay gặp: 心を打つものがある (có điều gì đó lay động lòng người), 共感できるものがある (có điểm rất đáng đồng cảm).",
      nu: "Diễn tả ấn tượng, cảm xúc sâu sắc mà người nói cảm nhận được từ một tác phẩm, lời nói hoặc con người.",
      cm: "Chủ ngữ thường là tác phẩm nghệ thuật, câu nói, thái độ sống hoặc hiện tượng xã hội.",
      spec: {
        actor: "Người thưởng thức",
        effectShort: "Cảm nhận sâu sắc điều đặc biệt",
        acts: [
          {
            title: "Tiếp xúc tác phẩm",
            caption: "Lắng nghe bản nhạc hoặc bài phát biểu.",
          },
          {
            title: "Rung động nội tâm",
            caption: "Cảm nhận sức hút khó tả (～ものがある).",
          },
          {
            title: "Ấn tượng sâu sắc",
            caption: "Thật sự có sức lay động lòng người.",
          },
        ],
      },
      examples: [
        {
          c: "Nghệ thuật",
          j: "彼女[かのじょ]のピアノの演奏[えんそう]には、聴[き]く人[ひと]の心[こころ]を打[う]つものがある。",
          v: "Tiếng đàn piano của cô ấy có một sức hút thật sự lay động lòng người nghe.",
        },
        {
          c: "Nhận xét",
          j: "彼[かれ]の意見[いけん]は厳[きび]しいが、納得[なっとく]させられるものがある。",
          v: "Ý kiến của anh ấy tuy khắt khe nhưng có điểm khiến người ta phải tâm phục.",
        },
        {
          c: "Văn hóa",
          j: "長年[ながねん]守[まも]り続[つづ]けられてきた伝統工芸品[でんとうこうげいひん]には、独特[どくとく]の美[うつく]しさがあるものがある。",
          v: "Những sản phẩm thủ công truyền thống được gìn giữ suốt nhiều năm mang vẻ đẹp thật sự cuốn hút.",
        },
      ],
      dialogue: {
        a: {
          j: "昨日[きのう]のドキュメンタリー番組[ばんぐみ]、見[み]ましたか？",
          v: "Chương trình phim tài liệu hôm qua bạn có xem không?",
        },
        b: {
          j: "ええ、主人公[しゅじんこう]の諦[あきら]めない姿[すがた]には、胸[むね]に迫[せま]るものがありましたね。",
          v: "Có chứ, hình ảnh không chịu khuất phục của nhân vật chính thật sự khiến người xem nghẹn ngào xúc động.",
        },
      },
      comp: [
        [
          "〜ものがある",
          "Thật sự có điều gì đó...",
          "Bày tỏ cảm nhận sâu sắc, tinh tế trước một đối tượng.",
        ],
        [
          "〜気がする",
          "Có cảm giác là...",
          "Phỏng đoán mơ hồ, chưa chắc chắn của người nói.",
        ],
      ],
    },
    {
      n: 109,
      g: "〜ものなら",
      k: "ものなら",
      m: "Nếu có thể làm được (điều khó/không tưởng) thì...",
      category: "condition",
      fm: "V (thể khả năng) + ものなら",
      mc: "Ước ao thực hiện một điều gần như bất khả thi (nếu quay ngược thời gian được thì...).",
      mt: "Đi với động từ thể khả năng (戻れるものなら — nếu có thể quay lại được thì...).",
      nu: "Đặt giả thiết về một điều rất khó hoặc không thể thực hiện được, bày tỏ ước muốn mãnh liệt nếu điều đó thành hiện thực.",
      cm: "Khi đi với động từ ý chí không chia khả năng (như やれるものならやってみろ), mang nghĩa thách thức 'giỏi thì làm thử xem'.",
      spec: {
        actor: "Người ước ao",
        causeShort: "Nếu có thể làm điều khó A",
        effectShort: "Sẽ thực hiện mong ước B",
        acts: [
          {
            title: "Điều khó thành hiện thực",
            caption: "Ước gì có thể quay lại thời học sinh (戻れる).",
          },
          {
            title: "Giả định ước muốn",
            caption: "Nếu làm được điều đó (～ものなら).",
          },
          {
            title: "Hành động mong mỏi",
            caption: "Tôi muốn thử sức lại một lần nữa.",
          },
        ],
      },
      examples: [
        {
          c: "Hồi tưởng",
          j: "もう一度[いちど]学生時代[がくせいじだい]に戻[もど]れるものなら、もっと一生懸命勉強[いっしょうけんめいべんきょう]したい。",
          v: "Nếu có thể quay trở lại thời học sinh một lần nữa, tôi muốn học hành chăm chỉ hơn.",
        },
        {
          c: "Mong muốn",
          j: "一人[ひとり]で解決[かいけつ]できるものなら、誰[だれ]にも頼[たよ]らずに自分でやりたい。",
          v: "Nếu có thể tự mình giải quyết được thì tôi muốn tự làm mà không nhờ vả ai cả.",
        },
        {
          c: "Đời sống",
          j: "翼[つばさ]があって空[そら]を飛[と]べるものなら、今[いま]すぐ故郷[こきょう]へ帰[かえ]りたい。",
          v: "Nếu có đôi cánh để bay được trên bầu trời thì tôi muốn về quê hương ngay lập tức.",
        },
      ],
      dialogue: {
        a: {
          j: "毎日[まいにち]の通勤ラッシュ、本当[ほんとう]に大変[たいへん]ですよね。",
          v: "Giờ cao điểm đi làm mỗi ngày vất vả thật đấy nhỉ.",
        },
        b: {
          j: "ええ、会社[かいしゃ]の近[ちか]くに引[ひ]っ越[こ]せるものなら、今[いま]すぐ引[ひ]っ越[こ]したいですよ。",
          v: "Vâng, nếu có thể chuyển nhà đến gần công ty được thì tôi muốn chuyển ngay bây giờ luôn ấy.",
        },
      },
      comp: [
        [
          "〜ものなら",
          "Nếu có thể làm được (điều khó)...",
          "Giả định điều khó thành hiện thực kèm mong ước mạnh mẽ.",
        ],
        [
          "〜としたら",
          "Giả sử nếu...",
          "Đặt giả thiết trung tính cho bất kỳ tình huống nào.",
        ],
      ],
    },
    {
      n: 110,
      g: "〜ことだ",
      k: "ことだ",
      m: "Nên làm... (lời khuyên trực tiếp, nhấn mạnh điều quan trọng nhất)",
      category: "emotion",
      fm: "V (thể từ điển / ない) + ことだ",
      mc: "Chốt lại một lời khuyên thiết thực nhất để giải quyết vấn đề.",
      mt: "Thường đứng cuối câu dưới dạng 〜ことだ (ví dụ: まず基本をしっかり覚えることだ).",
      nu: "Đưa ra lời khuyên hoặc chỉ dẫn mang tính cốt lõi, nhấn mạnh điều người nghe nên làm để đạt kết quả tốt.",
      cm: "Không dùng để ra lệnh cho cấp trên; dùng khi khuyên bảo bạn bè, hậu bối hoặc nêu lời khuyên chung.",
      spec: {
        actor: "Người cố vấn",
        effectShort: "Lời khuyên cốt lõi: Nên làm A",
        acts: [
          {
            title: "Vấn đề cần giải quyết",
            caption: "Muốn nâng cao khả năng nghe tiếng Nhật.",
          },
          {
            title: "Đưa ra bí quyết",
            caption: "Nhấn mạnh giải pháp trọng tâm (～ことだ).",
          },
          {
            title: "Hành động thiết thực",
            caption: "Nên nghe tiếng Nhật mỗi ngày dù chỉ 15 phút.",
          },
        ],
      },
      examples: [
        {
          c: "Học tập",
          j: "外国語[がいこくご]を上達[じょうたつ]させたければ、毎日少[まいにちすこ]しずつでも声[こえ]に出[だ]して練習[れんしゅう]することだ。",
          v: "Nếu muốn giỏi ngoại ngữ thì nên luyện phát âm thành tiếng mỗi ngày dù chỉ một chút.",
        },
        {
          c: "Sức khỏe",
          j: "風邪[かぜ]を早く治[なお]したいなら、無理[むり]をしないでゆっくり休[やす]むことだ。",
          v: "Nếu muốn mau khỏi cảm thì tốt nhất là đừng cố sức mà hãy nghỉ ngơi thư giãn.",
        },
        {
          c: "Công việc",
          j: "失敗[しっぱい]を恐[おそ]れずに、まずは自分[じぶん]で行動[こうどう]してみることだ。",
          v: "Đừng sợ thất bại, trước hết là nên tự mình bắt tay vào hành động thử xem.",
        },
      ],
      dialogue: {
        a: {
          j: "面接[めんせつ]でいつも緊張[きんちょう]してしまって、うまく話[はな]せないんです。",
          v: "Khi phỏng vấn em lúc nào cũng bị căng thẳng nên không nói trôi chảy được.",
        },
        b: {
          j: "事前[じぜん]に何度[なんど]も模擬面接[もぎめんせつ]をして、場[ば]の雰囲気[ふんいき]に慣[な]れることだよ。",
          v: "Em nên tập phỏng vấn thử nhiều lần từ trước để làm quen với bầu không khí phòng thi nhé.",
        },
      },
      comp: [
        [
          "〜ことだ",
          "Nên làm... (lời khuyên trọng tâm)",
          "Khuyên nhủ trực tiếp giải pháp tốt nhất cho tình huống.",
        ],
        [
          "〜べきだ",
          "Nên / Phải... (nghĩa vụ)",
          "Nhấn mạnh trách nhiệm, quy chuẩn đạo đức hoặc xã hội.",
        ],
      ],
    },
    {
      n: 111,
      g: "〜ことはない",
      k: "ことはない",
      m: "Không cần thiết phải... (trấn an đối phương đừng lo lắng hay vội vàng)",
      category: "limit",
      fm: "V (thể từ điển) + ことはない",
      mc: "Trấn an nhẹ nhàng: 'Chưa đến mức phải làm A đâu, cứ yên tâm!'",
      mt: "Hay gặp: 心配することはない (không việc gì phải lo), 急ぐことはない (không cần phải vội).",
      nu: "Biểu thị rằng không có sự cần thiết phải thực hiện hành động đó, thường dùng để trấn an hoặc khuyên đối phương thư giãn.",
      cm: "Khác với 〜たことがない (chưa từng làm); 〜ことはない đi với Vる mang nghĩa 'không cần thiết phải'.",
      spec: {
        resultBadge: "Không cần thiết phải lo A",
        acts: [
          {
            title: "Sự lo lắng của đối phương",
            caption: "Sợ đến muộn hoặc lo lắng quá mức.",
          },
          {
            title: "Trấn an nhẹ nhàng",
            caption: "Xóa bỏ sự cần thiết (～ことはない).",
          },
          {
            title: "Tâm lý thoải mái",
            caption: "Vẫn còn nhiều thời gian, không cần vội đâu.",
          },
        ],
      },
      examples: [
        {
          c: "Trấn an",
          j: "まだ時間[じかん]はたっぷりあるから、そんなに急[いそ]ぐことはないよ。",
          v: "Vẫn còn dư dả thời gian nên không cần phải vội vàng đến thế đâu.",
        },
        {
          c: "Học tập",
          j: "一度[いちど]テストで悪[わる]い点[てん]を取[と]ったくらいで、落[お]ち込[こ]むことはない。",
          v: "Mới bị điểm kém một bài kiểm tra thì không việc gì phải chán nản cả.",
        },
        {
          c: "Giao tiếp",
          j: "君[きみ]は何[なに]も悪[わる]くないのだから、謝[あやま]ることなど全くない。",
          v: "Cậu chẳng có lỗi gì cả nên hoàn toàn không cần phải xin lỗi đâu.",
        },
      ],
      dialogue: {
        a: {
          j: "明日[あした]のプレゼン、うまくできるかどうか不安[ふあん]で眠[ねむ]れそうにありません。",
          v: "Bài thuyết trình ngày mai không biết có làm tốt không, em lo đến mức khó ngủ mất.",
        },
        b: {
          j: "あれだけ完璧[かんぺき]に準備[じゅんび]したんだから、心配[しんぱい]することはないよ。自信[じしん]を持[も]って！",
          v: "Em đã chuẩn bị hoàn hảo đến thế rồi thì không có gì phải lo lắng đâu. Tự tin lên nào!",
        },
      },
      comp: [
        [
          "〜ことはない",
          "Không cần thiết phải...",
          "Mang sắc thái trấn an, khuyên giải nhẹ nhàng.",
        ],
        [
          "〜てはいけない",
          "Không được phép...",
          "Cấm đoán, không cho phép thực hiện hành động.",
        ],
      ],
    },
    {
      n: 112,
      g: "〜ことか",
      k: "ことか",
      m: "Biết bao nhiêu / Đến nhường nào (cảm thán mức độ cao)",
      category: "emotion",
      f: "Trang trọng · Diễn văn, Thư cảm ơn & Văn viết",
      fm: "Từ nghi vấn (どれほど・どんなに・何回) + V / Aい / Aな + な + ことか",
      mc: "Từ để hỏi (どれほど/どんなに) + ... + ことか = Cảm thán mức độ vô bờ bến!",
      mt: "Luôn đi cặp với từ nghi vấn ở đầu mệnh đề như どんなに (biết bao), どれほど (nhường nào), 何回 (bao nhiêu lần).",
      nu: "Nhấn mạnh mức độ cao đến tột cùng của cảm xúc, sự nỗ lực hoặc tần suất sự việc.",
      cm: "Đây là câu cảm thán nên cuối câu đọc hạ giọng, không phải câu hỏi thông tin.",
      spec: {
        actor: "Người bày tỏ cảm xúc",
        effectShort: "Cảm thán mức độ biết bao!",
        acts: [
          {
            title: "Mức độ lớn lao",
            caption: "Nhận được sự giúp đỡ vô cùng quý giá.",
          },
          {
            title: "Nhấn mạnh cảm thán",
            caption: "Kết hợp どれほど... ～ことか.",
          },
          {
            title: "Xúc động sâu sắc",
            caption: "Đã được tiếp thêm sức mạnh biết nhường nào!",
          },
        ],
      },
      examples: [
        {
          c: "Tri ân",
          j: "皆様[みなさま]の温[あたた]かい励[はげ]ましの言葉[ことば]に、どれほど勇気づけられたことか。",
          v: "Những lời động viên ấm áp của mọi người đã tiếp thêm cho tôi biết bao nhiêu dũng khí.",
        },
        {
          c: "Nỗ lực",
          j: "この作品[さくひん]を完成[かんせい]させるために、今まで何回失敗[なんかいしっぱい]を繰[く]り返[かえ]したことか。",
          v: "Để hoàn thành tác phẩm này, từ trước tới nay tôi đã lặp lại thất bại biết bao nhiêu lần.",
        },
        {
          c: "Cảm xúc",
          j: "無事[ぶじ]に合格[ごうかく]したと知[し]ったとき、両親[りょうしん]はどんなに喜[よろこ]んだことか。",
          v: "Khi biết tin tôi đã đỗ kỳ thi bình an, bố mẹ đã vui mừng biết nhường nào.",
        },
      ],
      dialogue: {
        a: {
          j: "留学中[りゅうがくちゅう]はホームシックになることもありましたか？",
          v: "Trong thời gian du học có lúc nào bạn bị nhớ nhà không?",
        },
        b: {
          j: "ええ、最初[さいしょ]の半年[はんとし]はどんなに家族[かぞく]に会[あ]いたかったことか。でも友達[ともだち]のおかげで乗[の]り越[こ]えられました。",
          v: "Có chứ, nửa năm đầu mình đã nhớ gia đình biết bao nhiêu. Nhưng nhờ bạn bè nên mình đã vượt qua được.",
        },
      },
      comp: [
        [
          "〜ことか",
          "Biết bao nhiêu / Đến nhường nào",
          "Câu cảm thán trang trọng đi kèm どんなに・どれほど.",
        ],
        [
          "〜ことだろう",
          "Chắc hẳn là... biết bao",
          "Cảm thán kèm sắc thái suy đoán về người khác.",
        ],
      ],
    },
    {
      n: 113,
      g: "〜ことなく",
      k: "ことなく",
      m: "Mà không hề... (liên tục thực hiện hành động B suốt quá trình)",
      category: "limit",
      f: "Trang trọng · Văn viết, Tiểu sử & Tin tức",
      fm: "V (thể từ điển) + ことなく",
      mc: "Không dừng lại để làm A (phủ định A), mà kiên trì làm B từ đầu tới cuối.",
      mt: "Dạng trang trọng của 〜ないで (ví dụ: 一度も休むことなく — mà không hề nghỉ buổi nào).",
      nu: "Diễn tả việc một trạng thái hoặc hành động được duy trì liên tục mà không hề xảy ra hành động A.",
      cm: "Chỉ đi sau động từ thể từ điển (Vる + ことなく).",
      spec: {
        resultBadge: "Không hề gián đoạn A",
        acts: [
          { title: "Hành trình dài", caption: "Suốt 3 năm học cấp ba." },
          {
            title: "Không hề bỏ cuộc",
            caption: "Không một lần nghỉ học (休むことなく).",
          },
          {
            title: "Thành quả kiên trì",
            caption: "Đạt danh hiệu chuyên cần xuất sắc.",
          },
        ],
      },
      examples: [
        {
          c: "Học tập",
          j: "彼[かれ]は3年間一度[ねんかんいちど]も学校[がっこう]を休[やす]むことなく、皆勤賞[かいきんしょう]をもらった。",
          v: "Cậu ấy suốt 3 năm không hề nghỉ học một buổi nào và đã nhận được giải thưởng chuyên cần.",
        },
        {
          c: "Nỗ lực",
          j: "どんな困難[こんなん]に直面[ちょくめん]しても、彼女[かのじょ]は諦[あきら]めることなく前[まえ]に進[すす]み続[つづ]けた。",
          v: "Dù đối mặt với khó khăn nào, cô ấy vẫn tiếp tục tiến về phía trước mà không hề bỏ cuộc.",
        },
        {
          c: "Công nghệ",
          j: "この機械[きかい]は24時間止[じかんと]まることなく稼働[かどう]し続[つづ]けている。",
          v: "Cỗ máy này vẫn tiếp tục vận hành suốt 24 giờ mà không hề dừng lại.",
        },
      ],
      dialogue: {
        a: {
          j: "あの小説家[しょうせつか]は毎年新[まいとしあたら]しい作品[さくひん]を発表[はっぴょう]していますね。",
          v: "Nhà văn đó năm nào cũng cho ra mắt tác phẩm mới nhỉ.",
        },
        b: {
          j: "ええ、80歳[さい]を超[こ]えた今[いま]でも、創作意欲[そうさくいよく]が衰[おとろ]えることなく執筆[しっぴつ]を続[つづ]けています。",
          v: "Vâng, ngay cả bây giờ khi đã ngoài 80 tuổi, ông vẫn tiếp tục cầm bút mà nhiệt huyết sáng tác không hề suy giảm.",
        },
      },
      comp: [
        [
          "〜ことなく",
          "Mà không hề...",
          "Trang trọng, văn viết; nhấn mạnh sự liên tục không bị ngắt quãng.",
        ],
        [
          "〜ないで",
          "Mà không...",
          "Dùng rộng rãi trong giao tiếp đời thường.",
        ],
      ],
    },
    {
      n: 114,
      g: "〜抜く（ぬく）",
      k: "ぬく",
      m: "Làm đến cùng / Vượt qua mọi gian khổ để hoàn thành trọn vẹn...",
      category: "degree",
      fm: "Vます (bỏ ます) + 抜く",
      mc: "Xuyên thủng mọi trở ngại từ đầu đến vạch đích cuối cùng!",
      mt: "Hay gặp: 走り抜く (chạy đến đích), 考え抜く (suy nghĩ thấu đáo), やり抜く (làm đến cùng).",
      nu: "Nhấn mạnh ý chí kiên cường, vượt qua khó khăn để thực hiện hành động cho đến tận cùng.",
      cm: "Chỉ kết hợp với động từ thể hiện sự nỗ lực, kiên trì hoặc suy nghĩ sâu sắc.",
      spec: {
        actor: "Người kiên trì",
        effectShort: "Vượt khó hoàn thành đến cùng",
        acts: [
          {
            title: "Khởi đầu thử thách",
            caption: "Tham gia giải chạy marathon 42km.",
          },
          {
            title: "Kiên trì vượt khó",
            caption: "Không bỏ cuộc giữa chừng (～抜く).",
          },
          {
            title: "Cán đích trọn vẹn",
            caption: "Chạy đến vạch đích cuối cùng!",
          },
        ],
      },
      examples: [
        {
          c: "Thể thao",
          j: "足[あし]が痛[いた]くなったが、最後[さいご]まで諦[あきら]めずに42キロを走り抜[はしりぬ]いた。",
          v: "Tuy chân bị đau nhưng tôi đã không bỏ cuộc và chạy trọn vẹn 42 cây số đến đích.",
        },
        {
          c: "Quyết định",
          j: "一週間[いっしゅうかん]考え抜[かんがえぬ]いた結果[けっか]、自分[じぶん]の会社[かいしゃ]を立[た]ち上[あ]げることに決[き]めた。",
          v: "Kết quả sau một tuần suy nghĩ thấu đáo, tôi quyết định thành lập công ty riêng.",
        },
        {
          c: "Công việc",
          j: "一度引[いちどひ]き受[う]けた仕事[しごと]は、どんなに大変[たいへん]でも責任[せきにん]を持[も]ってやり抜[ぬ]きたい。",
          v: "Công việc một khi đã nhận thì dù vất vả đến mấy tôi cũng muốn có trách nhiệm làm đến cùng.",
        },
      ],
      dialogue: {
        a: {
          j: "難しい資格試験[しかくしけん]の合格[ごうかく]、本当[ほんとう]におめでとうございます！",
          v: "Chúc mừng bạn đã đỗ kỳ thi chứng chỉ khó nhằn nhé!",
        },
        b: {
          j: "ありがとうございます。仕事[しごと]と勉強[べんきょう]の両立[りょうりつ]は大変[たいへん]でしたが、最後[さいご]まで頑張[がんば]り抜[ぬ]いてよかったです。",
          v: "Cảm ơn bạn. Vừa đi làm vừa học rất vất vả nhưng thật tốt vì mình đã cố gắng đến cùng.",
        },
      },
      comp: [
        [
          "〜抜く",
          "Làm đến cùng / Vượt qua mọi khó khăn",
          "Nhấn mạnh ý chí kiên trì vượt trở ngại tới đích.",
        ],
        [
          "〜切る",
          "Làm hết hoàn toàn",
          "Nhấn mạnh việc hoàn tất 100% số lượng hoặc giới hạn.",
        ],
      ],
    },
    {
      n: 115,
      g: "〜切る／〜切れる／〜切れない（きる）",
      k: "きる／きれる／きれない",
      m: "Làm hết hoàn toàn / Có thể (hoặc không thể) làm hết nổi...",
      category: "degree",
      fm: "Vます (bỏ ます) + 切る / 切れる / 切れない",
      mc: "1) V切る: làm cạn sạch 100%. 2) V切れない: nhiều/quá sức nên không làm xuể.",
      mt: "Hay gặp: 読み切る (đọc hết), 使い切る (dùng hết), 数え切れない (nhiều không đếm xuể).",
      nu: "Biểu thị sự hoàn tất trọn vẹn đến mức tối đa (〜切る), hoặc ở dạng phủ định khả năng (〜切れない) diễn tả số lượng quá nhiều hay mức độ vượt sức chịu đựng.",
      cm: "Phân biệt rõ thể chủ động 〜切る (đã làm hết) và thể khả năng phủ định 〜切れない (không thể làm hết).",
      spec: {
        actor: "Người thực hiện",
        effectShort: "Hoàn tất 100% / Không thể xuể",
        acts: [
          {
            title: "Khối lượng công việc",
            caption: "Cuốn tiểu thuyết dày 500 trang.",
          },
          {
            title: "Dồn lực thực hiện",
            caption: "Đọc liền mạch không bỏ sót (～切る).",
          },
          {
            title: "Hoàn thành trọn vẹn",
            caption: "Đọc hết sạch trong 2 ngày.",
          },
        ],
      },
      examples: [
        {
          c: "Đọc sách",
          j: "面白[おもしろ]すぎて、500ページもある長編小説[ちょうへんしょうせつ]を二日間[ふつかかん]で読み切[よみき]った。",
          v: "Hay quá mức nên tôi đã đọc hết sạch cuốn tiểu thuyết dài tới 500 trang chỉ trong hai ngày.",
        },
        {
          c: "Số lượng lớn",
          j: "夜空[よぞら]には数[かぞ]え切[き]れないほどの星[ほし]が輝[かがや]いていた。",
          v: "Trên bầu trời đêm có vô số ngôi sao tỏa sáng nhiều không đếm xuể.",
        },
        {
          c: "Tâm trạng",
          j: "いつも冷静[れいせい]な彼[かれ]が、今日[きょう]は怒[おこ]り切[き]った表情[ひょうじょう]をしていた。",
          v: "Anh ấy vốn lúc nào cũng điềm tĩnh nhưng hôm nay lại mang vẻ mặt giận dữ tột độ.",
        },
      ],
      dialogue: {
        a: {
          j: "テーブルの上[うえ]の料理[りょうり]、全部食[ぜんぶた]べられそうですか？",
          v: "Đồ ăn trên bàn liệu có ăn hết nổi không bạn?",
        },
        b: {
          j: "すごい量[りょう]だね！とても食べ切[たべき]れないから、残[のこ]りは持[も]ち帰[かえ]りにしよう。",
          v: "Lượng đồ ăn nhiều thật đấy! Chắc chắn không ăn hết nổi nên phần còn lại mình gói mang về nhé.",
        },
      },
      comp: [
        [
          "〜切る／〜切れない",
          "Làm hết hoàn toàn / Không làm xuể",
          "Chỉ mức độ hoàn tất 100% hoặc vượt quá khả năng.",
        ],
        [
          "〜抜く",
          "Làm đến cùng vượt gian khổ",
          "Nhấn mạnh nghị lực vượt qua thử thách.",
        ],
      ],
    },
    {
      n: 116,
      g: "〜かける／〜かけだ／〜かけの",
      k: "かける／かけだ／かけの",
      m: "Đang làm dở... (chưa xong) / Bắt đầu... / Suýt nữa thì...",
      category: "time",
      fm: "Vます (bỏ ます) + かける / かけだ / かけの + N",
      mc: "Hành động mới khởi động hoặc đang làm giữa chừng thì dừng lại.",
      mt: "Hay gặp: 読みかけの本 (cuốn sách đang đọc dở), 沈みかけた太陽 (mặt trời đang lặn dần).",
      nu: "1) Hành động đang diễn ra dở dang chưa kết thúc. 2) Hiện tượng vừa mới bắt đầu chuyển biến hoặc suýt xảy ra.",
      cm: "Khi bổ nghĩa trực tiếp cho danh từ dùng 〜かけの (ví dụ: 飲みかけのコーヒー — cốc cà phê uống dở).",
      spec: {
        causeShort: "Bắt đầu hành động A",
        effectShort: "Đang làm dở dang (chưa xong)",
        acts: [
          {
            title: "Khởi động hành động",
            caption: "Đang uống cốc cà phê buổi sáng.",
          },
          {
            title: "Tạm dừng giữa chừng",
            caption: "Trạng thái dang dở (～かけの).",
          },
          {
            title: "Chưa hoàn tất",
            caption: "Cốc cà phê uống dở vẫn đặt trên bàn.",
          },
        ],
      },
      examples: [
        {
          c: "Đời sống",
          j: "机[つくえ]の上[うえ]に、飲[の]みかけのコーヒーが置[お]いたままになっている。",
          v: "Trên bàn vẫn còn đặt nguyên cốc cà phê đang uống dở.",
        },
        {
          c: "Giao tiếp",
          j: "彼[かれ]は何[なに]か言[い]いかけたが、急[きゅう]に口[くち]をつぐんでしまった。",
          v: "Anh ấy định mở lời nói điều gì đó nhưng bỗng nhiên lại im bặt.",
        },
        {
          c: "Thiên nhiên",
          j: "葉[は]が枯[か]れかけているので、急[いそ]いで水[みず]をたっぷりあげた。",
          v: "Vì lá cây đang bắt đầu héo nên tôi vội vàng tưới thật nhiều nước.",
        },
      ],
      dialogue: {
        a: {
          j: "テーブルの上[うえ]にあるその小説[しょうせつ]、片付[かたづ]けてもいい？",
          v: "Cuốn tiểu thuyết trên bàn kia mình dọn đi được không?",
        },
        b: {
          j: "あ、それはまだ読[よ]みかけだから、そのままにしておいてくれる？",
          v: "À, cuốn đó mình vẫn đang đọc dở nên bạn cứ để nguyên đó giúp mình nhé?",
        },
      },
      comp: [
        [
          "〜かける／〜かけの",
          "Đang làm dở / Bắt đầu...",
          "Hành động dang dở chưa xong hoặc mới chớm xảy ra.",
        ],
        [
          "〜っぱなし",
          "Cứ để nguyên trạng thái...",
          "Nhấn mạnh sự cẩu thả, bỏ mặc không thu dọn.",
        ],
      ],
    },
    {
      n: 117,
      g: "〜っぱなし",
      k: "っぱなし",
      m: "Cứ để nguyên trạng thái... (mà không thu dọn, tắt hay xử lý)",
      category: "time",
      f: "Khẩu ngữ · Phê phán nhẹ hoặc miêu tả trạng thái kéo dài",
      fm: "Vます (bỏ ます) + っぱなし（だ・にする・にしておく）",
      mc: "Làm xong bước 1 rồi bỏ mặc luôn không thèm đóng/tắt/dọn!",
      mt: "Hay gặp: 電気をつけっぱなし (bật đèn để nguyên không tắt), ドアを開けっぱなし (mở cửa để toang).",
      nu: "Diễn tả trạng thái đáng lẽ phải kết thúc hoặc thu dọn nhưng lại bị bỏ mặc nguyên như vậy trong thời gian dài, thường hàm ý chê trách sự bất cẩn.",
      cm: "Không dùng cho việc tốt đẹp; mang sắc thái khẩu ngữ.",
      spec: {
        causeShort: "Bật đèn / Mở cửa (A)",
        effectShort: "Bỏ mặc nguyên không tắt/đóng",
        acts: [
          {
            title: "Thực hiện hành động A",
            caption: "Bật điều hòa trong phòng.",
          },
          {
            title: "Bỏ mặc không xử lý",
            caption: "Rời đi mà để nguyên trạng thái (～っぱなし).",
          },
          {
            title: "Trạng thái kéo dài",
            caption: "Điều hòa chạy suốt cả ngày lãng phí.",
          },
        ],
      },
      examples: [
        {
          c: "Đời sống",
          j: "エアコンをつけっぱなしで外出[がいしゅつ]してしまい、電気代[でんきだい]が高[たか]くなった。",
          v: "Tôi lỡ để nguyên điều hòa bật mà đi ra ngoài nên tiền điện tăng vọt.",
        },
        {
          c: "Gia đình",
          j: "脱[ぬ]いだ服[ふく]を床[ゆか]に置[お]きっぱなしにしないで、ちゃんと片付[かたづ]けなさい。",
          v: "Đừng có cởi quần áo ra rồi vứt nguyên trên sàn như thế, hãy dọn dẹp đàng hoàng đi.",
        },
        {
          c: "Sức khỏe",
          j: "一日中立[いちにちじゅうた]ちっぱなしの仕事[しごと]なので、夕方[ゆうがた]になると足[あし]がむくむ。",
          v: "Vì là công việc phải đứng suốt cả ngày nên cứ đến chiều tối là chân lại bị sưng phù.",
        },
      ],
      dialogue: {
        a: {
          j: "あれ、冷蔵庫[れいぞうこ]のドアが開[あ]けっぱなしになっていますよ！",
          v: "Ơ kìa, cửa tủ lạnh đang bị mở toang nguyên kìa!",
        },
        b: {
          j: "うわっ、本当[ほんとう]だ！さっきお茶[ちゃ]を取[と]り出[だ]したとき閉[し]め忘[わす]れたみたい。",
          v: "Úi, thật vậy à! Chắc lúc nãy lấy trà ra mình quên đóng lại rồi.",
        },
      },
      comp: [
        [
          "〜っぱなし",
          "Cứ để nguyên... mà không dọn/tắt",
          "Hàm ý cẩu thả hoặc trạng thái cơ thể kéo dài gây mệt mỏi.",
        ],
        [
          "〜たまま",
          "Vẫn giữ nguyên trạng thái...",
          "Trung tính, chỉ trạng thái không thay đổi.",
        ],
      ],
    },
    {
      n: 118,
      g: "〜がたい",
      k: "がたい",
      m: "Khó mà... (về mặt tâm lý, cảm xúc: khó tin, khó tha thứ, khó hiểu)",
      category: "emotion",
      f: "Trang trọng · Văn viết & Biểu đạt cảm xúc sâu",
      fm: "Vます (bỏ ます) + がたい",
      mc: "Không phải khó về kỹ thuật tay chân, mà là trái tim/lý trí khó chấp nhận nổi!",
      mt: "Bộ 4 kinh điển của N2: 信じがたい (khó tin), 理解しがたい (khó hiểu), 許しがたい (khó tha thứ), 忘れがたい (khó quên).",
      nu: "Diễn tả việc thực hiện hành động nào đó là vô cùng khó khăn xét về mặt tâm lý, tình cảm hoặc nhận thức.",
      cm: "Không dùng cho việc khó về thể chất hay kỹ năng như 'chữ Hán này khó viết' (phải dùng 書きにくい).",
      spec: {
        actor: "Người chứng kiến",
        effectShort: "Tâm lý khó lòng chấp nhận",
        acts: [
          {
            title: "Tiếp nhận sự việc",
            caption: "Nghe tin tức chấn động bất ngờ.",
          },
          {
            title: "Rào cản tâm lý",
            caption: "Lý trí khó lòng chấp nhận (～がたい).",
          },
          {
            title: "Cảm xúc ngỡ ngàng",
            caption: "Thật sự là chuyện khó có thể tin nổi.",
          },
        ],
      },
      examples: [
        {
          c: "Cảm xúc",
          j: "普段[ふだん]とても温厚[おんこう]な彼[かれ]がそんなことを言[い]ったとは、にわかには信[しん]じがたい。",
          v: "Một người bình thường rất ôn hòa như anh ấy mà lại nói ra điều đó thì nhất thời thật khó tin.",
        },
        {
          c: "Kỷ niệm",
          j: "日本[にほん]でのホームステイの経験[けいけん]は、私[わたし]にとって忘[わす]れがたい思[おも]い出[で]だ。",
          v: "Trải nghiệm ở nhà dân bản xứ tại Nhật là kỷ niệm khó quên đối với tôi.",
        },
        {
          c: "Đánh giá",
          j: "お客様[きゃくさま]の信頼[しんらい]を裏切[うらぎ]る行為[こうい]は、社会人[しゃかいじん]として許[ゆる]しがたい。",
          v: "Hành vi phản bội lòng tin của khách hàng là điều khó có thể tha thứ với tư cách người đi làm.",
        },
      ],
      dialogue: {
        a: {
          j: "彼[かれ]の行動[こうどう]の理由[りゆう]、説明[せつめい]を聞[き]いて納得[なっとく]できましたか？",
          v: "Lý do hành động của anh ấy, sau khi nghe giải thích bạn có thấy thuyết phục không?",
        },
        b: {
          j: "正直[しょうじき]なところ、私[わたし]にはちょっと理解[りかい]しがたい部分[ぶぶん]が多[おお]かったです。",
          v: "Nói thật lòng thì đối với mình có nhiều điểm rất khó có thể hiểu nổi.",
        },
      },
      comp: [
        [
          "〜がたい",
          "Khó mà... (về mặt tâm lý/cảm xúc)",
          "Đi với 信じがたい・許しがたい・忘れがたい.",
        ],
        [
          "〜にくい",
          "Khó... (về thao tác/tính chất)",
          "Dùng rộng rãi cho cả thao tác vật lý lẫn tâm lý.",
        ],
      ],
    },
    {
      n: 119,
      g: "〜っこない",
      k: "っこない",
      m: "Đời nào mà / Chắc chắn không thể nào... (khẩu ngữ)",
      category: "probability",
      f: "Khẩu ngữ · Thân mật & Tự tin cao",
      fm: "Vます (bỏ ます) + っこない",
      mc: "Khẳng định 0% khả năng xảy ra một cách tự nhiên trong giao tiếp thân mật.",
      mt: "Hay gặp: できっこない (làm sao mà làm được), わかりっこない (đời nào mà hiểu nổi).",
      nu: "Phủ định mạnh mẽ khả năng xảy ra của sự việc dựa trên phán đoán chủ quan của người nói.",
      cm: "Chỉ dùng trong hội thoại thân mật; không dùng trong bài luận hay giao tiếp trang trọng.",
      spec: {
        actor: "Người bạn",
        effectShort: "Khả năng xảy ra bằng 0%!",
        acts: [
          {
            title: "Nhìn nhận thử thách",
            caption: "Lượng bài tập khổng lồ trong 10 phút.",
          },
          {
            title: "Phán đoán dứt khoát",
            caption: "Khẳng định không thể nào xong (～っこない).",
          },
          {
            title: "Kết luận chắc nịch",
            caption: "Làm sao mà hoàn thành kịp trong 10 phút được!",
          },
        ],
      },
      examples: [
        {
          c: "Học tập",
          j: "こんな大量[たいりょう]の宿題[しゅくだい]、あと10分[ぷん]で終[お]わりっこないよ。",
          v: "Lượng bài tập khổng lồ thế này thì còn 10 phút nữa làm sao mà xong nổi.",
        },
        {
          c: "Giao tiếp",
          j: "一度[いちど]も説明[せつめい]していないのだから、彼[かれ]に事情[じじょう]がわかりっこない。",
          v: "Vì chưa giải thích lần nào nên đời nào anh ấy hiểu được đầu đuôi sự việc.",
        },
        {
          c: "Thể thao",
          j: "練習[れんしゅう]をサボってばかりいたら、試合[しあい]に勝[か]てっこない。",
          v: "Nếu cứ trốn tập luyện suốt thì chắc chắn không thể nào thắng trận đấu được.",
        },
      ],
      dialogue: {
        a: {
          j: "宝くじを買[か]ったんだ！1等[とう]が当[あ]たったら世界一周旅行[せかいいっしゅうりょこう]に行[い]こうよ。",
          v: "Mình mới mua vé số đấy! Nếu trúng giải nhất thì đi du lịch vòng quanh thế giới nhé.",
        },
        b: {
          j: "そう簡単[かんたん]に1等[とう]なんて当[あ]たりっこないよ。夢[ゆめ]を見[み]すぎ！",
          v: "Giải nhất đâu có dễ trúng thế đâu cậu ơi. Mơ mộng quá rồi đấy!",
        },
      },
      comp: [
        [
          "〜っこない",
          "Đời nào / Chắc chắn không thể nào...",
          "Khẩu ngữ thân mật, phủ định hoàn toàn khả năng.",
        ],
        [
          "〜はずがない",
          "Chắc chắn không thể có chuyện...",
          "Dùng được cả văn nói và văn viết dựa trên suy luận logic.",
        ],
      ],
    },
    {
      n: 120,
      g: "〜に違いない（にちがいない）",
      k: "にちがいない",
      m: "Chắc chắn là... (suy đoán có căn cứ vững chắc)",
      category: "probability",
      fm: "V (thể thông thường) / Aい / Aな / N + に違いない",
      mc: "Từ những dấu hiệu quan sát được, người nói tin chắc 95% kết luận là đúng.",
      mt: "Tính từ đuôi な và danh từ kết hợp trực tiếp với に違いない (không thêm だ).",
      nu: "Biểu thị sự phán đoán có độ tin cậy cao của người nói dựa trên bằng chứng, tình huống hoặc suy luận hợp lý.",
      cm: "Không dùng だ trước に違いない (ví dụ: 犯人は彼に違いない, không dùng 彼だに違いない).",
      spec: {
        actor: "Người suy luận",
        effectShort: "Dấu hiệu rõ ràng → Chắc chắn là B",
        acts: [
          {
            title: "Quan sát dấu hiệu",
            caption: "Đèn phòng sáng và giày đặt ở lối vào.",
          },
          {
            title: "Suy luận logic",
            caption: "Không thể sai lệch (～に違いない).",
          },
          {
            title: "Kết luận tin chắc",
            caption: "Chắc chắn anh ấy đã về nhà rồi.",
          },
        ],
      },
      examples: [
        {
          c: "Đời sống",
          j: "玄関[げんかん]に靴[くつ]が並[なら]んでいるから、彼[かれ]はもう帰宅[きたく]しているに違[ちが]いない。",
          v: "Vì giày đang xếp ở lối vào nên chắc chắn anh ấy đã về nhà rồi.",
        },
        {
          c: "Công việc",
          j: "毎日遅[まいにちおそ]くまで残業[ざんぎょう]しているのだから、かなり疲[つか]れているに違[ちが]いない。",
          v: "Ngày nào cũng tăng ca đến muộn nên chắc hẳn anh ấy đang rất mệt mỏi.",
        },
        {
          c: "Du lịch",
          j: "この季節[きせつ]の京都[きょうと]は紅葉[こうよう]が綺麗[きれい]で、観光客[かんこうきゃく]で賑[にぎ]わっているに違[ちが]いない。",
          v: "Kyoto mùa này lá đỏ rất đẹp nên chắc chắn đang nhộn nhịp khách du lịch.",
        },
      ],
      dialogue: {
        a: {
          j: "佐藤[さとう]さん、今日[きょう]は朝からずっと笑顔[えがお]で嬉[うれ]しそうですね。",
          v: "Chị Sato hôm nay từ sáng tới giờ lúc nào cũng cười tươi vẻ vui vẻ nhỉ.",
        },
        b: {
          j: "ええ、きっと何か良[よ]いことがあったに違[ちが]いありませんね。",
          v: "Vâng, chắc chắn là đã có chuyện gì đó rất vui rồi.",
        },
      },
      comp: [
        [
          "〜に違いない",
          "Chắc chắn là...",
          "Suy đoán độ tin cậy cao, dùng được cả văn nói và văn viết.",
        ],
        [
          "〜に相違ない",
          "Không sai vào đâu được",
          "Trang trọng, dùng trong văn viết, điều tra, báo cáo.",
        ],
      ],
    },
    {
      n: 121,
      g: "〜にしろ〜にしろ／〜にせよ〜にせよ",
      k: "にしろ〜にしろ／にせよ〜にせよ",
      m: "Cho dù... hay... đi nữa thì cũng... (kết luận chung cho mọi trường hợp)",
      category: "concession",
      fm: "V (thể thông thường) / Aい / Aな / N + にしろ（・にせよ）〜 にしろ（・にせよ）",
      mc: "Liệt kê hai phương án đối lập A và B để nhấn mạnh: 'Đi đường nào thì cũng phải làm C!'",
      mt: "Cặp kinh điển: 行くにしろ行かないにしろ (dù đi hay không đi), 賛成にせよ反対にせよ (dù tán thành hay phản đối).",
      nu: "Đưa ra hai khả năng tương phản hoặc hai ví dụ tiêu biểu để khẳng định rằng kết luận ở vế sau áp dụng cho cả hai.",
      cm: "Tính từ đuôi な và danh từ kết hợp trực tiếp (không thêm な hay の).",
      spec: {
        actor: "Người điều phối",
        causeShort: "Dù phương án A hay B",
        effectShort: "Vẫn phải tuân thủ C",
        acts: [
          {
            title: "Hai lựa chọn A & B",
            caption: "Đồng ý hay từ chối đề xuất (賛成にせよ反対にせよ).",
          },
          {
            title: "Bao quát cả hai",
            caption: "Cho dù chọn hướng nào (～にせよ～にせよ).",
          },
          {
            title: "Yêu cầu thống nhất C",
            caption: "Cũng phải phản hồi trước hạn chót.",
          },
        ],
      },
      examples: [
        {
          c: "Công sở",
          j: "賛成[さんせい]にせよ反対[はんたい]にせよ、まず自分[じぶん]の意見[いけん]をはっきり述[の]べるべきだ。",
          v: "Cho dù tán thành hay phản đối đi nữa thì trước hết cũng nên trình bày rõ ràng ý kiến của mình.",
        },
        {
          c: "Mua sắm",
          j: "現金[げんきん]にしろカードにしろ、支払[しはら]いの前[まえ]に金額[きんがく]をよく確認[かくにん]してください。",
          v: "Cho dù thanh toán bằng tiền mặt hay thẻ thì cũng vui lòng kiểm tra kỹ số tiền trước khi trả.",
        },
        {
          c: "Học tập",
          j: "日本[にほん]で就職[しゅうしょく]するにしろ大学院[だいがくいん]に進学[しんがく]するにしろ、高[たか]い日本語力[にほんごりょく]が必要[ひつよう]だ。",
          v: "Cho dù xin việc ở Nhật hay học lên cao học thì đều cần năng lực tiếng Nhật cao.",
        },
      ],
      dialogue: {
        a: {
          j: "今度[こんど]の週末[しゅうまつ]のイベント、天候[てんこう]がちょっと心配[しんぱい]ですね。",
          v: "Sự kiện cuối tuần này thời tiết hơi đáng lo nhỉ.",
        },
        b: {
          j: "ええ、実施[じっし]するにしろ延期[えんき]するにしろ、明日[あした]の午前中[ごぜんちゅう]には参加者[さんかしゃ]に連絡[れんらく]しましょう。",
          v: "Vâng, cho dù tổ chức hay hoãn lại thì sáng mai chúng ta cũng hãy liên lạc báo cho người tham gia nhé.",
        },
      },
      comp: [
        [
          "〜にしろ〜にしろ",
          "Cho dù... hay... đi nữa",
          "Liệt kê cặp đối lập trước khi đưa ra yêu cầu/kết luận chung.",
        ],
        [
          "〜にしても",
          "Cho dù là... đi nữa",
          "Có thể dùng đơn lẻ với một giả thiết duy nhất.",
        ],
      ],
    },
    {
      n: 122,
      g: "〜にしたら／〜にすれば／〜にしても",
      k: "にしたら／にすれば／にしても",
      m: "Đứng trên lập trường / Xét từ góc độ của (người khác)...",
      category: "basis",
      fm: "N (danh từ chỉ người / tổ chức) + にしたら / にすれば / にしても",
      mc: "Đặt mình vào đôi giày của người khác để thấu hiểu suy nghĩ của họ.",
      mt: "Chỉ kết hợp với danh từ chỉ người hoặc tập thể người (親にすれば — xét từ góc độ làm cha mẹ).",
      nu: "Đặt mình vào vị trí, hoàn cảnh của một đối tượng khác để suy đoán hoặc giải thích cảm xúc, lập trường của họ.",
      cm: "Không dùng cho chính bản thân người nói (không nói 私にすれば).",
      spec: {
        actor: "Cha mẹ / Đối phương",
        effectShort: "Thấu hiểu từ góc nhìn của họ",
        acts: [
          {
            title: "Đổi góc nhìn",
            caption: "Đặt mình vào vị trí của cha mẹ (親にすれば).",
          },
          {
            title: "Thấu cảm lập trường",
            caption: "Xét từ góc độ đó (～にすれば).",
          },
          {
            title: "Hiểu rõ tâm lý",
            caption: "Chỉ mong con cái luôn khỏe mạnh bình an.",
          },
        ],
      },
      examples: [
        {
          c: "Gia đình",
          j: "親[おや]にすれば、子供[こども]がいくつになっても心配[しんぱい]なものだ。",
          v: "Xét từ góc độ làm cha mẹ thì dù con cái bao nhiêu tuổi vẫn luôn lo lắng.",
        },
        {
          c: "Công sở",
          j: "部下[ぶか]にしたら、上司[じょうし]に質問[しつもん]しづらい雰囲気[ふんいき]が一番困[いちばんこま]る。",
          v: "Đứng trên lập trường của cấp dưới thì bầu không khí khó đặt câu hỏi với cấp trên là điều gây khó khăn nhất.",
        },
        {
          c: "Giáo dục",
          j: "学生[がくせい]にしてみれば、アルバイトと学業[がくぎょう]の両立[りょうりつ]は簡単[かんたん]ではないだろう。",
          v: "Xét từ góc độ của sinh viên thì việc cân bằng giữa làm thêm và học tập hẳn không hề dễ dàng.",
        },
      ],
      dialogue: {
        a: {
          j: "課長[かちょう]、どうしてあんなに細[こま]かく進捗[しんちょく]を確認[かくにん]するんでしょうか。",
          v: "Sao trưởng phòng lại kiểm tra tiến độ chi tiết đến thế nhỉ?",
        },
        b: {
          j: "責任者[せきにんしゃ]である課長[かちょう]にすれば、プロジェクトを絶対[ぜったい]に成功[せいこう]させたいという気持[きも]ちが強[つよ]いんだよ。",
          v: "Đứng ở cương vị người chịu trách nhiệm như trưởng phòng thì anh ấy rất quyết tâm muốn dự án thành công.",
        },
      },
      comp: [
        [
          "〜にしたら／〜にすれば",
          "Xét từ góc độ của...",
          "Đặt mình vào vị trí người khác để thấu hiểu cảm xúc của họ.",
        ],
        [
          "〜にとって",
          "Đối với...",
          "Đánh giá lợi hại, giá trị hoặc tầm quan trọng đối với một đối tượng.",
        ],
      ],
    },
    {
      n: 123,
      g: "〜にしては",
      k: "にしては",
      m: "So với (tiêu chuẩn, dự đoán thông thường về A) thì lại...",
      category: "contrast",
      fm: "V (thể thông thường) / Aい / Aな + (な) / N + にしては",
      mc: "Thực tế B vượt trội (hoặc kém hơn) hẳn so với tiêu chuẩn vốn gắn liền với A!",
      mt: "Hay gặp: 初心者にしては上手だ (so với người mới bắt đầu thì giỏi thật đấy!).",
      nu: "Đưa ra một tiêu chuẩn hoặc thuộc tính A, sau đó bày tỏ sự ngạc nhiên vì thực tế B khác biệt so với mức độ thông thường gắn với A.",
      cm: "Khác với 〜わりに: 〜にしては nhấn mạnh sự đối chiếu với một chuẩn mực/danh nghĩa cụ thể (như tuổi tác, kinh nghiệm).",
      spec: {
        labelA: "Tiêu chuẩn A",
        sideA: "Người mới học 3 tháng",
        labelB: "Thực tế bất ngờ B",
        sideB: "Nói trôi chảy đáng kinh ngạc!",
        acts: [
          {
            title: "Mức chuẩn thông thường A",
            caption: "Mới học tiếng Nhật được 3 tháng.",
          },
          {
            title: "Đối chiếu bất ngờ",
            caption: "So với tiêu chuẩn đó (～にしては).",
          },
          {
            title: "Kết quả vượt kỳ vọng B",
            caption: "Phát âm chuẩn và giao tiếp rất tự nhiên.",
          },
        ],
      },
      examples: [
        {
          c: "Học tập",
          j: "日本[にほん]に来[き]てまだ半年[はんとし]にしては、敬語[けいご]も自然[しぜん]に使[つか]えている。",
          v: "So với việc mới đến Nhật được nửa năm thì bạn ấy sử dụng kính ngữ cũng rất tự nhiên.",
        },
        {
          c: "Sức khỏe",
          j: "祖父[そふ]は85歳[さい]にしては足腰[あしこし]が強[つよ]く、毎日散歩[まいにちさんぽ]を欠[か]かさない。",
          v: "Ông tôi so với tuổi 85 thì chân tay vẫn rất khỏe mạnh, ngày nào cũng đi dạo không bỏ buổi nào.",
        },
        {
          c: "Ẩm thực",
          j: "高級レストランにしては、料理[りょうり]の量[りょう]もサービスも少し物足[ものた]りなかった。",
          v: "So với danh nghĩa là nhà hàng cao cấp thì cả lượng đồ ăn lẫn dịch vụ đều hơi thiếu sót một chút.",
        },
      ],
      dialogue: {
        a: {
          j: "このケーキ、弟[おとうと]が初めて自分[はじめてじぶん]で作[つく]ったんですよ。",
          v: "Chiếc bánh ngọt này là lần đầu tiên em trai mình tự làm đấy.",
        },
        b: {
          j: "えっ、本当[ほんとう]？初めて作[つく]ったにしては、見[み]た目[め]も味[あじ]もプロ並[な]みだね！",
          v: "Hả, thật á? So với lần đầu làm thì cả hình thức lẫn hương vị đều như thợ chuyên nghiệp vậy!",
        },
      },
      comp: [
        [
          "〜にしては",
          "So với tiêu chuẩn A thì lại...",
          "Nhấn mạnh sự chênh lệch so với danh nghĩa, tuổi tác hay kinh nghiệm cụ thể.",
        ],
        [
          "〜わりに",
          "Tuy... nhưng lại (tương đối)...",
          "So sánh tỷ lệ tương xứng giữa hai vế nói chung.",
        ],
      ],
    },
    {
      n: 124,
      g: "〜としたら／〜とすれば／〜とすると",
      k: "としたら／とすれば／とすると",
      m: "Giả sử nếu... thì... (đặt giả thiết để suy luận kết quả)",
      category: "condition",
      fm: "V (thể thông thường) / Aい / Aな + だ / N + だ + としたら（・とすれば・とすると）",
      mc: "Đặt một giả thuyết A trên bàn cờ rồi suy tính bước đi B tiếp theo.",
      mt: "Có thể dùng だ trước としたら sau danh từ và tính từ đuôi な (ví dụ: それが事実だとしたら).",
      nu: "Giả định một tình huống chưa xảy ra hoặc chưa xác thực là đúng, từ đó đưa ra nhận định, suy đoán hoặc kế hoạch ở vế sau.",
      cm: "Vế sau thường đi kèm các biểu hiện suy đoán hoặc ý chí như 〜だろう, 〜はずだ, 〜ことになる.",
      spec: {
        actor: "Người lập kế hoạch",
        causeShort: "Giả sử điều kiện A đúng",
        effectShort: "Suy ra kết quả B",
        acts: [
          {
            title: "Đặt giả thiết A",
            caption: "Giả sử tin đồn đó là sự thật (事実だ).",
          },
          {
            title: "Phân tích hệ quả",
            caption: "Nếu đúng như vậy thì (～としたら).",
          },
          {
            title: "Đưa ra nhận định B",
            caption: "Phải lập tức điều chỉnh lại lịch trình.",
          },
        ],
      },
      examples: [
        {
          c: "Công sở",
          j: "その話[はなし]が本当[ほんとう]だとしたら、来月[らいげつ]のスケジュールを大きく見直[みなお]す必要[ひつよう]がある。",
          v: "Giả sử câu chuyện đó là sự thật thì cần phải xem xét lại toàn bộ lịch trình tháng tới.",
        },
        {
          c: "Tưởng tượng",
          j: "もし1ヶ月間[かげつかん]の自由[じゆう]な休[やす]みがもらえるとしたら、あなたはどこへ行[い]きたいですか。",
          v: "Giả sử nếu được nhận 1 tháng nghỉ tự do thì bạn muốn đi đâu?",
        },
        {
          c: "Suy luận",
          j: "電車[でんしゃ]が予定通[よていどお]り到着[とうちゃく]するとすれば、10分後[ぷんご]には駅[えき]に着[つ]くはずだ。",
          v: "Nếu tàu đến đúng như dự kiến thì 10 phút nữa chắc chắn sẽ tới nhà ga.",
        },
      ],
      dialogue: {
        a: {
          j: "明日[あした]の午前中[ごぜんちゅう]に台風[たいふう]が直撃[ちょくげき]するかもしれないそうです。",
          v: "Nghe nói sáng mai bão có thể đổ bộ trực tiếp đấy.",
        },
        b: {
          j: "そうだとすると、朝[あさ]の通勤時間[つうきんじかん]には電車[でんしゃ]が止[と]まる可能性[かのうせい]が高[たか]いですね。",
          v: "Nếu đúng như vậy thì khả năng cao là tàu điện sẽ ngừng chạy vào giờ đi làm buổi sáng nhỉ.",
        },
      },
      comp: [
        [
          "〜としたら／〜とすれば",
          "Giả sử nếu... thì...",
          "Đặt giả thiết để suy đoán hoặc bàn bạc phương án.",
        ],
        [
          "〜ものなら",
          "Nếu có thể làm được (điều khó)...",
          "Bày tỏ ước muốn trước một giả định gần như bất khả thi.",
        ],
      ],
    },
    {
      n: 125,
      g: "〜ないことには",
      k: "ないことには",
      m: "Nếu không (làm A) thì không thể (đạt được B)...",
      category: "condition",
      fm: "Vない / Aいくない / Aくない / N + でない + ことには",
      mc: "Điều kiện tiên quyết bắt buộc: chưa làm bước A thì đừng mong có kết quả B!",
      mt: "Vế sau luôn là biểu hiện phủ định hoặc bất khả thi (〜ない, 〜わからない, 〜始まらない).",
      nu: "Nhấn mạnh một điều kiện cần thiết phải được đáp ứng trước; nếu thiếu điều kiện đó thì sự việc ở vế sau không thể tiến triển.",
      cm: "Vế sau không dùng câu khẳng định tích cực.",
      spec: {
        actor: "Người thực hiện",
        causeShort: "Nếu chưa làm bước A",
        effectShort: "Không thể biết kết quả B",
        acts: [
          {
            title: "Điều kiện tiên quyết A",
            caption: "Chưa trực tiếp bắt tay vào làm thử (やってみない).",
          },
          {
            title: "Rào cản bắt buộc",
            caption: "Nếu không trải qua bước đó (～ないことには).",
          },
          {
            title: "Chưa thể kết luận B",
            caption: "Thì không thể biết được có hợp hay không.",
          },
        ],
      },
      examples: [
        {
          c: "Hành động",
          j: "何事[なにごと]も実際[じっさい]にやってみないことには、自分[じぶん]に向[む]いているかどうか分からない。",
          v: "Việc gì cũng vậy, nếu không thực sự bắt tay vào làm thử thì không thể biết có hợp với mình hay không.",
        },
        {
          c: "Công sở",
          j: "現場[げんば]の担当者[たんとうしゃ]から直接話[ちょくせつはなし]を聞[き]かないことには、正確な原因[せいかくなげんいん]はつかめない。",
          v: "Nếu không nghe trực tiếp từ người phụ trách hiện trường thì không thể nắm bắt nguyên nhân chính xác.",
        },
        {
          c: "Học tập",
          j: "単語[たんご]や文法[ぶんぽう]の基礎[きそ]を固[かた]めないことには、長文読解[ちょうぶんどっかい]の力は伸びない。",
          v: "Nếu không củng cố nền tảng từ vựng và ngữ pháp thì năng lực đọc hiểu đoạn văn dài không thể tiến bộ.",
        },
      ],
      dialogue: {
        a: {
          j: "新[あたら]しいパソコン、使い心地[つかいごこち]はどうですか？",
          v: "Máy tính mới dùng thấy thế nào bạn?",
        },
        b: {
          j: "まだ初期設定[しょきせってい]を終[お]えたばかりで、もう少し使[つか]ってみないことには何[なん]とも言[い]えないな。",
          v: "Mình mới cài đặt ban đầu xong thôi, nếu chưa dùng thử thêm chút nữa thì chưa thể nhận xét gì được.",
        },
      },
      comp: [
        [
          "〜ないことには",
          "Nếu không (làm A) thì không thể...",
          "Đi sau thể phủ định, nhấn mạnh điều kiện tiên quyết.",
        ],
        [
          "〜を抜きにしては",
          "Nếu thiếu (danh từ A) thì không thể...",
          "Đi sau danh từ chỉ yếu tố trụ cột không thể thiếu.",
        ],
      ],
    },
    {
      n: 126,
      g: "〜をよそに",
      k: "をよそに",
      m: "Bỏ ngoài tai / Bất chấp (sự lo lắng, phản đối, ồn ào xung quanh)...",
      category: "concession",
      f: "Trang trọng · Văn viết & Miêu tả",
      fm: "N + をよそに",
      mc: "Xung quanh lo lắng hay phản đối thế nào mặc kệ, nhân vật chính vẫn thản nhiên làm việc của mình!",
      mt: "Hay gặp: 親の心配をよそに (bỏ ngoài tai nỗi lo của bố mẹ), 周囲の反対をよそに (bất chấp sự phản đối xung quanh).",
      nu: "Diễn tả thái độ phớt lờ, không bận tâm đến cảm xúc, lời khuyên can hay tình hình xung quanh mà cứ hành động theo ý mình.",
      cm: "Danh từ đứng trước thường chỉ cảm xúc hoặc phản ứng của người khác (心配, 期待, 反対, 騒ぎ).",
      spec: {
        actor: "Người hành động độc lập",
        causeShort: "Sự lo lắng xung quanh (A)",
        effectShort: "Thản nhiên làm theo ý mình (B)",
        acts: [
          {
            title: "Phản ứng xung quanh A",
            caption: "Gia đình hết sức lo lắng và khuyên ngăn (親の心配).",
          },
          { title: "Bỏ ngoài tai", caption: "Không hề bận tâm (～をよそに)." },
          {
            title: "Hành động độc lập B",
            caption: "Cậu ấy một mình lên đường khởi nghiệp.",
          },
        ],
      },
      examples: [
        {
          c: "Gia đình",
          j: "両親[りょうしん]の心配[しんぱい]をよそに、息子[むすこ]は大学[だいがく]を休学[きゅうがく]して世界一周[せかいいっしゅう]の旅[たび]に出[で]た。",
          v: "Bỏ ngoài tai nỗi lo lắng của bố mẹ, cậu con trai bảo lưu đại học để lên đường du lịch vòng quanh thế giới.",
        },
        {
          c: "Xã hội",
          j: "周囲[しゅうい]の反対[はんたい]をよそに、その計画[けいかく]は強引[ごういん]に進[すす]められた。",
          v: "Bất chấp sự phản đối của mọi người xung quanh, kế hoạch đó vẫn được thúc đẩy tiến hành.",
        },
        {
          c: "Đời sống",
          j: "外[そと]の激しい雨風[はげしいあめかぜ]をよそに、猫[ねこ]はソファの上[うえ]でぐっすり眠[ねむ]っている。",
          v: "Mặc kệ gió mưa dữ dội bên ngoài, chú mèo vẫn ngủ say sưa trên ghế sofa.",
        },
      ],
      dialogue: {
        a: {
          j: "あの新商品[しんしょうひん]、発売前[はつばいまえ]は不安視[ふあんし]する声[こえ]も多[おお]かったですよね。",
          v: "Sản phẩm mới đó trước khi mở bán cũng có nhiều ý kiến lo ngại nhỉ.",
        },
        b: {
          j: "ええ、そんな周囲[しゅうい]の不安[ふあん]をよそに、発売初日[はつばいしょにち]から記録的[きろくてき]な売[う]れ行[ゆ]きを見せています。",
          v: "Vâng, bất chấp những lo âu xung quanh như thế, nó đang đạt doanh số kỷ lục ngay từ ngày đầu mở bán.",
        },
      },
      comp: [
        [
          "〜をよそに",
          "Bỏ ngoài tai / Bất chấp...",
          "Nhấn mạnh việc phớt lờ cảm xúc, lời khuyên hay sự phản đối của xung quanh.",
        ],
        [
          "〜にもかかわらず",
          "Mặc dù...",
          "Nêu sự thật nghịch lý nói chung giữa hai vế.",
        ],
      ],
    },
    {
      n: 127,
      g: "〜を限りに（をかぎりに）",
      k: "をかぎりに",
      m: "Lấy mốc... làm giới hạn cuối cùng / Hết ngày... là kết thúc hẳn",
      category: "time",
      f: "Trang trọng · Thông báo, Giải nghệ & Đóng cửa",
      fm: "N (danh từ chỉ thời điểm: 今日・今月・今回) + を限りに",
      mc: "Vạch một đường ranh giới cuối cùng tại mốc thời gian A: sau mốc đó là chấm dứt hoàn toàn!",
      mt: "Hay gặp: 今日を限りに (hết hôm nay là kết thúc), 今月末を限りに (hết cuối tháng này là đóng cửa).",
      nu: "Đánh dấu mốc thời gian cuối cùng chấm dứt một công việc, hoạt động, sự nghiệp hoặc thói quen kéo dài trước đó.",
      cm: "Chỉ đi với danh từ chỉ mốc thời gian cụ thể (không dùng với khoảng thời gian như 3日間を限りに).",
      spec: {
        causeShort: "Mốc thời gian cuối cùng A",
        effectShort: "Chấm dứt hoàn toàn từ sau đó",
        acts: [
          {
            title: "Cột mốc cuối cùng A",
            caption: "Ngày cuối cùng của tháng này (今月末).",
          },
          {
            title: "Đặt ranh giới kết thúc",
            caption: "Lấy mốc đó làm giới hạn (～を限りに).",
          },
          {
            title: "Chính thức khép lại",
            caption: "Cửa hàng lâu đời chính thức đóng cửa.",
          },
        ],
      },
      examples: [
        {
          c: "Thông báo",
          j: "長年親[ながねんした]しまれてきたこの書店[しょてん]は、今月末[こんげつまつ]を限[かぎ]りに閉店[へいてん]することになった。",
          v: "Hiệu sách gắn bó suốt nhiều năm qua này đã quyết định đóng cửa vào hết cuối tháng này.",
        },
        {
          c: "Quyết tâm",
          j: "今日[きょう]を限[かぎ]りにタバコときっぱり縁[えん]を切[き]ると家族[かぞく]に誓[ちか]った。",
          v: "Tôi đã thề với gia đình rằng hết ngày hôm nay sẽ dứt khoát từ bỏ thuốc lá.",
        },
        {
          c: "Thể thao",
          j: "あの名選手[めいせんしゅ]は今シーズンを限[かぎ]りに現役[げんえき]を引退[いんたい]すると発表[はっぴょう]した。",
          v: "Cầu thủ danh tiếng đó đã tuyên bố sẽ giải nghệ sau khi kết thúc mùa giải này.",
        },
      ],
      dialogue: {
        a: {
          j: "駅前の老舗[しにせ]の和菓子屋[わがしや]さん、閉[し]まってしまうんですか？",
          v: "Tiệm bánh ngọt truyền thống lâu đời trước nhà ga sắp đóng cửa thật ạ?",
        },
        b: {
          j: "ええ、店主[てんしゅ]の高齢化[こうれいか]のため、来週[らいしゅう]の日曜日[にちようび]を限[かぎ]りに営業[えいぎょう]を終了[しゅうりょう]するそうです。",
          v: "Vâng, vì chủ tiệm đã lớn tuổi nên nghe nói hết Chủ nhật tuần tới sẽ ngừng kinh doanh.",
        },
      },
      comp: [
        [
          "〜を限りに",
          "Hết mốc... là kết thúc hẳn",
          "Chỉ thời điểm cuối cùng chấm dứt một giai đoạn.",
        ],
        [
          "〜をもって",
          "Vào thời điểm... / Bằng...",
          "Trang trọng hơn nữa, hay dùng trong văn bản thông báo hành chính.",
        ],
      ],
    },
    {
      n: 128,
      g: "〜をもって",
      k: "をもって",
      m: "1) Vào thời điểm... (kết thúc trang trọng) / 2) Bằng (phương tiện, cách thức)...",
      category: "basis",
      f: "Rất trang trọng · Thông báo chính thức & Văn bản hành chính",
      fm: "N + をもって",
      mc: "1) Chốt thời điểm kết thúc nghi thức. 2) Công cụ/phương tiện chính thức để truyền đạt.",
      mt: "Hay gặp: 本日をもって閉店します (Đóng cửa từ hết ngày hôm nay), 書面をもってお知らせします (Thông báo bằng văn bản).",
      nu: "Có hai nghĩa trang trọng: xác định mốc thời gian kết thúc chính thức; hoặc chỉ phương tiện, cách thức thực hiện hành động.",
      cm: "Không dùng cho công cụ sinh hoạt hằng ngày như ăn cơm bằng đũa (phải dùng 箸で).",
      spec: {
        actor: "Ban tổ chức / Cơ quan",
        effectShort: "Thông báo chính thức & Phương tiện",
        acts: [
          {
            title: "Căn cứ / Thời điểm A",
            caption: "Thời điểm bế mạc hoặc hình thức văn bản.",
          },
          {
            title: "Xác nhận trang trọng",
            caption: "Áp dụng nghi thức chính thức (～をもって).",
          },
          {
            title: "Tuyên bố hoàn tất B",
            caption: "Thông báo kết thúc buổi lễ trang trọng.",
          },
        ],
      },
      examples: [
        {
          c: "Lễ nghi",
          j: "以上[いじょう]をもちまして、本日の卒業式[そつぎょうしき]を終了[しゅうりょう]いたします。",
          v: "Với phần vừa rồi, buổi lễ tốt nghiệp hôm nay xin phép được khép lại tại đây.",
        },
        {
          c: "Kinh doanh",
          j: "選考結果[せんこうけっか]につきましては、後日書面[ごじつしょめん]をもってお知[し]らせいたします。",
          v: "Về kết quả tuyển chọn, chúng tôi xin phép thông báo bằng văn bản vào ngày sau.",
        },
        {
          c: "Thông báo",
          j: "この定期券[ていきけん]は、今月[こんげつ]31日[にち]をもって有効期限[ゆうこうきげん]が切[き]れます。",
          v: "Vé tháng này sẽ hết hạn sử dụng vào hết ngày 31 tháng này.",
        },
      ],
      dialogue: {
        a: {
          j: "キャンペーンの応募受付[おうぼうけつけ]はいつまでですか？",
          v: "Thời hạn tiếp nhận đăng ký chương trình khuyến mãi là đến bao giờ ạ?",
        },
        b: {
          j: "本日[ほんじつ]の午後5時[ごごじ]をもって受付[うけつけ]を締[し]め切[き]らせていただきます。",
          v: "Chúng tôi xin phép đóng cổng tiếp nhận vào lúc 5 giờ chiều hôm nay ạ.",
        },
      },
      comp: [
        [
          "〜をもって",
          "Vào mốc... / Bằng (văn bản/cách thức)",
          "Rất trang trọng, dùng trong thông báo, diễn văn, thư tín.",
        ],
        [
          "〜で",
          "Bằng / Vào lúc",
          "Dùng thông thường trong giao tiếp hằng ngày.",
        ],
      ],
    },
    {
      n: 129,
      g: "〜にわたり／〜にわたって",
      k: "にわたり／にわたって",
      m: "Trải dài suốt (khoảng thời gian) / Trên phạm vi rộng lớn (không gian, lĩnh vực)...",
      category: "degree",
      f: "Trang trọng · Tin tức, Báo cáo & Văn viết",
      fm: "N + にわたり / にわたって（・にわたる＋N）",
      mc: "Phủ sóng trên một diện tích rộng lớn hoặc kéo dài liên tục suốt nhiều năm/tháng!",
      mt: "Hay gặp: 3年間にわたって (suốt 3 năm trời), 全国にわたって (trên khắp cả nước), 多方面にわたる (trên nhiều lĩnh vực).",
      nu: "Nhấn mạnh quy mô rộng lớn về không gian, phạm vi lĩnh vực hoặc chiều dài liên tục của khoảng thời gian.",
      cm: "Không dùng cho khoảng thời gian ngắn như 5 phút hay không gian hẹp.",
      spec: {
        actor: "Quy mô sự kiện",
        effectShort: "Trải dài suốt thời gian / không gian rộng",
        acts: [
          {
            title: "Điểm khởi đầu",
            caption: "Công trình nghiên cứu bắt đầu từ 5 năm trước.",
          },
          {
            title: "Mở rộng liên tục",
            caption: "Trải dài không gián đoạn (～にわたって).",
          },
          {
            title: "Quy mô rộng lớn",
            caption: "Hoàn thành dự án kéo dài suốt 5 năm.",
          },
        ],
      },
      examples: [
        {
          c: "Nghiên cứu",
          j: "5年間[ねんかん]にわたる調査[ちょうさ]の結果[けっか]、新[あたら]しい事実[じじつ]が明[あき]らかになった。",
          v: "Kết quả của cuộc điều tra kéo dài suốt 5 năm trời đã làm sáng tỏ một sự thật mới.",
        },
        {
          c: "Thời tiết",
          j: "明日[あした]は関東地方[かんとうちほう]から東北地方[とうほくちほう]にかけての広[ひろ]い範囲[はんい]にわたり、大雨[おおあめ]が降[ふ]る見込[みこ]みだ。",
          v: "Ngày mai dự báo sẽ có mưa lớn trên phạm vi rộng trải dài từ vùng Kanto tới vùng Tohoku.",
        },
        {
          c: "Kinh doanh",
          j: "彼女[かのじょ]は教育[きょういく]から福祉[ふくし]まで、多方面[たほうめん]にわたって活躍[かつやく]している。",
          v: "Cô ấy đang hoạt động tích cực trên nhiều lĩnh vực rộng lớn từ giáo dục đến phúc lợi xã hội.",
        },
      ],
      dialogue: {
        a: {
          j: "この歴史ドラマは撮影[さつえい]にかなり時間[じかん]がかかったそうですね。",
          v: "Bộ phim truyền hình lịch sử này nghe nói mất rất nhiều thời gian quay nhỉ.",
        },
        b: {
          j: "ええ、企画[きかく]から完成[かんせい]まで約2年[やくねん]にわたって制作[せいさく]された大作[たいさく]なんですよ。",
          v: "Vâng, đó là tác phẩm quy mô lớn được sản xuất kéo dài suốt khoảng 2 năm từ khâu lên kế hoạch đến khi hoàn thành đấy.",
        },
      },
      comp: [
        [
          "〜にわたって",
          "Trải dài suốt / Trên phạm vi rộng",
          "Nhấn mạnh quy mô lớn về thời gian, không gian hoặc lĩnh vực.",
        ],
        [
          "〜を通じて",
          "Suốt / Thông qua",
          "Dùng với mốc thời gian trọn vẹn như 一年を通じて (suốt cả năm).",
        ],
      ],
    },
    {
      n: 130,
      g: "〜に至るまで（にいたるまで）",
      k: "にいたるまで",
      m: "Cho đến tận (chi tiết nhỏ nhất / giai đoạn cuối cùng)...",
      category: "degree",
      f: "Trang trọng · Văn viết & Miêu tả tỉ mỉ",
      fm: "N / V (thể từ điển) + に至るまで",
      mc: "Bao quát toàn bộ từ tổng thể lớn cho đến tận những ngóc ngách nhỏ nhặt nhất!",
      mt: "Hay gặp: 細部に至るまで (cho đến tận từng chi tiết nhỏ), 足のつま先に至るまで (tới tận đầu ngón chân).",
      nu: "Nhấn mạnh phạm vi tác động rộng lớn đến mức chạm tới cả những phần chi tiết nhỏ nhất hoặc điểm kết thúc sau cùng.",
      cm: "Thường đi kèm cấu trúc 〜から〜に至るまで (từ... cho đến tận...).",
      spec: {
        actor: "Người tỉ mỉ",
        effectShort: "Chạm tới từng chi tiết nhỏ nhất",
        acts: [
          {
            title: "Tổng thể bên ngoài",
            caption: "Kiểm tra toàn bộ cấu trúc tòa nhà.",
          },
          {
            title: "Đi sâu từng ngóc ngách",
            caption: "Không bỏ sót điểm nào (～に至るまで).",
          },
          {
            title: "Hoàn hảo từng chi tiết",
            caption: "Chăm chút tỉ mỉ đến từng hoa văn nhỏ.",
          },
        ],
      },
      examples: [
        {
          c: "Kiến trúc",
          j: "この伝統建築[でんとうけんちく]は、屋根[やね]の形[かたち]から壁[かべ]の模様[もよう]の細部[さいぶ]に至[いた]るまで丁寧[ていねい]に作[つく]られている。",
          v: "Công trình kiến trúc truyền thống này được chế tác tỉ mỉ từ hình dáng mái nhà cho đến tận chi tiết nhỏ của hoa văn trên tường.",
        },
        {
          c: "Công việc",
          j: "イベントの企画[きかく]から当日[とうじつ]の運営[うんえい]に至[いた]るまで、すべて自分[じぶん]たちで準備[じゅんび]した。",
          v: "Từ khâu lên ý tưởng sự kiện cho đến tận khâu vận hành trong ngày tổ chức, tất cả đều do chúng tôi tự chuẩn bị.",
        },
        {
          c: "Đời sống",
          j: "彼[かれ]は服装[ふくそう]から言葉遣[ことばづか]いに至[いた]るまで、いつも清潔感[せいけつかん]がある。",
          v: "Anh ấy từ trang phục cho đến tận cách ăn nói lúc nào cũng toát lên vẻ chỉn chu.",
        },
      ],
      dialogue: {
        a: {
          j: "新[あたら]しいホテルのサービスはどうでしたか？",
          v: "Dịch vụ của khách sạn mới thế nào bạn?",
        },
        b: {
          j: "部屋の設備[せつび]からアメニティの品揃[しなぞろ]えに至[いた]るまで、本当[ほんとう]に行[い]き届[とど]いていましたよ。",
          v: "Từ trang thiết bị trong phòng cho đến tận các đồ dùng cá nhân nhỏ nhất đều được chuẩn bị vô cùng chu đáo.",
        },
      },
      comp: [
        [
          "〜に至るまで",
          "Cho đến tận (chi tiết nhỏ/cuối cùng)",
          "Trang trọng, nhấn mạnh phạm vi bao quát tới từng chi tiết.",
        ],
        ["〜まで", "Đến / Ngay cả", "Thông dụng trong mọi ngữ cảnh hằng ngày."],
      ],
    },
    {
      n: 131,
      g: "〜のみならず",
      k: "のみならず",
      m: "Không chỉ... mà còn... (văn phong trang trọng)",
      category: "addition",
      f: "Trang trọng · Văn viết, Tin tức & Diễn văn",
      fm: "V (thể thông thường) / Aい / Aな + (である) / N + (である) + のみならず",
      mc: "Bản nâng cấp trang trọng của 〜だけでなく: không dừng ở A mà lan rộng sang B!",
      mt: "Thường đi cặp với 〜も hoặc 〜までも ở vế sau.",
      nu: "Biểu thị rằng phạm vi không chỉ giới hạn ở yếu tố A mà còn mở rộng sang yếu tố B có tầm ảnh hưởng lớn hơn.",
      cm: "Danh từ kết hợp trực tiếp với のみならず (không dùng の).",
      spec: {
        actor: "Phóng viên / Chuyên gia",
        effectShort: "Không chỉ A mà còn mở rộng ra B",
        acts: [
          {
            title: "Phạm vi ban đầu A",
            caption: "Nổi tiếng tại Nhật Bản (国内のみならず).",
          },
          {
            title: "Mở rộng quy mô",
            caption: "Không chỉ dừng lại ở đó (～のみならず).",
          },
          {
            title: "Lan tỏa toàn cầu B",
            caption: "Được yêu thích ở cả nước ngoài.",
          },
        ],
      },
      examples: [
        {
          c: "Văn hóa",
          j: "この映画[えいが]は日本国内[にほんこくない]のみならず、海外[かいがい]でも高[たか]く評価[ひょうか]されている。",
          v: "Bộ phim này không chỉ trong nước Nhật mà còn được đánh giá cao ở cả nước ngoài.",
        },
        {
          c: "Xã hội",
          j: "環境問題[かんきょうもんだい]は一国[いっこく]のみならず、地球全体[ちきゅうぜんたい]で取り組むべき課題[かだい]だ。",
          v: "Vấn đề môi trường không chỉ của riêng một quốc gia mà là bài toán toàn cầu cần chung tay giải quyết.",
        },
        {
          c: "Kinh doanh",
          j: "新システムを導入[どうにゅう]したことで、作業効率[さぎょうこうりつ]のみならず社員[しゃいん]の満足度[まんぞくど]も向上[こうじょう]した。",
          v: "Nhờ áp dụng hệ thống mới, không chỉ hiệu suất công việc mà mức độ hài lòng của nhân viên cũng được nâng cao.",
        },
      ],
      dialogue: {
        a: {
          j: "今度[こんど]の健康セミナーは社員[しゃいん]だけが対象[たいしょう]ですか？",
          v: "Hội thảo sức khỏe sắp tới chỉ dành cho nhân viên công ty thôi ạ?",
        },
        b: {
          j: "いいえ、社員[しゃいん]のみならず、ご家族[かぞく]の皆様[みなさま]にもご参加[さんか]いただけます。",
          v: "Không, không chỉ nhân viên mà cả các thành viên trong gia đình cũng có thể tham gia ạ.",
        },
      },
      comp: [
        [
          "〜のみならず",
          "Không chỉ... mà còn...",
          "Rất trang trọng, dùng trong văn viết, báo chí, phát biểu.",
        ],
        [
          "〜ばかりか",
          "Không chỉ... mà thậm chí còn...",
          "Nhấn mạnh yếu tố bổ sung bất ngờ hoặc vượt trội hơn.",
        ],
      ],
    },
    {
      n: 132,
      g: "〜かわりに",
      k: "かわりに",
      m: "Thay cho / Đổi lại thì / Bù lại thì...",
      category: "contrast",
      fm: "V (thể thông thường) / Aい / Aな + な / N + の + かわりに",
      mc: "1) Đóng vai trò thay thế cho A. 2) Cân bằng hai mặt: có điểm trừ A nhưng bù lại có điểm cộng B!",
      mt: "Khi mang nghĩa 'bù lại thì', vế A và vế B đối lập nhau về tính chất (giá đắt nhưng bù lại chất lượng bền).",
      nu: "1) Thực hiện hành động B thay thế cho việc A. 2) Đánh đổi hoặc bù đắp: chấp nhận mặt hạn chế A để đổi lấy ưu điểm B.",
      cm: "Trước かわりに: danh từ thêm の (母のかわりに), tính từ đuôi な thêm な (静かなかわりに).",
      spec: {
        labelA: "Điểm hạn chế A",
        sideA: "Hơi xa nhà ga",
        labelB: "Điểm bù lại B",
        sideB: "Yên tĩnh & Tiền thuê rẻ!",
        acts: [
          {
            title: "Khía cạnh thứ nhất A",
            caption: "Căn hộ hơi xa ga tàu một chút.",
          },
          {
            title: "Cân bằng bù đắp",
            caption: "Đổi lại / Bù lại thì (～かわりに).",
          },
          {
            title: "Ưu điểm bù lại B",
            caption: "Không gian yên tĩnh và giá thuê hợp lý.",
          },
        ],
      },
      examples: [
        {
          c: "Đời sống",
          j: "このアパートは駅[えき]から少[すこ]し遠[とお]いかわりに、家賃[やちん]が安[やす]くて静[しず]かだ。",
          v: "Căn hộ này hơi xa nhà ga một chút nhưng bù lại tiền thuê rẻ và yên tĩnh.",
        },
        {
          c: "Giao tiếp",
          j: "英語[えいご]を教[おし]えてもらうかわりに、私[わたし]は彼[かれ]に日本語[にほんご]を教[おし]えている。",
          v: "Đổi lại việc được anh ấy dạy tiếng Anh, tôi dạy tiếng Nhật cho anh ấy.",
        },
        {
          c: "Công việc",
          j: "体調不良[たいちょうふりょう]の同僚[どうりょう]のかわりに、私[わたし]が資料[しりょう]を作成[さくせい]した。",
          v: "Thay cho người đồng nghiệp bị ốm, tôi đã soạn thảo tài liệu.",
        },
      ],
      dialogue: {
        a: {
          j: "明日[あした]の引っ越しの手伝[てつだ]い、本当[ほんとう]にありがとうね！",
          v: "Cảm ơn bạn rất nhiều vì ngày mai sang giúp mình chuyển nhà nhé!",
        },
        b: {
          j: "いいよ、そのかわり、作業[さぎょう]が終[お]わったら美味しいラーメンをご馳走[ちそう]してね！",
          v: "Không có gì đâu, bù lại thì sau khi dọn xong khao mình một bữa ramen thật ngon nhé!",
        },
      },
      comp: [
        [
          "〜かわりに",
          "Thay cho / Bù lại thì...",
          "Dùng được cho cả nghĩa thay thế, trao đổi và bù trừ ưu nhược điểm.",
        ],
        [
          "〜に代わって",
          "Thay mặt cho / Thay thế cho",
          "Trang trọng, dùng khi đảm nhận vai trò thay người khác.",
        ],
      ],
    },
    {
      n: 133,
      g: "〜というものではない",
      k: "というものではない",
      m: "Không phải cứ... là được / Không hẳn là... (phủ nhận suy nghĩ đơn giản hóa)",
      category: "concession",
      fm: "V (thể thông thường) / Aい / Aな + (だ) / N + (だ) + というものではない",
      mc: "Phản bác lối nghĩ phiến diện: 'Đừng tưởng chỉ cần làm A là giải quyết xong mọi chuyện!'",
      mt: "Hay gặp: お金さえあれば幸せというものではない (Không phải cứ có tiền là hạnh phúc).",
      nu: "Phủ nhận một quan niệm đơn giản hóa, nhấn mạnh rằng bản chất sự việc phức tạp hơn thế chứ không chỉ dừng ở điều kiện A.",
      cm: "Thường đi kèm các từ nhấn mạnh ở vế trước như 〜さえ〜ば hoặc 〜だけで.",
      spec: {
        actor: "Người phân tích",
        causeShort: "Chỉ cần có yếu tố A",
        effectShort: "Không phải cứ thế là đủ!",
        acts: [
          {
            title: "Quan niệm đơn giản A",
            caption: "Tưởng rằng cứ học thuộc lòng là giao tiếp giỏi.",
          },
          {
            title: "Phản biện sâu sắc",
            caption: "Không hẳn là như vậy (～というものではない).",
          },
          {
            title: "Nhìn nhận toàn diện",
            caption: "Cần phải luyện tập sử dụng thực tế nữa.",
          },
        ],
      },
      examples: [
        {
          c: "Học tập",
          j: "単語[たんご]をたくさん覚[おぼ]えれば、それだけで外国語[がいこくご]が話[はな]せるようになるというものではない。",
          v: "Không phải cứ học thuộc thật nhiều từ vựng là chỉ với chừng đó đã nói được ngoại ngữ đâu.",
        },
        {
          c: "Công việc",
          j: "商品[しょうひん]は値段[ねだん]が安[やす]ければ売[う]れるというものではない。品質[ひんしつ]やデザインも重要[じゅうよう]だ。",
          v: "Sản phẩm không phải cứ giá rẻ là sẽ bán được. Chất lượng và thiết kế cũng rất quan trọng.",
        },
        {
          c: "Đời sống",
          j: "謝[あやま]ればそれで済[す]むというものではない。誠意[せいい]ある行動[こうどう]を示[しめ]すことが大切[たいせつ]だ。",
          v: "Không phải cứ xin lỗi là xong chuyện đâu. Điều quan trọng là phải thể hiện hành động chân thành.",
        },
      ],
      dialogue: {
        a: {
          j: "テスト前[まえ]に一夜漬[いちやづ]けで暗記[あんき]すれば合格[ごうかく]できますよね？",
          v: "Trước kỳ thi chỉ cần học nhồi nhét một đêm là đỗ được đúng không ạ?",
        },
        b: {
          j: "いや、ただ丸暗記[まるあんき]すればいいというものではないよ。内容[ないよう]を本質的[ほんしつてき]に理解[りかい]しないとね。",
          v: "Không đâu, không phải cứ học vẹt thuộc lòng là được đâu. Phải hiểu bản chất nội dung mới được.",
        },
      },
      comp: [
        [
          "〜というものではない",
          "Không phải cứ... là được",
          "Phủ nhận quan niệm đơn giản hóa, phiến diện.",
        ],
        [
          "〜とは限らない",
          "Không hẳn là / Chưa chắc đã...",
          "Phủ nhận tính tuyệt đối (có trường hợp ngoại lệ).",
        ],
      ],
    },
    {
      n: 134,
      g: "〜とは限らない（とはかぎらない）",
      k: "とはかぎらない",
      m: "Không hẳn là / Chưa chắc đã... (luôn có trường hợp ngoại lệ)",
      category: "concession",
      fm: "V (thể thông thường) / Aい / Aな + (だ) / N + (だ) + とは限らない",
      mc: "Phủ định từng phần: 'Đúng là nhiều trường hợp như vậy, nhưng không phải lúc nào cũng 100%!'",
      mt: "Rất hay đi kèm 必ずしも (không nhất thiết lúc nào cũng...).",
      nu: "Phủ nhận tính tuyệt đối của một nhận định phổ biến, chỉ ra rằng vẫn tồn tại những ngoại lệ khác.",
      cm: "Khi dùng với danh từ hoặc tính từ đuôi な có thể giữ hoặc bỏ だ (ví dụ: 有名だとは限らない / 有名とは限らない).",
      spec: {
        actor: "Người phản biện",
        causeShort: "Nhận định phổ biến A",
        effectShort: "Không phải lúc nào cũng đúng!",
        acts: [
          {
            title: "Suy nghĩ thông thường A",
            caption: "Đồ đắt tiền thì chắc chắn chất lượng tốt.",
          },
          {
            title: "Nêu ngoại lệ",
            caption: "Không hẳn lúc nào cũng vậy (～とは限らない).",
          },
          {
            title: "Kết luận khách quan",
            caption: "Vẫn có món đắt nhưng không hợp nhu cầu.",
          },
        ],
      },
      examples: [
        {
          c: "Tiêu dùng",
          j: "高[たか]いものだからといって、必ずしも長持[ながも]ちするとは限[かぎ]らない。",
          v: "Không phải cứ là đồ đắt tiền thì nhất thiết sẽ dùng được bền lâu.",
        },
        {
          c: "Thời tiết",
          j: "天気予報[てんきよほう]で晴[は]れと言[い]っていても、雨[あめ]が降[ふ]らないとは限[かぎ]らない。",
          v: "Dù dự báo thời tiết bảo trời nắng nhưng cũng chưa chắc trời sẽ không mưa.",
        },
        {
          c: "Công việc",
          j: "経験[けいけん]が豊富[ほうふ]な人[ひと]が、常[つね]に最善[さいぜん]の判断[はんだん]ができるとは限[かぎ]らない。",
          v: "Người giàu kinh nghiệm không hẳn lúc nào cũng đưa ra được phán đoán tốt nhất.",
        },
      ],
      dialogue: {
        a: {
          j: "人気[にんき]の映画[えいが]だから、きっと誰[だれ]が見[み]ても面白[おもしろ]いですよね。",
          v: "Vì là phim nổi tiếng nên chắc chắn ai xem cũng thấy hay nhỉ.",
        },
        b: {
          j: "うーん、好みは人[ひと]それぞれだから、みんなが面白[おもしろ]いと思[おも]うとは限[かぎ]らないよ。",
          v: "Ừm, sở thích mỗi người mỗi khác nên chưa chắc tất cả mọi người đều thấy hay đâu.",
        },
      },
      comp: [
        [
          "〜とは限らない",
          "Không hẳn là / Chưa chắc đã...",
          "Phủ định từng phần, nhấn mạnh vẫn có ngoại lệ.",
        ],
        [
          "〜わけではない",
          "Không phải là... (giải thích tránh hiểu lầm)",
          "Làm rõ sự thật để người nghe không hiểu sai.",
        ],
      ],
    },
    {
      n: 135,
      g: "〜ざるを得ない（ざるをえない）",
      k: "ざるをえない",
      m: "Đành phải / Buộc phải làm... (dù trong lòng không muốn)",
      category: "emotion",
      f: "Trang trọng · Văn viết, Công sở & Phát biểu",
      fm: "Vない (bỏ ない) + ざるを得ない ※ する → せざるを得ない",
      mc: "Bản thân không muốn làm nhưng hoàn cảnh ép buộc nên đành phải làm.",
      mt: "Nhớ ngoại lệ quan trọng nhất trong đề thi N2: する chia thành せざるを得ない (không dùng しざる).",
      nu: "Diễn tả trạng thái tâm lý miễn cưỡng: người nói không hề mong muốn thực hiện hành động nhưng do tình thế khách quan nên không còn lựa chọn nào khác.",
      cm: "Chia sai động từ する thành しざるを得ない (đúng phải là せざるを得ない).",
      spec: {
        actor: "Ban tổ chức",
        effectShort: "Không muốn nhưng buộc phải làm",
        acts: [
          {
            title: "Mong muốn ban đầu",
            caption: "Rất muốn tổ chức sự kiện ngoài trời đúng lịch.",
          },
          {
            title: "Áp lực hoàn cảnh",
            caption: "Bão lớn ập tới không còn lựa chọn khác (～ざるを得ない).",
          },
          {
            title: "Quyết định miễn cưỡng",
            caption: "Đành phải thông báo hủy bỏ sự kiện.",
          },
        ],
      },
      examples: [
        {
          c: "Công sở",
          j: "台風[たいふう]が接近[せっきん]しているため、明日[あした]の屋外[おくがい]イベントは中止[ちゅうし]せざるを得[え]ない。",
          v: "Vì bão đang tiến đến gần nên sự kiện ngoài trời ngày mai đành phải hủy bỏ.",
        },
        {
          c: "Kinh doanh",
          j: "原材料費[げんざいりょうひ]の高騰[こうとう]により、来月[らいげつ]から商品[しょうひん]の価格[かかく]を値上[ねあ]げせざるを得[え]なくなった。",
          v: "Do chi phí nguyên vật liệu tăng vọt, từ tháng sau chúng tôi buộc phải tăng giá sản phẩm.",
        },
        {
          c: "Đời sống",
          j: "終電[しゅうでん]を逃[のが]してしまったので、高[たか]くてもタクシーで帰[かえ]らざるを得[え]ない。",
          v: "Vì đã lỡ mất chuyến tàu cuối nên dù đắt tôi cũng đành phải bắt taxi về nhà.",
        },
      ],
      dialogue: {
        a: {
          j: "来月[らいげつ]の社員旅行[しゃいんりょこう]、鈴木[すずき]さんは参加[さんか]できますか？",
          v: "Chuyến du lịch công ty tháng tới anh Suzuki có tham gia được không ạ?",
        },
        b: {
          j: "残念[ざんねん]ですが、ちょうど重要[じゅうよう]な会議[かいぎ]と重[かさ]なってしまい、欠席[けっせき]せざるを得[え]ないんです。",
          v: "Rất tiếc nhưng lại trùng đúng vào cuộc họp quan trọng nên tôi đành phải vắng mặt.",
        },
      },
      comp: [
        [
          "〜ざるを得ない",
          "Đành phải / Buộc phải...",
          "Trang trọng, nhấn mạnh tâm lý miễn cưỡng vì hoàn cảnh ép buộc.",
        ],
        [
          "〜なければならない",
          "Phải...",
          "Nghĩa vụ hoặc sự cần thiết thông thường, không nhất thiết miễn cưỡng.",
        ],
      ],
    },
    {
      n: 136,
      g: "〜かねる",
      k: "かねる",
      m: "Khó lòng mà / Không thể... (từ chối lịch sự vì khó xử hoặc ngoài khả năng)",
      category: "emotion",
      f: "Rất trang trọng · Kính ngữ thương mại & Dịch vụ",
      fm: "Vます (bỏ ます) + かねる（・かねます）",
      mc: "Muốn giúp nhưng vì quy định hoặc tình thế khó xử nên đành từ chối khéo.",
      mt: "Cặp từ kinh điển ở quầy dịch vụ Nhật: わかりかねます (khó lòng nắm rõ), お答えしかねます (khó lòng trả lời).",
      nu: "Cách diễn đạt lịch sự, mềm mỏng khi từ chối yêu cầu của khách hàng hoặc bày tỏ rằng bản thân không đủ thẩm quyền thực hiện.",
      cm: "Không nhầm với 〜かねない (có nguy cơ gây ra hậu quả xấu). 〜かねる mang nghĩa 'khó lòng / không thể'.",
      spec: {
        actor: "Nhân viên CSKH",
        effectShort: "Khó lòng đáp ứng (Từ chối khéo)",
        acts: [
          {
            title: "Nhận yêu cầu",
            caption: "Khách hàng đề nghị đổi trả sản phẩm đã mở bao bì.",
          },
          {
            title: "Cân nhắc quy định",
            caption: "Vướng nguyên tắc nên khó xử (～かねます).",
          },
          {
            title: "Từ chối lịch sự",
            caption: "Bày tỏ thiện chí nhưng không thể thực hiện.",
          },
        ],
      },
      examples: [
        {
          c: "Dịch vụ",
          j: "一度開封[いちどかいふう]された商品[しょうひん]の返品[へんぴん]はお受[う]けしかねます。",
          v: "Chúng tôi khó lòng chấp nhận việc đổi trả đối với sản phẩm đã mở bao bì.",
        },
        {
          c: "Công sở",
          j: "私一人[わたしひとり]の判断[はんだん]では決[き]めかねますので、上司[じょうし]に相談[そうだん]してからお返事[へんじ]いたします。",
          v: "Chỉ với phán đoán của riêng tôi thì khó lòng quyết định được, nên tôi xin phép hỏi ý kiến cấp trên rồi trả lời ạ.",
        },
        {
          c: "Hội thoại",
          j: "詳[くわ]しい事情[じじょう]を知[し]らないので、どちらが正[ただ]しいとは言[い]いかねる。",
          v: "Vì không biết rõ đầu đuôi sự việc nên tôi khó lòng nói bên nào đúng.",
        },
      ],
      dialogue: {
        a: {
          j: "すみません、こちらの資料[しりょう]のコピーを1部[ぶ]いただけますか？",
          v: "Xin lỗi, tôi có thể xin 1 bản sao của tài liệu này được không ạ?",
        },
        b: {
          j: "申[もう]し訳[わけ]ございません。社外秘[しゃがいひ]の書類[しょるい]のため、お渡[わた]ししかねます。",
          v: "Thành thật xin lỗi quý khách. Vì đây là tài liệu lưu hành nội bộ nên chúng tôi không thể gửi bản sao được ạ.",
        },
      },
      comp: [
        [
          "〜かねる",
          "Khó lòng mà / Không thể...",
          "Từ chối lịch sự, giảm nhẹ cảm giác thẳng thừng.",
        ],
        [
          "〜かねない",
          "Rất có thể dẫn tới (việc xấu)",
          "Cảnh báo rủi ro tiêu cực có khả năng xảy ra.",
        ],
      ],
    },
    {
      n: 137,
      g: "〜てならない",
      k: "てならない",
      m: "Vô cùng... / Cảm thấy... không nguôi (cảm xúc tự nhiên trào dâng)",
      category: "emotion",
      f: "Trang trọng · Văn viết & Tâm sự sâu lắng",
      fm: "Vて / Aい(くて) / Aな(で) + ならない",
      mc: "Cảm xúc sâu lắng tự nhiên nảy sinh trong lòng mà không thể ngăn lại.",
      mt: "Thường đi với các từ chỉ cảm xúc nội tâm: 残念でならない (vô cùng đáng tiếc), 気がかりでならない (lo lắng khôn nguôi).",
      nu: "Biểu thị một cảm xúc, suy nghĩ tự nhiên dâng lên mãnh liệt trong tâm trí người nói. Trang trọng và giàu chất văn hơn 〜てたまらない.",
      cm: "Không dùng với cảm giác thể chất đơn thuần như đói bụng hay buồn ngủ (lúc đó dùng 〜てたまらない).",
      spec: {
        actor: "Người mẹ",
        effectShort: "Cảm xúc dâng trào không nguôi",
        acts: [
          {
            title: "Nghĩ về đối tượng",
            caption: "Nhớ đến con trai sống tự lập ở thành phố.",
          },
          {
            title: "Cảm xúc tự nhiên nảy sinh",
            caption: "Nỗi lo lắng dâng lên tự nhiên (～てならない).",
          },
          { title: "Nỗi niềm sâu lắng", caption: "Cảm thấy lo âu khôn nguôi." },
        ],
      },
      examples: [
        {
          c: "Gia đình",
          j: "一人[ひとり]で都会[とかい]へ出[で]た息子[むすこ]のことが心配[しんぱい]でならない。",
          v: "Tôi cảm thấy lo lắng khôn nguôi cho cậu con trai một mình lên thành phố sinh sống.",
        },
        {
          c: "Tiếc nuối",
          j: "あと一点[いってん]で合格[ごうかく]を逃[のが]してしまい、残念[ざんねん]でならない。",
          v: "Chỉ thiếu đúng một điểm mà trượt mất kỳ thi, tôi thấy vô cùng đáng tiếc.",
        },
        {
          c: "Kỷ niệm",
          j: "卒業[そつぎょう]アルバムを見[み]ていると、学生時代[がくせいじだい]が懐[なつ]かしくてならない。",
          v: "Hễ nhìn cuốn kỷ yếu tốt nghiệp là tôi lại thấy nhớ thời sinh viên da diết.",
        },
      ],
      dialogue: {
        a: {
          j: "来月[らいげつ]から海外[かいがい]の支社[ししゃ]に転勤[てんきん]するそうですね。",
          v: "Nghe nói từ tháng sau anh sẽ chuyển công tác sang chi nhánh nước ngoài ạ?",
        },
        b: {
          j: "ええ、新[あたら]しい挑戦[ちょうせん]に期待[きたい]する一方[いっぽう]で、家族[かぞく]と離[はな]れるのが寂[さび]しくてなりません。",
          v: "Vâng, một mặt kỳ vọng vào thử thách mới, nhưng mặt khác tôi cũng thấy buồn vô cùng khi phải xa gia đình.",
        },
      },
      comp: [
        [
          "〜てならない",
          "Vô cùng... / ...không nguôi",
          "Trang trọng, thiên về cảm xúc tinh thần tự nhiên phát sinh.",
        ],
        [
          "〜てたまらない",
          "...không chịu nổi",
          "Khẩu ngữ, dùng được cho cả cảm giác thể chất (đau, ngứa, buồn ngủ).",
        ],
      ],
    },
    {
      n: 138,
      g: "〜ずにはいられない",
      k: "ずにはいられない",
      m: "Không thể kiềm lòng được / Không nhịn được mà phải làm...",
      category: "emotion",
      fm: "Vない (bỏ ない) + ずにはいられない ※ する → せずにはいられない",
      mc: "Cảm xúc bộc phát mạnh đến mức lý trí không kìm nén nổi hành động tự nhiên!",
      mt: "Nhớ ngoại lệ: する → せずにはいられない (tương đương 〜ないではいられない).",
      nu: "Diễn tả một hành động hoặc phản ứng tự nhiên bộc phát không thể kiềm chế được do cảm xúc, thói quen hoặc lương tâm thúc đẩy.",
      cm: "Chia sai する thành しずにはいられない (đúng phải là せずにはいられない).",
      spec: {
        actor: "Khán giả",
        effectShort: "Không kìm nén nổi cảm xúc",
        acts: [
          {
            title: "Tác động cảm xúc",
            caption: "Xem một bộ phim hài cực kỳ duyên dáng.",
          },
          {
            title: "Mất khả năng kìm nén",
            caption: "Không nhịn được phản ứng (～ずにはいられない).",
          },
          {
            title: "Hành động bộc phát",
            caption: "Bật cười thành tiếng ngay lập tức.",
          },
        ],
      },
      examples: [
        {
          c: "Cảm xúc",
          j: "そのお笑い番組[わらいばんぐみ]はあまりにも面白[おもしろ]くて、笑[わら]わずにはいられなかった。",
          v: "Chương trình hài đó buồn cười quá mức khiến tôi không nhịn được mà bật cười thành tiếng.",
        },
        {
          c: "Trách nhiệm",
          j: "困[こま]っている人[ひと]を見[み]ると、つい声[こえ]をかけて手助[てだす]けせずにはいられない性格[せいかく]だ。",
          v: "Hễ thấy người gặp khó khăn là tính tôi lại không kìm được mà cất tiếng giúp đỡ ngay.",
        },
        {
          c: "Suy nghĩ",
          j: "最近[さいきん]の異常気象[いじょうきしょう]のニュースを見[み]ると、地球[ちきゅう]の将来[しょうらい]を心配[しんぱい]せずにはいられない。",
          v: "Khi xem tin tức về thời tiết cực đoan gần đây, tôi không thể không lo lắng cho tương lai Trái Đất.",
        },
      ],
      dialogue: {
        a: {
          j: "あの映画[えいが]のラストシーン、感動的[かんどうてき]でしたね。",
          v: "Cảnh kết của bộ phim đó cảm động thật đấy nhỉ.",
        },
        b: {
          j: "ええ、あまりにも切[せつ]なくて、涙[なみだ]を流[なが]さずにはいられませんでした。",
          v: "Vâng, xúc động quá mức nên mình đã không kìm được mà rơi nước mắt.",
        },
      },
      comp: [
        [
          "〜ずにはいられない",
          "Không kìm được mà phải...",
          "Bộc phát hành động tự nhiên vì cảm xúc/thói quen không nhịn nổi.",
        ],
        [
          "〜ざるを得ない",
          "Đành phải / Buộc phải...",
          "Miễn cưỡng làm vì hoàn cảnh bên ngoài ép buộc.",
        ],
      ],
    },
    {
      n: 139,
      g: "〜てたまらない",
      k: "てたまらない",
      m: "...không chịu nổi / Vô cùng... (cảm giác thể chất hoặc cảm xúc mãnh liệt)",
      category: "degree",
      fm: "Vて / Aい(くて) / Aな(で) + たまらない",
      mc: "Mức độ vượt ngưỡng chịu đựng của cơ thể hoặc tâm trí!",
      mt: "Dùng được cho cả cảm giác thể chất (喉が渇いてたまらない — khát nước không chịu nổi) lẫn cảm xúc (嬉しくてたまらない — vui không tả xiết).",
      nu: "Nhấn mạnh mức độ cực kỳ cao của cảm giác cơ thể (đau, ngứa, nóng, buồn ngủ) hoặc cảm xúc cá nhân khiến người nói cảm thấy bức bối, khó kiềm chế.",
      cm: "Dùng cho cảm giác/cảm xúc của chính người nói; khi nói về người khác cần thêm 〜ようだ / 〜らしい.",
      spec: {
        actor: "Người trải nghiệm",
        effectShort: "Vượt ngưỡng chịu đựng!",
        acts: [
          {
            title: "Kích thích tăng dần",
            caption: "Chạy bộ giữa trưa nắng gắt.",
          },
          {
            title: "Chạm ngưỡng cực đại",
            caption: "Vượt mức chịu đựng (～てたまらない).",
          },
          {
            title: "Phản ứng mãnh liệt",
            caption: "Khát nước không chịu nổi, muốn uống ngay.",
          },
        ],
      },
      examples: [
        {
          c: "Cảm giác cơ thể",
          j: "真夏[まなつ]の炎天下[えんてんか]を歩[ある]いたので、喉[のど]が渇[かわ]いてたまらない。",
          v: "Vì đi bộ dưới trời nắng gắt giữa mùa hè nên tôi khát nước không chịu nổi.",
        },
        {
          c: "Cảm xúc vui sướng",
          j: "第一志望[だいいちしぼう]の大学[だいがく]に合格[ごうかく]できて、嬉[うれ]しくてたまらない。",
          v: "Đỗ được vào trường đại học nguyện vọng 1 nên tôi vui mừng không tả xiết.",
        },
        {
          c: "Hồi hộp",
          j: "明日[あした]の遠足[えんそく]が楽[たの]しみでたまらず、今夜[こんや]はなかなか眠[ねむ]れそうにない。",
          v: "Háo hức mong chờ chuyến dã ngoại ngày mai không chịu nổi nên tối nay chắc tôi khó ngủ mất.",
        },
      ],
      dialogue: {
        a: {
          j: "昨日[きのう]は徹夜[てつや]でレポートを書[か]いていたんでしょう？大丈夫[だいじょうぶ]？",
          v: "Hôm qua cậu thức trắng đêm viết báo cáo đúng không? Ổn không đấy?",
        },
        b: {
          j: "うん、提出[ていしゅつ]は終[お]わったけど、今[いま]は眠[ねむ]くてたまらないよ。",
          v: "Ừ, nộp xong rồi nhưng giờ mình buồn ngủ không chịu nổi nữa rồi.",
        },
      },
      comp: [
        [
          "〜てたまらない",
          "...không chịu nổi / Vô cùng...",
          "Dùng được cho cả cảm giác thể chất lẫn cảm xúc mạnh mẽ.",
        ],
        [
          "〜てならない",
          "Vô cùng... / ...không nguôi",
          "Trang trọng hơn, chỉ dùng cho cảm xúc nội tâm sâu lắng.",
        ],
      ],
    },
  ];

  window.N2Data.registerBatch(batch4Raw.map(window.N2Data.hydrate));
})();
