/* =====================================================================
   CASE STUDY TỪNG DỰ ÁN (trang chi tiết)
   ---------------------------------------------------------------------
   Dự án nào CHƯA có ở đây → web tự dựng trang từ summary / challenge /
   solution / gallery trong content.js.

   Mỗi dự án gồm:
     tagline : 1 câu nói việc thiết kế giải quyết (dưới tên dự án)
     scope   : phạm vi công việc (hiện ở hàng thông tin)
     hero    : ảnh lớn đầu trang, mặc định "cover" (= cover.jpg)
     blocks  : các khối theo thứ tự cuộn, đổi thứ tự thoải mái

   Các loại khối (t = type):
     { t: "text",   label, head, body }               chữ: nhãn + tiêu đề trái, nội dung phải
     { t: "row",    cols, r, items, cap }             một hàng ảnh
     { t: "colors", label, head, body, items }        bảng màu
     { t: "quote",  text, by }                        trích dẫn (chỉ dùng khi có lời thật)
     { t: "gallery", label, head, body, rows }        phần ứng dụng, nền đổi sang màu dự án
     { t: "list",   label, head, items }              đầu ra / deliverables
     { t: "site",   desktop, mobile, video, bg, cap }  website cuộn trong khung trên nền ảnh mờ
              desktop/mobile: số ảnh chụp dài cả trang (vd "01"), video: file quay màn hình (vd "site.mp4"),
              bg: ảnh nền (vd "cover"), mặc định màu dự án

   Hàng ảnh (cols):
     "12"     1 ảnh tràn ngang        → ảnh điểm nhấn          (gợi ý 2400 × 1350, 16:9)
     "6-6"    2 ảnh bằng nhau         → cặp cần so sánh        (mỗi ảnh 1200 × 1500, 4:5)
     "8-4"    ảnh lớn + ảnh nhỏ       → bối cảnh + chi tiết    (lớn 2000 × 1250, nhỏ 1000 × 1250)
     "4-8"    như trên, đảo bên
     "4-4-4"  3 ảnh bằng nhau         → bộ sản phẩm / series   (mỗi ảnh 1200 × 1500, 4:5)
     "c"      1 ảnh ở giữa, hẹp hơn   → ảnh dọc / poster
   r: tỉ lệ khung cho hàng 12 / 6-6 / 4-4-4 / c (mặc định: 12 = 16/9, còn lại 4/5)
   items: [{ n: "05", note: "mô tả ảnh cần làm" }]  → file assets/projects/<slug>/05.jpg
          chưa có file thì web hiện ô xám ghi note + tỉ lệ + đường dẫn (chính là wireframe)
   ===================================================================== */

window.CASES = {

  yehub: {
    tagline: "Từ một sân chơi kết nối mọi người thành đối tác đồng hành cùng doanh nghiệp.",
    scope: "Làm mới nhận diện · Logo · Ứng dụng",
    hero: "cover",
    blocks: [
      { t: "text", label: "Giới thiệu", head: "Một nơi để mọi người gặp nhau",
        body: "Yehub ban đầu được hình dung là một không gian đơn giản để kết nối mọi người, từ trẻ em đến người lớn, tạo ra những khoảnh khắc nhỏ mà ý nghĩa mỗi ngày. Theo thời gian, Yehub lớn lên thành một đơn vị giúp thương hiệu tiếp cận và gắn kết với chính khách hàng của họ." },

      { t: "text", label: "Thách thức", head: "Vẫn vui, nhưng đủ chững chạc để làm đối tác",
        body: "Bộ nhận diện cũ rất gần gũi, nhưng nhiều chi tiết mang tính trẻ con. Khi Yehub bắt đầu làm việc với doanh nghiệp, thương hiệu cần trưởng thành hơn mà không đánh mất niềm vui đã làm nên tên tuổi." },

      { t: "row", cols: "6-6", cap: "Trước — sau: Yehub ban đầu và Yehub & Partners",
        items: [{ n: "01", note: "Logo Yehub ban đầu (Yeh) trên nền kem" },
                { n: "02", note: "Logo Yehub & Partners trên nền kem" }] },

      { t: "text", label: "Ý tưởng", head: "Chữ Y là một nụ cười",
        body: "Logo gốc lấy cảm hứng từ tiếng reo “Yeh!” trong những khoảnh khắc vui nhỏ: hoàn thành một việc, nhận lương, được chạy ra sân chơi. Nét cong của chữ Y vẽ thành nụ cười. Bản mới giữ nụ cười đó làm điểm nhận diện chính." },

      { t: "row", cols: "8-4",
        items: [{ n: "03", note: "Board ý tưởng: “Yeh!” + nụ cười → chữ Y" },
                { n: "04", note: "Cận cảnh chi tiết chữ Y" }] },

      { t: "text", label: "Giải pháp", head: "Bớt trẻ con, thêm chữ Partners",
        body: "Tinh giản các chi tiết mang tính trẻ con, giữ nhịp chữ mềm và màu cam ấm. Phần “& Partners” bổ sung giá trị hợp tác, minh bạch, hỗ trợ và cùng phát triển, để logo đứng vững cả trên tài liệu làm việc với đối tác." },

      { t: "colors", label: "Màu sắc", head: "Cam ấm làm chủ đạo",
        body: "Màu cam giữ cảm giác vui và thân thiện của Yehub ban đầu; vàng dùng làm điểm nhấn cho các ấn phẩm vui chơi.",
        items: [{ name: "Cam Yehub", hex: "#F4A60B" }, { name: "Vàng Happy", hex: "#FBC702" },
                { name: "Kem", hex: "#FFF6E5" }, { name: "Nâu đậm", hex: "#3C2923" }] },

      { t: "gallery", label: "Ứng dụng", head: "Nhận diện trên các điểm chạm",
        body: "Từ website đến ấn phẩm văn phòng và mạng xã hội, nụ cười chữ Y xuất hiện nhất quán ở mọi nơi khách hàng gặp Yehub.",
        rows: [
          { cols: "12", items: [{ n: "05", note: "Mockup website Yehub" }] },
          { cols: "6-6", items: [{ n: "06", note: "Danh thiếp / văn phòng phẩm" }, { n: "07", note: "Bài đăng mạng xã hội" }] },
          { cols: "4-8", items: [{ n: "08", note: "Chi tiết: huy hiệu / sticker" }, { n: "09", note: "Ảnh ứng dụng ngoài đời (biển, standee…)" }] }
        ] },

      { t: "list", label: "Đầu ra", head: "Những gì đã bàn giao",
        items: ["Logo Yehub & Partners và các biến thể", "Hệ màu và kiểu chữ", "Mockup website", "Ấn phẩm văn phòng", "Mẫu bài đăng mạng xã hội"] }
    ]
  }
  ,

  "mot-ngay-binh-thuong": {
    tagline: "Một logo vẽ tay kể đúng con người của host, không cần đến chân dung.",
    scope: "Logo · Nhận diện podcast · Mẫu truyền thông",
    hero: "cover",
    blocks: [
      { t: "text", label: "Giới thiệu", head: "Podcast về những ngày rất bình thường",
        body: "Một Ngày Bình Thường là podcast của BTV Leo, kể về những câu chuyện đời thường mà ai cũng thấy mình trong đó. Dự án cần một logo và bộ nhận diện để podcast xuất hiện nhất quán trên trình phát, video và mạng xã hội." },

      { t: "text", label: "Thách thức", head: "Có dấu ấn của host, nhưng không phải ảnh chân dung",
        body: "Logo cần mang nét riêng của Leo mà không đưa hẳn gương mặt, không cầu kì, vẫn gần gũi và tích cực như tinh thần của chương trình." },

      { t: "row", cols: "6-6", cap: "Phác thảo nhân vật từ những nét đặc trưng của host",
        items: [{ n: "01", r: "1000/1248" }, { n: "02", r: "1000/1248" }] },

      { t: "text", label: "Ý tưởng", head: "Tóc, kính, râu, micro và một bong bóng thoại",
        body: "Mái tóc, chân mày, mắt kính và bộ râu được cách điệu bằng nét vẽ tay. Micro và bong bóng hội thoại ghép vào khuôn mặt, cùng nhau tạo thành chữ LEO." },

      { t: "row", cols: "12", r: "2000/1480", items: [{ n: "03", note: "Phác thảo có chú thích ý tưởng" }] },
      { t: "row", cols: "6-6", r: "16/9", cap: "Dựng khối đầu chính diện và nghiêng trước khi vẽ nét",
        items: [{ n: "04" }, { n: "05" }] },
      { t: "row", cols: "12", r: "16/9", cap: "Thử chữ viết tay cho tên chương trình", items: [{ n: "06" }] },

      { t: "text", label: "Giải pháp", head: "Hai màu: tĩnh lặng và ấm áp",
        body: "Nét vẽ tay giữ cảm giác gần gũi. Xanh navy cho sự tĩnh lặng, vàng gold cho sự ấm áp, đủ nổi bật khi thu nhỏ trên ảnh bìa tập podcast." },

      { t: "row", cols: "c", r: "2000/1822", items: [{ n: "07", note: "Logo hoàn chỉnh" }] },

      { t: "colors", label: "Màu sắc", head: "Navy và vàng gold",
        items: [{ name: "Xanh navy", hex: "#0D286D" }, { name: "Vàng gold", hex: "#FFC801" },
                { name: "Kem", hex: "#F6F0E2" }, { name: "Xanh rêu", hex: "#006360" }] },

      { t: "gallery", label: "Ứng dụng", head: "Từ trình phát đến từng tập video",
        body: "Logo đi cùng dải chữ uốn lượn chạy qua thumbnail video, mẫu bài đăng và trình phát, để người nghe nhận ra chương trình ở bất kì nền tảng nào.",
        rows: [
          { cols: "12", items: [{ n: "08", note: "Thumbnail video tập 1" }] },
          { cols: "6-6", r: "4/3", items: [{ n: "09", note: "Trình phát podcast" }, { n: "10", note: "Logo trên giấy" }] },
          { cols: "6-6", r: "16/9", items: [{ n: "11", note: "Mẫu bài đăng Facebook" }, { n: "12", note: "Mẫu Reels / Story" }] },
          { cols: "8-4", items: [{ n: "13", note: "Ảnh host ở phòng thu, có logo trên micro / áo" }, { n: "14", note: "Sticker / huy hiệu logo" }] }
        ] },

      { t: "list", label: "Đầu ra", head: "Những gì đã bàn giao",
        items: ["Logo vẽ tay và các biến thể", "Hệ màu và kiểu chữ Montserrat Alternates", "Thumbnail video", "Mẫu bài đăng Facebook, Instagram, Reels", "Mockup trình phát podcast"] }
    ]
  },

  vietmoney: {
    tagline: "Một bộ quy chuẩn đủ chặt để nhiều đội cùng làm ra một VietMoney.",
    scope: "Brand guideline · Ấn phẩm văn phòng · Social · Website",
    hero: "cover",
    blocks: [
      { t: "text", label: "Giới thiệu", head: "Brand guideline cho một dịch vụ tài chính",
        body: "Bộ hướng dẫn thương hiệu đầy đủ cho VietMoney: logo, kiểu chữ, bảng màu, hoa văn, ấn phẩm văn phòng, mẫu social, khung video và hệ thống giao diện website." },

      { t: "text", label: "Thách thức", head: "Tin cậy, bền vững, tử tế, và nhất quán",
        body: "Thương hiệu phải thể hiện được tinh thần của một dịch vụ tài chính đáng tin, đồng thời đủ chi tiết để nhiều đội trong và ngoài công ty áp dụng giống nhau." },

      { t: "row", cols: "12", r: "16/9", items: [{ n: "01", note: "Bìa brandbook" }] },

      { t: "text", label: "Ý tưởng", head: "Bàn tay nâng đỡ khách hàng",
        body: "Ba giá trị Chân thành, Tử tế, Tin cậy & bền vững được gói vào hình ảnh bàn tay nâng đỡ. Hình bàn tay trở thành hoa văn chạy xuyên suốt mọi ấn phẩm." },

      { t: "row", cols: "12", r: "16/9", items: [{ n: "02", note: "Ý nghĩa logo" }] },
      { t: "row", cols: "6-6", r: "16/9", cap: "Hệ thống logo và quy cách sử dụng",
        items: [{ n: "03" }, { n: "04" }] },

      { t: "text", label: "Giải pháp", head: "Đỏ tận tâm, chữ chắc chắn",
        body: "Màu đỏ làm chủ đạo cho sự tận tâm. Montserrat Bold mang cảm giác vững chắc. Mỗi quy tắc đi kèm ví dụ đúng và sai để người dùng tự kiểm tra." },

      { t: "colors", label: "Màu sắc", head: "Đỏ VietMoney làm chủ đạo",
        items: [{ name: "Đỏ VietMoney", hex: "#E50001" }, { name: "Đỏ đậm", hex: "#B70000" },
                { name: "Hồng nhạt", hex: "#FBE3E4" }, { name: "Trắng", hex: "#FFFFFF" }] },

      { t: "row", cols: "6-6", r: "16/9", cap: "Kiểu chữ và hoa văn bàn tay",
        items: [{ n: "05" }, { n: "06" }] },

      { t: "gallery", label: "Ứng dụng", head: "Từ phong bì đến trang chủ",
        body: "Bộ quy chuẩn được áp dụng lên ấn phẩm văn phòng, mẫu trình chiếu, bài đăng mạng xã hội, khung video và giao diện website.",
        rows: [
          { cols: "12", r: "2000/1299", items: [{ n: "07", note: "Bộ ấn phẩm văn phòng" }] },
          { cols: "6-6", r: "2000/1299", items: [{ n: "08", note: "Giấy tiêu đề" }, { n: "09", note: "Danh thiếp và phong bì" }] },
          { cols: "6-6", r: "16/9", items: [{ n: "10", note: "Mẫu bài đăng" }, { n: "11", note: "Thumbnail video" }] },
          { cols: "12", r: "16/9", items: [{ n: "12", note: "Template website: trang chủ" }] },
          { cols: "8-4", items: [{ n: "13", note: "Website trên laptop (ảnh mockup)" }, { n: "14", note: "Bài đăng thật trên điện thoại" }] }
        ] },

      { t: "list", label: "Đầu ra", head: "Những gì đã bàn giao",
        items: ["Brand guideline đầy đủ", "Hệ thống logo và quy cách dùng", "Ấn phẩm văn phòng", "Mẫu trình chiếu, bài đăng, khung video", "Hệ thống bố cục và template website"] }
    ]
  },

  "an-scent": {
    tagline: "Biến một bản phân tích marketing dài thành một trang web đọc nhẹ như mùi hương.",
    scope: "Website · UI · Trình bày chiến lược",
    hero: "cover",
    blocks: [
      { t: "text", label: "Giới thiệu", head: "AN nghĩa là bình an",
        body: "Website trình bày chiến lược marketing B2B cho thương hiệu hương thơm AN Scent, dự án cuối khoá tại Solvay Brussels School. Mùi hương được xem như một khoảng lặng giữa nhịp sống vội." },

      { t: "row", cols: "8-4",
        items: [{ n: "01", note: "Mockup laptop: trang chủ AN Scent" }, { n: "02", note: "Mockup điện thoại: một trang con" }] },

      { t: "text", label: "Thách thức", head: "Thị trường, persona, KPI… trên một trang web",
        body: "Nội dung gốc là một bản phân tích dài gồm thị trường, persona, hành trình mua hàng và KPI. Thách thức là làm nó dễ đọc và có cảm xúc, thay vì một bản báo cáo." },

      { t: "text", label: "Ý tưởng", head: "Ba chương: Awakening, Analysis, Answer",
        body: "Nội dung được chia thành ba chương như ba nốt của một mùi hương. Mỗi chương có nhịp hình ảnh và chữ riêng, khoảng trắng rộng để người đọc thở." },

      { t: "site", desktop: "03", video: "site.mp4", bg: "cover" },

      { t: "row", cols: "4-4-4", cap: "Các chương khác — bấm để cuộn xem",
        items: [{ n: "04", r: "1280/6041" }, { n: "05", r: "1280/6729" }, { n: "06", r: "1280/12411" }] },

      { t: "text", label: "Giải pháp", head: "Màu đất, chữ thoáng, ảnh mềm",
        body: "Bảng màu kem, be và nâu gợi chất liệu tự nhiên. Số liệu được dựng thành biểu đồ đơn giản, xen kẽ với ảnh sản phẩm để giữ cảm xúc." },

      { t: "colors", label: "Màu sắc", head: "Màu của gỗ và giấy",
        items: [{ name: "Kem", hex: "#EDE8E1" }, { name: "Xanh xám nhạt", hex: "#EEF1E4" },
                { name: "Be", hex: "#B5A59C" }, { name: "Nâu", hex: "#5D3B31" }] },

      { t: "gallery", label: "Giao diện", head: "Từng trang của AN Scent",
        rows: [
          { cols: "6-6", items: [{ n: "07", r: "640/1691" }, { n: "08", note: "Trang bài viết" }] },
          { cols: "12", items: [{ n: "09", note: "Moodboard / ảnh sản phẩm AN Scent" }] }
        ] },

      { t: "list", label: "Đầu ra", head: "Những gì đã bàn giao",
        items: ["Website prototype trên Figma", "Hệ màu và kiểu chữ", "Biểu đồ trình bày số liệu", "Bố cục các trang chương"] }
    ]
  },

  /* AQUA: chỉ hình, chữ bổ sung sau */
  aqua: {
    tagline: "",
    scope: "Key visual · POSM · Social",
    hero: "cover",
    blocks: [
      { t: "row", cols: "12", r: "2400/1282", items: [{ n: "01", note: "Master KV" }] },
      { t: "row", cols: "12", r: "2560/667", items: [{ n: "02", note: "Banner 2560×667" }] },
      { t: "gallery", label: "Ứng dụng",
        rows: [
          { cols: "c", r: "938/1400", items: [{ n: "03", note: "Social post chính" }] },
          { cols: "4-4-4", r: "1/1", items: [{ n: "04" }, { n: "05" }, { n: "06" }] },
          { cols: "6-6", r: "1/1", items: [{ n: "07", note: "Social post" }, { n: "08", note: "Wobbler" }] },
          { cols: "6-6", r: "1240/1754", items: [{ n: "09", note: "Leaflet mặt trước" }, { n: "10", note: "Leaflet mặt sau" }] },
          { cols: "3-3", items: [{ n: "11", note: "Standee 60×140", r: "1114/2600", full: true }, { n: "12", note: "Standee 80×180", r: "1155/2600", full: true }] }
        ] }
    ]
  },

  "dat-butter": {
    tagline: "Bốn vị bơ, một gia đình bao bì dễ nhận ra trên kệ.",
    scope: "Bao bì · Brochure · Poster",
    hero: "cover",
    blocks: [
      { t: "text", label: "Giới thiệu", head: "Bao bì cho bốn vị Đạt Butter",
        body: "Thiết kế bao bì cho bốn vị sản phẩm, đi kèm brochure và bộ poster giới thiệu." },

      { t: "row", cols: "12", r: "2/1", items: [{ n: "01", note: "Leaflet và bộ poster" }] },

      { t: "text", label: "Ý tưởng", head: "Mỗi vị một màu, chung một khung",
        body: "Các vị dùng chung bố cục và nhân vật, chỉ đổi màu nền để người mua phân biệt nhanh mà vẫn thấy chúng thuộc cùng một thương hiệu." },

      { t: "row", cols: "6-6", items: [{ n: "02", note: "Bao bì vị 1" }, { n: "03", note: "Bao bì vị 2" }] },
      { t: "row", cols: "6-6", items: [{ n: "04", note: "Bao bì vị 3" }, { n: "05", note: "Bao bì vị 4" }] },

      { t: "gallery", label: "Ứng dụng", head: "Brochure và poster",
        rows: [
          { cols: "8-4", items: [{ n: "06", note: "Brochure trải phẳng" }, { n: "07", note: "Cận cảnh chi tiết brochure" }] },
          { cols: "4-4-4", items: [{ n: "08", note: "Poster 1" }, { n: "09", note: "Poster 2" }, { n: "10", note: "Poster 3" }] }
        ] },

      { t: "list", label: "Đầu ra", head: "Những gì đã bàn giao",
        items: ["Bao bì 4 vị", "Brochure", "Bộ poster"] }
    ]
  },

  innity: {
    tagline: "Mỗi năm một tấm thiệp, để lời chúc Tết của Innity được giữ lại lâu hơn.",
    scope: "Thiệp Tết · Bao lì xì · Minh hoạ",
    hero: "cover",
    blocks: [
      { t: "text", label: "Giới thiệu", head: "Thiệp và lì xì Tết, 2021–2025",
        body: "Thiệp chúc Tết và bao lì xì Innity gửi khách hàng, đối tác và nhân viên mỗi dịp năm mới." },

      { t: "row", cols: "12", r: "2000/1333", items: [{ n: "01", note: "Thiệp Tết 2025" }] },

      { t: "text", label: "Tết 2025", head: "Một cái Tết thật “slay”",
        body: "Năm Ất Tỵ, chú rắn được dựng từ những mảng hình học màu rực, đi cùng chữ “Slay” bắt trend. Mặt sau là trò chơi tìm chữ: ba từ đầu tiên bạn thấy là câu thần chú cho năm 2025." },

      { t: "row", cols: "6-6", r: "1800/1100", cap: "Hai phiên bản màu mặt trước",
        items: [{ n: "02" }, { n: "03" }] },
      { t: "row", cols: "6-6", r: "1800/1100", cap: "Mặt sau: lời chúc gửi khách hàng và gửi nhân viên",
        items: [{ n: "04" }, { n: "05" }] },

      { t: "colors", label: "Màu sắc", head: "Rực rỡ như ngày đầu năm",
        items: [{ name: "Đỏ", hex: "#EF2F2E" }, { name: "Xanh cốm", hex: "#B0CD49" },
                { name: "Vàng chanh", hex: "#FFFF47" }, { name: "Xanh dương", hex: "#0000FC" }] },

      { t: "gallery", label: "Các năm trước", head: "2021–2024",
        rows: [
          { cols: "4-4-4", items: [{ n: "06", note: "Thiệp Tết 2021" }, { n: "07", note: "Thiệp Tết 2022" }, { n: "08", note: "Thiệp Tết 2023" }] },
          { cols: "8-4", items: [{ n: "09", note: "Thiệp Tết 2024" }, { n: "10", note: "Cận cảnh chi tiết minh hoạ" }] },
          { cols: "6-6", items: [{ n: "11", note: "Bao lì xì (mặt trước)" }, { n: "12", note: "Bộ bao lì xì các năm" }] }
        ] },

      { t: "list", label: "Đầu ra", head: "Những gì đã bàn giao",
        items: ["Thiệp chúc Tết khách hàng", "Thiệp chúc Tết nhân viên", "Bao lì xì", "Minh hoạ con giáp theo năm"] }
    ]
  }
  ,

  "yehub-mid-autumn": {
    tagline: "Một website sự kiện Trung Thu, chạy mượt trên cả máy tính lẫn điện thoại.",
    scope: "Website sự kiện · UI · Desktop & Mobile",
    hero: "cover",
    blocks: [
      { t: "text", label: "Giới thiệu", head: "Trung Thu cùng Yehub",
        body: "Website sự kiện Trung Thu của Yehub & Partners, thiết kế song song cho máy tính và điện thoại." },
      { t: "site", desktop: "01", mobile: "02", video: "site.mp4", bg: "cover" },
      { t: "row", cols: "8-4", items: [{ n: "03", note: "Cận cảnh một section nổi bật (desktop)" }, { n: "04", note: "Cận cảnh minh hoạ / chi tiết" }] },
      { t: "list", label: "Đầu ra", head: "Những gì đã bàn giao",
        items: ["Giao diện desktop", "Giao diện mobile", "Minh hoạ và hình ảnh sự kiện"] }
    ]
  }

};
