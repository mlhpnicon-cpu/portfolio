/* Trang Bài đăng (posts.html): danh sách link bài Facebook — dữ liệu trong content.js → posts */
(function () {
  const { D, $, $$, esc, fine, reduce } = UI;
  const byDate = (a, b) => (b.date || "0").localeCompare(a.date || "0");
  const P = (D.posts || []).slice().sort(byDate);
  const fmt = d => { if (!d) return "—"; const [y, m, dd] = d.split("-"); return `${dd}.${m}.${y}`; };
  const proj = slug => (D.projects || []).find(p => p.slug === slug && p.level !== "hidden");

  $("#postCount").textContent = `${String(P.length).padStart(2, "0")} bài · Facebook`;
  const groups = [...new Set(P.map(x => x.group).filter(Boolean))];
  $("#postFilters").innerHTML = [["all", "Tất cả"], ...groups.map(g => [g, g])]
    .map(([k, v]) => `<button data-f="${esc(k)}">${esc(v)}</button>`).join("");

  $("#postList").innerHTML = P.map(x => {
    const pj = x.project && proj(x.project);
    return `<li class="post" data-g="${esc(x.group || "")}" ${x.img ? `data-img="assets/posts/${esc(x.img)}.jpg"` : ""}>
      <span class="post__date mono muted">${fmt(x.date)}</span>
      <a class="post__main" href="${esc(x.url)}" target="_blank" rel="noopener" data-cursor="Mở">
        <span class="post__client mono">${esc(x.client)}</span>
        <b class="post__title display">${esc(x.title)}</b>
      </a>
      <span class="post__type mono muted">${esc(x.type || "")}</span>
      <span class="post__go">
        ${pj ? `<a class="mono" href="project.html?p=${esc(pj.slug)}" data-roll>Dự án →</a>` : ""}
        <a class="mono" href="${esc(x.url)}" target="_blank" rel="noopener" data-roll>Facebook ↗</a>
      </span>
    </li>`;
  }).join("");

  function filter(f) {
    $$("#postFilters button").forEach(b => b.classList.toggle("is-on", b.dataset.f === f));
    $$(".post").forEach(li => li.classList.toggle("is-hidden", f !== "all" && li.dataset.g !== f));
    ScrollTrigger.refresh();
  }
  $("#postFilters").addEventListener("click", e => { const b = e.target.closest("button"); if (b) filter(b.dataset.f); });
  filter("all");

  /* Ảnh xem trước theo chuột — chỉ bài nào có file ảnh mới hiện (không có thì thôi, không hiện khung trống) */
  const ok = {};
  $$(".post[data-img]").forEach(li => { const im = new Image(); im.onload = () => { ok[li.dataset.img] = 1; li.classList.add("has-img"); }; im.src = li.dataset.img; });
  if (fine && !reduce) {
    const pv = $("#postPv"), img = $("img", pv);
    const mx = gsap.quickTo(pv, "x", { duration: .5, ease: "power3" }), my = gsap.quickTo(pv, "y", { duration: .5, ease: "power3" });
    addEventListener("mousemove", e => { mx(e.clientX); my(e.clientY); });
    $$(".post").forEach(li => {
      li.addEventListener("mouseenter", () => { if (!ok[li.dataset.img]) return; img.src = li.dataset.img; pv.classList.add("is-on"); });
      li.addEventListener("mouseleave", () => pv.classList.remove("is-on"));
    });
  }

  /* Dòng trượt lên khi cuộn tới */
  if (!reduce) {
    gsap.set(".post", { y: 40, opacity: 0 });
    ScrollTrigger.batch(".post", { start: "top 92%", onEnter: els => gsap.to(els, { y: 0, opacity: 1, duration: 1, ease: "expo.out", stagger: .05 }) });
  }

  UI.init();
})();
