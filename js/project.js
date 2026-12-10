/* Trang chi tiết dự án (case study) — project.html?p=<slug>
   Nội dung lấy từ js/cases.js; dự án chưa có case thì tự dựng từ content.js */
(function () {
  const { D, $, $$, esc, pad, media, cover, reduce } = UI;
  const list = D.projects.filter(p => p.level !== "hidden");
  const slug = new URLSearchParams(location.search).get("p");
  const i = Math.max(0, list.findIndex(p => p.slug === slug));
  const p = list[i], nextP = list[(i + 1) % list.length];
  const cat = id => D.categories[id] || id;
  const dir = `assets/projects/${p.slug}/`;
  const ratio = r => { const [w, h] = String(r || "16/9").split("/").map(Number); return w / (h || 1); };
  document.title = `${p.title} — ${D.profile.name}`;

  /* ---------- Dựng case tự động khi chưa viết trong cases.js ---------- */
  function autoCase() {
    const g = (p.gallery || []).map((r, k) => ({ n: pad(k + 1), r }));
    const rows = [];
    for (let k = 0; k < g.length;) {
      const a = g[k], b = g[k + 1], c = g[k + 2], ra = ratio(a.r);
      const land = x => x && ratio(x.r) >= 1.25, port = x => x && ratio(x.r) < 1.25;
      if (ra >= 1.25) {
        if (rows.length % 2 === 0 || !land(b)) { rows.push({ cols: "12", r: a.r, items: [a] }); k++; }
        else { rows.push({ cols: "6-6", r: a.r, items: [a, b] }); k += 2; }
      } else if (port(b) && port(c) && ratio(b.r) >= .5 && ratio(c.r) >= .5 && ra >= .5) { rows.push({ cols: "4-4-4", items: [a, b, c] }); k += 3; }
      else if (port(b)) { rows.push({ cols: "6-6", items: [a, b] }); k += 2; }
      else { rows.push({ cols: "c", r: ra < .5 ? "4/5" : a.r, items: [a] }); k++; }
    }
    const blocks = [];
    if (p.summary) blocks.push({ t: "text", label: "Tổng quan", head: p.summary });
    if (rows[0]) blocks.push({ t: "row", ...rows.shift() });
    if (p.challenge) blocks.push({ t: "text", label: "Thách thức", head: p.challenge });
    if (rows[0]) blocks.push({ t: "row", ...rows.shift() });
    if (p.solution) blocks.push({ t: "text", label: "Giải pháp", head: p.solution });
    if (rows.length) blocks.push({ t: "gallery", label: "Hình ảnh dự án", rows });
    return { tagline: "", scope: cat(p.category), hero: "cover", blocks };
  }
  const C = (window.CASES || {})[p.slug] || autoCase();

  /* ---------- Đầu trang ---------- */
  $("#csTitle").innerHTML = `<span class="cs-title__in">${esc(p.title)}</span>`;
  const tag = $("#csTag"); if (C.tagline) tag.textContent = C.tagline; else tag.remove();
  $("#csMeta").innerHTML = [["Khách hàng", p.client], ["Vai trò", p.role], ["Phạm vi", C.scope || cat(p.category)], ["Năm", p.year || "—"]]
    .map(([k, v]) => `<div><dt class="muted">${k}</dt><dd>${esc(v || "—")}</dd></div>`).join("")
    + (p.link ? `<div><dt class="muted">Link</dt><dd><a href="${esc(p.link)}" target="_blank" rel="noopener" data-cursor="Mở">Xem trực tiếp ↗</a></dd></div>` : "");
  const heroSrc = !C.hero || C.hero === "cover" ? cover(p) : dir + C.hero + ".jpg";
  $("#csHero").innerHTML = media(heroSrc, "16/9", "Ảnh đầu trang 16:9 — thiết kế trong bối cảnh dùng thật");

  /* ---------- Các khối ---------- */
  function cell(it, r, tall) {
    const o = typeof it === "string" ? { n: it } : it;
    const src = dir + o.n + ".jpg";
    const rr = o.r || r;
    const lab = (o.note ? o.note + " · " : "") + (rr ? rr.replace("/", ":") : "");
    const crop = !o.full && rr && ratio(rr) < .5;   // ảnh quá dài → cắt khung 4:5 (full: true = hiện trọn)
    return `<div class="cs-cell${tall || crop ? " is-tall" : ""}">${media(src, crop ? "4/5" : rr, lab)}</div>`;
  }
  function row(b) {
    const cols = b.cols || "12";
    const def = cols === "12" ? "16/9" : (cols === "8-4" || cols === "4-8") ? null : "4/5";
    const r = b.r || def;
    const cells = (b.items || []).map(it => cell(it, (cols === "8-4" || cols === "4-8") ? null : (typeof it === "object" && it.r) || r)).join("");
    return `<div class="cs-row cs-row--${cols}">${cells}</div>${b.cap ? `<p class="cs-cap mono muted">${esc(b.cap)}</p>` : ""}`;
  }
  const textHead = b => `<div class="cs-text__l"><p class="mono muted">(${esc(b.label || "")})</p>${b.head ? `<h2 class="cs-h">${esc(b.head)}</h2>` : ""}</div>`;
  function block(b) {
    switch (b.t) {
      case "text":
        return `<section class="cs-text" data-reveal>${textHead(b)}<div class="cs-text__r">${b.body ? `<p>${esc(b.body)}</p>` : ""}</div></section>`;
      case "row":
        return `<section class="cs-media">${row(b)}</section>`;
      case "quote":
        return `<section class="cs-text cs-quote" data-reveal><div></div><div class="cs-text__r"><blockquote>“${esc(b.text)}”</blockquote>${b.by ? `<p class="mono muted">${esc(b.by)}</p>` : ""}</div></section>`;
      case "colors":
        return `<section class="cs-text" data-reveal>${textHead(b)}<div class="cs-text__r">${b.body ? `<p>${esc(b.body)}</p>` : ""}</div></section>
          <div class="cs-colors">${(b.items || []).map(c => {
            const h = c.hex.replace("#", ""), lum = (parseInt(h.slice(0, 2), 16) * 299 + parseInt(h.slice(2, 4), 16) * 587 + parseInt(h.slice(4, 6), 16) * 114) / 1000;
            return `<div class="cs-sw" style="background:${esc(c.hex)};color:${lum > 150 ? "#111" : "#fff"}"><b>${esc(c.name)}</b><span class="mono">${esc(c.hex.toUpperCase())}</span></div>`; }).join("")}</div>`;
      case "gallery":
        return `<section class="cs-gallery">${b.head || b.body ? `<div class="cs-text" data-reveal>${textHead(b)}<div class="cs-text__r">${b.body ? `<p>${esc(b.body)}</p>` : ""}</div></div>` : `<div class="cs-text cs-text--slim" data-reveal>${textHead(b)}<div></div></div>`}
          ${(b.rows || []).map(row).join("")}</section>`;
      case "site": {
        /* Website cuộn: desktop / mobile là ảnh chụp dài cả trang, video là bản quay màn hình (nếu có) */
        const bg = b.bg ? `background-image:url('${dir}${b.bg}.jpg')` : "";
        const fr = (n, k) => `<div class="cs-site__fr cs-site__fr--${k}">${b.video && k === "d"
          ? `<video src="${dir}${b.video}" data-img="${dir}${n}.jpg" autoplay muted loop playsinline></video>`
          : `<img src="${dir}${n}.jpg" alt="" onload="ScrollTrigger.refresh()">`}</div>`;
        return `<section class="cs-site${b.mobile ? " has-m" : ""}${b.video ? " has-v" : ""}"><div class="cs-site__stick">
          <div class="cs-site__bg" style="--c:${esc(p.color || "#ddd")};${bg}"></div>
          ${b.desktop || b.video ? fr(b.desktop, "d") : ""}${b.mobile ? fr(b.mobile, "m") : ""}
          <p class="cs-site__hint mono">${esc(b.cap || "(Cuộn để xem website)")}${p.link ? ` · <a href="${esc(p.link)}" target="_blank" rel="noopener">Xem trực tiếp ↗</a>` : ""}</p>
        </div></section>`;
      }
      case "list":
        return `<section class="cs-text" data-reveal>${textHead(b)}<ol class="cs-text__r cs-list">${(b.items || []).map((x, k) => `<li><span class="mono muted">${pad(k + 1)}</span>${esc(x)}</li>`).join("")}</ol></section>`;
    }
    return "";
  }
  $("#csBody").innerHTML = (C.blocks || []).map(block).join("");

  /* Website cuộn: chưa có video thì dùng ảnh dài trôi theo cuộn */
  function siteScrub(img) {
    if (reduce) return;
    gsap.to(img, { y: () => -Math.max(0, img.offsetHeight - img.parentNode.clientHeight), ease: "none",
      scrollTrigger: { trigger: img.closest(".cs-site"), start: "top top", end: "bottom bottom", scrub: .6, invalidateOnRefresh: true } });
  }
  $$(".cs-site video").forEach(v => v.addEventListener("error", () => {
    const img = new Image(); img.alt = ""; img.src = v.dataset.img;
    img.onload = () => ScrollTrigger.refresh();
    v.closest(".cs-site").classList.remove("has-v"); v.replaceWith(img); siteScrub(img);
  }));

  /* ---------- Dự án tiếp theo ---------- */
  const nx = $("#pdNext"); nx.href = `project.html?p=${encodeURIComponent(nextP.slug)}`;
  $("#pdNextImg").innerHTML = media(cover(nextP), null, "cover");
  $("#pdNextName").textContent = nextP.title; $("#pdNextCat").textContent = cat(nextP.category);

  /* ---------- Bấm ảnh để xem lớn (ảnh dài cuộn dọc trong khung) ---------- */
  const lb = document.createElement("div"); lb.className = "lightbox";
  lb.innerHTML = `<button class="lightbox__x mono">(Đóng)</button><div class="lightbox__in" data-lenis-prevent></div>`;
  document.body.appendChild(lb);
  const lbIn = lb.querySelector(".lightbox__in");
  const closeLb = () => { lb.classList.remove("is-open"); UI.lenis && UI.lenis.start(); };
  $$(".cs-cell, .cs-hero, .cs-site__fr").forEach(it => {
    it.dataset.cursor = "Phóng to";
    it.addEventListener("click", () => {
      const img = it.querySelector(".has-img img") || it.querySelector("img"); if (!img || !img.naturalWidth) return;
      lbIn.innerHTML = `<img src="${img.currentSrc || img.src}" alt="">`;
      lb.classList.toggle("is-tall", img.naturalHeight > img.naturalWidth * 1.6);
      lb.classList.add("is-open"); lbIn.scrollTop = 0; UI.lenis && UI.lenis.stop();
    });
  });
  lb.addEventListener("click", e => { if (e.target === lb || e.target.closest(".lightbox__x") || !lb.classList.contains("is-tall")) closeLb(); });
  addEventListener("keydown", e => { if (e.key === "Escape") closeLb(); });

  UI.init();

  /* Thanh tên dự án nhỏ hiện ra khi cuộn qua đầu trang */
  const bar = document.createElement("div"); bar.className = "cs-bar";
  bar.innerHTML = `<b class="display">${esc(p.title)}</b><span class="mono muted">${esc(cat(p.category))}</span>`;
  document.body.appendChild(bar);
  ScrollTrigger.create({ trigger: ".cs-head", start: "bottom 80px", end: "max",
    onEnter: () => bar.classList.add("is-on"), onLeaveBack: () => bar.classList.remove("is-on") });

  /* Nền đổi sang màu dự án ở phần ứng dụng */
  const base = getComputedStyle(document.documentElement).getPropertyValue("--bg");
  $$(".cs-gallery").forEach(g => ScrollTrigger.create({ trigger: g, start: "top 55%", end: "bottom 45%",
    onToggle: s => { document.body.style.backgroundColor = s.isActive ? (p.color || "#FFD21F") : base; } }));

  if (reduce) { $$(".cs-site").forEach(s => { s.classList.add("is-static"); s.querySelectorAll(".cs-site__fr").forEach(f => f.setAttribute("data-lenis-prevent", "")); }); return; }

  /* Website cuộn: trang trong khung trôi từ đầu đến cuối trong lúc khối được ghim */
  $$(".cs-site__fr img").forEach(siteScrub);
  $$(".cs-site__fr").forEach(f => gsap.from(f, { yPercent: 12, opacity: 0, duration: 1.4, ease: "expo.out",
    scrollTrigger: { trigger: f.closest(".cs-site"), start: "top 70%" } }));

  /* Tên dự án trồi lên, thông tin hiện dần */
  gsap.from(".cs-title__in", { yPercent: 105, duration: 1.3, ease: "expo.out", delay: .15 });
  gsap.from(".cs-tag, .cs-meta > div, .cs-back", { y: 24, opacity: 0, duration: 1, ease: "expo.out", stagger: .06, delay: .35 });

  /* Ảnh đầu trang: mở từ dưới lên, ảnh bên trong trôi chậm */
  const hero = $("#csHero .media");
  gsap.fromTo(hero, { clipPath: "inset(12% 6% 0% 6% round 6px)" }, { clipPath: "inset(0% 0% 0% 0% round 4px)", ease: "none",
    scrollTrigger: { trigger: "#csHero", start: "top 95%", end: "top 25%", scrub: true } });
  gsap.fromTo(hero.querySelectorAll("img, .media__ph"), { yPercent: -6, scale: 1.12 }, { yPercent: 6, scale: 1.12, ease: "none",
    scrollTrigger: { trigger: "#csHero", start: "top bottom", end: "bottom top", scrub: true } });

  /* Ảnh trong các hàng: màn trượt mở + thu nhẹ, lệch nhịp trong cùng hàng */
  $$(".cs-row").forEach(r => {
    const ms = r.querySelectorAll(".media");
    gsap.fromTo(ms, { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1.4, ease: "expo.out", stagger: .12,
      scrollTrigger: { trigger: r, start: "top 88%" } });
    gsap.fromTo(r.querySelectorAll("img"), { scale: 1.15 }, { scale: 1, duration: 1.8, ease: "expo.out", stagger: .12,
      scrollTrigger: { trigger: r, start: "top 88%" } });
  });

  /* Ô màu: dựng lên lần lượt */
  $$(".cs-colors").forEach(c => gsap.fromTo(c.children, { yPercent: 35, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.2, ease: "expo.out", stagger: .08,
    scrollTrigger: { trigger: c, start: "top 85%" } }));

  /* Ảnh hơi uốn theo tốc độ cuộn */
  const skewTo = gsap.quickTo(".cs-cell", "skewY", { duration: .5, ease: "power3" });
  if (UI.lenis) UI.lenis.on("scroll", e => skewTo(gsap.utils.clamp(-1, 1, e.velocity / 40) * -2));
})();
