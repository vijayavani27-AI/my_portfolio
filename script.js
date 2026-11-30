/* ============================================================
   Vijayavani K — Model Card portfolio
   vanilla JS, no dependencies
   ============================================================ */
(() => {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const css = (name) => getComputedStyle(root).getPropertyValue(name).trim();

  /* ───────────────────────── DATA ───────────────────────── */
  const GH = "https://github.com/vijayavani27-AI/";
  const PAGES = "https://vijayavani27-ai.github.io/";

  const RUNS = [
    {
      id: "run_011", key: "doc", cat: "ai", date: "Oct 2026",
      title: "DOC: <em>Doctor</em> On Call",
      tag: "Altrix Labs Hackathon · Challenge 1",
      metric: ["8", "clinical formulas"],
      role: "<b>Team Leader</b> · frontend",
      desc: "An AI health copilot that finds the disease hiding between your reports. It reads lab reports and prescriptions with its own OCR, puts every lab on one scale, joins values across labs, dates and medicines, and explains the result in English, हिन्दी or தமிழ் with a source for every number. Families share records only with explicit, revocable consent.",
      metrics: [["8", "validated clinical formulas"], ["103", "API endpoints"], ["27", "PWA pages"], ["3", "UI languages"]],
      stack: ["React", "TypeScript", "Tailwind CSS", "Python", "FastAPI", "XGBoost", "RAG / LLM", "OCR", "PWA"],
      links: [["Live app", "https://doc-doctor-on-call.onrender.com"], ["One-click demo", "https://doc-doctor-on-call.onrender.com/demo"], ["Source", GH + "doc-doctor-on-call"]],
    },
    {
      id: "run_013", key: "procure", cat: "ai", date: "Nov 2026",
      title: "The Procurement <em>Desk</em>",
      tag: "Data Sprint 2.0 · Agentic AI track",
      metric: ["1.00000", "Kaggle public LB"],
      role: "<b>Team Lead</b> · agent design",
      desc: "A deterministic, playbook-driven negotiation agent. It reads all 2,000 supplier threads, follows the company's procurement playbook (amendments, FX rates, walk-away prices, approval limits) and returns ACTION:REASON:COUNTER_PRICE for each one. No LLM calls at run time, so every decision is explainable and reproducible.",
      metrics: [["1.00000", "Kaggle public score"], ["40/40", "worked examples exact"], ["≈2 s", "all 2,000 threads, CPU"], ["0", "LLM calls at run time"]],
      stack: ["Python", "Agent design", "Streamlit", "Pandas"],
      links: [["Live demo", "https://procurement-desk-vijayavani135.streamlit.app"], ["Source", GH + "procurement-desk-agent"]],
    },
    {
      id: "run_014", key: "stock", cat: "ai", date: "Nov 2026",
      title: "Stock<em>Sense</em>",
      tag: "KSR Quantix Hackathon 2K26 · Team Synergy Labs",
      metric: ["2000+", "tests"],
      role: "<b>Team member</b> · full-stack build",
      desc: "Smart reorder planning for small retail shops: what to buy, how much, and what first. Forecasts demand per product, respects supplier lead time and shelf life, plans a cash-budget order, and learns a Supplier Trust Score from real deliveries. Bilingual Tamil + English UI for the shop counter.",
      metrics: [["2000+", "automated tests"], ["3", "forecast models blended"], ["95%", "target service level"], ["2", "UI languages"]],
      stack: ["TypeScript", "React", "Node.js", "Fastify", "PostgreSQL", "Tailwind CSS", "Forecasting"],
      links: [["Source", GH + "Stocksense"]],
    },
    {
      id: "run_012", key: "air", cat: "ai", date: "Nov 2026",
      title: "Air<em>Wise</em>",
      tag: "PromptWars Virtual · Challenge 6",
      metric: ["70", "tests"],
      role: "<b>Builder</b> · GenAI + backend",
      desc: "A GenAI assistant for families living through winter smog. Live AQI and a 24-hour forecast for your city feed Gemini, which writes a low-emission day plan, indoor air hacks and the impact of each choice in plain numbers. If the model is down, a deterministic rule engine returns the same shape, so users always get safe advice.",
      metrics: [["70", "tests, network faked"], ["24 h", "AQI forecast window"], ["0", "dead ends: rule-engine fallback"], ["WCAG", "accessible by design"]],
      stack: ["JavaScript", "Node.js", "Express", "Gemini API", "Docker", "Cloud Run"],
      links: [["Source", GH + "airwise"]],
    },
    {
      id: "run_010", key: "tf3d", cat: "web", date: "Nov 2026",
      title: "Techfest <em>3D</em>",
      tag: "Techfest IIT Bombay · CA task “Build in 3D”",
      metric: ["6", "3D worlds"],
      role: "<b>Solo</b> · design + code",
      desc: "Scroll and a camera flies through six worlds in space, each with its own interactive object: a morphing innovation core, a chrome torus knot, a 64-block cube that assembles itself as you arrive, a ringed planet. Warp streaks when you scroll fast.",
      metrics: [["6", "scroll-driven scenes"], ["64", "self-assembling blocks"]],
      stack: ["JavaScript", "Three.js", "HTML/CSS"],
      links: [["Live", PAGES + "techfest-3d-website/"], ["Source", GH + "techfest-3d-website"]],
    },
    {
      id: "run_009", key: "dive", cat: "web", date: "Nov 2026",
      title: "Into the <em>Deep</em>",
      tag: "Techfest IIT Bombay · CA task “Parallax”",
      metric: ["4,000 m", "scroll depth"],
      role: "<b>Solo</b> · design + code",
      desc: "A parallax dive from a sunset sky to the abyss. Over a hundred layers move at their own speed; in the midnight zone your cursor becomes a flashlight that finds an anglerfish and a giant squid whose eye follows the light.",
      metrics: [["100+", "parallax layers"], ["6", "ocean zones"]],
      stack: ["JavaScript", "HTML/CSS"],
      links: [["Live", PAGES + "parallax-dive/"], ["Source", GH + "parallax-dive"]],
    },
    {
      id: "run_008", key: "aug", cat: "web", date: "Nov 2026",
      title: "AUGMENTA <em>Cyborg</em>",
      tag: "Techfest IIT Bombay · CA task “Cyborg landing page”",
      metric: ["2", "eyes that follow you"],
      role: "<b>Solo</b> · design + code",
      desc: "A landing page for a fictional human-augmentation lab: boot-sequence loader, a half-human SVG face tracking your cursor, a canvas neural network that drifts away from you, and an interactive lab slider from human to machine.",
      metrics: [["SVG", "animated face"], ["Canvas", "neural background"]],
      stack: ["JavaScript", "HTML/CSS", "Canvas / SVG"],
      links: [["Live", PAGES + "cyborg-landing-page/"], ["Source", GH + "cyborg-landing-page"]],
    },
    {
      id: "run_007", key: "aeth", cat: "web", date: "Nov 2026",
      title: "Techfest: <em>Aetherial</em> Renaissance",
      tag: "Techfest IIT Bombay · CA task “Landing page”",
      metric: ["0", "3D assets used"],
      role: "<b>Solo</b> · research + design",
      desc: "Started with an audit of the real site: dates trapped in an image, prize pools buried in lists, no urgency. The redesign keeps the gold-and-dusk mood but makes everything real text, adds a live countdown, prize-first competition cards and tabbed workshop tracks.",
      metrics: [["Audit", "UX research first"], ["Live", "countdown to 16 Dec"]],
      stack: ["JavaScript", "HTML/CSS"],
      links: [["Live", PAGES + "techfest-landing/"], ["Source", GH + "techfest-landing"]],
    },
    {
      id: "run_004", key: "data", cat: "data", date: "Jun 2026",
      title: "Data Analytics <em>Series</em>",
      tag: "4 runs · clustering, regression, BI, automation",
      metric: ["k = 5", "customer clusters"],
      role: "<b>Solo</b> · analysis",
      desc: "Four end-to-end analyses, each from raw CSV to an answer someone can act on.",
      sub: [
        ["Customer Segmentation · K-Means, 5 clusters", GH + "Customer-Segmentation-Project"],
        ["Housing Price Prediction · Linear Regression", GH + "Predictive-Analytics-Housing"],
        ["Sales & Revenue Dashboard · Power BI", GH + "Sales-Revenue-Analysis-Dashboard"],
        ["Data Cleaning & Report Automation", GH + "Data-Cleaning-Automation"],
      ],
      metrics: [["4", "analyses shipped"], ["5", "K-Means segments"]],
      stack: ["Python", "Pandas", "Scikit-learn", "Matplotlib", "Power BI"],
      links: [],
    },
    {
      id: "run_003", key: "java", cat: "java", date: "Jun 2026",
      title: "CODSOFT <em>Java</em> Internship",
      tag: "Java Development Internship · 5 / 5 tasks",
      metric: ["5/5", "tasks (3 required)"],
      role: "<b>Intern</b> · CODSOFT",
      desc: "All five tasks done when three were required: a number game with scoring, a grade calculator, an ATM built from proper classes, a currency converter and a student management system. Plain JDK, no libraries.",
      metrics: [["5", "console apps"], ["0", "external libraries"]],
      stack: ["Java", "OOP"],
      links: [["Source", GH + "codsoft"]],
    },
    {
      id: "run_002", key: "prodigy", cat: "web", date: "Jun 2026",
      title: "Prodigy InfoTech <em>Web</em>",
      tag: "Web Development Internship · 3 tasks",
      metric: ["3", "apps"],
      role: "<b>Intern</b> · Prodigy InfoTech",
      desc: "The fundamentals, done carefully: a scroll-aware navigation menu, a stopwatch with lap times, and two-player tic-tac-toe with win and draw detection.",
      sub: [
        ["Interactive Navigation Menu", GH + "PRODIGY_WD_01"],
        ["Stopwatch with Laps", GH + "PRODIGY_WD_02"],
        ["Tic-Tac-Toe", GH + "PRODIGY_WD_03"],
      ],
      metrics: [["3", "tasks"], ["100%", "vanilla JS"]],
      stack: ["JavaScript", "HTML/CSS"],
      links: [],
    },
  ];

  const CATS = [
    ["all", "All runs"],
    ["ai", "AI · full-stack"],
    ["web", "Creative web"],
    ["data", "Data"],
    ["java", "Java"],
  ];

  // feature → kind (a language, b framework, c ml/data, d platform)
  const KIND = {
    Python: "a", TypeScript: "a", JavaScript: "a", Java: "a", "HTML/CSS": "a",
    React: "b", "Tailwind CSS": "b", FastAPI: "b", Express: "b", Fastify: "b", "Three.js": "b", Streamlit: "b", "Node.js": "b", "Canvas / SVG": "b", OOP: "b",
    XGBoost: "c", "RAG / LLM": "c", OCR: "c", Pandas: "c", "Scikit-learn": "c", Matplotlib: "c", Forecasting: "c", "Gemini API": "c", "Agent design": "c", "Power BI": "c",
    PostgreSQL: "d", Docker: "d", "Cloud Run": "d", PWA: "d",
  };

  const MILESTONES = [
    { d: "Oct 2024", t: "First commit", p: "Hello, GitHub: a guided Copilot + Codespaces exercise.", loss: 2.15 },
    { d: "Mar 2026", t: "React, for real", p: "Health dashboards and a Vite playground: components, state, charts.", loss: 1.62 },
    { d: "Jun 2026", t: "Data analytics series", p: "K-Means segments, regression, a Power BI dashboard, an automated report.", loss: 1.21 },
    { d: "Jun 2026", t: "Two internships", p: "Prodigy InfoTech (web, 3 tasks) and CODSOFT (Java, all 5 tasks).", loss: 0.94 },
    { d: "Oct 2026", t: "DOC: Doctor On Call", p: "Led a five-person team to a 27-page, 3-language health copilot.", loss: 0.58 },
    { d: "Nov 2026", t: "Techfest × 4", p: "Campus Ambassador tasks: 3D, parallax, cyborg and a researched redesign.", loss: 0.39 },
    { d: "Nov 2026", t: "AirWise · Procurement Desk", p: "A GenAI assistant, then a perfect 1.00000 Kaggle score as team lead.", loss: 0.21 },
    { d: "Nov 2026", t: "StockSense", p: "Forecasting + supplier trust for corner shops, 2000+ tests.", loss: 0.11 },
  ];

  /* ───────────────────────── THEME ───────────────────────── */
  const themeKey = "vk-theme";
  let stored = null;
  try { stored = localStorage.getItem(themeKey); } catch (e) {}
  const prefersDark = matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = stored || (prefersDark ? "dark" : "light");
  const themeListeners = [];
  $("#themeBtn").addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem(themeKey, root.dataset.theme); } catch (e) {}
    $('meta[name="theme-color"]').setAttribute("content", css("--paper"));
    themeListeners.forEach((fn) => fn());
  });

  /* ───────────────────────── TOP BAR ───────────────────────── */
  const bar = $("#bar"), prog = $("#progress"), sEpoch = $("#scrollEpoch");
  const navLinks = $$(".nav a");
  const sections = navLinks.map((a) => $(a.getAttribute("href")));
  function onScroll() {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    const f = max > 0 ? Math.min(1, y / max) : 0;
    bar.classList.toggle("scrolled", y > 10);
    prog.style.width = (f * 100).toFixed(2) + "%";
    sEpoch.textContent = String(Math.round(f * 100)).padStart(3, "0");
    let idx = -1;
    sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top < innerHeight * 0.4) idx = i; });
    navLinks.forEach((a, i) => a.classList.toggle("active", i === idx));
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ───────────────────────── HERO FIELD ───────────────────────── */
  (function field() {
    const stage = $("#stage"), cvs = $("#field"), ctx = cvs.getContext("2d");
    const epochEl = $("#epoch"), lossEl = $("#loss");
    const EPOCHS = 60;
    let W = 0, H = 0, dpr = 1, P = [], epoch = 0, t0 = 0, initDist = 1, running = false, visible = true;
    let ink = css("--ink"), signal = css("--signal");
    const mouse = { x: -9999, y: -9999, on: false };

    themeListeners.push(() => { ink = css("--ink"); signal = css("--signal"); if (!running) draw(); });

    function targets() {
      const off = document.createElement("canvas");
      off.width = W; off.height = H;
      const o = off.getContext("2d");
      const lines = W / H > 2.1 ? ["VIJAYAVANI"] : ["VIJAYA", "VANI"];
      const family = '"Space Grotesk", system-ui, sans-serif';
      let fs = 100;
      o.font = `700 ${fs}px ${family}`;
      const widest = Math.max(...lines.map((l) => o.measureText(l).width));
      fs = Math.min((W * 0.97 / widest) * fs, (H * 0.86) / (lines.length * 0.86));
      o.font = `700 ${fs}px ${family}`;
      o.textAlign = "center"; o.textBaseline = "middle"; o.fillStyle = "#000";
      const lh = fs * 0.86, top = H / 2 - ((lines.length - 1) * lh) / 2;
      lines.forEach((l, i) => o.fillText(l, W / 2, top + i * lh));
      const data = o.getImageData(0, 0, W, H).data;
      let gap = Math.max(4, Math.round(Math.sqrt((W * H) / 26000)));
      let pts;
      for (;;) {
        pts = [];
        for (let y = 0; y < H; y += gap)
          for (let x = 0; x < W; x += gap)
            if (data[(y * W + x) * 4 + 3] > 128) pts.push([x + (Math.random() - .5) * .8, y + (Math.random() - .5) * .8]);
        if (pts.length <= 3200 || gap > 14) break;
        gap++;
      }
      return { pts, gap };
    }

    function build(scatter) {
      const r = stage.getBoundingClientRect();
      dpr = Math.min(2, devicePixelRatio || 1);
      W = Math.max(200, Math.floor(r.width)); H = Math.max(200, Math.floor(r.height));
      cvs.width = W * dpr; cvs.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const { pts, gap } = targets();
      const size = Math.max(1.6, gap * 0.42);
      const old = P;
      P = pts.map(([tx, ty], i) => {
        const prev = old[i];
        return {
          x: prev && !scatter ? prev.x : Math.random() * W,
          y: prev && !scatter ? prev.y : Math.random() * H,
          vx: 0, vy: 0, tx, ty,
          s: size * (0.75 + Math.random() * 0.5),
          hot: Math.random() < 0.11,
          ph: Math.random() * Math.PI * 2,
        };
      });
      if (scatter || !old.length) { epoch = 0; t0 = performance.now(); }
      initDist = meanDist() || 1;
      if (reduceMotion) { P.forEach((p) => { p.x = p.tx; p.y = p.ty; }); epoch = EPOCHS; hud(); draw(); }
    }

    function meanDist() {
      let s = 0;
      for (const p of P) s += Math.hypot(p.x - p.tx, p.y - p.ty);
      return P.length ? s / P.length : 0;
    }

    function hud() {
      epochEl.textContent = String(Math.floor(epoch)).padStart(2, "0");
      const l = Math.max(0.0001, 2.3026 * (meanDist() / initDist));
      lossEl.textContent = l.toFixed(4);
    }

    function step(now) {
      const prog = Math.max(0, Math.min(1, (now - t0) / 3600));
      epoch = prog * EPOCHS;
      const lr = 0.004 + 0.07 * Math.pow(prog, 1.6);
      const noise = (1 - prog) * 1.8;
      const R = Math.min(110, W * 0.12), R2 = R * R;
      const tt = now * 0.0012;
      for (const p of P) {
        const breathe = prog >= 1 ? Math.sin(tt + p.ph) * 0.35 : 0;
        p.vx += (p.tx + breathe - p.x) * lr + (Math.random() - .5) * noise;
        p.vy += (p.ty - breathe - p.y) * lr + (Math.random() - .5) * noise;
        if (mouse.on) {
          const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
          if (d2 < R2 && d2 > 0.01) {
            const d = Math.sqrt(d2), f = (1 - d / R) * 5.5;
            p.vx += (dx / d) * f; p.vy += (dy / d) * f;
          }
        }
        p.vx *= 0.84; p.vy *= 0.84;
        p.x += p.vx; p.y += p.vy;
      }
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = ink;
      for (const p of P) if (!p.hot) ctx.fillRect(p.x, p.y, p.s, p.s);
      ctx.fillStyle = signal;
      for (const p of P) if (p.hot) ctx.fillRect(p.x, p.y, p.s, p.s);
      if (mouse.on) {
        ctx.strokeStyle = signal; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(mouse.x, mouse.y, 5, 0, Math.PI * 2); ctx.stroke();
      }
    }

    let frame = 0;
    function loop(now) {
      if (!visible) { running = false; return; }
      running = true;
      step(now); draw();
      if ((frame++ & 3) === 0) hud();
      requestAnimationFrame(loop);
    }
    function start() { if (!running && !reduceMotion) requestAnimationFrame(loop); }

    const pos = (e) => { const r = cvs.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    cvs.addEventListener("pointermove", (e) => { pos(e); mouse.on = true; });
    cvs.addEventListener("pointerleave", () => { mouse.on = false; });
    cvs.addEventListener("pointerdown", (e) => {
      pos(e);
      for (const p of P) {
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy) || 1;
        if (d < 220) { const f = (1 - d / 220) * 26; p.vx += (dx / d) * f; p.vy += (dy / d) * f; }
      }
      if (reduceMotion) draw();
    });
    $("#retrain").addEventListener("click", () => { build(true); start(); });

    new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) start(); }).observe(stage);

    let rt;
    new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(() => { build(false); start(); }, 120); }).observe(stage);

    const go = () => { build(true); start(); };
    (document.fonts && document.fonts.load) ? document.fonts.load('700 100px "Space Grotesk"').then(go, go) : go();
  })();

  /* ───────────────────────── §02 EXPERIMENTS ───────────────────────── */
  const log = $("#log"), filters = $("#filters");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  CATS.forEach(([k, label]) => {
    const n = k === "all" ? RUNS.length : RUNS.filter((r) => r.cat === k).length;
    const b = document.createElement("button");
    b.type = "button"; b.dataset.cat = k;
    b.setAttribute("aria-pressed", k === "all");
    b.innerHTML = `${label}<sup>${n}</sup>`;
    filters.appendChild(b);
  });
  filters.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    $$("button", filters).forEach((x) => x.setAttribute("aria-pressed", x === b));
    const c = b.dataset.cat;
    $$(".row", log).forEach((r) => r.classList.toggle("hide", c !== "all" && r.dataset.cat !== c));
  });

  RUNS.forEach((r, i) => {
    const el = document.createElement("div");
    el.className = "row"; el.dataset.cat = r.cat; el.dataset.key = r.key; el.setAttribute("role", "listitem");
    const bid = "rb-" + r.key;
    el.innerHTML = `
      <button class="row-btn" type="button" aria-expanded="false" aria-controls="${bid}">
        <span class="row-id mono">${r.id}</span>
        <span class="row-title">${r.title}<span class="row-tag">${esc(r.tag)}</span></span>
        <span class="row-metric"><b>${esc(r.metric[0])}</b><span>${esc(r.metric[1])}</span></span>
        <span class="row-date">${r.date}</span>
        <span class="row-plus" aria-hidden="true">+</span>
      </button>
      <div class="row-body" id="${bid}"><div class="row-inner"><div class="row-detail">
        <span class="row-id mono">${String(i + 1).padStart(2, "0")}/${RUNS.length}</span>
        <div>
          <p class="role">${r.role}</p>
          <p>${esc(r.desc)}</p>
          ${r.sub ? `<ul class="sub-runs">${r.sub.map(([t, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${esc(t)}</a><span>↗</span></li>`).join("")}</ul>` : ""}
          <div class="stack">${r.stack.map((s) => `<span>${esc(s)}</span>`).join("")}</div>
          <div class="links">${r.links.map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${esc(t)} ↗</a>`).join("")}</div>
        </div>
        <div class="metrics">${r.metrics.map(([v, k]) => `<div><b>${esc(v)}</b><span>${esc(k)}</span></div>`).join("")}</div>
      </div></div></div>`;
    log.appendChild(el);
    const btn = $(".row-btn", el);
    btn.addEventListener("click", () => {
      const open = el.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
  });
  // open the first run by default
  $(".row", log).classList.add("open");
  $(".row .row-btn", log).setAttribute("aria-expanded", "true");

  /* hover peek: a tiny generated "plot" per run */
  (function peek() {
    const pk = $("#peek"), pc = $("canvas", pk), pl = $("span", pk), g = pc.getContext("2d");
    if (!matchMedia("(hover: hover)").matches) return;
    let seedN = 1;
    const rnd = () => ((seedN = (seedN * 16807) % 2147483647) / 2147483647);
    function paint(r) {
      seedN = [...r.key].reduce((a, c) => a * 31 + c.charCodeAt(0), 7) % 2147483646 + 1;
      const w = 240, h = 150, ink = css("--ink"), sig = css("--signal"), dim = css("--rule");
      pc.width = w * 2; pc.height = h * 2; g.setTransform(2, 0, 0, 2, 0, 0);
      g.fillStyle = css("--paper"); g.fillRect(0, 0, w, h);
      g.strokeStyle = dim; g.lineWidth = 1;
      for (let x = 20; x < w; x += 20) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
      for (let y = 20; y < h; y += 20) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
      if (r.cat === "ai") {           // clustered scatter
        const cs = Array.from({ length: 4 }, () => [30 + rnd() * 180, 25 + rnd() * 100]);
        for (let i = 0; i < 160; i++) {
          const c = cs[i % 4], a = rnd() * 6.28, d = Math.pow(rnd(), .6) * 22;
          g.fillStyle = i % 4 === 0 ? sig : ink;
          g.fillRect(c[0] + Math.cos(a) * d, c[1] + Math.sin(a) * d, 2.5, 2.5);
        }
      } else if (r.cat === "web") {   // layered waves
        for (let l = 0; l < 6; l++) {
          g.strokeStyle = l === 2 ? sig : ink; g.lineWidth = l === 2 ? 2 : 1;
          g.beginPath();
          const amp = 6 + rnd() * 14, fr = 0.02 + rnd() * 0.04, ph = rnd() * 6;
          for (let x = 0; x <= w; x += 4) g.lineTo(x, 22 + l * 21 + Math.sin(x * fr + ph) * amp);
          g.stroke();
        }
      } else if (r.cat === "data") {  // bars
        for (let i = 0; i < 12; i++) {
          const bh = 20 + rnd() * 100;
          g.fillStyle = i === 7 ? sig : ink;
          g.fillRect(12 + i * 18.5, h - 10 - bh, 12, bh);
        }
      } else {                         // blocks
        for (let y = 0; y < 6; y++) for (let x = 0; x < 10; x++) {
          if (rnd() < 0.55) { g.fillStyle = rnd() < 0.15 ? sig : ink; g.fillRect(16 + x * 21, 14 + y * 21, 15, 15); }
        }
      }
      pl.textContent = `${r.id} · ${r.metric[0]} ${r.metric[1]}`;
    }
    $$(".row-btn", log).forEach((b) => {
      const r = RUNS.find((x) => x.key === b.parentElement.dataset.key);
      b.addEventListener("pointerenter", () => { paint(r); pk.classList.add("on"); });
      b.addEventListener("pointerleave", () => pk.classList.remove("on"));
      b.addEventListener("pointermove", (e) => { pk.style.left = e.clientX + "px"; pk.style.top = e.clientY + "px"; });
    });
  })();

  /* ───────────────────────── §03 FEATURE IMPORTANCE ───────────────────────── */
  const counts = {};
  RUNS.forEach((r) => r.stack.forEach((s) => { (counts[s] = counts[s] || []).push(r); }));
  const FEATURES = Object.entries(counts)
    .map(([name, runs]) => ({ name, runs, n: runs.length, kind: KIND[name] || "d" }))
    .sort((a, b) => b.n - a.n || a.name.localeCompare(b.name))
    .slice(0, 18);
  const maxN = FEATURES[0].n;
  const fi = $("#fi"), hits = $("#fiHits");
  FEATURES.forEach((f) => {
    const row = document.createElement("div");
    row.className = "fi-row"; row.tabIndex = 0; row.setAttribute("role", "listitem");
    row.setAttribute("aria-label", `${f.name}: used in ${f.n} runs`);
    row.innerHTML = `<span class="fi-name">${esc(f.name)}</span>
      <span class="fi-track"><span class="fi-bar" style="background:var(--c-${f.kind})" data-w="${(f.n / maxN) * 100}"></span></span>
      <span class="fi-val">${f.n}</span>`;
    const on = () => {
      hits.innerHTML = `<li class="dim" style="list-style:none">${esc(f.name)} → ${f.n} run${f.n > 1 ? "s" : ""}</li>` +
        f.runs.map((r) => `<li>${r.title.replace(/<\/?em>/g, "")}</li>`).join("");
      $$(".row", log).forEach((el) => {
        const hit = f.runs.some((r) => r.key === el.dataset.key);
        el.classList.toggle("lit", hit);
      });
    };
    const off = () => $$(".row", log).forEach((el) => el.classList.remove("lit"));
    row.addEventListener("pointerenter", on); row.addEventListener("focus", on);
    row.addEventListener("pointerleave", off); row.addEventListener("blur", off);
    fi.appendChild(row);
  });
  hits.innerHTML = `<li class="dim" style="list-style:none">hover a feature…</li>`;
  new IntersectionObserver((ens, ob) => {
    ens.forEach((en) => {
      if (!en.isIntersecting) return;
      $$(".fi-bar", fi).forEach((b, i) => setTimeout(() => (b.style.width = b.dataset.w + "%"), i * 45));
      ob.disconnect();
    });
  }, { threshold: 0.2 }).observe(fi);

  /* ───────────────────────── §04 TRAINING CURVE ───────────────────────── */
  (function curve() {
    const svg = $("#curve"), tip = $("#curveTip"), list = $("#milestones");
    const NS = "http://www.w3.org/2000/svg";
    MILESTONES.forEach((m, i) => {
      const li = document.createElement("li");
      li.dataset.i = i;
      li.innerHTML = `<span class="m-date">${m.d} · loss ${m.loss.toFixed(2)}</span><h4>${esc(m.t)}</h4><p>${esc(m.p)}</p>`;
      list.appendChild(li);
    });
    const lis = $$("li", list);
    let drawn = false;

    function smooth(pts) {
      let d = `M${pts[0][0]},${pts[0][1]}`;
      for (let i = 0; i < pts.length - 1; i++) {
        const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
        const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
        const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
        d += ` C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${p2[0]},${p2[1]}`;
      }
      return d;
    }

    function render() {
      const W = svg.clientWidth || 1000, H = svg.clientHeight || 380;
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      const padL = 44, padR = 24, padT = 26, padB = 34;
      const X = (i) => padL + (i / (MILESTONES.length - 1)) * (W - padL - padR);
      const Y = (v) => padT + (1 - v / 2.4) * (H - padT - padB);
      const pts = MILESTONES.map((m, i) => [X(i), Y(m.loss)]);
      let s = `<g class="grid">`;
      [0, 0.6, 1.2, 1.8, 2.4].forEach((v) => (s += `<line x1="${padL}" x2="${W - padR}" y1="${Y(v)}" y2="${Y(v)}"/>`));
      s += `</g><g class="axis">`;
      [0, 1.2, 2.4].forEach((v) => (s += `<text x="0" y="${Y(v) + 4}">${v.toFixed(1)}</text>`));
      MILESTONES.forEach((m, i) => {
        if (W < 560 && i % 2) return;
        s += `<text x="${X(i)}" y="${H - 10}" text-anchor="middle">${m.d.replace(" 20", " ’")}</text>`;
      });
      s += `</g>`;
      // noisy "per-step" loss around the smooth curve
      let seed = 42; const r = () => ((seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5);
      let nd = "";
      const steps = 140;
      for (let k = 0; k <= steps; k++) {
        const f = (k / steps) * (MILESTONES.length - 1), i = Math.min(MILESTONES.length - 2, Math.floor(f)), t = f - i;
        const v = MILESTONES[i].loss * (1 - t) + MILESTONES[i + 1].loss * t;
        const n = r() * 0.28 * (v / 2.2 + 0.15);
        nd += (k ? "L" : "M") + (padL + (k / steps) * (W - padL - padR)).toFixed(1) + "," + Y(Math.max(0.02, v + n)).toFixed(1);
      }
      const line = smooth(pts);
      s += `<path class="area" d="${line} L${X(MILESTONES.length - 1)},${Y(0)} L${X(0)},${Y(0)} Z"/>`;
      s += `<path class="noise" d="${nd}"/>`;
      s += `<path class="loss" id="lossPath" d="${line}"/>`;
      pts.forEach(([x, y], i) => (s += `<circle class="pt" data-i="${i}" cx="${x}" cy="${y}" r="7" tabindex="0" aria-label="${esc(MILESTONES[i].d + ": " + MILESTONES[i].t)}"/>`));
      svg.innerHTML = s;
      const lp = $("#lossPath", svg);
      if (!drawn && !reduceMotion) {
        const L = lp.getTotalLength();
        lp.style.strokeDasharray = L; lp.style.strokeDashoffset = L;
      }
      $$(".pt", svg).forEach((c) => {
        const i = +c.dataset.i;
        const show = () => {
          const m = MILESTONES[i];
          tip.hidden = false;
          tip.textContent = `${m.d} · ${m.t} · loss ${m.loss.toFixed(2)}`;
          const sx = svg.clientWidth / W, sy = svg.clientHeight / H;
          const left = Math.max(80, Math.min(svg.clientWidth - 80, pts[i][0] * sx));
          tip.style.left = left + "px"; tip.style.top = pts[i][1] * sy + "px";
          c.classList.add("on"); lis.forEach((li, j) => li.classList.toggle("on", j === i));
        };
        const hide = () => { tip.hidden = true; c.classList.remove("on"); lis.forEach((li) => li.classList.remove("on")); };
        c.addEventListener("pointerenter", show); c.addEventListener("focus", show);
        c.addEventListener("pointerleave", hide); c.addEventListener("blur", hide);
      });
    }
    function animate() {
      const lp = $("#lossPath", svg);
      if (!lp || drawn) return;
      drawn = true;
      lp.style.transition = "stroke-dashoffset 2.2s cubic-bezier(.3,.7,.2,1)";
      requestAnimationFrame(() => (lp.style.strokeDashoffset = 0));
      setTimeout(() => { lp.style.strokeDasharray = ""; lp.style.strokeDashoffset = ""; lp.style.transition = ""; }, 2400);
    }
    render();
    lis.forEach((li, i) => {
      li.addEventListener("pointerenter", () => $$(".pt", svg)[i].dispatchEvent(new Event("pointerenter")));
      li.addEventListener("pointerleave", () => $$(".pt", svg)[i].dispatchEvent(new Event("pointerleave")));
    });
    let rt; new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(render, 100); }).observe(svg);
    new IntersectionObserver(([en], ob) => { if (en.isIntersecting) { animate(); ob.disconnect(); } }, { threshold: 0.35 }).observe(svg);
  })();

  /* ───────────────────────── §05 INFERENCE ───────────────────────── */
  (function infer() {
    const out = $("#console"), form = $("#prompt"), q = $("#q"), chips = $("#chips");
    const LI = "https://www.linkedin.com/in/vijayavani-k-b4090a338";
    const top5 = FEATURES.slice(0, 6).map((f) => f.name).join(", ");
    const INTENTS = [
      { k: /hire|intern|available|open to|job|recruit|work with/, c: 0.97,
        a: `Yes. Currently accepting internships, collaborations and hackathon-team invites. Fastest route: <a href="${LI}" target="_blank" rel="noopener">LinkedIn ↗</a>.` },
      { k: /best|strong|favou?rite|proud|flagship|top project/, c: 0.93,
        a: `DOC: Doctor On Call. I led a five-person team; it reads lab reports with its own OCR, runs 8 validated clinical formulas and explains results in 3 languages. Runner-up: the Procurement Desk, which scored a perfect 1.00000 on Kaggle.` },
      { k: /skill|stack|tech|language|tool|know/, c: 0.95,
        a: `By evidence (runs that use it): ${top5}. Full ranking in §03 Feature importance.` },
      { k: /contact|email|reach|linkedin|message|connect|talk/, c: 0.98,
        a: `<a href="${LI}" target="_blank" rel="noopener">LinkedIn ↗</a> for messages, <a href="${GH}" target="_blank" rel="noopener">GitHub ↗</a> for code.` },
      { k: /hackathon|competition|kaggle|won|award/, c: 0.94,
        a: `Four so far: Altrix Labs (DOC, team leader), Data Sprint 2.0 (Procurement Desk, team lead, Kaggle 1.00000), PromptWars Virtual (AirWise) and KSR Quantix 2K26 (StockSense).` },
      { k: /java|oop|codsoft/, c: 0.9,
        a: `CODSOFT Java internship: all 5 tasks shipped when 3 were required. Plain JDK, clean classes, no libraries.` },
      { k: /ml|machine|ai\b|model|data|predict|forecast|xgboost/, c: 0.92,
        a: `XGBoost + TreeSHAP and RAG in DOC, demand forecasting in StockSense, an explainable rule-based agent in Procurement Desk, K-Means and regression in the Data series.` },
      { k: /design|3d|front|animation|css|ui|ux|parallax|three/, c: 0.91,
        a: `Four Techfest IIT Bombay builds: a scroll-flown 3D universe, a 4,000 m parallax dive, a cyborg page whose eyes track you, and a researched landing-page redesign. All live in §02.` },
      { k: /tamil|hindi|multilingual|bilingual|languages/, c: 0.9,
        a: `I ship UIs in English, தமிழ் and हिन्दी: DOC supports all three, StockSense is Tamil + English for the shop counter.` },
      { k: /who|about|yourself|study|college|student|degree/, c: 0.96,
        a: `Vijayavani K, B.Tech in AI & Data Science. I build full-stack apps that explain their numbers, and I usually end up leading the frontend.` },
      { k: /hello|hi\b|hey|vanakkam|namaste/, c: 0.99, a: `வணக்கம்! Ask me about projects, skills, hackathons or how to reach me.` },
    ];
    const CHIPS = ["Are you open to internships?", "Best project?", "What's your stack?", "Hackathons?", "How do I reach you?"];
    CHIPS.forEach((t) => {
      const b = document.createElement("button"); b.type = "button"; b.textContent = t;
      b.addEventListener("click", () => ask(t)); chips.appendChild(b);
    });

    let busy = false;
    function ask(text) {
      text = text.trim(); if (!text || busy) return;
      const pq = document.createElement("p"); pq.className = "q"; pq.textContent = text; out.appendChild(pq);
      const low = text.toLowerCase();
      const hit = INTENTS.find((it) => it.k.test(low));
      const ans = hit ? hit.a : `Low confidence on that one. Try asking about projects, skills, hackathons, Java, ML, design, or how to reach me.`;
      const conf = hit ? hit.c : 0.31;
      const pa = document.createElement("p"); pa.className = "a"; out.appendChild(pa);
      busy = true;
      const tmp = document.createElement("div"); tmp.innerHTML = ans;
      const full = tmp.textContent;
      if (reduceMotion) { finish(); return; }
      let i = 0;
      (function type() {
        i += 2;
        pa.textContent = full.slice(0, i);
        out.scrollTop = out.scrollHeight;
        if (i < full.length) setTimeout(type, 12); else finish();
      })();
      function finish() {
        pa.innerHTML = `${ans} <span class="conf">[p=${conf.toFixed(2)}]</span>`;
        out.scrollTop = out.scrollHeight; busy = false;
      }
    }
    form.addEventListener("submit", (e) => { e.preventDefault(); ask(q.value); q.value = ""; });
  })();

  /* ───────────────────────── REVEAL ───────────────────────── */
  const ro = new IntersectionObserver((ens) => ens.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("in"); ro.unobserve(en.target); }
  }), { threshold: 0.12 });
  $$(".reveal").forEach((el) => ro.observe(el));
})();
