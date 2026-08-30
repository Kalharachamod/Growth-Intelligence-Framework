// Central registry of the platform's research components. Each component gets
// an entry here; the Hub renders cards from this list and arranges them as
// the four pillars of the overall research framework. Add a new component by
// adding an entry — no other file needs to know the full list.
//
// `order`        — the university project's Component number (badge + sort).
// `frameworkStep`— position in the growth-intelligence framework narrative
//                  (Demand → Momentum → Prediction → Audience Transfer).

export const RESEARCH = {
  title:
    'A Public-Data-Driven Growth Intelligence Framework for Underperforming YouTube Channels in a Multi-Channel Media Organization',
  shortTitle: 'Public-Data-Driven Growth Intelligence Framework',
  premise:
    'Four data-science components that each answer one question for a smaller / underperforming channel inside a single owned multi-channel media organization — using only public data (no private channel analytics), and reporting evidence and uncertainty rather than guarantees.',
  pillars: ['Demand', 'Momentum', 'Prediction', 'Audience Transfer'],
}

export const COMPONENTS = [
  {
    id: 'growthsignal',
    order: 1,
    frameworkStep: 3,
    pillar: 'Prediction',
    name: 'GrowthSignal AI',
    tagline: 'Channel-Relative Growth Opportunity Intelligence',
    frameworkQuestion: "Will this opportunity beat the channel's OWN historical baseline?",
    contributes:
      "Turns a shortlisted opportunity into a calibrated, SHAP-explained probability of above-baseline performance — normalized so a small channel and a large channel are judged on the same footing.",
    description:
      "Predicts whether a video, topic or format is likely to perform above a smaller channel's OWN historical baseline — using normalized public engagement features, time-aware validation and SHAP-explained probabilities rather than raw view forecasts.",
    accent: 'cyan',
    path: '/growthsignal',
    status: 'ready',
  },
  {
    id: 'demandgap',
    order: 2,
    frameworkStep: 1,
    pillar: 'Demand',
    name: 'DemandGap AI',
    tagline: 'Audience Demand & Content-Gap Intelligence',
    frameworkQuestion: 'What under-served content is the audience actually asking for?',
    contributes:
      'Mines public comments for demand and measures it against what each channel actually publishes, producing the ranked content-gap shortlist the other components act on.',
    description:
      'Mines public comments for audience demand signals and compares them against each channel’s actual content supply, quantifying the mismatch with distributional divergence measures.',
    accent: 'violet',
    path: '/demandgap',
    status: 'ready',
  },
  {
    id: 'audiencebridge',
    order: 3,
    frameworkStep: 4,
    pillar: 'Audience Transfer',
    name: 'AudienceBridge AI',
    tagline: 'Diffusion-Based Cross-Channel Audience Bridge Scoring',
    frameworkQuestion: 'Which stronger portfolio channels can supply a new audience?',
    contributes:
      'Scores latent audience overlap between channels from a public interaction graph, so an underperforming channel can be grown by routing attention from its siblings — not just by making more content.',
    description:
      'Builds a heterogeneous Commenter–Video–Channel–Topic graph and ranks potential audience bridges between channels using diffusion and topic similarity.',
    accent: 'electric',
    path: '/audiencebridge',
    status: 'ready',
  },
  {
    id: 'trendpulse',
    order: 4,
    frameworkStep: 2,
    pillar: 'Momentum',
    name: 'TrendPulse AI',
    tagline: 'Emerging Topic Momentum Intelligence',
    frameworkQuestion: 'Which topics are genuinely emerging right now — and when did that start?',
    contributes:
      'Adds timing: separates a real structural change in topic momentum from normal fluctuation, so the channel acts on a trend while it is still early rather than after it is obvious.',
    description:
      'Detects genuine emerging topic momentum in sparse/smaller channels using time-based topic prevalence, hierarchical pooling across the portfolio and Bayesian Online Changepoint Detection — a structural-change test, not a growth-percentage threshold.',
    accent: 'amber',
    path: '/trendpulse',
    status: 'ready',
  },
]

export const componentById = Object.fromEntries(COMPONENTS.map((c) => [c.id, c]))

// Components in framework-narrative order (Demand → Momentum → Prediction →
// Audience Transfer) rather than by project component number.
export const FRAMEWORK_FLOW = [...COMPONENTS].sort((a, b) => a.frameworkStep - b.frameworkStep)

// The flagship / most complete experience — used by the Hub's primary
// "Enter Full Platform" call-to-action.
export const FLAGSHIP_COMPONENT_ID = 'audiencebridge'
