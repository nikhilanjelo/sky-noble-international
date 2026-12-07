(() => {
  const M = window.SN_MODELS, CATS = window.SN_CATS;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const money = n => "$" + Math.round(n).toLocaleString("en-AU");
  const byId = id => M.find(m => m.id === id);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const WA = "61406926795";
  const store = {
    get(key, d) { try { return JSON.parse(localStorage.getItem("sn_" + key)) ?? d; } catch { return d; } },
    set(key, v) { try { localStorage.setItem("sn_" + key, JSON.stringify(v)); } catch {} }
  };
  const catName = id => (CATS.find(c => c.id === id) || {}).n || "";

  /* ---------- State ---------- */
  const state = {
    budget: Math.min(120000, Math.max(15000, +store.get("budget", 25000) || 25000)),
    list: store.get("list", []),
    cat: "all",
    chip: "all"
  };
  const fits = m => m.from <= state.budget || state.budget >= 120000;
  const budgetText = () => state.budget >= 120000 ? "$120,000 +" : money(state.budget);

  /* ---------- Header + budget pill visibility ---------- */
  const top = $(".top"), island = $("#island"), ib = $("#islandBudget");
  const onScroll = () => {
    top.classList.toggle("scrolled", scrollY > 8);
    island.classList.toggle("show", scrollY > innerHeight * 0.7);
  };

  /* ---------- Budget sliders (hero + pill stay in sync) ---------- */
  const ranges = [$("#budgetRange"), $("#islandRange")];
  function paintRange(r) { r.style.setProperty("--p", ((r.value - r.min) / (r.max - r.min) * 100) + "%"); }
  ranges.forEach(r => {
    r.value = state.budget; paintRange(r);
    r.addEventListener("input", () => setBudget(+r.value));
  });
  let renderT = 0;
  function setBudget(v) {
    state.budget = v; store.set("budget", v);
    ranges.forEach(r => { if (+r.value !== v) r.value = v; paintRange(r); });
    $("#budgetVal").textContent = budgetText();
    $("#islandPanelVal").textContent = budgetText();
    $("#islandBudgetVal").textContent = budgetText();
    $("#formBudget").value = budgetText();
    cancelAnimationFrame(renderT);
    renderT = requestAnimationFrame(renderAll);
  }

  /* ---------- Tiles ---------- */
  const regLine = m => `${m.years.replace(/\s*–\s*/, "–")}${m.km ? " · " + m.km.replace("Under ", "under ") : ""}`;
  function tileHTML(m, cls = "") {
    const hyVan = m.hybrid && (m.cat === "mover" || m.cat === "van");
    return `<button class="tile ${cls}" data-open="${m.id}" type="button">
      <div class="tile-img"><img src="img/${m.img}.webp" alt="${m.make} ${m.name}" loading="lazy" width="1600" height="1063"></div>
      <div class="tile-meta">
        <div class="tile-name"><span class="tile-make">${m.make}</span> <span class="${hyVan ? "hy" : ""}">${m.name}</span></div>
        <div class="tile-reg mono">${regLine(m)}</div>
        <div class="tile-foot"><span class="tile-group">${m.group.n}</span>${m.hybrid ? `<span class="tile-tag">Hybrid</span>` : ""}</div>
      </div>
    </button>`;
  }

  /* ---------- Suggestions rail: the most car the budget buys ---------- */
  function renderSuggest() {
    const list = M.filter(fits).sort((a, b) => b.from - a.from || a.name.localeCompare(b.name));
    $("#suggestCount").textContent = list.length;
    $("#suggestBudget").textContent = budgetText();
    $("#suggestRail").innerHTML = list.slice(0, 14).map(m => tileHTML(m, "rail-tile")).join("") ||
      `<p class="rail-empty">Move the budget up to see cars.</p>`;
    $("#islandFit").textContent = list.length;
  }

  /* ---------- Find your car: body type + make/collection ---------- */
  const catsEl = $("#cats");
  const catList = [{ id: "all", n: "All" }, ...CATS];
  catsEl.innerHTML = catList.map(c => `<button type="button" role="tab" data-cat="${c.id}" aria-selected="${c.id === state.cat}">${c.n}</button>`).join("");
  catsEl.addEventListener("click", e => {
    const b = e.target.closest("[data-cat]"); if (!b) return;
    state.cat = b.dataset.cat;
    $$("button", catsEl).forEach(x => x.setAttribute("aria-selected", x === b));
    renderGrid();
  });
  const CHIPS = [["all", "Any make"], ["Toyota", "Toyota"], ["Lexus", "Lexus"], ["Honda", "Honda"], ["Nissan", "Nissan"], ["other", "Others"], ["hybrid", "Hybrids"], ["v8", "V8"], ["skyline", "Skyline & GT-R"]];
  const BIG = ["Toyota", "Lexus", "Honda", "Nissan"];
  const chipsEl = $("#chips");
  chipsEl.innerHTML = CHIPS.map(([v, l], i) => `${i === 6 ? `<span class="chip-sep" aria-hidden="true"></span>` : ""}<button type="button" class="chip" data-chip="${v}" aria-pressed="${v === state.chip}">${l}</button>`).join("");
  chipsEl.addEventListener("click", e => {
    const b = e.target.closest("[data-chip]"); if (!b) return;
    state.chip = b.dataset.chip === state.chip && state.chip !== "all" ? "all" : b.dataset.chip;
    $$(".chip", chipsEl).forEach(x => x.setAttribute("aria-pressed", x.dataset.chip === state.chip));
    renderGrid();
  });
  const chipOk = m => {
    const c = state.chip;
    if (c === "all") return true;
    if (c === "other") return !BIG.includes(m.make);
    if (["hybrid", "v8", "skyline"].includes(c)) return m.tags.includes(c);
    return m.make === c;
  };
  function renderGrid() {
    const base = M.filter(m => (state.cat === "all" || m.cat === state.cat) && chipOk(m));
    const inB = base.filter(fits).sort((a, b) => b.from - a.from);
    const over = base.filter(m => !fits(m)).sort((a, b) => a.from - b.from);
    $("#grid").innerHTML = inB.map(m => tileHTML(m)).join("") +
      (over.length ? `<div class="grid-split"><span>Above ${budgetText()}</span></div>` + over.map(m => tileHTML(m, "over")).join("") : "");
    $("#gridEmpty").hidden = base.length > 0;
    $("#carsNote").innerHTML = `<b>${inB.length} ${inB.length === 1 ? "car" : "cars"}</b> for ${budgetText()}${state.cat !== "all" ? " in " + catName(state.cat).toLowerCase() : ""}. Best match first.`;
  }
  function renderAll() { renderSuggest(); renderGrid(); }
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-open]");
    if (t) openSheet(t.dataset.open);
  });

  /* ---------- Budget pill ---------- */
  ib.addEventListener("click", () => {
    const open = island.dataset.open !== "true";
    island.dataset.open = open; ib.setAttribute("aria-expanded", open);
  });
  document.addEventListener("pointerdown", e => {
    if (island.dataset.open === "true" && !island.contains(e.target)) { island.dataset.open = "false"; ib.setAttribute("aria-expanded", "false"); }
  });
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------- Shortlist ---------- */
  function addToList(item) {
    if (!state.list.some(x => x.id === item.id && x.grade === item.grade)) state.list.push(item);
    store.set("list", state.list);
    const c = $("#islandCount"); c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump");
    renderList();
  }
  function renderList() {
    const box = $("#shortlistBox");
    state.list = state.list.filter(x => byId(x.id) && byId(x.id).grades[x.grade]);
    $("#islandCount").textContent = state.list.length;
    $("#islandCount").classList.toggle("has", state.list.length > 0);
    if (!state.list.length) { box.innerHTML = ""; $("#formCars").value = ""; return; }
    box.innerHTML = `<div class="sl-label">Your shortlist</div>` + state.list.map((x, i) => {
      const m = byId(x.id), g = m.grades[x.grade];
      return `<div class="sl-item"><img src="img/${m.img}.webp" alt=""><div><b>${m.make} ${m.name} ${g.n}</b><span class="muted">${x.colour}</span></div><button type="button" data-rm="${i}">Remove</button></div>`;
    }).join("");
    $("#formCars").value = state.list.map(x => { const m = byId(x.id); return `${m.make} ${m.name} ${m.grades[x.grade].n} (${x.colour})`; }).join("; ");
  }
  $("#shortlistBox").addEventListener("click", e => {
    const b = e.target.closest("[data-rm]"); if (!b) return;
    state.list.splice(+b.dataset.rm, 1); store.set("list", state.list); renderList();
  });

  /* ---------- Swatches ---------- */
  function swatchRow(el, colours, current, onPick) {
    el.innerHTML = colours.map((c, i) => `<button class="sw" type="button" role="radio" style="--c:${c.h}" aria-label="${c.n}" title="${c.n}" aria-checked="${i === current}" data-i="${i}"></button>`).join("");
    el.addEventListener("click", e => {
      const b = e.target.closest("[data-i]"); if (!b) return;
      $$(".sw", el).forEach(x => x.setAttribute("aria-checked", x === b));
      onPick(colours[+b.dataset.i], +b.dataset.i);
    });
  }
  function swapImg(img, src, alt) {
    if (img.getAttribute("src") === src) return;
    const pre = new Image(); pre.src = src;
    img.classList.add("leaving");
    const go = () => { img.src = src; img.alt = alt; requestAnimationFrame(() => img.classList.remove("leaving")); };
    pre.decode ? pre.decode().then(() => setTimeout(go, 120)).catch(go) : setTimeout(go, 150);
  }

  /* ---------- Cabin viewer (drag to look around) ---------- */
  // Maps a wide interior photo onto the inside of a cylinder arc; the camera sits at its centre.
  function makeViewer(box, src, opts = {}) {
    const T = window.THREE;
    let gl = null;
    if (T) { try { gl = new T.WebGLRenderer({ antialias: true }); } catch { gl = null; } }
    if (!gl) return flatViewer(box, src);
    gl.setPixelRatio(Math.min(devicePixelRatio, 2));
    if (T.sRGBEncoding) gl.outputEncoding = T.sRGBEncoding;
    box.prepend(gl.domElement);
    const scene = new T.Scene(); scene.background = new T.Color(0xF2F4F7);
    const cam = new T.PerspectiveCamera(46, 1, 0.1, 100); cam.rotation.order = "YXZ";
    const ARC = 124 * Math.PI / 180, R = 10, H = R * ARC * (1152 / 2688);
    const tex = new T.TextureLoader().load(src, () => { box.classList.add("ready"); kick(); });
    if (T.sRGBEncoding) tex.encoding = T.sRGBEncoding;
    tex.wrapS = T.RepeatWrapping; tex.repeat.x = -1; tex.offset.x = 1;
    tex.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy());
    const mesh = new T.Mesh(new T.CylinderGeometry(R, R, H, 120, 1, true, Math.PI - ARC / 2, ARC), new T.MeshBasicMaterial({ map: tex, side: T.BackSide }));
    scene.add(mesh);
    const vHalf = Math.atan(H / 2 / R);
    let yaw = 0, pitch = 0, vy = 0, vp = 0, fov = 46, lim = { y: 0, p: 0 }, raf = 0, dragging = false, intro = null;
    function limits() {
      const a = cam.aspect;
      const maxV = Math.min(2 * vHalf * 0.97, 2 * Math.atan(Math.tan(ARC / 2 * 0.97) / a)) * 180 / Math.PI;
      fov = Math.min(Math.max(fov, 28), maxV);
      cam.fov = fov; cam.updateProjectionMatrix();
      const vh = fov * Math.PI / 360, hh = Math.atan(Math.tan(vh) * a);
      lim = { y: Math.max(0, ARC / 2 - hh), p: Math.max(0, vHalf - vh) };
    }
    function size() {
      const w = box.clientWidth, h = box.clientHeight; if (!w || !h) return;
      gl.setSize(w, h, false); cam.aspect = w / h; limits(); kick();
    }
    const clamp = (v, m) => Math.max(-m, Math.min(m, v));
    function frame(t) {
      raf = 0;
      if (intro) {
        const p = Math.min(1, Math.max(0, (t - intro.t0) / 1800)), e = 1 - Math.pow(1 - p, 3);
        yaw = intro.from * (1 - e); if (p >= 1) intro = null;
      } else if (!dragging) { yaw += vy; pitch += vp; vy *= 0.92; vp *= 0.92; }
      yaw = clamp(yaw, lim.y); pitch = clamp(pitch, lim.p);
      cam.rotation.set(pitch, yaw, 0);
      gl.render(scene, cam);
      if (intro || (!dragging && (Math.abs(vy) > 1e-4 || Math.abs(vp) > 1e-4))) kick();
    }
    function kick() { if (!raf) raf = requestAnimationFrame(frame); }
    let lx = 0, ly = 0, id = null;
    const el = gl.domElement;
    el.style.touchAction = "pan-y";
    const down = e => {
      if (id !== null) return;
      id = e.pointerId; dragging = true; intro = null; vy = vp = 0; lx = e.clientX; ly = e.clientY;
      el.setPointerCapture(id); box.classList.add("grabbing", "used");
    };
    const move = e => {
      if (e.pointerId !== id) return;
      const s = (fov * Math.PI / 180) / box.clientHeight;
      const dx = (e.clientX - lx) * s, dy = (e.clientY - ly) * s;
      const over = Math.abs(yaw) > lim.y ? 0.3 : 1;
      yaw += dx * over; pitch += dy; vy = dx; vp = dy; lx = e.clientX; ly = e.clientY;
      cam.rotation.set(clamp(pitch, lim.p), clamp(yaw, lim.y), 0); gl.render(scene, cam);
    };
    const up = e => { if (e.pointerId !== id) return; id = null; dragging = false; box.classList.remove("grabbing"); kick(); };
    el.addEventListener("pointerdown", down); el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
    const ro = new ResizeObserver(size); ro.observe(box); size();
    if (opts.intro && !reduced) { yaw = lim.y; intro = { from: lim.y, t0: performance.now() + 250 }; }
    kick();
    return () => { cancelAnimationFrame(raf); ro.disconnect(); tex.dispose(); mesh.geometry.dispose(); mesh.material.dispose(); gl.dispose(); el.remove(); };
  }
  function flatViewer(box, src) {
    box.insertAdjacentHTML("afterbegin", `<img class="flat" src="${src}" alt="" draggable="false">`);
    const img = $("img.flat", box); let x = 0, lx = 0, id = null;
    const lim = () => Math.max(0, (img.offsetWidth - box.clientWidth) / 2);
    const paint = () => { x = Math.max(-lim(), Math.min(lim(), x)); img.style.transform = `translateX(calc(-50% + ${x}px))`; };
    img.onload = () => { box.classList.add("ready"); paint(); };
    box.addEventListener("pointerdown", e => { id = e.pointerId; lx = e.clientX; box.setPointerCapture(id); box.classList.add("used"); });
    box.addEventListener("pointermove", e => { if (e.pointerId !== id) return; x += e.clientX - lx; lx = e.clientX; paint(); });
    box.addEventListener("pointerup", () => { id = null; });
    return () => { img.remove(); };
  }

  /* ---------- Car panel ---------- */
  const sheet = $("#sheet"), scrim = $("#scrim"), body = $("#sheetBody");
  let cur = null, lastFocus = null, shKill = null;
  function openSheet(id, colourIdx = 0) {
    const m = byId(id); if (!m) return;
    shKill?.(); shKill = null;
    cur = { m, c: colourIdx, g: Math.min(1, m.grades.length - 1) };
    lastFocus = document.activeElement;
    const col = m.colours[cur.c];
    const kmText = m.km ? m.km.replace("Under", "under") : "any kilometres";
    const waText = encodeURIComponent(`Hi Sky Noble, I'm interested in the ${m.make} ${m.name}. My budget is ${budgetText()}.`);
    body.innerHTML = `
      <div class="sh-img">
        <img id="shImg" src="img/${col.img || m.img}.webp" alt="${m.make} ${m.name}"><span class="note" id="shNote"></span>
        <div class="int-box" id="shInt"><span class="int-hint">Drag to look around</span></div>
        <div class="view-toggle" role="tablist" aria-label="View"><button type="button" role="tab" aria-selected="true" data-view="out">Outside</button><button type="button" role="tab" aria-selected="false" data-view="in">Inside 3D</button></div>
      </div>
      <div class="sh-colours"><span><span class="muted">Colour</span> <span id="shColName">${col.n}</span></span><div class="swatches" id="shSw" role="radiogroup" aria-label="Paint colour"></div></div>
      <div class="sh-pad">
        <div class="sh-make">${m.make} · ${catName(m.cat)}${m.hybrid ? " · Hybrid" : ""} · ${m.seats} seats</div>
        <h2 class="sh-title" id="sheetTitle">${m.name}</h2>
        <div class="sh-group"><span>${m.group.n}</span>Usual budget group. The exact price depends on the year, grade and kilometres you choose.</div>
        <p class="sh-blurb">${m.blurb}</p>

        <div class="sh-label">Grades</div>
        <div class="grades" id="shGrades" role="radiogroup" aria-label="Grade" style="--n:${m.grades.length}">
          ${m.grades.map((g, i) => `<button type="button" class="grade" role="radio" aria-checked="${i === cur.g}" data-g="${i}"><small>${g.tier}</small><b>${g.n}</b></button>`).join("")}
        </div>
        <ul class="adds" id="shAdds"></ul>

        <div class="pc">
          <div><div class="sh-label">Pros</div><ul class="pros">${(m.pros || []).map(p => `<li>${p}</li>`).join("")}</ul></div>
          <div><div class="sh-label">Cons</div><ul class="cons">${(m.cons || []).map(p => `<li>${p}</li>`).join("")}</ul></div>
        </div>

        ${m.yt ? `<div class="sh-label">Watch a review</div>
        <div class="yt" id="shYt" data-id="${m.yt}">
          <img src="https://i.ytimg.com/vi/${m.yt}/hqdefault.jpg" alt="" loading="lazy">
          <button type="button" class="yt-play" aria-label="Play the ${m.make} ${m.name} review"><svg width="68" height="48" viewBox="0 0 68 48" aria-hidden="true"><path d="M66.5 7.7A8.6 8.6 0 0 0 60.5 1.6C55.2.2 34 .2 34 .2S12.8.2 7.5 1.6a8.6 8.6 0 0 0-6 6.1C.1 13 .1 24 .1 24s0 11 1.4 16.3a8.6 8.6 0 0 0 6 6.1C12.8 47.8 34 47.8 34 47.8s21.2 0 26.5-1.4a8.6 8.6 0 0 0 6-6.1C67.9 35 67.9 24 67.9 24s0-11-1.4-16.3Z" fill="#E33"/><path d="M45 24 27 14v20Z" fill="#fff"/></svg></button>
        </div>
        <p class="yt-note">An independent review, so you can see the model in detail. Facelifts and grades change across the years, so tell us which version you like. <a href="https://www.youtube.com/watch?v=${m.yt}" target="_blank" rel="noopener">Open on YouTube</a></p>` : ""}

        <div class="sh-reg">
          <b>What we can bring in</b>
          <p>${m.id === "r34gtr" || m.id === "er34" ? `${m.name} built ${m.years.replace(" – ", " to ")}, under the 25-year rule.` : `${m.name} built ${m.years.replace(" – ", " to ")}, with ${kmText}. You choose the year, grade, colour and kilometres, and we find the best one at auction.`}</p>
        </div>
        <p class="sh-au"><span>In Australia</span>${m.au}</p>
        <dl class="spec">
          <div><dt>Chassis codes</dt><dd class="mono">${m.code}</dd></div>
          <div><dt>Usual import years</dt><dd>${m.years}</dd></div>
          <div><dt>Kilometre limit</dt><dd>${m.km || "No limit on the register"}</dd></div>
          <div><dt>SEVS register entry</dt><dd class="mono">${m.sevs}</dd></div>
          <div><dt>Fuel use (approx.)</dt><dd>≈${m.fuel.toFixed(1)} L/100 km</dd></div>
          <div><dt>Ready in</dt><dd>About 6 weeks</dd></div>
        </dl>
        <div class="sh-actions">
          <a class="btn btn-wa" href="https://wa.me/${WA}?text=${waText}" target="_blank" rel="noopener">Ask on WhatsApp</a>
          <button class="btn btn-ghost" type="button" id="shAsk">Get a price</button>
          <button class="link-btn" type="button" id="shAdd">Add to shortlist</button>
        </div>
      </div>`;
    swatchRow($("#shSw"), m.colours, cur.c, (c, i) => {
      cur.c = i;
      $("#shColName").textContent = c.n;
      setView("out");
      const note = $("#shNote");
      if (c.img) { swapImg($("#shImg"), `img/${c.img}.webp`, `${m.name} in ${c.n}`); note.classList.remove("on"); }
      else { note.textContent = `Photo shows ${m.colours[0].n}. We'll search for ${c.n}.`; note.classList.add("on"); swapImg($("#shImg"), `img/${m.img}.webp`, m.name); }
    });
    $(".view-toggle", body).addEventListener("click", e => { const b = e.target.closest("[data-view]"); if (b) setView(b.dataset.view); });
    $("#shGrades").addEventListener("click", e => {
      const b = e.target.closest("[data-g]"); if (!b) return;
      cur.g = +b.dataset.g;
      $$(".grade", body).forEach(x => x.setAttribute("aria-checked", x === b));
      refreshGrade();
    });
    $("#shYt")?.addEventListener("click", e => {
      const box = e.currentTarget;
      box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${box.dataset.id}?autoplay=1&rel=0" title="${m.make} ${m.name} review" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
    }, { once: true });
    $("#shAdd").addEventListener("click", e => {
      addToList({ id: m.id, grade: cur.g, colour: m.colours[cur.c].n });
      e.currentTarget.textContent = "Added to shortlist";
    });
    $("#shAsk").addEventListener("click", () => {
      addToList({ id: m.id, grade: cur.g, colour: m.colours[cur.c].n });
      closeSheet(); setTimeout(() => $("#enquire").scrollIntoView({ behavior: reduced ? "auto" : "smooth" }), 200);
    });
    refreshGrade();
    scrim.hidden = false;
    requestAnimationFrame(() => { scrim.classList.add("on"); sheet.classList.add("on"); });
    sheet.setAttribute("aria-hidden", "false");
    document.documentElement.style.overflow = "hidden"; document.body.classList.add("sheet-open");
    body.scrollTop = 0;
    setTimeout(() => $("#sheetClose").focus({ preventScroll: true }), 50);
  }
  function setView(v) {
    const tog = $(".view-toggle", body); if (!tog || !cur) return;
    $$("button", tog).forEach(b => b.setAttribute("aria-selected", b.dataset.view === v));
    const box = $("#shInt");
    box.classList.toggle("on", v === "in");
    if (v === "in" && !shKill) { box.classList.remove("ready", "used"); shKill = makeViewer(box, `img/${cur.m.interior}.webp`, { intro: true }); }
    if (v === "out" && shKill) { setTimeout(() => { if (!box.classList.contains("on")) { shKill?.(); shKill = null; } }, 300); }
  }
  function refreshGrade() {
    if (!cur) return;
    $("#shAdds").innerHTML = cur.m.grades[cur.g].adds.map(a => `<li>${a}</li>`).join("");
  }
  function closeSheet() {
    sheet.classList.remove("on"); scrim.classList.remove("on");
    sheet.setAttribute("aria-hidden", "true");
    document.documentElement.style.overflow = ""; document.body.classList.remove("sheet-open");
    $("#shYt iframe")?.remove();
    setTimeout(() => { scrim.hidden = true; shKill?.(); shKill = null; }, 300);
    cur = null;
    lastFocus?.focus?.({ preventScroll: true });
  }
  $("#sheetClose").addEventListener("click", closeSheet);
  scrim.addEventListener("click", closeSheet);
  addEventListener("keydown", e => { if (e.key === "Escape" && sheet.classList.contains("on")) closeSheet(); });

  /* ---------- Form ---------- */
  $("#form").addEventListener("submit", e => {
    e.preventDefault();
    const f = e.currentTarget; let ok = true;
    ["name", "phone", "email"].forEach(n => {
      const el = f.elements[n];
      const bad = !el.value.trim() || (n === "email" && !/^\S+@\S+\.\S+$/.test(el.value));
      el.classList.toggle("bad", bad); if (bad) ok = false;
    });
    if (!ok) { f.querySelector(".bad").focus(); return; }
    // DRAFT: not connected yet. Wire to email (e.g. Resend/Formspree) + Meta Pixel "Lead" event before launch.
    $("#formDone").hidden = false;
  });

  // Deep link: index.html#car=harrier opens that car
  const deep = location.hash.match(/^#car=([\w-]+)/);
  setBudget(state.budget); renderList();
  if (deep && byId(deep[1])) setTimeout(() => openSheet(deep[1]), 300);
})();
