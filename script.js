/* =========================================================
   Vijayavani K — Portfolio
   ========================================================= */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const GH = "https://github.com/vijayavani27-AI/";
  const PAGES = "https://vijayavani27-ai.github.io/";
  const DEV = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/";
  const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';
  const GHICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" stroke="none" d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>';

  /* ======================= DATA ======================= */
  const SKILLS = {
    "Languages": [
      ["Python", "python/python-original.svg", "ML, APIs, agents"],
      ["Java", "java/java-original.svg", "OOP, CODSOFT"],
      ["JavaScript", "javascript/javascript-original.svg", "Web & Node"],
      ["TypeScript", "typescript/typescript-original.svg", "DOC, StockSense"],
      ["C", "c/c-original.svg", "Foundations"],
      ["HTML5", "html5/html5-original.svg", "Semantic markup"],
      ["CSS3", "css3/css3-original.svg", "Animation, layout"],
    ],
    "Frontend": [
      ["React", "react/react-original.svg", "SPAs & PWAs"],
      ["Tailwind CSS", "tailwindcss/tailwindcss-original.svg", "Design systems"],
      ["Three.js", "threejs/threejs-original.svg", "3D on the web", true],
      ["Vite", "vitejs/vitejs-original.svg", "Tooling"],
      ["Canvas / SVG", "🎨", "Generative visuals"],
    ],
    "Backend": [
      ["Node.js", "nodejs/nodejs-original.svg", "AirWise, StockSense"],
      ["Express", "express/express-original.svg", "REST APIs", true],
      ["FastAPI", "fastapi/fastapi-original.svg", "DOC backend"],
      ["MongoDB", "mongodb/mongodb-original.svg", "NoSQL"],
      ["PostgreSQL", "postgresql/postgresql-original.svg", "Relational data"],
      ["Streamlit", "streamlit/streamlit-original.svg", "Data apps"],
    ],
    "AI & Data": [
      ["Machine Learning", "scikitlearn/scikitlearn-original.svg", "scikit-learn"],
      ["XGBoost", "🌲", "Risk models"],
      ["Gemini / RAG", "✨", "GenAI apps"],
      ["Pandas", "pandas/pandas-original.svg", "Data wrangling", true],
      ["NumPy", "numpy/numpy-original.svg", "Numerics"],
      ["Matplotlib", "matplotlib/matplotlib-original.svg", "Visualisation"],
      ["Jupyter", "jupyter/jupyter-original.svg", "Notebooks"],
      ["Power BI", "📊", "Dashboards"],
    ],
    "Salesforce": [
      ["Salesforce Platform", "salesforce/salesforce-original.svg", "Trailhead Ranger"],
      ["Agentforce", "🤖", "AI agents"],
      ["Prompt Builder", "🧩", "Superbadge"],
      ["Apex", "⚙️", "Server-side logic"],
      ["Lightning Web Components", "⚡", "LWC UI"],
      ["Data 360", "☁️", "Unified data"],
    ],
    "Tools": [
      ["Git", "git/git-original.svg", "Version control"],
      ["GitHub", "github/github-original.svg", "25+ repos", true],
      ["Docker", "docker/docker-original.svg", "Containers"],
      ["Google Cloud", "googlecloud/googlecloud-original.svg", "Cloud Run"],
      ["VS Code", "vscode/vscode-original.svg", "Daily driver"],
    ],
  };

  const FEATURED = [
    {
      key: "doc", gallery: [["doc", "Landing page"], ["doc-dashboard", "Patient dashboard"], ["doc-risks", "Hidden risks found across reports"], ["doc-trends", "Timeline & trends"], ["doc-summary", "Doctor summary"], ["doc-mobile", "Mobile view", true]],
      problem: "Every lab report checks one number at a time. Risks that only appear when you combine values across different labs, dates and medicines stay hidden, and reports use different units and names for the same test.",
      steps: ["Own OCR + NER pipeline reads lab reports, prescriptions and discharge summaries", "Normalises every value to one scale, whatever the lab's units", "Joins results across labs, dates and medicines into one timeline", "Runs 8 validated clinical formulas (e.g. FIB-4 liver scarring) with XGBoost + TreeSHAP risk scores", "Explains each finding in English, हिन्दी or தமிழ் with a source for every number"],
      myRole: "Team leader of five and frontend lead: a 27-page installable PWA with voice, dark mode, three languages and a one-click judge demo.",
      name: "DOC: Doctor On Call", img: "doc", url: "doc-doctor-on-call.onrender.com", accent: "#3fd5ff", bg: "linear-gradient(135deg,#0b2a35,#0d0d16)",
      event: "Altrix Labs Hackathon", role: "👑 Team Leader",
      tagline: "AI health copilot that finds the disease hiding between your reports.",
      desc: "Reads lab reports and prescriptions with its own OCR, puts every lab on one scale and runs 8 published clinical formulas across reports, dates and medicines. Explains results in English, Hindi or Tamil, with a source for every number and consent-based family sharing.",
      metrics: [["8", "clinical formulas"], ["103", "API endpoints"], ["3", "languages"]],
      tags: ["React", "TypeScript", "FastAPI", "XGBoost", "RAG", "OCR", "PWA"],
      links: [["Live demo", "https://doc-doctor-on-call.onrender.com/demo", true], ["Source code", GH + "doc-doctor-on-call"]],
    },
    {
      key: "procure", gallery: [["procurement", "Decide one thread: live demo UI"]],
      problem: "2,000 supplier negotiation threads had to be answered exactly as the company's procurement playbook says, including amendments, FX rates, walk-away prices, approval limits and suppliers trying prompt injection.",
      steps: ["Parses the playbook markdown at start-up: categories, amendments, suppliers, limits", "Reads each thread and extracts supplier, quantity, price and terms", "Runs gates in the playbook's order: missing info, blacklist, prompt injection, banned terms", "Compares price with target and walk-away using exact fraction arithmetic to decide COUNTER or REJECT", "Applies the approval limit to ESCALATE or ACCEPT, and writes ACTION:REASON:COUNTER_PRICE"],
      myRole: "Team lead: designed the decision pipeline, owned the tricky edge cases and built the Streamlit demo for judges.",
      name: "The Procurement Desk", img: "procurement", url: "procurement-desk.streamlit.app", accent: "#ff5c8a", bg: "linear-gradient(135deg,#3a1022,#0d0d16)",
      event: "Data Sprint 2.0 · Agentic AI", role: "👑 Team Lead",
      tagline: "A negotiation agent that scored a perfect 1.00000 on Kaggle.",
      desc: "A deterministic, playbook-driven agent that reads 2,000 supplier negotiation threads and decides ACCEPT, COUNTER, REJECT or ESCALATE with a counter-price. Zero LLM calls at run time, so every decision is explainable and reproducible.",
      metrics: [["1.00000", "Kaggle public score"], ["40/40", "worked examples"], ["≈2s", "for 2,000 threads"]],
      tags: ["Python", "Agent design", "Streamlit", "Pandas"],
      links: [["Live demo", "https://procurement-desk-vijayavani135.streamlit.app", true], ["Source code", GH + "procurement-desk-agent"]],
    },
    {
      key: "stock", gallery: [["stocksense", "Home dashboard"], ["stock-reorder", "StockSense reorder list"], ["stock-trust", "Supplier Trust Score"], ["stock-billing", "Billing counter"]],
      problem: "Small shops run out of fast movers like milk and rice, over-stock slow items that expire, and depend on suppliers who deliver late, short or at a new price.",
      steps: ["Three models forecast each product's demand until the next delivery", "Adds safety stock for demand error and late deliveries (~95% service level)", "Order = forecast + safety − stock still fresh at delivery − open orders, capped by shelf life", "Ranks urgent → high → normal, then by days short and profit margin", "Cash-budget mode buys the must-haves first; a Trust Score learns each supplier's reliability"],
      myRole: "Team member at Team Synergy Labs, contributing to the full-stack build of a bilingual Tamil + English shop app.",
      name: "StockSense", img: "stocksense", url: "stocksense · smart reorder planning", accent: "#3ee08f", bg: "linear-gradient(135deg,#0b2e22,#0d0d16)",
      event: "KSR Quantix Hackathon 2K26", role: "Team Synergy Labs",
      tagline: "Smart reorder planning for small retail shops.",
      desc: "Forecasts demand for every product and produces a ranked reorder list with exact quantities, respecting supplier lead time and shelf life. Plans orders within a cash budget and learns a Supplier Trust Score from real deliveries. Tamil + English UI.",
      metrics: [["2000+", "automated tests"], ["3", "forecast models"], ["95%", "service level"]],
      tags: ["TypeScript", "React", "Fastify", "PostgreSQL", "Tailwind", "ML"],
      links: [["Source code", GH + "Stocksense", true]],
    },
    {
      key: "air", gallery: [["airwise", "Plan a cleaner-air day"]],
      problem: "During severe winter smog, families get an AQI number but no practical plan: when to go outside, how to keep indoor air clean and which choices actually cut pollution.",
      steps: ["Validates the household form against a whitelist", "Geocodes the city and fetches live AQI plus a 24-hour forecast (Open-Meteo / CAMS)", "Computes the impact maths deterministically: CO₂ saved, PM2.5 vs WHO, exposure", "Gemini writes a structured JSON plan, which is sanitised before display", "If Gemini fails or is slow, a rule engine returns a plan in the same shape"],
      myRole: "Built the GenAI pipeline, the impact calculations and an accessible, responsive UI with 70 tests.",
      name: "AirWise", img: "airwise", url: "airwise · urban air quality", accent: "#ffb547", bg: "linear-gradient(135deg,#33240b,#0d0d16)",
      event: "PromptWars Virtual · Challenge 6", role: "GenAI build",
      tagline: "Breathe cleaner, emit less: a GenAI air-quality assistant.",
      desc: "Combines live AQI and a 24-hour forecast with Google Gemini to plan a low-emission day: the cleanest window for outdoor time, indoor air hacks, and the CO₂ and exposure impact of each choice. A rule engine takes over if the AI is unavailable.",
      metrics: [["70", "tests"], ["24h", "AQI forecast"], ["2", "engines: AI + rules"]],
      tags: ["Node.js", "Express", "Gemini API", "Docker", "Cloud Run"],
      links: [["Source code", GH + "airwise", true]],
    },
  ];

  const CREATIVE = [
    ["Techfest 3D", "techfest3d", "A scroll-driven camera flight through six interactive 3D worlds.", PAGES + "techfest-3d-website/"],
    ["Into the Deep", "parallax", "A 100+ layer parallax dive from sunset sky to 4,000 m below the sea.", PAGES + "parallax-dive/"],
    ["AUGMENTA", "cyborg", "A cyborg landing page whose eyes follow your cursor.", PAGES + "cyborg-landing-page/"],
    ["Aetherial Renaissance", "aetherial", "A researched Techfest landing redesign with a live countdown.", PAGES + "techfest-landing/"],
  ];

  const MORE = [
    { t: "Sales & Revenue Dashboard", img: "sales", d: "Interactive Power BI dashboard tracking sales, profit and category trends.", tags: ["Power BI", "Data viz"], code: GH + "Sales-Revenue-Analysis-Dashboard" },
    { t: "Customer Segmentation", emoji: "🎯", glow: "rgba(255,92,138,.35)", d: "Grouped mall customers into 5 segments by income and spending score with K-Means.", tags: ["Python", "Scikit-learn", "K-Means"], code: GH + "Customer-Segmentation-Project" },
    { t: "House Price Prediction", emoji: "🏠", glow: "rgba(63,213,255,.3)", d: "Regression model predicting house prices, plus an automated data-cleaning report.", tags: ["Python", "Pandas", "Regression"], code: GH + "Predictive-Analytics-Housing" },
    { t: "CODSOFT Java Suite", emoji: "☕", glow: "rgba(255,181,71,.32)", d: "All 5 virtual internship tasks: ATM, grade calculator, currency converter, student management and more.", tags: ["Java", "OOP"], code: GH + "codsoft" },
    { t: "Chronos Stopwatch", img: "stopwatch", d: "A polished stopwatch with lap history. Prodigy InfoTech virtual internship, task 2.", tags: ["JavaScript", "CSS"], code: GH + "PRODIGY_WD_02" },
    { t: "Cybergrid Tic-Tac-Toe", img: "tictactoe", d: "Neon two-player tic-tac-toe with win and draw detection. Prodigy InfoTech, task 3.", tags: ["JavaScript", "Game logic"], code: GH + "PRODIGY_WD_03" },
  ];

  const JOURNEY = [
    { date: "Nov 2026", kind: ["hack", "Hackathon"], title: "KSR Quantix Hackathon 2K26", org: "StockSense · Team Synergy Labs", desc: "Built smart reorder planning for small shops with forecasting, a cash-budget order and a supplier trust score." },
    { date: "Nov 2026", kind: ["hack", "Hackathon"], title: "Data Sprint 2.0 · Agentic AI", org: "The Procurement Desk · Team Lead", desc: "Led the team to a perfect 1.00000 public Kaggle score with a fully explainable negotiation agent." },
    { date: "Nov 2026", kind: ["hack", "Hackathon"], title: "PromptWars Virtual", org: "AirWise · Challenge 6", desc: "Shipped a GenAI urban air-quality assistant powered by live AQI data and Google Gemini." },
    { date: "Nov 2026", kind: ["build", "Techfest"], title: "Techfest, IIT Bombay", org: "Campus Ambassador tasks", desc: "Designed and built four live sites: a 3D universe, a parallax dive, a cyborg landing page and a landing redesign." },
    { date: "Oct 2026", kind: ["hack", "Hackathon"], title: "Altrix Labs Hackathon", org: "DOC: Doctor On Call · Team Leader", desc: "Led a five-member team building an AI personal health copilot with OCR, clinical formulas and 3 languages." },
    { date: "Aug 2026", kind: ["learn", "Trailhead"], title: "Salesforce Trailhead · Ranger", org: "100+ badges · Agentblazer Innovator '26", desc: "Earned the Prompt Builder Templates superbadge, plus badges in Agentforce, Data 360, Apex and Lightning Web Components.", link: ["View Trailblazer profile", "https://www.salesforce.com/trailblazer/zrgab4r01098mad815"] },
    { date: "Jun 2026", kind: ["intern", "Virtual internship"], title: "Web Development Virtual Intern", org: "Prodigy InfoTech", desc: "Built an interactive navigation menu, a stopwatch with laps and a tic-tac-toe game." },
    { date: "Jun 2026", kind: ["intern", "Virtual internship"], title: "Java Development Virtual Intern", org: "CODSOFT", desc: "Completed all 5 tasks (3 were required) as clean, library-free Java applications." },
    { date: "Ongoing", kind: ["learn", "Education"], title: "B.Tech, AI & Data Science", org: "Undergraduate degree", desc: "Machine learning, data analytics and software engineering, applied through projects and hackathons." },
  ];

  /* ======================= NAV ======================= */
  const nav = $("#nav"), burger = $("#burger"), links = $("#navLinks"), bar = $("#scrollBar");
  const navAs = $$("a", links);
  const secs = navAs.map((a) => $(a.getAttribute("href")));
  function onScroll() {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle("scrolled", y > 30);
    bar.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
    let cur = -1;
    secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top < innerHeight * 0.45) cur = i; });
    navAs.forEach((a, i) => a.classList.toggle("active", i === cur));
    timelineFill();
  }
  addEventListener("scroll", onScroll, { passive: true });
  const closeMenu = () => { links.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); };
  burger.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
  });
  navAs.forEach((a) => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });

  /* ======================= TYPED ROLE ======================= */
  (function typed() {
    const el = $("#typed");
    const words = ["AI-powered web apps", "machine learning models", "full-stack products", "interactive 3D websites", "explainable AI agents"];
    if (reduce) return;
    let w = 0, i = words[0].length, del = true;
    setTimeout(function tick() {
      const word = words[w];
      i += del ? -1 : 1;
      el.textContent = word.slice(0, i);
      let wait = del ? 35 : 70;
      if (!del && i === word.length) { del = true; wait = 1900; }
      else if (del && i === 0) { del = false; w = (w + 1) % words.length; wait = 300; }
      setTimeout(tick, wait);
    }, 2400);
  })();

  /* ======================= SKILLS ======================= */
  (function skills() {
    const tabs = $("#skillTabs"), grid = $("#skillGrid");
    const cats = ["All", ...Object.keys(SKILLS)];
    cats.forEach((c, i) => {
      const b = document.createElement("button");
      b.type = "button"; b.role = "tab"; b.textContent = c;
      b.setAttribute("aria-selected", i === 0);
      b.addEventListener("click", () => {
        $$("button", tabs).forEach((x) => x.setAttribute("aria-selected", x === b));
        render(c);
      });
      tabs.appendChild(b);
    });
    function render(cat) {
      const list = cat === "All" ? Object.values(SKILLS).flat() : SKILLS[cat];
      grid.innerHTML = list.map(([name, icon, note, invert], i) => {
        const logo = icon.endsWith(".svg")
          ? `<img src="${DEV + icon}" alt="" loading="lazy" width="34" height="34"${invert ? ' class="inv"' : ""} />`
          : `<span class="emoji">${icon}</span>`;
        return `<div class="skill enter" style="animation-delay:${Math.min(i, 20) * 30}ms"><span class="skill-logo">${logo}</span><b>${esc(name)}</b><small>${esc(note)}</small></div>`;
      }).join("");
    }
    render("All");
  })();

  /* ======================= PROJECTS ======================= */
  $("#featured").innerHTML = FEATURED.map((p) => `
    <article class="feat reveal" style="--accent:${p.accent};--accent-bg:${p.bg}">
      <div class="feat-media" data-case="${p.key}" role="button" tabindex="0" aria-label="Open ${esc(p.name)} case study">
        <span class="zoom-hint">${p.gallery.length > 1 ? `View ${p.gallery.length} screens` : "Open case study"}</span>
        <div class="browser">
          <div class="browser-bar"><i></i><i></i><i></i><span>${esc(p.url)}</span></div>
          <img src="assets/${p.img}.webp" alt="Screenshot of ${esc(p.name)}" loading="lazy" width="1200" height="750" />
        </div>
      </div>
      <div class="feat-body">
        <div class="feat-meta"><span class="badge role">${esc(p.role)}</span><span class="badge">${esc(p.event)}</span></div>
        <h3>${esc(p.name)}</h3>
        <p class="tagline">${esc(p.tagline)}</p>
        <p class="desc">${esc(p.desc)}</p>
        <div class="metrics">${p.metrics.map(([v, k]) => `<div class="metric"><b>${esc(v)}</b><span>${esc(k)}</span></div>`).join("")}</div>
        <div class="chips">${p.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
        <div class="feat-links">${p.links.map(([t, u, primary]) =>
          `<a class="btn btn-sm ${primary ? "btn-grad" : "btn-ghost"} magnetic" href="${u}" target="_blank" rel="noopener">${t.startsWith("Source") ? GHICON : ""}${esc(t)}${t.startsWith("Source") ? "" : ARROW}</a>`).join("")}
          <button class="btn btn-sm btn-case magnetic" type="button" data-case="${p.key}">Case study</button></div>
      </div>
    </article>`).join("");

  $("#creative").innerHTML = CREATIVE.map(([t, img, d, u]) => `
    <a class="cr reveal" href="${u}" target="_blank" rel="noopener" aria-label="${esc(t)}: open live site">
      <span class="cr-tag">Live</span>
      <img src="assets/${img}.webp" alt="" loading="lazy" width="1200" height="750" />
      <div class="cr-info"><div><h4>${esc(t)}</h4><p>${esc(d)}</p></div><span class="cr-go">${ARROW}</span></div>
    </a>`).join("");

  $("#more").innerHTML = MORE.map((m) => `
    <article class="card mini reveal">
      <div class="mini-img${m.img ? "" : " art"}"${m.glow ? ` style="--glow:${m.glow}"` : ""}>${m.img ? `<img src="assets/${m.img}.webp" alt="Screenshot of ${esc(m.t)}" loading="lazy" />` : `<span class="big-emoji" aria-hidden="true">${m.emoji}</span>`}</div>
      <div class="mini-body">
        <h4>${esc(m.t)}</h4>
        <p>${esc(m.d)}</p>
        <div class="chips">${m.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
        <div class="mini-links"><a href="${m.code}" target="_blank" rel="noopener">${GHICON} View code</a></div>
      </div>
    </article>`).join("");

  /* ======================= JOURNEY ======================= */
  const tl = $("#timeline");
  tl.insertAdjacentHTML("beforeend", JOURNEY.map((j) => `
    <div class="tl-item reveal">
      <span class="tl-dot" aria-hidden="true"></span>
      <article class="card tl-card">
        <span class="tl-kind k-${j.kind[0]}">${j.kind[1]}</span>
        <span class="tl-date">${j.date}</span>
        <h3>${esc(j.title)}</h3>
        <div class="tl-org">${esc(j.org)}</div>
        <p class="desc">${esc(j.desc)}</p>
        ${j.link ? `<a class="tl-link" href="${j.link[1]}" target="_blank" rel="noopener">${esc(j.link[0])} ↗</a>` : ""}
      </article>
    </div>`).join(""));
  const tlFill = $("#tlFill");
  function timelineFill() {
    const r = tl.getBoundingClientRect();
    const f = Math.max(0, Math.min(1, (innerHeight * 0.6 - r.top) / r.height));
    tlFill.style.height = f * 100 + "%";
  }

  /* ======================= COUNTERS ======================= */
  const counters = new IntersectionObserver((ens) => ens.forEach((en) => {
    if (!en.isIntersecting) return;
    const el = en.target, to = +el.dataset.count, suf = el.dataset.suffix || "";
    counters.unobserve(el);
    if (reduce) { el.textContent = to.toLocaleString() + suf; return; }
    const t0 = performance.now(), dur = 1600;
    (function step(now) {
      const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.round(+el.dataset.count * e).toLocaleString() + (el.dataset.suffix || "");
      if (p < 1) requestAnimationFrame(step); else el.dataset.done = "1";
    })(t0);
  }), { threshold: 0.6 });
  $$("[data-count]").forEach((el) => counters.observe(el));

  /* ======================= REVEAL ======================= */
  const ro = new IntersectionObserver((ens) => ens.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("in"); ro.unobserve(en.target); }
  }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  const introDelay = document.documentElement.classList.contains("no-loader") ? 0 : 950;
  $$(".reveal").forEach((el, i) => {
    if (el.closest(".hero")) el.style.transitionDelay = (introDelay + i * 90) + "ms";
    ro.observe(el);
  });

  /* ======================= POINTER FX ======================= */
  if (fine && !reduce) {
    const glow = $(".cursor-glow");
    addEventListener("pointermove", (e) => {
      glow.style.opacity = 1;
      glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px";
    }, { passive: true });

    // card spotlight
    document.addEventListener("pointermove", (e) => {
      const c = e.target.closest && e.target.closest(".card");
      if (!c) return;
      const r = c.getBoundingClientRect();
      c.style.setProperty("--mx", e.clientX - r.left + "px");
      c.style.setProperty("--my", e.clientY - r.top + "px");
    }, { passive: true });

    // magnetic buttons
    document.addEventListener("pointermove", (e) => {
      const m = e.target.closest && e.target.closest(".magnetic");
      $$(".magnetic.pulled").forEach((x) => { if (x !== m) { x.style.transform = ""; x.classList.remove("pulled"); } });
      if (!m) return;
      const r = m.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      m.style.transform = `translate(${dx * 0.18}px, ${dy * 0.3}px)`;
      m.classList.add("pulled");
    }, { passive: true });

    // photo tilt
    const tilt = $(".tilt");
    const hero = $(".hero");
    hero.addEventListener("pointermove", (e) => {
      const r = tilt.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) / innerWidth, y = (e.clientY - (r.top + r.height / 2)) / innerHeight;
      tilt.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
    });
    hero.addEventListener("pointerleave", () => (tilt.style.transform = ""));
  }


  /* ======================= THEME ======================= */
  const themeBtn = $("#themeBtn"), metaTheme = $('meta[name="theme-color"]');
  function setTheme(t, save) {
    document.documentElement.dataset.theme = t;
    metaTheme.setAttribute("content", t === "light" ? "#f6f4fb" : "#08080d");
    themeBtn.setAttribute("aria-label", t === "light" ? "Switch to dark theme" : "Switch to light theme");
    if (save) { try { localStorage.setItem("vk-theme", t); } catch (e) {} }
  }
  setTheme(document.documentElement.dataset.theme || "dark");
  const toggleTheme = () => setTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light", true);
  themeBtn.addEventListener("click", toggleTheme);

  /* ======================= INTRO LOADER ======================= */
  (function loader() {
    const el = $("#loader");
    if (document.documentElement.classList.contains("no-loader")) return;
    const t0 = performance.now();
    let gone = false;
    const hide = () => {
      if (gone) return; gone = true;
      el.classList.add("done");
      try { sessionStorage.setItem("vk-intro", "1"); } catch (e) {}
    };
    const finish = () => setTimeout(hide, Math.max(0, 1000 - (performance.now() - t0)));
    if (document.readyState === "complete") finish(); else addEventListener("load", finish, { once: true });
    setTimeout(hide, 2500);
  })();

  /* ======================= TOAST ======================= */
  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
  }
  function copyLink() {
    const url = "https://vijayavani27-ai.github.io/my_portfolio/";
    (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject())
      .then(() => toast("Portfolio link copied ✓"), () => toast(url));
  }

  /* ======================= BACK TO TOP ======================= */
  (function fab() {
    const btn = $("#fabTop"), ring = $("#ringProg"), C = 2 * Math.PI * 26;
    ring.style.strokeDasharray = C;
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      const f = max > 0 ? Math.min(1, scrollY / max) : 0;
      ring.style.strokeDashoffset = C * (1 - f);
      btn.classList.toggle("show", scrollY > innerHeight * 0.8);
    };
    addEventListener("scroll", update, { passive: true });
    update();
  })();

  /* ======================= CASE STUDY ======================= */
  const caseDlg = $("#caseDialog"), caseContent = $("#caseContent");
  let caseReturn = null, caseGallery = [], caseIdx = 0;
  function showShot(i) {
    if (!caseGallery.length) return;
    caseIdx = (i + caseGallery.length) % caseGallery.length;
    const [img, cap, mobile] = caseGallery[caseIdx], el = $("#caseImg");
    el.style.opacity = 0;
    setTimeout(() => {
      el.src = `assets/${img}.webp`; el.alt = cap; el.className = mobile ? "mobile" : "";
      el.style.opacity = 1;
    }, reduce ? 0 : 140);
    $$(".case-thumbs button", caseContent).forEach((b, j) => b.setAttribute("aria-current", j === caseIdx));
  }
  function openCase(key) {
    const p = FEATURED.find((f) => f.key === key);
    if (!p) return;
    caseReturn = document.activeElement;
    caseGallery = p.gallery; caseIdx = 0;
    caseDlg.style.setProperty("--accent", p.accent);
    caseDlg.style.setProperty("--accent-bg", p.bg);
    const g = p.gallery;
    caseContent.innerHTML = `
      <div class="case-hero"><div class="case-main"><img id="caseImg" src="assets/${g[0][0]}.webp" alt="${esc(g[0][1])}" class="${g[0][2] ? "mobile" : ""}" /></div></div>
      ${g.length > 1 ? `<div class="case-thumbs" role="group" aria-label="Screenshots (use ← → keys)">${g.map(([img, cap], i) =>
        `<button type="button" data-i="${i}" aria-label="${esc(cap)}" aria-current="${i === 0}"><img src="assets/${img}.webp" alt="" loading="lazy" /></button>`).join("")}</div>` : ""}
      <div class="case-body">
        <div>
          <div class="feat-meta"><span class="badge role">${esc(p.role)}</span><span class="badge">${esc(p.event)}</span></div>
          <h2 id="caseTitle">${esc(p.name)}</h2>
          <p class="tagline">${esc(p.tagline)}</p>
          <h4>The problem</h4>
          <p>${esc(p.problem)}</p>
          <h4>How it works</h4>
          <ol class="steps">${p.steps.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>
        </div>
        <aside class="case-side">
          <div class="metrics">${p.metrics.map(([v, k]) => `<div class="metric"><b>${esc(v)}</b><span>${esc(k)}</span></div>`).join("")}</div>
          <div class="box"><h4>My role</h4><p>${esc(p.myRole)}</p></div>
          <div class="box"><h4>Built with</h4><div class="chips" style="margin:0">${p.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div></div>
          <div class="case-links">${p.links.map(([t, u, primary]) =>
            `<a class="btn btn-sm ${primary ? "btn-grad" : "btn-ghost"}" href="${u}" target="_blank" rel="noopener">${t.startsWith("Source") ? GHICON : ""}${esc(t)}${t.startsWith("Source") ? "" : ARROW}</a>`).join("")}</div>
        </aside>
      </div>`;
    $$(".case-thumbs button", caseContent).forEach((b) => b.addEventListener("click", () => showShot(+b.dataset.i)));
    caseDlg.showModal();
    caseContent.scrollTop = 0;
    document.body.style.overflow = "hidden";
    $("#caseClose").focus();
  }
  caseDlg.addEventListener("close", () => {
    document.body.style.overflow = "";
    if (caseReturn && caseReturn.focus) caseReturn.focus();
  });
  $("#caseClose").addEventListener("click", () => caseDlg.close());
  caseDlg.addEventListener("click", (e) => { if (e.target === caseDlg) caseDlg.close(); });
  caseDlg.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); showShot(caseIdx + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); showShot(caseIdx - 1); }
  });
  document.addEventListener("click", (e) => {
    const t = e.target.closest && e.target.closest("[data-case]");
    if (t && !caseDlg.contains(t)) openCase(t.dataset.case);
  });
  document.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches(".feat-media[data-case]")) {
      e.preventDefault(); openCase(e.target.dataset.case);
    }
  });

  /* ======================= COMMAND PALETTE ======================= */
  (function palette() {
    const dlg = $("#palette"), input = $("#palInput"), list = $("#palList");
    const mac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
    $("#kbdHint").textContent = mac ? "⌘ K" : "Ctrl K";
    const jump = (sel) => () => $(sel).scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    const open = (u) => () => window.open(u, "_blank", "noopener");
    const CMDS = [
      ...[["About", "#about", "👋"], ["Skills", "#skills", "🧰"], ["Projects", "#projects", "🚀"], ["Journey", "#journey", "🧭"], ["Contact", "#contact", "✉️"]]
        .map(([t, sel, i]) => ({ g: "Sections", t, i, hint: "Jump to", run: jump(sel) })),
      ...FEATURED.map((p) => ({ g: "Case studies", t: p.name, i: "📂", hint: p.event, k: p.tags.join(" ") + " " + p.tagline, run: () => openCase(p.key) })),
      ...CREATIVE.map(([t, , d, u]) => ({ g: "Live sites", t, i: "✨", hint: "Open ↗", k: d + " techfest", run: open(u) })),
      { g: "Links", t: "LinkedIn", i: "💼", hint: "Vijayavani K ↗", run: open("https://www.linkedin.com/in/vijayavani-k") },
      { g: "Links", t: "GitHub", i: "🐙", hint: "@vijayavani27-AI ↗", run: open("https://github.com/vijayavani27-AI") },
      { g: "Links", t: "Salesforce Trailhead", i: "☁️", hint: "Ranger ↗", run: open("https://www.salesforce.com/trailblazer/zrgab4r01098mad815") },
      { g: "Actions", t: "Toggle light / dark theme", i: "🌓", hint: "Theme", k: "mode colour color", run: toggleTheme },
      { g: "Actions", t: "Copy portfolio link", i: "🔗", hint: "Share", k: "url clipboard", run: copyLink },
    ];
    let shown = [], sel = 0;
    function render() {
      const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
      shown = CMDS.filter((c) => {
        const hay = `${c.t} ${c.g} ${c.hint} ${c.k || ""}`.toLowerCase();
        return words.every((w) => hay.includes(w));
      });
      sel = Math.min(sel, Math.max(0, shown.length - 1));
      if (!shown.length) { list.innerHTML = `<li class="pal-empty">No results for “${esc(input.value)}”</li>`; input.removeAttribute("aria-activedescendant"); return; }
      let html = "", group = "";
      shown.forEach((c, i) => {
        if (c.g !== group) { group = c.g; html += `<li class="pal-group" role="presentation">${esc(group)}</li>`; }
        html += `<li class="pal-item" role="option" id="pal-${i}" data-i="${i}" aria-selected="${i === sel}"><span class="pi-icon" aria-hidden="true">${c.i}</span>${esc(c.t)}<small>${esc(c.hint)}</small></li>`;
      });
      list.innerHTML = html;
      input.setAttribute("aria-activedescendant", "pal-" + sel);
    }
    function move(d) {
      if (!shown.length) return;
      sel = (sel + d + shown.length) % shown.length;
      $$(".pal-item", list).forEach((li) => li.setAttribute("aria-selected", +li.dataset.i === sel));
      input.setAttribute("aria-activedescendant", "pal-" + sel);
      const cur = $(`#pal-${sel}`); if (cur) cur.scrollIntoView({ block: "nearest" });
    }
    function run(i) {
      const c = shown[i]; if (!c) return;
      dlg.close();
      setTimeout(c.run, 60);
    }
    function show() {
      if (dlg.open) return;
      input.value = ""; sel = 0; render();
      dlg.showModal(); input.focus();
    }
    $("#palBtn").addEventListener("click", show);
    input.addEventListener("input", () => { sel = 0; render(); });
    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
      else if (e.key === "Enter") { e.preventDefault(); run(sel); }
    });
    list.addEventListener("click", (e) => { const li = e.target.closest(".pal-item"); if (li) run(+li.dataset.i); });
    list.addEventListener("pointermove", (e) => {
      const li = e.target.closest(".pal-item");
      if (li && +li.dataset.i !== sel) { sel = +li.dataset.i; move(0); }
    });
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
    document.addEventListener("keydown", (e) => {
      const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) || document.activeElement.isContentEditable;
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) { e.preventDefault(); dlg.open ? dlg.close() : show(); }
      else if (e.key === "/" && !typing && !caseDlg.open) { e.preventDefault(); show(); }
    });
  })();

  /* ======================= LIVE GITHUB ======================= */
  (async function github() {
    const wrap = $("#ghLive"), grid = $("#ghGrid");
    const USER = "vijayavani27-AI";
    const SKIP = ["my_portfolio", "my-portfolio", USER, "samplerepo"];
    const COLORS = { JavaScript: "#f1e05a", TypeScript: "#3178c6", Python: "#3572A5", Java: "#b07219", HTML: "#e34c26", CSS: "#663399", "Jupyter Notebook": "#DA5B0B", Ruby: "#701516", PowerShell: "#012456", Shell: "#89e051" };
    const ago = (d) => {
      const sec = (Date.now() - new Date(d)) / 1000;
      for (const [n, l] of [[31536000, "year"], [2592000, "month"], [86400, "day"], [3600, "hour"], [60, "minute"]]) {
        const v = Math.floor(sec / n); if (v >= 1) return `${v} ${l}${v > 1 ? "s" : ""} ago`;
      }
      return "just now";
    };
    const pretty = (n) => n.replace(/[-_]+/g, " ");
    try {
      const ctrl = new AbortController(); setTimeout(() => ctrl.abort(), 9000);
      const [uRes, rRes] = await Promise.all([
        fetch(`https://api.github.com/users/${USER}`, { signal: ctrl.signal }),
        fetch(`https://api.github.com/users/${USER}/repos?sort=pushed&per_page=40`, { signal: ctrl.signal }),
      ]);
      if (!rRes.ok) throw new Error("repos " + rRes.status);
      const repos = (await rRes.json()).filter((r) => !r.fork && !r.archived && !SKIP.includes(r.name) && !/^skills-|copilot/i.test(r.name)).slice(0, 6);
      if (!repos.length) throw new Error("none");
      grid.innerHTML = repos.map((r) => `
        <a class="repo" href="${esc(r.html_url)}" target="_blank" rel="noopener">
          <span class="repo-top"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5v-17Z"/><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/></svg>${esc(pretty(r.name))}</span>
          <p>${esc(r.description || `${r.language ? r.language + " project" : "Project"}: open the repository to explore the code and README.`)}</p>
          <span class="repo-meta">
            ${r.language ? `<span><i class="lang-dot" style="background:${COLORS[r.language] || "#8b5cff"}"></i>${esc(r.language)}</span>` : ""}
            ${r.stargazers_count ? `<span>★ ${r.stargazers_count}</span>` : ""}
            <span>Updated ${ago(r.pushed_at)}</span>
          </span>
        </a>`).join("");
      if (uRes.ok) {
        const u = await uRes.json(), el = $("#repoCount");
        if (u.public_repos) {
          el.dataset.count = u.public_repos; el.dataset.suffix = "";
          if (el.dataset.done) el.textContent = u.public_repos;
        }
      }
    } catch (e) {
      wrap.hidden = true;
    }
  })();

  $("#year").textContent = new Date().getFullYear();
  onScroll();
})();
