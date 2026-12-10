/* Trang chủ */
(function () {
  const { D, $, $$, esc, pad, media, cover, coverV, fine, reduce } = UI;
  const P = D.profile;
  const vw = () => innerWidth;
  const mobile = () => innerWidth <= 900;

  /* ---------- Chữ cơ bản ---------- */
  $("#role").textContent = P.role; $("#role2").textContent = P.role2;
  $("#intro").textContent = P.intro; $("#loc").textContent = P.location;
  $("#heroName").innerHTML = P.nameLines.map(l => `<span class="row">${esc(l)}</span>`).join(" ");
  /* Tên vừa khít bề ngang màn hình, cao tối đa ~1/3 màn hình */
  function fitName() {
    const el = $("#heroName"); el.style.fontSize = "100px";
    const w = el.clientWidth - parseFloat(getComputedStyle(el).paddingLeft) * 2;
    const rg = document.createRange(); rg.selectNodeContents(el);
    const tw = rg.getBoundingClientRect().width || el.scrollWidth;   // bề ngang thật của chữ
    el.style.fontSize = Math.min(100 * w / tw * .99, innerHeight * .34) + "px";
    $(".hero").style.setProperty("--name-b", el.offsetTop + el.offsetHeight + "px");
  }
  fitName(); addEventListener("resize", fitName); document.fonts && document.fonts.ready.then(fitName);
  $("#clients").innerHTML = [...D.clients, ...D.clients].map(c => `<span>${esc(c)}</span>`).join("");
  const mail = $("#mail"); mail.textContent = P.email; mail.href = "mailto:" + P.email;
  $("#phone").textContent = P.phone;
  $("#socials").innerHTML = P.socials.map(s => `<a class="magnet" href="${esc(s.url)}" target="_blank" rel="noopener">(${esc(s.label)})</a>`).join("");

  /* =========================================================
     1. NHÂN VẬT
     ========================================================= */
  /* Số đếm cuộn lên: số cũ trượt ra, số mới trượt vào */
  function roll(box, text) {
    const old = box.firstElementChild;
    if (old && old.textContent === text) return;
    gsap.killTweensOf(box.children);
    [...box.children].slice(0, -1).forEach(n => n.remove());
    const nx = document.createElement("span"); nx.textContent = text; box.appendChild(nx);
    const cur = box.firstElementChild;
    if (cur === nx) return;
    gsap.fromTo([cur, nx], { yPercent: 0 }, { yPercent: -100, duration: .7, ease: "expo.out",
      onComplete: () => { cur.remove(); gsap.set(nx, { yPercent: 0 }); } });
  }

  /* Tranh đầu trang: rê chuột tới đâu tranh vỡ thành ô pixel tới đó,
     chuột rời đi thì các ô bay về chỗ cũ và tranh liền lại */
  function pixelArt() {
    const box = $("#heroArt"), img = $("img", box), cv = $("#heroPix"), ctx = cv.getContext("2d");
    let W = 0, H = 0, dpr = 1, cell = 10, cols = 0, rows = 0, cw = 0, ch = 0, avg, E, ang, cols4;
    let mx = -1e4, my = -1e4, inside = false, running = false;
    function build() {
      const r = box.getBoundingClientRect(); if (!r.width) return;
      W = r.width; H = r.height; dpr = Math.min(devicePixelRatio || 1, 2);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      cell = W < 700 ? 7 : W < 1100 ? 9 : 11;
      cols = Math.ceil(W / cell); rows = Math.ceil(H / cell); cw = W / cols; ch = H / rows;
      // màu trung bình của từng ô = vẽ tranh thu nhỏ còn cols × rows điểm ảnh
      const s = document.createElement("canvas"); s.width = cols; s.height = rows;
      const sx = s.getContext("2d", { willReadFrequently: true });
      sx.imageSmoothingQuality = "high"; sx.drawImage(img, 0, 0, cols, rows);
      avg = sx.getImageData(0, 0, cols, rows).data;
      cols4 = new Array(cols * rows);
      for (let k = 0; k < cols * rows; k++) cols4[k] = `rgba(${avg[k * 4]},${avg[k * 4 + 1]},${avg[k * 4 + 2]},${(avg[k * 4 + 3] / 255).toFixed(3)})`;
      E = new Float32Array(cols * rows);
      ang = Float32Array.from({ length: cols * rows }, () => Math.random() * 6.2832);
      box.classList.add("is-pix");
      kick(); if (!running) paint();
    }
    function paint() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H); ctx.drawImage(img, 0, 0, W, H);
    }
    function frame() {
      const R = Math.max(60, W * .075), list = [];
      paint();
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        const k = j * cols + i;
        if (avg[k * 4 + 3] < 10) continue;               // ô trong suốt: bỏ qua
        let t = 0;
        if (inside) {
          const d = Math.hypot((i + .5) * cw - mx, (j + .5) * ch - my);
          if (d < R) { t = 1 - d / R; t = t * t * (3 - 2 * t); }
        }
        let e = E[k]; e += (t - e) * (t > e ? .28 : .06); if (e < .004) e = 0; E[k] = e;
        if (e) { list.push(k); ctx.clearRect(Math.floor(i * cw), Math.floor(j * ch), Math.ceil(cw) + 1, Math.ceil(ch) + 1); }
      }
      for (const k of list) {
        const e = E[k], i = k % cols, j = (k / cols) | 0, cx = (i + .5) * cw, cy = (j + .5) * ch;
        let dx = cx - mx, dy = cy - my; const d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d;
        const push = e * (1.15 - e) * R * .55, jit = e * cell * .9, sz = cell * (1 - e * .28);   // giữa: ô mosaic, mép: ô văng ra
        ctx.fillStyle = cols4[k];
        ctx.fillRect(cx + dx * push + Math.cos(ang[k]) * jit - sz / 2, cy + dy * push + Math.sin(ang[k]) * jit - sz / 2, sz, sz);
      }
      running = inside || list.length > 0;
      if (running) requestAnimationFrame(frame);
    }
    function kick() { if (!running && W) { running = true; requestAnimationFrame(frame); } }
    function track(e) {
      const r = box.getBoundingClientRect();
      mx = e.clientX - r.left; my = e.clientY - r.top;
      const was = inside; inside = mx >= 0 && my >= 0 && mx <= r.width && my <= r.height;
      if (inside || was) kick();
    }
    const leave = () => { inside = false; kick(); };
    addEventListener("pointermove", track, { passive: true });
    addEventListener("pointerdown", track, { passive: true });
    addEventListener("pointerup", e => { if (e.pointerType !== "mouse") leave(); });
    addEventListener("pointercancel", leave);
    document.documentElement.addEventListener("mouseleave", leave);
    addEventListener("scroll", () => { if (inside) leave(); }, { passive: true });
    let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(build, 150); });
    (img.complete ? Promise.resolve() : new Promise(r => img.addEventListener("load", r, { once: true })))
      .then(() => img.decode ? img.decode().catch(() => {}) : 0).then(build);
  }
  if (!reduce) pixelArt();

  /* =========================================================
     3. GIỚI THIỆU
     ========================================================= */
  $("#aboutText").innerHTML = D.about.split(/\n\s*\n/).map(par =>
    `<p>${par.trim().split(/\s+/).map(w => `<span class="w">${esc(w)}</span>`).join(" ")}</p>`).join("");
  gsap.to("#aboutText .w", { opacity: 1, stagger: .05, ease: "none",
    scrollTrigger: { trigger: "#aboutText", start: "top 80%", end: "bottom 45%", scrub: true } });

  $("#exp").innerHTML = D.experience.map(x => `
    <div class="exp__row" data-cursor="Mở">
      <div class="exp__head"><span class="mono muted">${esc(x.industry)}</span><span class="exp__co">${esc(x.company)}</span><span class="exp__time mono">${esc(x.time)}</span></div>
      <div class="exp__body"><div></div><div>
        <ul class="exp__roles">${x.roles.map(r => `<li>${esc(r)}</li>`).join("")}</ul>
        <ul class="exp__pts muted">${x.points.map(r => `<li>${esc(r)}</li>`).join("")}</ul>
      </div><div></div></div>
    </div>`).join("");
  $$(".exp__row").forEach(row => {
    const body = $(".exp__body", row);
    const open = v => { row.classList.toggle("is-open", v); gsap.to(body, { height: v ? "auto" : 0, duration: .6, ease: "expo.out" }); };
    if (fine) { row.addEventListener("mouseenter", () => open(true)); row.addEventListener("mouseleave", () => open(false)); }
    else row.addEventListener("click", () => open(!row.classList.contains("is-open")));
  });
  gsap.from(".exp__co", { yPercent: 60, opacity: 0, stagger: .1, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: "#exp", start: "top 80%" } });

  /* =========================================================
     4. GRAPHIC
     ========================================================= */
  function mega(sel, word) {
    const t = $(sel); t.innerHTML = Array(6).fill(`<span>${word}</span>`).join("");
    gsap.fromTo(t, { xPercent: 0 }, { xPercent: -28, ease: "none", scrollTrigger: { trigger: t.parentNode, start: "top bottom", end: "bottom top", scrub: true } });
  }
  mega("#megaG", "Graphic"); mega("#megaV", "Video"); mega("#megaP", "Photo & Decor");

  const visible = D.projects.filter(p => p.level !== "hidden");
  const F = visible.filter(p => p.level === "featured");
  const cat = id => D.categories[id] || id;
  const link = p => `project.html?p=${encodeURIComponent(p.slug)}`;

  // Lăn chuột chuyển dự án
  $("#card").innerHTML = F.map((p, i) => media(UI.coverV(p), null, "cover dọc 4:5", i === 0 ? "is-active" : "")).join("");
  $("#listTrack").innerHTML = F.map((p, i) => `<div class="show__item"><b>${esc(p.title)}</b><span class="mono muted">${esc(cat(p.category))}</span></div>`).join("");
  $("#showTotal").textContent = "/ " + pad(F.length);
  const cards = $$("#card .media"), items = $$(".show__item");
  let sIdx = -1;
  function setShow(i) {
    if (i === sIdx) return;
    const dir = i > sIdx ? 1 : -1, prev = sIdx; sIdx = i; const p = F[i];
    $("#showMeta").innerHTML = [["Khách hàng", p.client], ["Vai trò", p.role], ["Nhóm", cat(p.category)], ["Năm", p.year || "—"]]
      .map(([k, v]) => `<div><dt class="muted">${k}</dt><dd>${esc(v)}</dd></div>`).join("");
    gsap.fromTo("#showMeta dd", { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: .05, duration: .6, ease: "expo.out" });
    roll($("#showNum"), pad(i + 1));
    gsap.to("#listTrack", { y: -(i * 74 + 37), duration: .8, ease: "expo.out" });
    items.forEach((it, k) => it.classList.toggle("is-on", k === i));
    cards.forEach((c, k) => c.classList.toggle("is-active", k === i));
    if (prev >= 0) gsap.fromTo(cards[i], { clipPath: dir > 0 ? "inset(100% 0 0 0)" : "inset(0 0 100% 0)", scale: 1.08 }, { clipPath: "inset(0% 0 0 0)", scale: 1, duration: .9, ease: "expo.out" });
    $("#showCta").href = link(p); $("#stage").onclick = () => $("#showCta").click();
  }
  setShow(0);
  ScrollTrigger.matchMedia({
    "(min-width: 901px)": () => {
      ScrollTrigger.create({ trigger: "#show", pin: true, start: "top top", end: () => "+=" + innerHeight * .8 * F.length,
        onUpdate: s => { setShow(Math.min(F.length - 1, Math.floor(s.progress * F.length))); gsap.set("#showBar", { width: s.progress * 100 + "%" }); } });
    }
  });
  // Ảnh nghiêng theo chuột
  if (fine) {
    const st = $("#stage");
    st.addEventListener("mousemove", e => { const r = st.getBoundingClientRect(); gsap.to("#card", { rotateY: ((e.clientX - r.left) / r.width - .5) * 14, rotateX: -((e.clientY - r.top) / r.height - .5) * 10, duration: .6, ease: "power3" }); });
    st.addEventListener("mouseleave", () => gsap.to("#card", { rotateX: 0, rotateY: 0, duration: .8, ease: "power3" }));
  }
  // Bản điện thoại: vuốt ngang
  $("#mswipe").innerHTML = F.map((p, i) => `<a href="${link(p)}">${media(coverV(p), null, "cover dọc 4:5")}<div class="mswipe__meta"><b>${esc(p.title)}</b><span class="mono muted">${pad(i + 1)}/${pad(F.length)}</span></div></a>`).join("");

  // Tất cả dự án
  const G = visible.filter(p => p.level === "featured" || p.level === "normal");
  const cats = [["all", "Tất cả"], ...Object.entries(D.categories)];
  $("#filters").innerHTML = cats.map(([k, v]) => `<button data-f="${k}">${esc(v)}</button>`).join("");
  $("#pgrid").innerHTML = G.map(p => `
    <a class="pcard" data-cat="${esc(p.category)}" href="${link(p)}" data-cursor="Xem">
      <div class="bulge">${media(coverV(p), null, "cover dọc 4:5", "is-natural")}</div>
      <div class="pcard__meta"><b>${esc(p.title)}</b><span class="mono muted">${esc(cat(p.category))}</span></div>
    </a>`).join("");
  function filter(f) {
    $$("#filters button").forEach(b => b.classList.toggle("is-on", b.dataset.f === f));
    $$(".pcard").forEach(c => c.classList.toggle("is-hidden", f !== "all" && c.dataset.cat !== f));
    ScrollTrigger.refresh();
  }
  $("#filters").addEventListener("click", e => { const b = e.target.closest("button"); if (b) filter(b.dataset.f); });
  filter("all");

  // Dự án khác
  const A = visible.filter(p => p.level === "archive");
  $("#archCount").textContent = pad(A.length);
  $("#archive").innerHTML = A.map((p, i) => `
    <a class="arow" href="${link(p)}" data-i="${i}"><span class="mono muted">${pad(i + 1)}</span><b>${esc(p.title)}</b><span class="muted">${esc(p.client)}</span><span class="mono">${esc(cat(p.category))}</span><span class="mono">${esc(p.year || "—")}</span></a>`).join("");
  if (fine) {
    const pk = $("#apeek");
    const xT = gsap.quickTo(pk, "x", { duration: .5, ease: "power3" }), yT = gsap.quickTo(pk, "y", { duration: .5, ease: "power3" });
    $$(".arow").forEach(r => {
      r.addEventListener("mouseenter", () => { pk.innerHTML = media(cover(A[r.dataset.i]), null, "cover"); pk.firstElementChild.style.height = "100%"; pk.classList.add("is-on"); });
      r.addEventListener("mouseleave", () => pk.classList.remove("is-on"));
      r.addEventListener("mousemove", e => { xT(e.clientX + 24); yT(e.clientY - 100); });
    });
  }

  /* =========================================================
     5. VIDEO
     ========================================================= */
  $("#vgrid").innerHTML = D.videos.map((v, i) => `
    <a class="vcard bulge" href="#" data-i="${i}" data-cursor="Play">
      <div class="media">
        <div class="media__ph"><div><b>9:16</b>assets/videos/${esc(v.slug)}/cover.jpg</div></div>
        <img src="assets/videos/${esc(v.slug)}/cover.jpg" alt="" loading="lazy" onload="this.parentNode.classList.add('has-img')" onerror="this.remove()">
        <div class="vcard__pv"><em class="mono">preview.mp4</em></div>
        <div class="vcard__cap"><b>${esc(v.title)}</b><span class="mono">${esc(v.type)}</span></div>
      </div>
    </a>`).join("");
  $$(".vcard").forEach(card => {
    const v = D.videos[card.dataset.i], pv = $(".vcard__pv", card); let vid = null;
    card.addEventListener("mouseenter", () => {
      if (!vid) {
        vid = document.createElement("video"); vid.muted = true; vid.loop = true; vid.playsInline = true;
        vid.src = `assets/videos/${v.slug}/preview.mp4`;
        vid.addEventListener("loadeddata", () => { pv.innerHTML = ""; pv.appendChild(vid); pv.style.animation = "none"; });
        vid.addEventListener("error", () => { vid = "none"; });
      }
      if (vid && vid !== "none") vid.play().catch(() => {});
    });
    card.addEventListener("mouseleave", () => { if (vid && vid !== "none") vid.pause(); });
    card.addEventListener("click", e => { e.preventDefault(); openVideo(v); });
  });
  function embed(l) {
    let m;
    if ((m = l.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/))) return `https://www.youtube.com/embed/${m[1]}?autoplay=1&rel=0`;
    if ((m = l.match(/vimeo\.com\/(?:video\/)?(\d+)/))) return `https://player.vimeo.com/video/${m[1]}?autoplay=1`;
    if ((m = l.match(/drive\.google\.com\/file\/d\/([\w-]+)/))) return `https://drive.google.com/file/d/${m[1]}/preview`;
    return l;
  }
  /* Popup video: có link YouTube/Drive thì nhúng link; không thì phát file đã nén v1.mp4, v2.mp4…
     Dự án nhiều video → nút ‹ › (hoặc phím mũi tên) để xem video khác; khung tự đổi dọc/ngang theo video */
  let curV = null, clipI = 0;
  const vm = $("#vmodal");
  vm.insertAdjacentHTML("beforeend", `<button class="lightbox__nav lightbox__nav--prev" id="vprev" aria-label="Video trước">‹</button>
    <button class="lightbox__nav lightbox__nav--next" id="vnext" aria-label="Video sau">›</button><span class="lightbox__n mono" id="vnum"></span>`);
  function showClip(k) {
    const n = curV.clips; clipI = (k + n) % n;
    const box = $("#vbox");
    box.innerHTML = `<video src="assets/videos/${esc(curV.slug)}/v${clipI + 1}.mp4" controls autoplay playsinline></video>`;
    const vid = $("video", box);
    vid.addEventListener("loadedmetadata", () => box.classList.toggle("is-wide", vid.videoWidth > vid.videoHeight));
    $("#vnum").textContent = n > 1 ? `${curV.title} · ${pad(clipI + 1)} / ${pad(n)}` : curV.title;
  }
  function openVideo(v) {
    curV = v; const box = $("#vbox"), many = !v.link && v.clips > 1;
    vm.classList.toggle("has-nav", many);
    if (v.link) { box.classList.remove("is-wide"); box.innerHTML = `<iframe src="${esc(embed(v.link))}" allow="autoplay; fullscreen" allowfullscreen></iframe>`; $("#vnum").textContent = v.title; }
    else if (v.clips) showClip(0);
    else return;   // chưa có video thì không mở popup
    vm.classList.add("is-open"); UI.lenis && UI.lenis.stop();
  }
  const closeV = () => { vm.classList.remove("is-open"); $("#vbox").innerHTML = ""; UI.lenis && UI.lenis.start(); };
  $("#vclose").onclick = closeV;
  vm.addEventListener("click", e => {
    if (e.target.id === "vmodal") closeV();
    if (e.target.id === "vprev") showClip(clipI - 1);
    if (e.target.id === "vnext") showClip(clipI + 1);
  });
  addEventListener("keydown", e => {
    if (!vm.classList.contains("is-open")) return;
    if (e.key === "Escape") closeV();
    if (vm.classList.contains("has-nav") && e.key === "ArrowLeft") showClip(clipI - 1);
    if (vm.classList.contains("has-nav") && e.key === "ArrowRight") showClip(clipI + 1);
  });

  /* =========================================================
     6. LIÊN HỆ
     ========================================================= */
  gsap.from("#cBig .row > span", { yPercent: 110, stagger: .12, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: "#contact", start: "top 60%" } });

  /* =========================================================
     6. PHOTOSHOOT & DECOR
     ========================================================= */
  /* chỉ hình, không chữ: lưới so le (decor) + các dải ảnh trôi ngang (đồ uống, cây) */
  const SH = D.shoots || [], RL = D.shootReels || [];
  $("#shootCount").textContent = pad(SH.length + RL.reduce((n, r) => n + r.imgs.length, 0)) + " khung hình";
  $("#shootGrid").innerHTML = SH.map(x => `
    <figure class="shoot${x.r === "16/9" ? " shoot--wide" : ""}" data-cursor="Xem">
      <div class="shoot__img">${media(`assets/shoots/${x.img}.jpg`, x.r, x.img)}</div>
    </figure>`).join("");
  $("#shootReels").innerHTML = RL.map(r => {
    const one = r.imgs.map(n => `<div class="reel__item" style="aspect-ratio:${r.r}"><img src="assets/shoots/${n}.jpg" alt="" loading="lazy" draggable="false"></div>`).join("");
    return `<div class="reel reel--${r.size || "m"}${r.dir < 0 ? " reel--rev" : ""}"><div class="reel__track" style="--dur:${r.imgs.length * 4.5}s">${one}${one}</div></div>`;
  }).join("");

  /* Bấm ảnh Photoshoot & Decor → xem lớn đúng kích thước; ‹ › hoặc phím mũi tên để lướt qua cả bộ */
  const shotList = [...SH.map(x => x.img), ...RL.flatMap(r => r.imgs)].map(n => `assets/shoots/${n}.jpg`);
  const sb = document.createElement("div"); sb.className = "lightbox lightbox--nav";
  sb.innerHTML = `<button class="lightbox__x mono">(Đóng)</button>
    <button class="lightbox__nav lightbox__nav--prev" aria-label="Ảnh trước">‹</button>
    <div class="lightbox__in" data-lenis-prevent><img alt=""></div>
    <button class="lightbox__nav lightbox__nav--next" aria-label="Ảnh sau">›</button>
    <span class="lightbox__n mono"></span>`;
  document.body.appendChild(sb);
  let shotI = 0;
  const showShot = k => {
    shotI = (k + shotList.length) % shotList.length;
    $("img", sb).src = shotList[shotI];
    $(".lightbox__n", sb).textContent = `${pad(shotI + 1)} / ${pad(shotList.length)}`;
  };
  const closeShot = () => { sb.classList.remove("is-open"); UI.lenis && UI.lenis.start(); };
  $("#photo").addEventListener("click", e => {
    const it = e.target.closest(".shoot, .reel__item"); if (!it) return;
    const img = $("img", it); if (!img || !img.naturalWidth) return;   // chưa có ảnh thì thôi
    const k = shotList.indexOf(new URL(img.src).pathname.replace(/^.*?(assets\/)/, "$1"));
    showShot(k < 0 ? 0 : k); sb.classList.add("is-open"); UI.lenis && UI.lenis.stop();
  });
  $$(".shoot, .reel__item").forEach(el => el.dataset.cursor = "Phóng to");
  sb.addEventListener("click", e => {
    if (e.target.closest(".lightbox__nav--prev")) return showShot(shotI - 1);
    if (e.target.closest(".lightbox__nav--next")) return showShot(shotI + 1);
    if (e.target === sb || e.target.closest(".lightbox__x") || e.target.tagName === "IMG") closeShot();
  });
  addEventListener("keydown", e => {
    if (!sb.classList.contains("is-open")) return;
    if (e.key === "Escape") closeShot();
    if (e.key === "ArrowLeft") showShot(shotI - 1);
    if (e.key === "ArrowRight") showShot(shotI + 1);
  });

  /* =========================================================
     0. MÀN MỞ ĐẦU
     ========================================================= */
  function intro() {
    gsap.from("#heroName .row", { yPercent: 40, opacity: 0, stagger: .12, duration: 1.4, ease: "expo.out" });
    gsap.from("#heroArt", { y: 90, opacity: 0, duration: 1.4, delay: .15, ease: "expo.out", clearProps: "opacity" });
    gsap.from(".hero__tag span, .hero__side > *", { y: 24, opacity: 0, duration: 1, delay: .4, stagger: .08, ease: "expo.out" });
  }
  const loader = $("#loader");
  let seen = false; try { seen = sessionStorage.getItem("seenLoader") === "1"; } catch (_) {}
  if (reduce || seen || sessionStorage.getItem("curtain") === "1") { loader.remove(); intro(); }
  else {
    try { sessionStorage.setItem("seenLoader", "1"); } catch (_) {}
    UI.lenis && UI.lenis.stop();
    $("#loaderName").innerHTML = [...P.nameLines.join(" ")].map(ch => `<span>${ch === " " ? "&nbsp;" : esc(ch)}</span>`).join("");
    const o = { v: 0 }, tl = gsap.timeline();
    tl.to(o, { v: 100, duration: 1.8, ease: "power2.inOut", onUpdate: () => $("#loaderPct").textContent = String(Math.round(o.v)).padStart(3, "0") })
      .to("#loaderName span", { opacity: 1, filter: "blur(0px)", y: 0, stagger: .06, duration: .9, ease: "expo.out" }, 0.2)
      .to("#loaderCurve", { attr: { d: "M0 0 H100 V0 Q50 10 0 0 Z" }, duration: .5, ease: "power2.in" }, "+=0.15")
      .to(".loader__panel", { yPercent: -115, duration: 1.1, ease: "expo.inOut" }, "<")
      .to("#loaderCurve", { attr: { d: "M0 0 H100 V0 Q50 0 0 0 Z" }, duration: .6, ease: "power2.out" }, "-=0.45")
      .add(() => { intro(); UI.lenis && UI.lenis.start(); }, "-=0.6")
      .add(() => loader.remove());
  }

  /* =========================================================
     HIỆU ỨNG CUỘN (gắn theo thanh cuộn — cuộn tới đâu chạy tới đó)
     ========================================================= */
  if (!reduce) {
    const sc = (trigger, start = "top bottom", end = "bottom top") => ({ trigger, start, end, scrub: true });

    // Đầu trang: hai chữ của tên tách sang hai bên, tranh chìm xuống, chữ phụ mờ đi
    const rows = $$("#heroName .row");
    gsap.to(rows[0], { xPercent: -10, ease: "none", scrollTrigger: sc(".hero", "top top") });
    gsap.to(rows[1], { xPercent: 10, ease: "none", scrollTrigger: sc(".hero", "top top") });
    gsap.to("#heroArt", { yPercent: 16, ease: "none", scrollTrigger: sc(".hero", "top top") });
    gsap.fromTo(".hero__tag, .hero__side", { y: 0, opacity: 1 }, { y: -60, opacity: 0, ease: "none", immediateRender: false, scrollTrigger: sc(".hero", "top top", "50% top") });

    // Logo khách hàng: nghiêng nhẹ khi cuộn qua
    gsap.fromTo(".clients", { rotate: -2.5 }, { rotate: 1.5, ease: "none", scrollTrigger: sc(".clients") });

    // Giới thiệu: nhãn kẻ chạy ngang, từng chữ trồi lên + sáng dần
    $$(".sec__label").forEach(l => gsap.fromTo(l, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: l, start: "top 90%" } }));
    gsap.fromTo("#aboutText .w", { y: 30 }, { y: 0, stagger: .05, ease: "none", scrollTrigger: sc("#aboutText", "top 85%", "bottom 50%") });

    // Kinh nghiệm: tên công ty trượt vào từ hai bên xen kẽ
    $$(".exp__co").forEach((el, k) => gsap.fromTo(el, { xPercent: (k % 2 ? 1 : -1) * (mobile() ? 8 : 30) }, { xPercent: 0, ease: "none", scrollTrigger: sc(el, "top bottom", "center 60%") }));

    // Chữ khổng lồ: chạy nhanh hơn + phóng to dần
    $$(".mega").forEach((m, k) => gsap.fromTo(m, { scale: .85 }, { scale: 1, ease: "none", scrollTrigger: sc(m, "top bottom", "center center") }));

    // Khung dự án nổi bật: phóng từ nhỏ ra trước khi đứng yên
    gsap.fromTo("#stage", { scale: .55, clipPath: "inset(18% 18% 18% 18% round 12px)" },
      { scale: 1, clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", scrollTrigger: sc("#show", "top bottom", "top top") });

    // Lưới dự án: thẻ mở ra từ dưới lên, ảnh trôi bên trong, cột giữa trôi nhanh hơn
    $$(".pcard .media").forEach(m => {
      gsap.fromTo(m, { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: m, start: "top 92%" } });
      gsap.fromTo(m.querySelectorAll(".media__ph, img"), { yPercent: -4, scale: 1.08 }, { yPercent: 4, scale: 1.08, ease: "none", scrollTrigger: sc(m) });
    });
    if (!mobile()) $$(".pcard").forEach((c, k) => { if (k % 3 === 1) gsap.to(c, { y: -90, ease: "none", scrollTrigger: sc(c) }); });

    // Dự án khác: từng dòng trượt vào
    gsap.from(".arow", { x: -60, opacity: 0, stagger: .08, duration: 1, ease: "expo.out", scrollTrigger: { trigger: "#archive", start: "top 85%" } });

    // Video: hàng ô trồi lên so le rồi trôi ngang nhẹ
    gsap.fromTo(".vcard", { y: (k) => 160 + k * 40, rotate: k => (k % 2 ? 4 : -4) }, { y: 0, rotate: 0, ease: "none", scrollTrigger: sc("#vgrid", "top bottom", "top 40%") });
    gsap.to("#vgrid", { x: -40, ease: "none", scrollTrigger: sc("#vgrid") });

    // Photoshoot & Decor: khung ảnh trồi lên, ảnh bên trong trôi chậm hơn khung (chiều sâu)
    $$(".shoot").forEach((el, i) => {
      gsap.from(el, { y: 120, opacity: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 92%" } });
      gsap.fromTo($(".shoot__img .media", el), { yPercent: -6, scale: 1.12 }, { yPercent: 6, scale: 1.12, ease: "none", scrollTrigger: sc(el) });
    });

    // Liên hệ: nền đen nở ra từ vòng tròn
    gsap.fromTo("#contact", { clipPath: "circle(12% at 50% 100%)" }, { clipPath: "circle(150% at 50% 100%)", ease: "none", scrollTrigger: sc("#contact", "top bottom", "top 15%") });

    // Thẻ hơi nghiêng theo tốc độ cuộn
    if (UI.lenis) {
      const sk = gsap.quickTo(".pcard, .vcard", "skewY", { duration: .5, ease: "power3" });
      UI.lenis.on("scroll", e => sk(gsap.utils.clamp(-5, 5, e.velocity * -.12)));
    }
  }

  /* Mở trang bằng link có #mục (vd index.html#videos): trình duyệt nhảy tới trước khi
     phần Graphic được ghim làm dài trang ra → nhảy sai chỗ. Đợi ảnh/font + ScrollTrigger
     tính xong rồi cuộn lại đúng vị trí. */
  function goHash(instant) {
    const id = decodeURIComponent(location.hash.slice(1)); if (!id) return;
    const t = document.getElementById(id); if (!t) return;
    // Lenis nhớ chiều dài trang cũ → resize() trước, nếu không nó chặn ở vị trí cũ
    const jump = imm => {
      const y = t.getBoundingClientRect().top + scrollY;
      if (!UI.lenis) return scrollTo(0, y);
      UI.lenis.resize(); if (imm) scrollTo(0, y);
      UI.lenis.scrollTo(y, { immediate: imm, force: true });
    };
    // ảnh phía trên mục cần tới: tải ngay (bỏ lazy) để trang không dài thêm sau khi đã nhảy
    $$("img[loading=lazy]").forEach(im => { if (im.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING) im.loading = "eager"; });
    ScrollTrigger.refresh(); jump(instant);
    if (!instant || !window.ResizeObserver) return;
    // 4 giây đầu: trang còn đổi chiều cao (ảnh tải xong) thì nhảy lại; người dùng tự cuộn thì thôi
    let stop = false;
    const ro = new ResizeObserver(() => { if (!stop) { ScrollTrigger.refresh(); jump(true); } });
    const quit = () => { stop = true; ro.disconnect(); };
    ro.observe(document.body);
    ["wheel", "touchstart", "keydown", "pointerdown"].forEach(ev => addEventListener(ev, quit, { once: true, passive: true }));
    setTimeout(quit, 4000);
  }
  if ("scrollRestoration" in history && location.hash) history.scrollRestoration = "manual";
  const loaded = new Promise(r => document.readyState === "complete" ? r() : addEventListener("load", r, { once: true }));
  Promise.all([loaded, document.fonts ? document.fonts.ready : 0]).then(() => setTimeout(() => goHash(true), 60));
  addEventListener("hashchange", () => goHash(false));

  UI.init();
})();
