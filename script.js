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
      name: "DOC: Doctor On Call", img: "doc", url: "doc-doctor-on-call.onrender.com", accent: "#3fd5ff", bg: "linear-gradient(135deg,#0b2a35,#0d0d16)",
      event: "Altrix Labs Hackathon", role: "👑 Team Leader",
      tagline: "AI health copilot that finds the disease hiding between your reports.",
      desc: "Reads lab reports and prescriptions with its own OCR, puts every lab on one scale and runs 8 published clinical formulas across reports, dates and medicines. Explains results in English, Hindi or Tamil, with a source for every number and consent-based family sharing.",
      metrics: [["8", "clinical formulas"], ["103", "API endpoints"], ["3", "languages"]],
      tags: ["React", "TypeScript", "FastAPI", "XGBoost", "RAG", "OCR", "PWA"],
      links: [["Live demo", "https://doc-doctor-on-call.onrender.com/demo", true], ["Source code", GH + "doc-doctor-on-call"]],
    },
    {
      name: "The Procurement Desk", img: "procurement", url: "procurement-desk.streamlit.app", accent: "#ff5c8a", bg: "linear-gradient(135deg,#3a1022,#0d0d16)",
      event: "Data Sprint 2.0 · Agentic AI", role: "👑 Team Lead",
      tagline: "A negotiation agent that scored a perfect 1.00000 on Kaggle.",
      desc: "A deterministic, playbook-driven agent that reads 2,000 supplier negotiation threads and decides ACCEPT, COUNTER, REJECT or ESCALATE with a counter-price. Zero LLM calls at run time, so every decision is explainable and reproducible.",
      metrics: [["1.00000", "Kaggle public score"], ["40/40", "worked examples"], ["≈2s", "for 2,000 threads"]],
      tags: ["Python", "Agent design", "Streamlit", "Pandas"],
      links: [["Live demo", "https://procurement-desk-vijayavani135.streamlit.app", true], ["Source code", GH + "procurement-desk-agent"]],
    },
    {
      name: "StockSense", img: "stocksense", url: "stocksense · smart reorder planning", accent: "#3ee08f", bg: "linear-gradient(135deg,#0b2e22,#0d0d16)",
      event: "KSR Quantix Hackathon 2K26", role: "Team Synergy Labs",
      tagline: "Smart reorder planning for small retail shops.",
      desc: "Forecasts demand for every product and produces a ranked reorder list with exact quantities, respecting supplier lead time and shelf life. Plans orders within a cash budget and learns a Supplier Trust Score from real deliveries. Tamil + English UI.",
      metrics: [["2000+", "automated tests"], ["3", "forecast models"], ["95%", "service level"]],
      tags: ["TypeScript", "React", "Fastify", "PostgreSQL", "Tailwind", "ML"],
      links: [["Source code", GH + "Stocksense", true]],
    },
    {
      name: "AirWise", img: "airwise", url: "airwise · urban air quality", accent: "#ffb547", bg: "linear-gradient(135deg,#33240b,#0d0d16)",
      event: "PromptWars Virtual · Challenge 6", role: "GenAI build",
      tagline: "Breathe cleaner, emit less: a GenAI air-quality assistant.",
      desc: "Combines live AQI and a 24-hour forecast with Google Gemini to plan a low-emission day: the cleanest window for outdoor time, indoor air hacks, and the CO₂ and exposure impact of each choice. A rule engine takes over if the AI is unavailable.",
      metrics: [["70", "tests"], ["24h", "AQI forecast"], ["100%", "uptime fallback"]],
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
          ? `<img src="${DEV + icon}" alt="" loading="lazy" width="34" height="34"${invert ? ' style="filter:invert(1) brightness(1.6)"' : ""} />`
          : `<span class="emoji">${icon}</span>`;
        return `<div class="skill enter" style="animation-delay:${Math.min(i, 20) * 30}ms"><span class="skill-logo">${logo}</span><b>${esc(name)}</b><small>${esc(note)}</small></div>`;
      }).join("");
    }
    render("All");
  })();

  /* ======================= PROJECTS ======================= */
  $("#featured").innerHTML = FEATURED.map((p) => `
    <article class="feat reveal" style="--accent:${p.accent};--accent-bg:${p.bg}">
      <div class="feat-media">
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
          `<a class="btn btn-sm ${primary ? "btn-grad" : "btn-ghost"} magnetic" href="${u}" target="_blank" rel="noopener">${t.startsWith("Source") ? GHICON : ""}${esc(t)}${t.startsWith("Source") ? "" : ARROW}</a>`).join("")}</div>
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
      el.textContent = Math.round(to * e).toLocaleString() + suf;
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }), { threshold: 0.6 });
  $$("[data-count]").forEach((el) => counters.observe(el));

  /* ======================= REVEAL ======================= */
  const ro = new IntersectionObserver((ens) => ens.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("in"); ro.unobserve(en.target); }
  }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal").forEach((el, i) => {
    if (el.closest(".hero")) el.style.transitionDelay = (i * 90) + "ms";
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

  $("#year").textContent = new Date().getFullYear();
  onScroll();
})();
