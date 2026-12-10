/* Dùng chung cho mọi trang: cuộn mượt, con trỏ, hiện dần, menu, chuyển trang */
window.UI = (function () {
  const D = window.PORTFOLIO;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = n => String(n).padStart(2, "0");
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  gsap.registerPlugin(ScrollTrigger);

  /* Ô ảnh: có file thì hiện ảnh, chưa có thì hiện ô xám ghi tỉ lệ + đường dẫn */
  /* src có thể là mảng: thử lần lượt, file đầu không có thì dùng file sau */
  function media(src, ratio, label, extra = "") {
    const list = [].concat(src || []);
    const st = ratio ? `style="aspect-ratio:${ratio}"` : "";
    const fb = list.slice(1).join("|");
    return `<div class="media ${extra}" ${st}>
      <div class="media__ph"><div><b>${esc(label || ratio || "")}</b>${esc(list[0] || "")}</div></div>
      ${list.length ? `<img src="${esc(list[0])}" data-fb="${esc(fb)}" alt="" loading="lazy" onload="UI.loaded(this)" onerror="UI.fallback(this)">` : ""}
    </div>`;
  }
  /* Ảnh tải xong: khung "is-natural" lấy đúng tỉ lệ thật của ảnh (không cắt) */
  let rf = 0;
  function loaded(img) {
    const m = img.parentNode; m.classList.add("has-img");
    if (m.classList.contains("is-natural") && img.naturalWidth) {
      m.style.aspectRatio = img.naturalWidth + "/" + img.naturalHeight;
      clearTimeout(rf); rf = setTimeout(() => ScrollTrigger.refresh(), 200);
    }
  }
  function fallback(img) {
    const rest = (img.dataset.fb || "").split("|").filter(Boolean);
    if (!rest.length) return hideEmpty(img);
    img.dataset.fb = rest.slice(1).join("|"); img.src = rest[0];
  }
  /* Chỉ trong trang con dự án (project.html): chưa có file ảnh → ẩn hẳn ô đó, không hiện khung trống.
     Hàng/khối hết ảnh thì ẩn luôn. Trang chủ giữ nguyên như cũ. */
  function hideEmpty(img) {
    const box = img.closest(".cs .cs-cell, .cs .cs-hero");
    img.remove();
    if (!box) return;
    const row = box.closest(".cs-row"), gal = box.closest(".cs-gallery, .cs-media");
    box.remove();
    if (row && !row.querySelector(".cs-cell")) {
      const cap = row.nextElementSibling; if (cap && cap.classList.contains("cs-cap")) cap.remove();
      row.remove();
    }
    if (gal && !gal.querySelector(".cs-cell")) gal.remove();
    clearTimeout(rf); rf = setTimeout(() => ScrollTrigger.refresh(), 200);
  }
  const projPath = p => `assets/projects/${p.slug}/`;
  const cover = p => projPath(p) + "cover.jpg";
  const coverV = p => [projPath(p) + "cover-doc.jpg", cover(p)];
  const gal = (p, i) => projPath(p) + pad(i + 1) + ".jpg";

  /* Cuộn mượt */
  let lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  /* Con trỏ: phần tử có data-cursor="Xem" sẽ hiện chữ */
  function initCursor() {
    if (!fine) return;
    const c = document.createElement("div");
    c.className = "cursor"; c.innerHTML = "<span></span>";
    document.body.appendChild(c);
    const xTo = gsap.quickTo(c, "x", { duration: .35, ease: "power3" });
    const yTo = gsap.quickTo(c, "y", { duration: .35, ease: "power3" });
    addEventListener("mousemove", e => { xTo(e.clientX); yTo(e.clientY); });
    document.addEventListener("mouseover", e => {
      const t = e.target.closest("[data-cursor]");
      c.classList.toggle("is-label", !!t);
      if (t) c.firstChild.textContent = t.dataset.cursor;
    });
  }

  /* Nút bị hút theo chuột */
  function initMagnet() {
    if (!fine) return;
    $$(".magnet").forEach(el => {
      el.addEventListener("mousemove", e => {
        const r = el.getBoundingClientRect();
        gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * .35, y: (e.clientY - r.top - r.height / 2) * .35, duration: .4, ease: "power3" });
      });
      el.addEventListener("mouseleave", () => gsap.to(el, { x: 0, y: 0, duration: .6, ease: "elastic.out(1,.4)" }));
    });
  }

  /* Ảnh phồng theo chuột (kiểu Hello Monday): mép ảnh cong về phía con trỏ, rời chuột thì bật lại */
  function initBulge() {
    if (!fine || reduce) return;
    $$(".bulge").forEach(el => {
      let w = 0, h = 0, on = false, raf = 0;
      const s = { a: 0, va: 0, x: .5, y: .5 };           // a: độ phồng (lò xo), x/y: vị trí chuột 0..1
      const t = { a: 0, x: .5, y: .5 };
      const near = v => Math.max(0, 1 - v * 2.2);           // càng gần mép càng mạnh
      function draw() {
        s.va = (s.va + (t.a - s.a) * .14) * .78; s.a += s.va; // lò xo, có nảy nhẹ
        s.x += (t.x - s.x) * .16; s.y += (t.y - s.y) * .16;
        const d = Math.min(w, h) * .06 * s.a;                // thụt vào khi hover
        const px = s.x * w, py = s.y * h, k = d * 2.1;
        const top = d - k * near(s.y), bot = h - d + k * near(1 - s.y);
        const lef = d - k * near(s.x), rig = w - d + k * near(1 - s.x);
        el.style.clipPath = `path("M${d} ${d} Q${px} ${top} ${w - d} ${d} Q${rig} ${py} ${w - d} ${h - d} Q${px} ${bot} ${d} ${h - d} Q${lef} ${py} ${d} ${d} Z")`;
        if (!on && Math.abs(s.a) < .002 && Math.abs(s.va) < .002) { el.style.clipPath = ""; raf = 0; return; }
        raf = requestAnimationFrame(draw);
      }
      const kick = () => { if (!raf) raf = requestAnimationFrame(draw); };
      el.addEventListener("mouseenter", () => { const r = el.getBoundingClientRect(); w = r.width; h = r.height; on = true; t.a = 1; kick(); });
      el.addEventListener("mousemove", e => {
        const r = el.getBoundingClientRect(); w = r.width; h = r.height;
        t.x = (e.clientX - r.left) / w; t.y = (e.clientY - r.top) / h; kick();
      });
      el.addEventListener("mouseleave", () => { on = false; t.a = 0; t.x = t.y = .5; kick(); });
    });
  }

  /* Chữ trong nút cuộn lên (kiểu Align): chữ cũ trượt lên, chữ mới trồi từ dưới, từng ký tự lệch nhịp.
     Mũi tên → / ↗ ở cuối được đổi thành icon bay ra góc rồi bay vào lại. */
  const ARW = `<svg viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M3 11L11 3M11 3H4.5M11 3V9.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  function roll(el) {
    if (el.dataset.rolled) return; el.dataset.rolled = 1;
    let txt = el.textContent.trim(), arrow = false;
    if (/[→↗]$/.test(txt)) { arrow = true; txt = txt.replace(/\s*[→↗]$/, ""); }
    const chars = [...txt].map((c, i) => { const ch = c === " " ? " " : esc(c); return `<i style="--i:${i}" data-c="${ch}">${ch}</i>`; }).join("");
    el.setAttribute("aria-label", txt);
    el.innerHTML = `<span class="roll" aria-hidden="true">${chars}</span>${arrow ? `<span class="arw">${ARW}${ARW}</span>` : ""}`;
    el.classList.add("has-roll");
  }
  function initRoll() {
    $$(".hdr__links a, .menu__box a, .hero__go, .show__cta, .filters button, #socials a, .pd-meta a, [data-roll]").forEach(roll);
  }

  /* Phần tử trượt lên + hiện dần */
  function initReveal() {
    if (reduce) return;
    gsap.set("[data-reveal]", { y: 110, skewY: 4 });   // GSAP tự đặt nên skewY trả về 0 được (đặt bằng CSS thì bị hiểu thành góc xoay)
    ScrollTrigger.batch("[data-reveal]", {
      start: "top 88%",
      onEnter: els => gsap.to(els, { opacity: 1, y: 0, skewY: 0, duration: 1.4, ease: "expo.out", stagger: .1, overwrite: "auto" })
    });
  }

  /* Menu góc dưới phải */
  function initMenu() {
    const m = $(".menu"); if (!m) return;
    $(".menu__btn", m).addEventListener("click", () => m.classList.toggle("is-open"));
    $$(".menu__box a", m).forEach(a => a.addEventListener("click", () => m.classList.remove("is-open")));
  }

  /* Cuộn tới mục trong trang (link #...) */
  function initAnchors() {
    document.addEventListener("click", e => {
      const a = e.target.closest('a[href*="#"]'); if (!a) return;
      // link "#x" hoặc "index.html#x" khi đang ở chính trang đó → cuộn mượt, không tải lại
      const pg = u => u.replace(/\/index\.html$/, "/");
      if (pg(a.pathname) !== pg(location.pathname) || a.host !== location.host) return;
      const id = a.hash; if (id.length < 2) return;
      const t = document.getElementById(decodeURIComponent(id.slice(1))); if (!t) return;
      history.replaceState(null, "", id);
      e.preventDefault();
      lenis ? lenis.scrollTo(t, { duration: 1.6 }) : t.scrollIntoView({ behavior: "smooth" });
    });
  }

  /* Màn chuyển trang khi bấm sang trang dự án */
  function initCurtain() {
    const cu = document.createElement("div"); cu.className = "curtain"; document.body.appendChild(cu);
    gsap.set(cu, { y: 0, yPercent: 100 });   // để GSAP tự quản lý vị trí, tránh cộng dồn với CSS
    if (sessionStorage.getItem("curtain") === "1") {
      sessionStorage.removeItem("curtain");
      gsap.fromTo(cu, { yPercent: 0 }, { yPercent: -100, duration: .9, ease: "expo.inOut", delay: .1 });
    }
    document.addEventListener("click", e => {
      const a = e.target.closest('a[href*=".html"]');
      if (!a || a.target === "_blank" || e.metaKey || e.ctrlKey) return;
      e.preventDefault();
      try { sessionStorage.setItem("curtain", "1"); } catch (_) {}
      gsap.fromTo(cu, { yPercent: 100 }, { yPercent: 0, duration: .7, ease: "expo.inOut", onComplete: () => location.href = a.href });
    });
  }

  function chrome() {
    const P = D.profile;
    document.body.insertAdjacentHTML("afterbegin", `
      <header class="hdr">
        <a href="index.html" class="hdr__logo">P.</a>
        <nav class="hdr__links mono"><a href="index.html#about">(Giới thiệu)</a><a href="index.html#graphic">(Graphic)</a><a href="index.html#videos">(Video)</a><a href="index.html#photo">(Photo)</a><a href="posts.html">(Bài đăng)</a><a href="index.html#contact">(Liên hệ)</a></nav>
      </header>
      <div class="menu"><div class="menu__box">
        <a href="index.html#graphic">Graphic</a><a href="index.html#videos">Video</a><a href="index.html#photo">Photo &amp; Decor</a><a href="posts.html">Bài đăng</a><a href="index.html#about">Giới thiệu</a>
        <a href="mailto:${esc(P.email)}" class="is-cta">Liên hệ</a></div>
        <button class="menu__btn" aria-label="Menu"><i></i><i></i></button></div>`);
  }

  function init() {
    chrome(); initCursor(); initMenu(); initAnchors(); initCurtain(); initRoll();
    requestAnimationFrame(() => { initReveal(); initMagnet(); initBulge(); });
  }

  return { D, $, $$, esc, pad, media, loaded, fallback, cover, coverV, gal, fine, reduce, get lenis() { return lenis; }, init };
})();
