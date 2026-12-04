# Vijayavani K · Portfolio

Personal portfolio of **Vijayavani K**, B.Tech AI & Data Science student, full-stack developer and hackathon team lead.

**Live:** https://vijayavani27-ai.github.io/my_portfolio/

## Sections
- **Hero:** photo with animated gradient frame, typed roles, quick highlights
- **About:** bio, education, what I do, animated stats
- **Skills:** filterable toolbox (languages, frontend, backend, AI & data, tools)
- **Projects:** featured hackathon builds (DOC, Procurement Desk, StockSense, AirWise), live Techfest web experiments, and more projects
- **Journey:** timeline of hackathons, internships and education
- **Contact:** LinkedIn, GitHub and Salesforce Trailhead

## Extras
- **Case studies:** click a featured project's image or "Case study" for a screenshot gallery (← → keys), the problem, how it works and my role
- **Command palette:** press `Ctrl K` / `⌘ K` (or `/`) to jump to any section, project or link
- **Light / dark theme** toggle (remembers your choice)
- **Fresh from GitHub:** latest repositories loaded live from the GitHub API (hidden if the API is unreachable)
- Short intro loader (first visit only) and a back-to-top button with a scroll-progress ring

Plain HTML, CSS and vanilla JavaScript: no build step. Responsive, keyboard accessible, and respects `prefers-reduced-motion`.

## Run locally
```bash
python -m http.server 8000
# open http://localhost:8000
```

## Edit content
Projects, skills and timeline entries are arrays at the top of `script.js` (`SKILLS`, `FEATURED`, `CREATIVE`, `MORE`, `JOURNEY`); each featured project also has its case-study text and `gallery` list. Images live in `assets/`.
