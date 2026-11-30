# Vijayavani K · Model Card

Personal portfolio of **Vijayavani K** (B.Tech, AI & Data Science), presented as an ML *model card*.

**Live:** https://vijayavani27-ai.github.io/my_portfolio/

| Section | What it is |
|---|---|
| Hero | ~2,500 particles "train" into the name over 60 epochs (loss shown live). Move the cursor to disturb them, click to scatter, ↻ to re-train. |
| §01 Intended use | What the model (me) is good at, plus known limitations. |
| §02 Experiment log | Every project as a run, with real metrics, stack and links. Filterable; hover for a generated preview plot. |
| §03 Feature importance | Skills ranked by how many logged projects actually use them (computed, not self-rated). Hover to highlight the runs. |
| §04 Training history | Milestones drawn as a decreasing validation-loss curve. |
| §05 Inference | A small console that answers questions about me. |

Plain HTML, CSS and vanilla JavaScript. No build step, no dependencies. Light/dark theme, keyboard accessible, respects `prefers-reduced-motion`.

## Run locally

```bash
python -m http.server 8000
# open http://localhost:8000
```

## Edit content

All projects, milestones and Q&A answers live at the top of `script.js` (`RUNS`, `MILESTONES`) and in the `INTENTS` list.
