# Growth Intelligence Framework

Frontend research-prototype platform for the final-year research topic:

> **A Public-Data-Driven Growth Intelligence Framework for Underperforming
> YouTube Channels in a Multi-Channel Media Organization**

Four Data Science components, each answering one question for a smaller /
underperforming channel inside a single owned multi-channel media
organization (example channels: TV Derana, Ada Derana, eTunes, Dream Star,
FM Derana, Aruna.lk and their sub-channels). All use **public data only** —
no private channel analytics — and report evidence and uncertainty rather
than guarantees. They share one login gate and one hub landing page.

All data is realistic **mock data** for demonstration — there is no backend,
no real YouTube API calls, and no real authentication.

## Components & framework pillars

The Hub arranges the four as one decision loop —
**Demand → Momentum → Prediction → Audience Transfer**:

| # | Name | Pillar | Question it answers |
|---|------|--------|---------------------|
| 2 | **DemandGap AI** | 1 · Demand | What under-served content is the audience actually asking for? (JS-divergence & Wasserstein demand-vs-supply gap) |
| 4 | **TrendPulse AI** | 2 · Momentum | Which topics are genuinely emerging right now? (topic prevalence time series, hierarchical pooling, Bayesian Online Changepoint Detection) |
| 1 | **GrowthSignal AI** | 3 · Prediction | Will acting on this opportunity beat the channel's OWN baseline? (channel-relative above-baseline target, time-aware LogReg / RF / XGBoost, ROC-AUC + calibration, SHAP) |
| 3 | **AudienceBridge AI** | 4 · Audience Transfer | Which stronger portfolio channels can supply a new audience? (heterogeneous interaction graph, diffusion-based bridge scoring) |

The `#` column is the university project's Component number; the Pillar
column is its place in the framework narrative (`frameworkStep` in
`src/registry.js`). All four are built. Any future component is wired up in
`src/registry.js` — adding one means an entry there plus its
`src/apps/<id>/` folder.

## Stack

- React 18 + Vite, React Router (`HashRouter`, so it works from a plain static file serve)
- Tailwind CSS (dark glassmorphism design system, shared across components)
- Recharts (bar / radar / scatter / pie charts)
- `d3-force` (physics layout for AudienceBridge AI's interactive network graph)
- `lucide-react` (icons)

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL (defaults to `http://localhost:5173`). You'll
land on a login screen — this is a **mock login**: any non-empty
username/password works, or use "Continue as Guest Reviewer" to skip
straight in. No real credentials are checked (see `src/auth/AuthContext.jsx`).

```bash
npm run build
npm run preview   # production build
```

## Project structure

```
src/
  auth/                  Mock authentication (AuthContext, Login page, RequireAuth gate)
  hub/Hub.jsx             Landing page listing all 4 research components
  registry.js             Central list of components (id, name, route, ready/pending)
  components/AppSidebar.jsx   Shared sidebar shell (brand + nav + hub/sign-out chrome)
                               used by every component's app shell
  index.css               Global dark glassmorphism design system (.glass, .pill,
                           .confidence-*, color tokens in tailwind.config.js) —
                           shared by every component

  apps/
    trendpulse/            Component 4 — TrendPulse AI
      TrendPulseApp.jsx        Shell: sidebar + routes for this component's pages
      data/mockData.js         Single source of truth for this component's mock data
      pages/*.jsx              Overview, EmergingTopics, MomentumExplorer,
                                ChannelAnalysis, TopicTrends
      components/              ui.jsx, widgets.jsx, FlowDiagram.jsx,
                                TrendChart.jsx (+ ChangepointMarker), TopicDetailModal.jsx

    growthsignal/          Component 1 — GrowthSignal AI
      GrowthSignalApp.jsx      Shell: sidebar + routes for this component's pages
      data/mockData.js         Single source of truth for this component's mock data
      pages/*.jsx              Overview, GrowthOpportunities, PredictionExplorer,
                                ChannelAnalysis, FeatureIntelligence
      components/              ui.jsx, widgets.jsx, FlowDiagram.jsx,
                                FeatureContributionChart.jsx, OpportunityDetailModal.jsx

    audiencebridge/        Component 3 — AudienceBridge AI
      AudienceBridgeApp.jsx    Shell: sidebar + routes for this component's pages
      data/mockData.js         Single source of truth for this component's mock data
      pages/*.jsx               Overview, AudienceNetwork, BridgeExplorer, etc.
      components/               ui.jsx, FlowDiagram.jsx, graph/ (ChannelBridgeGraph, HeteroGraph)
      hooks/useForceLayout.js
      utils/scoring.js

    demandgap/              Component 2 — DemandGap AI
      DemandGapApp.jsx
      data/mockData.js
      pages/*.jsx               Overview, DemandAnalysis, GapExplorer, ChannelAnalysis,
                                 TopicAnalysis
      components/                ui.jsx, FlowDiagram.jsx, GapDetailModal.jsx
```

Each component is self-contained under `src/apps/<id>/` with its own mock
data file, pages and small component library — they don't import from each
other, so they can evolve independently (matching how each was actually
specified as a separate research prototype). They share only the platform
chrome: `AppSidebar`, the auth gate, and the global CSS design tokens.

## Adding the next component

1. `mkdir src/apps/<id>` with `data/`, `pages/`, `components/` following the
   `demandgap` folder as a template (it's the more recently built one).
2. Build a `<Id>App.jsx` shell using `AppSidebar` (see `DemandGapApp.jsx`).
3. Add a route in `src/App.jsx`: `<Route path="/<id>/*" element={<RequireAuth><IdApp /></RequireAuth>} />`.
4. Add an entry to `COMPONENTS` in `src/registry.js` with `status: 'ready'` and the route path — it'll appear on the Hub automatically.

## Notes

- **npm registry:** `registry.npmjs.org` was unreachable from this machine's
  network while building this (blocked / TLS-intercepted), so a project-local
  `.npmrc` points npm at the `registry.npmmirror.com` mirror instead. Delete
  `.npmrc` if your network reaches the default registry directly.
- A real backend can replace any component's `data/mockData.js` field-for-field
  without touching its page components.
