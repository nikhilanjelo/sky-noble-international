(() => {
  const M = window.SN_MODELS;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const money = n => "$" + Math.round(n).toLocaleString("en-AU");
  const k = n => "$" + Math.round(n / 1000) + "k";
  const minPrice = m => Math.min(...m.grades.map(g => g.price));
  const byId = id => M.find(m => m.id === id);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const store = {
    get(key, d) { try { return JSON.parse(localStorage.getItem("sn_" + key)) ?? d; } catch { return d; } },
    set(key, v) { try { localStorage.setItem("sn_" + key, JSON.stringify(v)); } catch {} }
  };

  /* ---------- Budget bands ---------- */
  const BANDS = [[10000, 15000], [15000, 20000], [20000, 25000], [25000, 35000], [35000, 50000], [50000, 75000], [75000, 120000]]
    .map(([lo, hi]) => ({ lo, hi, l: `${k(lo)}–${k(hi).slice(1)}` }));
  const state = {
    band: store.get("band", -1),
    list: store.get("list", []),
    coll: "all",
    make: "All"
  };
  if (!(state.band >= -1 && state.band < BANDS.length)) state.band = -1;
  const band = () => BANDS[state.band];
  const bandLabel = () => state.band < 0 ? "Any budget" : band().l;
  // Best grade for the chosen band: the most car the budget buys
  function bestGrade(m) {
    if (state.band < 0) return 0;
    const { lo, hi } = band();
    let best = -1;
    m.grades.forEach((g, i) => { if (g.price >= lo && g.price <= hi && (best < 0 || g.price > m.grades[best].price)) best = i; });
    return best;
  }
  const inBand = m => state.band < 0 || bestGrade(m) >= 0;
  // "in" | "over" | "under" | "any"
  function fitOf(price) {
    if (state.band < 0) return "any";
    const { lo, hi } = band();
    return price > hi ? "over" : price < lo ? "under" : "in";
  }

  /* ---------- Header ---------- */
  const top = $(".top");
  const onScroll = () => top.classList.toggle("scrolled", scrollY > 8);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------- Swatch helper ---------- */
  function swatchRow(el, colours, current, onPick) {
    el.innerHTML = "";
    colours.forEach((c, i) => {
      const b = document.createElement("button");
      b.className = "sw"; b.type = "button";
      b.style.setProperty("--c", c.h);
      b.setAttribute("role", "radio");
      b.setAttribute("aria-label", c.n);
      b.title = c.n;
      b.setAttribute("aria-checked", i === current ? "true" : "false");
      b.addEventListener("click", () => {
        $$(".sw", el).forEach(x => x.setAttribute("aria-checked", "false"));
        b.setAttribute("aria-checked", "true");
        onPick(c, i);
      });
      el.appendChild(b);
    });
  }
  function swapImg(img, src, alt) {
    if (img.getAttribute("src") === src) return;
    const pre = new Image(); pre.src = src;
    img.classList.add("leaving");
    const go = () => { img.src = src; img.alt = alt; requestAnimationFrame(() => img.classList.remove("leaving")); };
    pre.decode ? pre.decode().then(() => setTimeout(go, 120)).catch(go) : setTimeout(go, 150);
  }

  /* ---------- Hero ---------- */
  const aqua = byId("aqua");
  const heroImg = $("#heroImg");
  swatchRow($("#heroSwatches"), aqua.colours.filter(c => c.img), 0, c => swapImg(heroImg, `img/${c.img}.webp`, `Toyota Aqua hybrid in ${c.n}`));
  heroImg.addEventListener("click", () => openSheet("aqua"));
  heroImg.style.cursor = "pointer";

  function bandButtons(el) {
    el.innerHTML = BANDS.map((b, i) => `<button type="button" class="band" role="radio" data-band="${i}">${b.l}</button>`).join("") +
      `<button type="button" class="band band-any" role="radio" data-band="-1">Any</button>`;
  }
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-band]"); if (!b) return;
    setBand(+b.dataset.band);
  });
  bandButtons($("#heroBands"));
  bandButtons($("#islandBands"));
  function paintBands() {
    $$(".band[data-band]").forEach(b => b.setAttribute("aria-checked", +b.dataset.band === state.band));
  }
  function setBand(i) {
    state.band = i; store.set("band", i);
    paintBands(); renderAll(); refreshSheetFit();
  }

  /* ---------- Catalog filters ---------- */
  const COLLS = [["all", "Everything"], ["hybrid", "Hybrids"], ["van", "Vans"], ["v8", "V8"], ["skyline", "Skyline & GT-R"]];
  const seg = $("#collSeg");
  const pill = document.createElement("span"); pill.className = "seg-pill"; seg.appendChild(pill);
  COLLS.forEach(([v, l]) => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = l; b.dataset.coll = v; b.setAttribute("role", "tab");
    b.setAttribute("aria-selected", v === state.coll);
    b.addEventListener("click", () => setColl(v));
    seg.appendChild(b);
  });
  function setColl(v) {
    state.coll = v;
    $$("button", seg).forEach(x => x.setAttribute("aria-selected", x.dataset.coll === v));
    movePill(); renderGrid();
  }
  function movePill() {
    const b = $$("button", seg).find(x => x.getAttribute("aria-selected") === "true");
    if (!b) return;
    pill.style.width = b.offsetWidth + "px";
    pill.style.transform = `translateX(${b.offsetLeft}px)`;
  }
  addEventListener("resize", movePill);
  document.fonts?.ready.then(movePill); movePill();

  const MAKES = ["All", "Toyota", "Lexus", "Honda", "Nissan", "Others"];
  const BIG = ["Toyota", "Lexus", "Honda", "Nissan"];
  const chips = $("#makeChips");
  MAKES.forEach(mk => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "chip"; b.textContent = mk === "All" ? "Any make" : mk;
    b.setAttribute("aria-pressed", mk === state.make);
    b.addEventListener("click", () => { state.make = mk; $$(".chip", chips).forEach(x => x.setAttribute("aria-pressed", x === b)); renderGrid(); });
    chips.appendChild(b);
  });
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-goto-coll]"); if (!t) return;
    setColl(t.dataset.gotoColl);
    $("#catalog").scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  });

  /* ---------- Tiles ---------- */
  const regLine = m => `${m.years.replace(/\s*–\s*/, "–")} · ${m.km ? m.km.replace("Under", "under") : "no km limit"}`;
  function tileHTML(m, mini) {
    const bg = bestGrade(m);
    const fit = state.band < 0 ? "any" : bg >= 0 ? "in" : fitOf(minPrice(m));
    const g = bg >= 0 && state.band >= 0 ? m.grades[bg] : null;
    const hyVan = m.hybrid && m.tags.includes("van");
    let flag = "";
    if (fit === "over") flag = `<span class="tile-flag">${money(minPrice(m) - band().hi)} over budget</span>`;
    if (fit === "under") flag = `<span class="tile-flag">Under your budget</span>`;
    const price = g
      ? `<small>in your budget</small>${money(g.price)}`
      : `<small>landed from</small>${money(minPrice(m))}`;
    return `<button class="tile${fit === "over" ? " over" : ""}${mini ? " mini" : ""}" data-open="${m.id}" type="button">
      <div class="tile-img">
        <img src="img/${m.img}.webp" alt="${m.make} ${m.name}" loading="lazy" width="1600" height="1067">
        ${m.colours.length > 1 ? `<span class="tile-dots" aria-hidden="true">${m.colours.slice(0, 5).map(c => `<i style="--c:${c.h}"></i>`).join("")}</span>` : ""}
        ${m.interior ? `<span class="tile-in">Look inside</span>` : ""}
        ${flag}
      </div>
      <div class="tile-meta">
        <div>
          <div class="tile-name"><span class="tile-make">${m.make}</span><span class="${hyVan ? "hy" : ""}">${m.name}</span></div>
          <div class="tile-spec">${hyVan ? "Hybrid van" : m.hybrid ? "Hybrid " + m.body.toLowerCase() : m.body} · ${m.seats} seats · ≈${m.fuel.toFixed(1)} L/100 km</div>
          <div class="tile-reg mono">${regLine(m)}</div>
        </div>
        <div class="tile-price mono">${price}</div>
      </div>
    </button>`;
  }

  /* ---------- Grid ---------- */
  const grid = $("#grid");
  function visible() {
    const list = M.filter(m =>
      (state.coll === "all" || m.tags.includes(state.coll)) &&
      (state.make === "All" || (state.make === "Others" ? !BIG.includes(m.make) : m.make === state.make)) &&
      inBand(m));
    if (state.band < 0) return list.sort((a, b) => minPrice(a) - minPrice(b));
    // Best match first: the most car the budget buys
    return list.sort((a, b) => b.grades[bestGrade(b)].price - a.grades[bestGrade(a)].price);
  }
  function renderGrid() {
    const list = visible();
    grid.innerHTML = list.map(m => tileHTML(m)).join("");
    $("#gridEmpty").hidden = list.length > 0;
    const note = $("#bandNote");
    if (state.band < 0) note.innerHTML = `Showing all ${list.length}, cheapest first. <b>Pick a budget</b> in the bar below to see the best match for it.`;
    else note.innerHTML = `<b>${list.length} ${list.length === 1 ? "car" : "cars"} for ${band().l}</b>, best match first: the most car your budget buys. <button type="button" class="link-btn" data-band="-1">Show every budget</button>`;
    paintBands();
  }
  function renderRails() {
    [["van", "#railVan", 8], ["v8", "#railV8", 8], ["skyline", "#railSky", 8]].forEach(([t, sel, n]) => {
      const list = M.filter(m => m.tags.includes(t))
        .sort((a, b) => (t === "van" ? (b.hybrid - a.hybrid) : 0) || minPrice(a) - minPrice(b)).slice(0, n);
      $(sel).innerHTML = list.map(m => tileHTML(m, true)).join("");
    });
  }
  function renderAll() { renderGrid(); renderRails(); updateIsland(); }
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-open]");
    if (t) openSheet(t.dataset.open);
  });

  /* ---------- Budget island ---------- */
  const island = $("#island"), ib = $("#islandBudget");
  function updateIsland() {
    $("#islandBudgetVal").textContent = bandLabel();
    const n = M.filter(inBand).length;
    $("#islandFit").textContent = n;
    $("#islandFitWord").textContent = state.band < 0 ? "cars" : n === 1 ? "car fits" : "cars fit";
    const c = $("#islandCount");
    c.textContent = state.list.length;
    c.classList.toggle("has", state.list.length > 0);
    $("#formBudget").value = state.band < 0 ? "" : band().l;
    $("#heroGo").textContent = state.band < 0 ? "Browse the catalog" : `See the ${n} ${n === 1 ? "car" : "cars"} for ${band().l}`;
  }
  ib.addEventListener("click", () => {
    const open = island.dataset.open !== "true";
    island.dataset.open = open; ib.setAttribute("aria-expanded", open);
  });
  document.addEventListener("pointerdown", e => {
    if (island.dataset.open === "true" && !island.contains(e.target)) { island.dataset.open = "false"; ib.setAttribute("aria-expanded", "false"); }
  });

  /* ---------- Shortlist ---------- */
  function addToList(item) {
    if (!state.list.some(x => x.id === item.id && x.grade === item.grade)) state.list.push(item);
    store.set("list", state.list);
    const c = $("#islandCount"); c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump");
    renderList(); updateIsland();
  }
  function renderList() {
    const box = $("#shortlistBox");
    state.list = state.list.filter(x => byId(x.id) && byId(x.id).grades[x.grade]);
    if (!state.list.length) { box.innerHTML = ""; $("#formCars").value = ""; return; }
    box.innerHTML = `<div class="sh-label" style="margin-top:0">Your shortlist</div>` + state.list.map((x, i) => {
      const m = byId(x.id), g = m.grades[x.grade];
      return `<div class="sl-item"><img src="img/${m.img}.webp" alt=""><div><b>${m.make} ${m.name} ${g.n}</b><span class="muted">${x.colour} · </span><span class="mono">${money(g.price)}</span></div><button type="button" data-rm="${i}">Remove</button></div>`;
    }).join("");
    $("#formCars").value = state.list.map(x => { const m = byId(x.id); return `${m.make} ${m.name} ${m.grades[x.grade].n} (${x.colour})`; }).join("; ");
  }
  $("#shortlistBox").addEventListener("click", e => {
    const b = e.target.closest("[data-rm]"); if (!b) return;
    state.list.splice(+b.dataset.rm, 1); store.set("list", state.list); renderList(); updateIsland();
  });

  /* ---------- Cabin viewer (drag to look around) ---------- */
  // Maps a wide interior photo onto the inside of a cylinder arc; the camera sits at its centre.
  function makeViewer(box, src, opts = {}) {
    box.innerHTML = "";
    const T = window.THREE;
    let gl = null;
    if (T) { try { gl = new T.WebGLRenderer({ antialias: true }); } catch { gl = null; } }
    if (!gl) return flatViewer(box, src);
    gl.setPixelRatio(Math.min(devicePixelRatio, 2));
    if (T.sRGBEncoding) gl.outputEncoding = T.sRGBEncoding;
    box.appendChild(gl.domElement);
    const scene = new T.Scene(); scene.background = new T.Color(0xC9D1DC);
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
        const p = Math.min(1, (t - intro.t0) / 1800), e = 1 - Math.pow(1 - p, 3);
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
      el.setPointerCapture(id); box.classList.add("grabbing"); box.classList.add("used");
    };
    const move = e => {
      if (e.pointerId !== id) return;
      const s = (fov * Math.PI / 180) / box.clientHeight;
      const dx = (e.clientX - lx) * s, dy = (e.clientY - ly) * s;
      // Past the edge it still gives a little, then stops
      const over = Math.abs(yaw) > lim.y ? 0.3 : 1;
      yaw += dx * over; pitch += dy; vy = dx; vp = dy; lx = e.clientX; ly = e.clientY;
      cam.rotation.set(clamp(pitch, lim.p), clamp(yaw, lim.y), 0); gl.render(scene, cam);
    };
    const up = e => { if (e.pointerId !== id) return; id = null; dragging = false; box.classList.remove("grabbing"); kick(); };
    const wheel = e => { if (!e.ctrlKey && !box.matches(":hover")) return; e.preventDefault(); fov += e.deltaY * 0.03; limits(); kick(); };
    el.addEventListener("pointerdown", down); el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
    el.addEventListener("wheel", wheel, { passive: false });
    const ro = new ResizeObserver(size); ro.observe(box); size();
    if (opts.intro && !reduced) { yaw = lim.y; intro = { from: lim.y, t0: performance.now() + 250 }; }
    kick();
    return () => { cancelAnimationFrame(raf); ro.disconnect(); tex.dispose(); mesh.geometry.dispose(); mesh.material.dispose(); gl.dispose(); box.innerHTML = ""; };
  }
  function flatViewer(box, src) {
    box.innerHTML = `<img class="flat" src="${src}" alt="" draggable="false">`;
    const img = $("img", box); let x = 0, lx = 0, id = null;
    const lim = () => Math.max(0, (img.offsetWidth - box.clientWidth) / 2);
    const paint = () => { x = Math.max(-lim(), Math.min(lim(), x)); img.style.transform = `translateX(calc(-50% + ${x}px))`; };
    img.onload = () => { box.classList.add("ready"); paint(); };
    box.addEventListener("pointerdown", e => { id = e.pointerId; lx = e.clientX; box.setPointerCapture(id); box.classList.add("used"); });
    box.addEventListener("pointermove", e => { if (e.pointerId !== id) return; x += e.clientX - lx; lx = e.clientX; paint(); });
    box.addEventListener("pointerup", () => { id = null; });
    return () => { box.innerHTML = ""; };
  }

  /* Showcase section */
  const INSIDE = [
    { id: "aqua", src: "int-aqua", l: "Toyota Aqua", s: "The everyday hybrid. Fabric trim, 10.5\" screen, right-hand drive like everything we import." },
    { id: "alphard30", src: "int-alphard", l: "Alphard Executive Lounge", s: "Second-row lounge seats with ottomans. This is why people wait for an Alphard." },
    { id: "century", src: "int-century", l: "Toyota Century", s: "Wool seats, lace covers, rear-seat controls. Built to be driven in, not to drive." },
    { id: "v37r", src: "int-skyline", l: "Skyline 400R", s: "Leather, red stitching, paddles. A driver's cabin with two screens." }
  ];
  const inBox = $("#insideView"), inTabs = $("#insideTabs");
  let inKill = null, inIdx = 0, inStarted = false;
  inTabs.innerHTML = INSIDE.map((v, i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-i="${i}">${v.l}</button>`).join("");
  function showInside(i, introFlag) {
    inIdx = i;
    $$("button", inTabs).forEach(b => b.setAttribute("aria-selected", +b.dataset.i === i));
    const v = INSIDE[i];
    $("#insideCap").textContent = v.s;
    $("#insideOpen").dataset.open = v.id;
    inBox.classList.remove("ready");
    inKill?.(); inKill = makeViewer(inBox, `img/${v.src}.webp`, { intro: introFlag });
  }
  inTabs.addEventListener("click", e => { const b = e.target.closest("[data-i]"); if (b) showInside(+b.dataset.i, false); });
  new IntersectionObserver((es, io) => {
    if (es.some(x => x.isIntersecting) && !inStarted) { inStarted = true; io.disconnect(); showInside(0, true); }
  }, { rootMargin: "200px" }).observe(inBox);

  /* ---------- Model sheet ---------- */
  const sheet = $("#sheet"), scrim = $("#scrim"), body = $("#sheetBody");
  let cur = null, lastFocus = null, shKill = null;
  function openSheet(id, colourIdx = 0, gradeIdx) {
    const m = byId(id); if (!m) return;
    if (gradeIdx === undefined) { const bg = bestGrade(m); gradeIdx = state.band >= 0 && bg >= 0 ? bg : Math.min(1, m.grades.length - 1); }
    cur = { m, c: colourIdx, g: Math.min(gradeIdx, m.grades.length - 1) };
    lastFocus = document.activeElement;
    const col = m.colours[cur.c];
    const photo = col.img || m.img;
    const kmText = m.km ? m.km.replace("Under", "under") : "any kilometres";
    body.innerHTML = `
      <div class="sh-img">
        <img id="shImg" src="img/${photo}.webp" alt="${m.make} ${m.name}"><span class="note" id="shNote"></span>
        <div class="int-box" id="shInt"></div>
        ${m.interior ? `<div class="view-toggle" role="tablist" aria-label="View"><button type="button" role="tab" aria-selected="true" data-view="out">Outside</button><button type="button" role="tab" aria-selected="false" data-view="in">Inside</button></div>` : ""}
      </div>
      <div class="sh-colours"><span><span class="muted">Colour</span> <span id="shColName">${col.n}</span></span><div class="swatches" id="shSw" role="radiogroup" aria-label="Paint colour"></div></div>
      <div class="sh-pad">
        <div class="sh-make">${m.make} · ${m.hybrid ? "Hybrid " + m.body.toLowerCase() : m.body} · ${m.seats} seats</div>
        <h2 class="sh-title" id="sheetTitle">${m.name}</h2>
        <p class="sh-blurb">${m.blurb}</p>
        <p class="sh-au"><span>In Australia</span>${m.au}</p>
        <div class="sh-label">${m.grades.length > 1 ? "Choose a grade" : "Version"}</div>
        <div class="grades" id="shGrades" role="radiogroup" aria-label="Grade" style="--n:${m.grades.length}">
          ${m.grades.map((g, i) => `<button type="button" class="grade" role="radio" aria-checked="${i === cur.g}" data-g="${i}"><small>${g.tier}</small><b>${g.n}</b><span class="mono">${money(g.price)}</span></button>`).join("")}
        </div>
        <ul class="adds" id="shAdds"></ul>
        <div class="sh-price">
          <div><small>Indicative landed price</small><span class="mono big" id="shPrice"></span></div>
          <div class="fit-line" id="shFit"></div>
        </div>
        <div class="sh-reg">
          <b>What we can bring in</b>
          <p>${m.sevs === "25-year rule" ? `Any ${m.name} built ${m.years}, under the 25-year rule.` : `Any ${m.name} built ${m.years.replace(" – ", " to ")}, with ${kmText}. Within that, you choose the year, grade, colour and kilometres, and we find the best one at auction for your budget.`}</p>
        </div>
        <dl class="spec">
          <div><dt>Chassis codes</dt><dd class="mono">${m.code}</dd></div>
          <div><dt>Approved build years</dt><dd>${m.years}</dd></div>
          <div><dt>Kilometre limit</dt><dd>${m.km || "No limit on the register"}</dd></div>
          <div><dt>SEVS register entry</dt><dd class="mono">${m.sevs}</dd></div>
          <div><dt>Fuel use (approx.)</dt><dd>≈${m.fuel.toFixed(1)} L/100 km</dd></div>
          <div><dt>Ready in</dt><dd>About 6 weeks</dd></div>
        </dl>
        <div class="sh-actions">
          <button class="btn btn-ghost" type="button" id="shAdd">Add to shortlist</button>
          <button class="btn" type="button" id="shAsk">Get a price on this car</button>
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
    $(".view-toggle", body)?.addEventListener("click", e => { const b = e.target.closest("[data-view]"); if (b) setView(b.dataset.view); });
    $("#shGrades").addEventListener("click", e => {
      const b = e.target.closest("[data-g]"); if (!b) return;
      cur.g = +b.dataset.g;
      $$(".grade", body).forEach(x => x.setAttribute("aria-checked", x === b));
      refreshGrade();
    });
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
    if (v === "in" && !shKill) { box.classList.remove("ready"); shKill = makeViewer(box, `img/${cur.m.interior}.webp`, { intro: true }); }
    if (v === "out" && shKill) { setTimeout(() => { if (!box.classList.contains("on")) { shKill?.(); shKill = null; } }, 300); }
  }
  function refreshGrade() {
    if (!cur) return;
    const g = cur.m.grades[cur.g];
    $("#shPrice").textContent = money(g.price);
    $("#shAdds").innerHTML = g.adds.map(a => `<li>${a}</li>`).join("");
    refreshSheetFit();
  }
  function refreshSheetFit() {
    if (!cur || !$("#shFit")) return;
    const p = cur.m.grades[cur.g].price, f = $("#shFit"), fit = fitOf(p);
    if (fit === "any") { f.className = "fit-line"; f.innerHTML = `<button type="button" class="link-btn" id="shSetBudget">Set your budget</button>`; $("#shSetBudget").onclick = () => { island.dataset.open = "true"; ib.setAttribute("aria-expanded", "true"); closeSheet(); }; }
    else if (fit === "in") { f.className = "fit-line ok"; f.textContent = `Inside your ${band().l} budget`; }
    else if (fit === "under") { f.className = "fit-line ok"; f.textContent = `Under your ${band().l} budget`; }
    else { f.className = "fit-line no"; f.textContent = `${money(p - band().hi)} over your budget`; }
  }
  function closeSheet() {
    sheet.classList.remove("on"); scrim.classList.remove("on");
    sheet.setAttribute("aria-hidden", "true");
    document.documentElement.style.overflow = ""; document.body.classList.remove("sheet-open");
    setTimeout(() => { scrim.hidden = true; shKill?.(); shKill = null; }, 300);
    cur = null;
    lastFocus?.focus?.({ preventScroll: true });
  }
  $("#sheetClose").addEventListener("click", closeSheet);
  scrim.addEventListener("click", closeSheet);
  addEventListener("keydown", e => { if (e.key === "Escape" && sheet.classList.contains("on")) closeSheet(); });

  /* ---------- Three questions ---------- */
  const QS = [
    { k: "who", q: "Who's usually in the car?", o: [
      { v: "solo", b: "Just me, or two of us", s: "City driving, easy parking" },
      { v: "five", b: "A small family", s: "Up to five, prams and sport bags" },
      { v: "big", b: "A big family", s: "Six to eight seats" },
      { v: "work", b: "It's for work", s: "Rideshare, deliveries, long days" } ] },
    { k: "want", q: "What matters most to you?", o: [
      { v: "fuel", b: "Lowest running costs", s: "Spend as little as possible at the pump" },
      { v: "space", b: "Room for everything", s: "Big boot, flexible seats" },
      { v: "special", b: "Something a bit special", s: "Nicer cabin, more features, more power" },
      { v: "high", b: "Sitting up high", s: "SUV or van height, easy in and out" } ] },
    { k: "col", q: "Which colour do you see yourself in?", sw: true, o: [
      { v: "white", b: "White or pearl", h: "#EFEEEA" },
      { v: "black", b: "Black", h: "#141516" },
      { v: "silver", b: "Silver or grey", h: "#A9ADB2" },
      { v: "colour", b: "Something with colour", h: "#2A8BD8" } ] }
  ];
  const ans = {};
  let step = 0;
  const stage = $("#matchStage");
  const PREMIUM = ["harrier", "crown", "rx", "camry", "odyssey", "prius", "noah", "alphard30", "alphard40", "elgrand", "century"];
  const QUIZ_SKIP = ["r34gtr", "camroad", "nv350"];

  function drawQ() {
    $$("#matchProgress li").forEach((li, i) => li.classList.toggle("on", i <= step));
    if (step >= QS.length) return drawResults();
    const Q = QS[step];
    stage.innerHTML = `<div class="q">
      <span class="q-num">${step + 1} of 3</span>
      <h3>${Q.q}</h3>
      <div class="opts">${Q.o.map(o => `<button type="button" class="opt${Q.sw ? " opt-sw" : ""}" data-v="${o.v}">${Q.sw ? `<i style="--c:${o.h}"></i><b>${o.b}</b>` : `<b>${o.b}</b><span>${o.s}</span>`}</button>`).join("")}</div>
      ${step ? `<button type="button" class="q-back">Back</button>` : ""}
    </div>`;
    $$(".opt", stage).forEach(b => b.addEventListener("click", () => { ans[Q.k] = b.dataset.v; step++; drawQ(); }));
    $(".q-back", stage)?.addEventListener("click", () => { step--; drawQ(); });
  }
  function hexInfo(h) {
    const n = parseInt(h.slice(1), 16), r = (n >> 16 & 255) / 255, g = (n >> 8 & 255) / 255, b = (n & 255) / 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
    return { l: (mx + mn) / 2, s: mx === mn ? 0 : (mx - mn) / (1 - Math.abs(mx + mn - 1)) };
  }
  function colourFor(m, want) {
    const test = c => { const { l, s } = hexInfo(c.h);
      if (want === "white") return l > .85;
      if (want === "black") return l < .16;
      if (want === "silver") return s < .2 && l >= .16 && l <= .85;
      return s >= .2 && l >= .16 && l <= .85; };
    const hits = m.colours.map((c, i) => ({ c, i })).filter(x => test(x.c));
    return (hits.find(x => x.c.img) || hits[0] || { i: 0 }).i;
  }
  function score(m) {
    let s = 0; const why = [];
    const bg = bestGrade(m), p = minPrice(m);
    if (state.band >= 0) {
      if (bg >= 0) { s += 5; why.push(`${m.grades[bg].n} fits your budget at ${money(m.grades[bg].price)}`); }
      else if (p > band().hi) s -= 3 + (p - band().hi) / 2500;
      else s -= 2;
    } else s -= p / 40000;
    const people = m.body === "People mover";
    if (ans.who === "big") { if (m.seats >= 6 && m.body !== "Camper") { s += 5; why.push(`${m.seats} seats`); } else s -= 6; }
    if (ans.who === "five") { if (m.seats === 5 && m.body !== "Hatch" && m.body !== "Van") s += 1.5; if (people && m.seats <= 7) s += 1; if (m.seats < 5) s -= 3; }
    if (ans.who === "solo") { if (m.body === "Hatch" || m.body === "Coupe") s += 2; if (m.seats > 5 || m.body === "Van") s -= 2.5; }
    if (ans.who === "work") { if (m.fuel <= 4) s += 2.5; if (m.body === "Wagon" || m.body === "Sedan") s += 1.5; if (m.body === "Van") { s += 3; why.push("Room for the job"); } if (m.seats < 5) s -= 3; }
    if (ans.want === "fuel") { s += (6 - Math.min(m.fuel, 12)) * 1.6; if (m.fuel <= 3.6) why.push(`About ${m.fuel.toFixed(1)} L/100 km`); }
    if (ans.want === "space") { if (m.body === "Wagon" || people || m.body === "Van") { s += 3; why.push(m.body === "Wagon" ? "Wagon-sized boot" : "Sliding doors, flexible seats"); } else if (m.body === "SUV") s += 1; }
    if (ans.want === "special") { if (PREMIUM.includes(m.id) || m.tags.includes("v8") || m.tags.includes("skyline")) { s += 3.5; why.push(m.tags.includes("v8") ? "V8 under the bonnet" : m.tags.includes("skyline") ? "It's a Skyline" : "Premium cabin for the money"); } }
    if (ans.want === "high") { if (m.body === "SUV") { s += 3.5; why.push("SUV ride height"); } else if (people) { s += 2; why.push("High seating, sliding doors"); } }
    if (/Never sold/.test(m.au) && why.length < 2) why.push("Never sold new here");
    return { m, s, why };
  }
  function drawResults() {
    const ranked = M.filter(m => !QUIZ_SKIP.includes(m.id)).map(score).sort((a, b) => b.s - a.s).slice(0, 3);
    const anyOver = state.band >= 0 && ranked.some(r => bestGrade(r.m) < 0);
    stage.innerHTML = `<div class="q">
      <span class="q-num">Your shortlist · ${bandLabel().toLowerCase()}</span>
      <h3>Three cars we'd look at for you</h3>
      <div class="results">${ranked.map(r => { const ci = colourFor(r.m, ans.col), c = r.m.colours[ci], bg = bestGrade(r.m);
        const g = state.band >= 0 && bg >= 0 ? r.m.grades[bg] : r.m.grades[0];
        return `<button type="button" class="res" data-res="${r.m.id}" data-c="${ci}" data-g="${r.m.grades.indexOf(g)}">
          <div class="tile-img"><img src="img/${c.img || r.m.img}.webp" alt="${r.m.make} ${r.m.name}" loading="lazy"></div>
          <b>${r.m.make} ${r.m.name}</b><p>${r.why.slice(0, 2).join(". ") || r.m.body}</p>
          <span class="mono">${state.band >= 0 && bg >= 0 ? g.n + " · " : "from "}${money(g.price)}</span></button>`; }).join("")}</div>
      ${state.band < 0 ? `<p class="res-note">Pick a budget in the bar below and the picks will fit it.</p>` : anyOver ? `<p class="res-note">Some picks are outside your budget. Change it in the bar below, or ask us and we'll look for an older or lower-grade one.</p>` : ""}
      <div class="res-actions"><button type="button" class="btn" id="resSave">Add all three to my shortlist</button><button type="button" class="q-back" id="resAgain">Start again</button></div>
    </div>`;
    $$("[data-res]", stage).forEach(b => b.addEventListener("click", e => { e.stopPropagation(); openSheet(b.dataset.res, +b.dataset.c, +b.dataset.g); }));
    $("#resSave").addEventListener("click", e => {
      ranked.forEach(r => { const bg = bestGrade(r.m); addToList({ id: r.m.id, grade: state.band >= 0 && bg >= 0 ? bg : 0, colour: r.m.colours[colourFor(r.m, ans.col)].n }); });
      e.currentTarget.textContent = "Added. Send them to us below";
    });
    $("#resAgain").addEventListener("click", () => { step = 0; drawQ(); });
  }
  // A band change while results are showing re-ranks them
  const _setBand = setBand;
  setBand = i => { _setBand(i); if (step >= QS.length) drawResults(); };

  /* ---------- Route progress (scroll-linked, transform only) ---------- */
  const route = $("#route"), fill = $("#routeFill"), stops = $$(".stops li");
  const mq = matchMedia("(max-width:1000px)");
  let ticking = false;
  function routeTick() {
    ticking = false;
    const r = route.getBoundingClientRect(), vh = innerHeight;
    const p = Math.min(1, Math.max(0, (vh * .75 - r.top) / (r.height + vh * .2)));
    fill.style.transform = mq.matches ? `scaleY(${p})` : `scaleX(${p})`;
    stops.forEach((li, i) => li.classList.toggle("reached", p >= i / (stops.length - 1) - .02));
  }
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(routeTick); } }, { passive: true });
  routeTick();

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

  renderAll(); renderList(); drawQ(); paintBands();
})();
