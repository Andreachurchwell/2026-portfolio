# Andrea Churchwell · Portfolio

I love using AI to build—and if sports are involved, even better.

I spent 15 years in dental care before getting my start in tech through a full-stack development program. I was later accepted into Fair Chance Futures’ Applied AI Solutions Engineering program, delivered in partnership with Columbia University. Since then, I’ve worked with a team on an AI study tool, built sports analytics dashboards, and contributed to CesiumJS.

I’m looking for my first role in tech and open to collaborations or conversations about AI, data, and sports.

## Selected work

### The Halftime Blueprint — Setlist analysis and interactive builder

An independent project that uses Jay-Z concert setlists to explore possible halftime songs, mixes, and guests. The dashboard shows how the rankings were calculated and includes an interactive set builder.

**Technologies:** Python, pandas, React, Vite

[Live project](https://superbowl-project-2026.vercel.app/)

### Our Door — AI learning platform

A team-built learning platform that helps students work through questions with hints, curriculum references, and next steps. Instructors receive anonymous insight into common learning challenges.

**Technologies:** React, FastAPI, ChromaDB, OpenAI, SQLite

[Live app](https://ourdoor.sampom.me) · [Repository](https://github.com/SamPomeroy/our-door)

### October Shift — MLB contender analytics

An interactive dashboard comparing all 30 MLB teams through offensive momentum, projected rotations, bullpen performance, recent form, and quality-adjusted results. A 15-step data pipeline supports team profiles, ranking history, and a preserved 2026 regular-season baseline.

The project evolved from single-game prediction experiments into a more focused comparison of postseason team profiles. Its score is a relative contender rating, not a championship probability.

**Technologies:** Python, Streamlit, pandas, NumPy, pybaseball, Statcast, MLB Stats API

[Live dashboard](https://october-shift.streamlit.app/) · [Repository](https://github.com/Andreachurchwell/2026-mlb-prediction)

### Andrea’s Bracket Breakdown — March Madness simulator

An interactive NCAA tournament simulator using feature engineering and Monte Carlo methods to explore bracket outcomes, matchup probabilities, and potential upsets.

**Technologies:** Python, pandas, Streamlit, Monte Carlo simulation

[Live app](https://march-madness-bracket-simulator-aagsrgemhfrs8ibkjjqcme.streamlit.app/) · [Repository](https://github.com/Andreachurchwell/march-madness-bracket-simulator)

### CesiumJS — Open-source contributions

Two contributions through FCF to CesiumJS, an open-source engine for 3D geospatial applications:

- **Merged fix: invalid glTF sampler wrap modes.** Traced texture-loading behavior and worked with maintainers to clarify the expected fallback. [PR #13562](https://github.com/CesiumGS/cesium/pull/13562) resolved [issue #12781](https://github.com/CesiumGS/cesium/issues/12781).
- **Investigation: repeated map attribution.** Added runtime logging and compared Google Maps attribution across zoom levels. Helped establish that overlapping provider responses, rather than duplicate credit IDs, explained the repeated content. This was an investigation with maintainers, without a merged code change. [Issue #12944](https://github.com/CesiumGS/cesium/issues/12944).

### Volunteer Weather — Weather analytics dashboard

A Python desktop dashboard with forecasts, radar animations, map overlays, and data visualizations. Includes a hometown temperature prediction model and a team feature comparing weather patterns across hometowns. Selected to present the GUI at graduation.

**Technologies:** Python, Tkinter, OpenWeather API, SQLite, Matplotlib, scikit-learn

[Repository](https://github.com/Andreachurchwell/TPS_Capstone2025)

### NBA Fatigue Study — Sports data analysis

An analysis of four-games-in-six-days stretches across NBA schedules from 2014–15 through 2023–24. The chart compares Oklahoma City with the league average per 82 games. The study also compares back-to-backs and discusses travel as context for dense schedules. The repository is private.

**Technologies:** Python, pandas, Matplotlib

### OKC Shot Prediction

A separate analyst take-home that used provided player-tracking data to estimate shot-make probabilities. The repository is private.

[View project write-up](public/OKC-Shot-Prediction-Writeup.pdf)

### Catwalk Detection — Computer vision

A real-time cat detection application that processes webcam input and locks a Windows computer when a cat is detected.

**Technologies:** Python, OpenCV, YOLO

[Repository](https://github.com/Andreachurchwell/camera-face-detection)

## Portfolio features

- Responsive layouts for desktop and smaller screens
- Warm colors, botanical accents, and real project screenshots
- Project demos, public repository links, and résumé download
- Keyboard focus indicators and a skip-to-content link
- Reduced-motion support
- Compressed WebP artwork

## Built with

React · Vite · JavaScript · CSS · React Icons · ESLint

## Run locally

Install Node.js and npm, then run these commands from the project folder:

```bash
npm install
npm run dev
```

Open the local URL printed in the terminal. Keep the terminal running while using the site, and press **Ctrl+C** to stop the server.

## Build and check

```bash
npm run lint
npm run build
npm run preview
```

The production build is generated in `dist/`. The preview command serves that build locally; it does not publish the site.

## Project structure

```text
public/                 Résumé and public assets
src/
  assets/               Images and botanical artwork
  components/           Navigation, hero, projects, and contact
  styles/               Shared styles and design variables
  App.jsx               Page composition
  main.jsx              React entry point
index.html              Page metadata and application entry
```

## Connect

**Andrea Churchwell**

[GitHub](https://github.com/Andreachurchwell) · [LinkedIn](https://www.linkedin.com/in/andrea-churchwell-669443321/)
