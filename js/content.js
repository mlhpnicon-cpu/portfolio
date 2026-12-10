/* =====================================================================
   NỘI DUNG PORTFOLIO v2 (BẢN WIREFRAME)
   ---------------------------------------------------------------------
   • Chữ: sửa trong dấu "..."
   • Ảnh: bỏ file vào đúng đường dẫn ghi trong ô xám trên web là tự hiện
   • level (mức hiển thị):
       "featured" = Nổi bật  → phần Graphic lăn chuột + trang chi tiết đầy đủ
       "normal"   = Thường   → lưới Tất cả dự án
       "archive"  = Lưu trữ  → danh sách "Dự án khác" ở cuối
       "hidden"   = Ẩn       → không hiện
   • Thứ tự trong file = thứ tự trên web (trong từng mức)
   ===================================================================== */

window.PORTFOLIO = {
  profile: {
    name: "Mai Phương",
    nameLines: ["MAI", "PHƯƠNG"],
    role: "Senior Graphic Designer",
    role2: "Video Editor",
    intro: "Hơn 8 năm làm việc trong lĩnh vực thiết kế đồ họa, mình không ngừng mở rộng khả năng sáng tạo từ nhận diện thương hiệu, thiết kế số đến hình ảnh chuyển động.",
    location: "TP. Hồ Chí Minh, Việt Nam",
    email: "mlhp.nicon@gmail.com",
    phone: "+84 903 774 094",
    socials: [{ label: "Behance", url: "https://www.behance.net/" }]
  },

  /* ---------- NHÂN VẬT ĐẦU TRANG ----------
     image: PNG đã tách nền, cao ≥ 2000px
     link: "#about" | "#videos" | "project.html?p=<slug>"             */
  characters: [
    { name: "Mai Phương",    tag: "Designer · Editor", image: "assets/characters/01-mai-phuong.png", link: "#about" },
    { name: "Leo",           tag: "Podcast Logo",      image: "assets/characters/02-leo.png",        link: "project.html?p=mot-ngay-binh-thuong" },
    { name: "The Bear",      tag: "Brand Mascot",      image: "assets/characters/03-the-bear.png",   link: "project.html?p=the-bear" },
    { name: "Ngựa Lá Cà",    tag: "Workshop Tết",      image: "assets/characters/04-la-ca.png",      link: "project.html?p=la-ca-cafe" }
    /* Muốn thêm nhân vật: thêm dòng mới, ảnh PNG tách nền đặt trong assets/characters/
       Ví dụ chờ ảnh: GO! Character (AI Video), Yehub Mid Autumn, Đạt Butter… */
  ],

  clients: ["Innity", "Yehub", "VietMoney", "Nafoods", "Zoetis", "GO!", "TEA+", "TikTok Shop", "La Mi Cosmetics", "Align Lab"],

  /* mỗi đoạn kết thúc bằng \n\n (xuống đoạn) */
  /* bản rút gọn 2026-12-10 (bản dài cũ 4 đoạn: xem NOI-DUNG-WEB.md) */
  about: "Mình là Mai Phương, từ thiết kế thời trang bén duyên với đồ họa. Hơn 8 năm làm nhận diện thương hiệu, bao bì, website, quảng cáo số và video.\n\n" +
    "Với mình, thiết kế không chỉ để đẹp, mà để kể một ý tưởng, một câu chuyện hay một cảm xúc.",

  experience: [
    { company: "Yehub & Partners", industry: "Agency · Freelance", time: "2025 — Nay",
      roles: ["Senior Designer / Design Collaborator"],
      points: ["Định hướng hình ảnh cho dự án thương hiệu & truyền thông", "Quay dựng video thương hiệu, phỏng vấn", "Sản xuất video nhân vật bằng AI"] },
    { company: "Innity Vietnam", industry: "Digital Advertising", time: "2021 — 2025",
      roles: ["Design Team Lead · 2023–2025", "Digital Designer · 2021–2023"],
      points: ["Quản lý nhóm thiết kế, kiểm soát chất lượng", "Thiết kế chiến dịch quảng cáo số đa định dạng", "Dựng video KOL & livestream"] },
    { company: "Align Lab", industry: "Creative Agency", time: "2017 — 2021",
      roles: ["UI Designer · 2021", "Graphic Designer · 2017–2020"],
      points: ["Nhận diện thương hiệu, logo, bao bì", "Thiết kế giao diện website"] },
    { company: "La Mi Cosmetics", industry: "Beauty", time: "2020",
      roles: ["Senior Designer"],
      points: ["Hình ảnh thương hiệu, social & ấn phẩm marketing"] }
  ],

  categories: { "web-app": "Web/App", branding: "Branding", logo: "Logo", print: "Print" },

  /* ---------- DỰ ÁN ----------
     cover: ảnh ngang 16:9 (đầu trang chi tiết) · cover-doc: ảnh dọc 4:5 (khung trình chiếu + lưới)
     gallery: [{ src, r }]  r = tỉ lệ khung "16/9" | "4/5" | "1/1" | "3/2"
     color: màu nền khi cuộn tới phần ảnh ở trang chi tiết               */
  projects: [
    /* ===== NỔI BẬT (featured) — hiện ở khung trình chiếu lớn ===== */
    { slug: "yehub", title: "Yehub", category: "branding", level: "featured", client: "Yehub & Partners", year: "2025", role: "Senior Designer", color: "#FFD21F",
      summary: "Làm mới bộ nhận diện Yehub thành Yehub & Partners. Bản gốc xây trên niềm vui, sự kết nối và tự do sáng tạo; bản mới giữ tinh thần đó nhưng trưởng thành hơn.",
      challenge: "Giữ được chất vui, gần gũi của Yehub ban đầu trong khi thương hiệu cần nghiêm túc hơn để làm việc với đối tác.",
      solution: "Tinh giản các chi tiết mang tính trẻ con, bổ sung giá trị hợp tác, minh bạch, hỗ trợ và cùng phát triển.",
      link: "", gallery: ["2000/1250"] },
    { slug: "mot-ngay-binh-thuong", title: "Một Ngày Bình Thường", category: "branding", level: "featured", client: "BTV Leo", year: "2025", role: "Senior Designer", color: "#F2C14E",
      summary: "Logo và nhận diện cho podcast Một Ngày Bình Thường của BTV Leo. Logo vẽ tay từ những nét đặc trưng của host, micro và bong bóng hội thoại ghép thành chữ LEO.",
      challenge: "Logo cần mang dấu ấn cá nhân của host mà không đưa hẳn chân dung, không cầu kì, vẫn gần gũi và tích cực.",
      solution: "Cách điệu mái tóc, chân mày, mắt kính, râu bằng nét vẽ tay; hai màu xanh navy và vàng gold tạo cảm giác tĩnh lặng, ấm áp.",
      link: "", gallery: ["1000/1248", "1000/1249", "2000/1480", "1920/1080", "1920/1080", "1920/1080", "2000/1822", "2000/1125", "2000/1500", "2000/1540", "1920/1080", "1920/1080"] },
    { slug: "vietmoney", title: "VietMoney", category: "branding", level: "featured", client: "VietMoney", year: "2025", role: "Senior Designer", color: "#E9473B",
      summary: "Brand guideline đầy đủ cho VietMoney: logo, kiểu chữ, bảng màu, hoa văn bàn tay nâng đỡ, ấn phẩm văn phòng, mẫu social và hệ thống giao diện website.",
      challenge: "Thể hiện tinh thần tin cậy, bền vững và tử tế của một dịch vụ tài chính, đồng thời đủ chi tiết để nhiều đội áp dụng thống nhất.",
      solution: "Màu đỏ làm chủ đạo cho sự tận tâm, Montserrat Bold cho cảm giác chắc chắn, hoa văn bàn tay tượng trưng cho sự nâng đỡ khách hàng.",
      link: "", gallery: ["1920/1080", "1920/1080", "1920/1080", "1920/1080", "1920/1080", "1920/1080", "2000/1299", "2000/1299", "2000/1299", "1920/1080", "1920/1080", "1920/1080"] },
    { slug: "yehub-mid-autumn", title: "Yehub Mid Autumn", category: "web-app", level: "normal", client: "Yehub & Partners", year: "2026", role: "Senior Designer", color: "#F6C453",
      summary: "Website sự kiện Trung Thu của Yehub, thiết kế cho cả máy tính và điện thoại.",
      challenge: "", solution: "",
      link: "https://trungthu.yehub.vn/", gallery: ["1440/9533", "780/16446"] },
    { slug: "la-ca-cafe", title: "Lá Cà", category: "print", level: "normal", client: "Lá Cà", year: "2025", role: "Senior Designer", color: "#E6D3B3",
      summary: "Toàn bộ hình ảnh truyền thông cho quán Lá Cà: poster khai trương, menu, bài đăng mạng xã hội theo mùa, workshop vẽ Tết và ảnh chụp sản phẩm.",
      challenge: "", solution: "",
      link: "", gallery: ["3/4", "1/1", "4/5", "4/5", "1710/1709", "4/5", "707/1000", "4/5", "799/1000", "157/250", "1048/1039", "4/5", "4/5", "1/1", "1710/1709", "4/5"] },
    { slug: "an-scent", title: "AN Scent", category: "web-app", level: "featured", client: "AN Scent", year: "2024", role: "Designer", color: "#D9CBB8",
      summary: "Website trình bày chiến lược marketing B2B cho thương hiệu hương thơm AN Scent, dự án cuối khoá tại Solvay Brussels School. “AN” nghĩa là bình an: mùi hương như một khoảng lặng giữa nhịp sống vội.",
      challenge: "Biến một bản phân tích dài (thị trường, persona, hành trình mua hàng, KPI) thành trang web dễ đọc, có cảm xúc.",
      solution: "Chia nội dung thành các chương Awakening, Analysis, Answer với nhịp hình ảnh và chữ thoáng, nhẹ như mùi hương.",
      link: "https://www.figma.com/proto/0TXaOKdeof121ocBucZIwx/ANSCENT?starting-point-node-id=86%3A4815&node-id=86-4815&page-id=57%3A432", gallery: ["1280/6499", "1280/6041", "1280/6729", "1280/12411", "1280/3382", "1280/1278"] },

    /* ===== THƯỜNG (normal) — hiện trong lưới "Tất cả dự án" ===== */
    { slug: "mai-nguyen", title: "Mai Nguyen", category: "branding", level: "normal", client: "Mai Nguyen", year: "2026", role: "Senior Designer", color: "#E8DCCB",
      summary: "Logo và nhận diện thương hiệu Mai Nguyen.", link: "", gallery: ["16/9"] },
    { slug: "the-bear", title: "The Bear", category: "branding", level: "normal", client: "Mai Nguyen", year: "2026", role: "Senior Designer", color: "#C9B29B",
      summary: "Bộ nhận diện thương hiệu The Bear.", link: "", gallery: ["1650/1621", "2000/2152", "16/9", "16/9", "16/9", "16/9", "16/9", "16/9", "16/9", "16/9", "16/9", "16/9", "16/9"] },
    { slug: "nafoods", title: "Nafoods", category: "print", level: "normal", client: "Nafoods Group", year: "2017", role: "Designer", color: "#CFE8A9",
      summary: "Thùng carton xuất khẩu, banner hội chợ, poster, leaflet và báo cáo thường niên.", link: "", gallery: ["2/1", "2/1"] },
    { slug: "dat-butter", title: "Đạt Butter", category: "print", level: "featured", client: "Đạt Butter", year: "2017", role: "Designer", color: "#F4D35E",
      summary: "Bao bì 4 vị, brochure và bộ poster.", link: "", gallery: ["2000/1000"] },
    { slug: "innity", title: "Innity — Thiệp & lì xì Tết", category: "print", level: "featured", client: "Innity Vietnam", year: "2021–2025", role: "Designer", color: "#E44B3A",
      summary: "Thiệp chúc Tết và bao lì xì cho khách hàng và nhân viên Innity.", link: "", gallery: ["2000/1333", "1800/1100", "1800/1100", "1800/1100", "1800/1100"] },
    { slug: "hsbc", title: "HSBC", category: "print", level: "normal", client: "HSBC", year: "", role: "Designer", color: "#E8E6E1",
      summary: "", link: "", gallery: ["16/9", "16/9", "16/9"] },
    { slug: "aqua", title: "AQUA", category: "print", level: "normal", client: "AQUA Việt Nam", year: "2025", role: "Senior Designer", color: "#CFE0F5",
      summary: "Key visual cho chương trình khuyến mãi “Sắm điều hoà AQUA, săn quà A QUÁ ĐÃAA”: người mẫu, sản phẩm điều hoà, xe VinFast VF3 làm giải thưởng và mã QR tham gia.", link: "", gallery: [] },
    { slug: "9helmets", title: "9Helmets", category: "branding", level: "normal", client: "9Helmets", year: "2017", role: "Junior Designer", color: "#D9D9D9",
      summary: "Bộ nhận diện cho thương hiệu mũ bảo hiểm 9Helmets.", link: "https://www.facebook.com/NonBaoHiem.Dep.9Helmets", gallery: ["16/9"] },
    { slug: "phuong-vy", title: "Phượng Vỹ Paint", category: "web-app", level: "normal", client: "Phượng Vỹ", year: "2017–2021", role: "Designer", color: "#F2C14E",
      summary: "Website bảng màu sơn với các hệ màu cho từng dòng sản phẩm.", link: "", gallery: ["2/1", "2/1"] },
    { slug: "logo-collection", title: "Logo Collection", category: "logo", level: "normal", client: "Nhiều thương hiệu", year: "", role: "Logo Designer", color: "#EDEBE4",
      summary: "Một vài logo nhỏ khác cho nhiều lĩnh vực.", link: "", gallery: ["1/1", "1/1", "1/1", "2/1", "2/1", "2/1", "2/1", "1/1", "1/1", "1/1", "1/1"] },

    /* ===== LƯU TRỮ (archive) — danh sách chữ ở cuối, rê chuột hiện ảnh ===== */
    { slug: "tiffany", title: "Tiffany's Luxury Properties", category: "branding", level: "archive", client: "Align Lab", year: "2017", role: "Junior Designer", color: "#CFE6E3",
      summary: "Nhận diện thương hiệu bất động sản cao cấp.", link: "", gallery: ["16/9", "16/9", "16/9"] },
    { slug: "om-shanti", title: "Om Shanti", category: "print", level: "archive", client: "Om Shanti", year: "2021", role: "Designer", color: "#CDE3E1",
      summary: "Bao bì máy lọc nước thông minh.", link: "", gallery: ["2/1"] },
    { slug: "lami-profile", title: "La Mi Cosmetics Profile", category: "print", level: "archive", client: "La Mi Cosmetics", year: "2020", role: "Designer", color: "#F0DCC8",
      summary: "Hồ sơ năng lực La Mi Cosmetics.", link: "", gallery: ["2/1"] },
    { slug: "wecare", title: "WeCare International School", category: "web-app", level: "archive", client: "WeCare", year: "2017–2021", role: "Designer", color: "#BFE3F2",
      summary: "Website trường quốc tế WeCare.", link: "", gallery: ["2/1", "2/1"] },
    { slug: "nafoods-khuyen-nong", title: "Nafoods Khuyến Nông", category: "web-app", level: "archive", client: "Nafoods", year: "2017–2021", role: "Designer", color: "#CFE8A9",
      summary: "Website chương trình khuyến nông.", link: "", gallery: ["2/1"] },
    { slug: "thea-dna", title: "Thea DNA Test", category: "web-app", level: "archive", client: "Thea", year: "2017–2021", role: "Designer", color: "#F3E1D6",
      summary: "Landing page dịch vụ xét nghiệm DNA.", link: "", gallery: ["2/1"] },

    /* ===== ẨN (hidden) — không có trong trang WEB của Figma, giữ lại phòng khi cần ===== */
    { slug: "omni", title: "Omni Self Checkout", category: "web-app", level: "hidden", client: "Omni", year: "", role: "UI Designer", color: "#D8F26B", summary: "", gallery: [] },
    { slug: "mon-man", title: "Mơn Man", category: "branding", level: "hidden", client: "Mơn Man", year: "", role: "Brand Designer", color: "#E8DCCB", summary: "", gallery: [] },
    { slug: "veras", title: "Veras", category: "web-app", level: "hidden", client: "Veras", year: "", role: "UI Designer", color: "#E9D7DA", summary: "", gallery: [] },
    { slug: "wander-world", title: "Wander World", category: "branding", level: "hidden", client: "Wander World", year: "", role: "Brand Designer", color: "#E4E0F0", summary: "", gallery: [] }
  ],

  /* ---------- BÀI ĐĂNG (trang posts.html) ----------
     url: link bài Facebook · type: chữ hiện trên trang · group: nút lọc
     date: "YYYY-MM-DD" (để trống nếu không nhớ) · project: slug dự án nếu có trang dự án
     img: ảnh đại diện assets/posts/<img>.jpg — chưa có ảnh thì tự ẩn, chỉ hiện chữ
     Thêm bài: thêm 1 dòng, thứ tự không quan trọng (trang tự xếp mới nhất lên đầu)   */
  posts: [
    { img: "01", client: "Innity", title: "Hiểu đúng bản thân – Tiến thêm vạn bước", type: "Photo recap", group: "Photo recap", date: "2023-03-16",
      url: "https://www.facebook.com/InnityVietnamOfficial/posts/pfbid02bu7NuhE8b5vepAkMi4SmoU6z4Ns9XimEsv274yAqSmiqffcttPehgTXcjKxSzgaLl" },
    { img: "02", client: "Innity", title: "Chúc mừng 20/10", type: "Social post", group: "Social post", date: "2023-10-20",
      url: "https://www.facebook.com/photo/?fbid=765412935597391&set=a.491269339678420" },
    { img: "03", client: "Innity Vietnam", title: "Sinh nhật Innity Vietnam", type: "Photo recap", group: "Photo recap", date: "2023-10-24",
      url: "https://www.facebook.com/InnityVietnamOfficial/posts/pfbid04e7cSRmiA1NdYjUwJfNH2MtDS5KVBvHuD9JK7iqjCinsuroUf3kYvWE3SJ1EeVBtl" },
    { img: "04", client: "Innity", title: "Avatar fanpage", type: "Avatar", group: "Avatar", date: "2023-12-15",
      url: "https://www.facebook.com/photo/?fbid=799789325493085&set=a.491269346345086" },
    { img: "05", client: "Innity", title: "Tết 2024", type: "Photo recap", group: "Photo recap", date: "2024-02-01",
      url: "https://www.facebook.com/InnityVietnamOfficial/posts/pfbid02ZieR4EtDNeX2jXvVMyEnUGoo6q1sJUGi3Xfyb3VRy9w9PysVFLi7fHxZxCxEh1vEl" },
    { img: "06", client: "Innity", title: "Thông báo Company Trip", type: "Video", group: "Video", date: "2024-02-29",
      url: "https://www.facebook.com/reel/2706990912796351" },
    { img: "07", client: "Innity", title: "Quốc tế Phụ nữ 8/3", type: "Photo recap · Decor", group: "Photo recap", date: "2024-03-18",
      url: "https://www.facebook.com/InnityVietnamOfficial/posts/pfbid0uSJ3pZjArYcxrf2Yh8tbNKeVJC2yBadqSrqCP5KaoLMkVVcpdKiJttm58zYFDdxAl" },
    { img: "08", client: "Innity", title: "Avatar fanpage", type: "Avatar", group: "Avatar", date: "2024-12-02",
      url: "https://www.facebook.com/photo/?fbid=1041635811308434&set=a.491269346345086" },
    { img: "09", client: "Innity", title: "Christmas", type: "Photo recap", group: "Photo recap", date: "2024-12-24",
      url: "https://www.facebook.com/photo/?fbid=1057935833011765&set=a.491269339678420" },
    { img: "10", client: "Innity", title: "Tết 2025", type: "Photo & video", group: "Photo recap", date: "2025-02-06",
      url: "https://www.facebook.com/InnityVietnamOfficial/posts/pfbid02Not7ekJvZb74u4J8zcoLKwMkEHCBVxmPBKzuo6meeqGww7Mh5jSTQ2L4BMHLroB3l" },
    { img: "11", client: "Yehub & Partners", title: "Social post fanpage", type: "Social post", group: "Social post", date: "", project: "yehub",
      url: "https://www.facebook.com/YehubandPartnersGiftInnovations" },
    { img: "12", client: "Chagee", title: "Retouch ảnh sản phẩm", type: "Retouch", group: "Retouch", date: "2024-11-23",
      url: "https://www.facebook.com/chagee.vn/posts/pfbid024pbdifKur8rsNGfKudVnhsWF9SaVwX2yiAhs2zmiCe8SyvTg1zxQCzuANvnCjp2ol" },
    { img: "13", client: "AQUA Việt Nam", title: "Sắm điều hoà AQUA, săn quà A QUÁ ĐÃAA", type: "Social post", group: "Social post", date: "2025-04-15", project: "aqua",
      url: "https://www.facebook.com/aquavietnam/posts/pfbid02zGCWUnDNqPMbzgzg7Qu5dA4RQV3CKayUNzUyhY7QS7Hjr5rZECfh19QEzNsRp1kQl" },
    { img: "14", client: "AQUA Việt Nam", title: "Social post chương trình khuyến mãi", type: "Social post", group: "Social post", date: "2025-03-21", project: "aqua",
      url: "https://www.facebook.com/photo.php?fbid=648581361239736&set=pb.100082636330845.-2207520000&type=3" }
  ],

  /* ---------- VIDEO ----------
     preview: đoạn 5–8s không tiếng (preview.mp4) — tự chạy khi rê chuột
     link: link YouTube/Vimeo/Drive của video đầy đủ                    */
  /* clips: số video đã nén trong assets/videos/<slug>/ (v1.mp4, v2.mp4…) — bấm thẻ xem lần lượt
     preview.mp4 + cover.jpg cùng thư mục. Có link YouTube/Drive thì ưu tiên link. */
  videos: [
    { slug: "zoetis",         title: "Zoetis",           type: "Brand Lifestyle",     clips: 3, link: "" },
    { slug: "mfit",           title: "MFIT",             type: "Mini Biography",      clips: 1, link: "" },
    { slug: "go",             title: "GO!",              type: "AI Video",            clips: 4, link: "" },
    { slug: "yehub-partners", title: "Yehub & Partners", type: "Corporate Portfolio", clips: 1, link: "" },
    { slug: "tea-plus",       title: "TEA+",             type: "Social Media",        clips: 4, link: "" },
    { slug: "tiktok-shop",    title: "TikTok Shop",      type: "Social Commerce",     clips: 1, link: "" },
    { slug: "la-ca-cafe",     title: "Lá Cà",            type: "Social Video",        clips: 1, link: "" },
    { slug: "innity",         title: "Innity",           type: "Event Video",         clips: 2, link: "" }
  ],

  /* ---------- PHOTOSHOOT & DECOR ----------
     Ảnh nằm trong assets/shoots/ (tet-01.jpg, innity-01.jpg, drink-01.jpg, plant-01.jpg…)
     type: "photoshoot" | "decor" · r: tỉ lệ khung chờ khi chưa có ảnh ("4/5" "3/2" "1/1" "16/9" "3/4")
     Thứ tự trong danh sách = thứ tự trên trang (01 là ảnh đầu tiên)                     */
  shootsIntro: "Không chỉ làm việc trên màn hình, mình còn thích đưa những ý tưởng thiết kế vào không gian thực tế, từ xây dựng concept, chuẩn bị bối cảnh chụp ảnh đến trang trí và trưng bày sản phẩm.",
  shoots: [
    { img: "tet-01", r: "3/4" },
    { img: "innity-01", r: "16/9" },
    { img: "tet-02", r: "3/4" },
    { img: "tet-03", r: "3/4" },
    { img: "innity-02", r: "16/9" },
    { img: "tet-04", r: "3/4" },
    { img: "tet-05", r: "3/4" },
    { img: "tet-06", r: "3/4" },
    { img: "tet-07", r: "3/4" },
    { img: "innity-03", r: "16/9" },
    { img: "tet-08", r: "3/4" },
    { img: "tet-09", r: "3/4" }
  ],
  /* dải ảnh trôi ngang · dir: 1 sang trái, -1 sang phải · size: m | s */
  shootReels: [
    { r: "3/4", dir: 1,  imgs: ["drink-01", "drink-02", "drink-03", "drink-04", "drink-05", "drink-06", "drink-07", "drink-08", "drink-09", "drink-10", "drink-11", "drink-12"] },
    { r: "3/4", dir: -1, imgs: ["drink-13", "drink-14", "drink-15", "drink-16", "drink-17", "drink-18", "drink-19", "drink-20", "drink-21", "drink-22", "drink-23"] },
    { r: "1/1", dir: 1, size: "s", imgs: ["plant-01", "plant-02", "plant-03", "plant-04", "plant-05", "plant-06", "plant-07", "plant-08"] }
  ]
};
