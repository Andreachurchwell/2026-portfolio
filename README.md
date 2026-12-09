# Andrea Churchwell · Portfolio

[View the live portfolio](https://2026-portfolio-ruby.vercel.app/)

I love using AI to build—and if sports are involved, even better.

I spent 15 years in dental care before getting my start in tech through a full-stack development program. I was later accepted into Fair Chance Futures’ Applied AI Solutions Engineering program, delivered in partnership with Columbia University. Since then, I’ve worked with a team on an AI study tool, built sports analytics dashboards, and contributed to CesiumJS.

I’m looking for my first role in tech and open to collaborations or conversations about AI, data, and sports.

## Featured projects

### The Halftime Blueprint — Setlist analysis and interactive builder

An independent project that uses Jay-Z concert setlists to explore possible halftime songs, mixes, and guests. The dashboard shows how the rankings were calculated and includes an interactive set builder.

**Technologies:** Python, pandas, React, Vite

[Live project](https://superbowl-project-2026.vercel.app/)

### October Shift — MLB contender analytics

An interactive dashboard comparing all 30 MLB teams by offense, pitching, and recent form. It includes team profiles and a preserved 2026 regular-season snapshot.

**Technologies:** Python, Streamlit, pandas, NumPy, pybaseball, Statcast, MLB Stats API

[Live dashboard](https://october-shift.streamlit.app/) · [Repository](https://github.com/Andreachurchwell/2026-mlb-prediction)

### Our Door — AI learning platform

A team-built learning platform that helps students work through questions with hints, curriculum references, and next steps. Instructors receive anonymous insight into common learning challenges.

**Technologies:** React, FastAPI, ChromaDB, OpenAI, SQLite

[Live app](https://ourdoor.sampom.me) · [Repository](https://github.com/SamPomeroy/our-door)

### Andrea’s Bracket Breakdown — March Madness simulator

I used feature engineering and logistic regression to estimate matchup probabilities, then ran 1,000 Monte Carlo simulations of the NCAA tournament to explore upsets and bracket outcomes.

**Technologies:** Python, pandas, Streamlit, Monte Carlo simulation

[Live app](https://march-madness-bracket-simulator-aagsrgemhfrs8ibkjjqcme.streamlit.app/) · [Repository](https://github.com/Andreachurchwell/march-madness-bracket-simulator)

## Open source

I worked with CesiumJS maintainers through Fair Chance Futures on two issues in the 3D mapping engine.

- **glTF texture loading.** I traced invalid sampler wrap modes and worked with maintainers on fallback behavior. [Merged PR #13562](https://github.com/CesiumGS/cesium/pull/13562)
- **Google Maps attribution.** I compared attribution across zoom levels and traced the repeated credits to overlapping provider responses. [Investigation #12944](https://github.com/CesiumGS/cesium/issues/12944)

## More projects

### NBA Fatigue Study — Sports data analysis

An analysis of four-games-in-six-days stretches across NBA schedules from 2014–15 through 2023–24. The chart compares Oklahoma City with the league average per 82 games. The study also compares back-to-backs and discusses travel as context for dense schedules. The repository is private.

**Technologies:** Python, pandas, Matplotlib

### OKC Shot Prediction

A separate analyst take-home that used provided player-tracking data to estimate shot-make probabilities. The repository is private.

[View project write-up](public/OKC-Shot-Prediction-Writeup.pdf)

### Volunteer Weather — Weather analytics dashboard

A Python desktop dashboard with forecasts, radar animations, and a hometown temperature model. I was selected to present the interface at graduation.

**Technologies:** Python, Tkinter, OpenWeather API, SQLite, Matplotlib, scikit-learn

[Repository](https://github.com/Andreachurchwell/TPS_Capstone2025)

### Catwalk Detection — Computer vision

A real-time cat detection application that processes webcam input and locks a Windows computer when a cat is detected.

**Technologies:** Python, OpenCV, YOLO

[Repository](https://github.com/Andreachurchwell/camera-face-detection)

## Portfolio features

- Responsive layouts for desktop and smaller screens
- Warm colors, botanical accents, project screenshots, and charts
- Project demos, public repository links, and résumé download
- Keyboard focus indicators and a skip-to-content link
- Page navigation respects reduced-motion preferences

## Built with

React · Vite · JavaScript · CSS · React Icons · ESLint

## Run locally

Use Node.js 24 with npm. Run these commands from the repository root, where `package.json` is located.

```bash
npm ci
npm run dev
```

Open the URL printed in the terminal, usually `http://localhost:5173/`. Press **Ctrl+C** to stop the server.

## Build and check

```bash
npm run lint
npm run build
npm run preview
```

The production build is generated in `dist/`. The preview command serves that build locally; it does not publish the site.

## Project structure

```text
public/                 Résumé, OKC write-up, NBA fatigue chart, and site assets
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
