// Small presentation-layer helpers derived from a bridge record. Kept out of
// mockData.js so a future real scoring API only needs to fill the same
// field names (bridgeScore, diffusion, topicSimilarity, confidence).

export function scoreTier(score) {
  if (score >= 0.8) return { label: 'STRONG POTENTIAL BRIDGE', short: 'Strong', color: '#3feee0' }
  if (score >= 0.55) return { label: 'MODERATE POTENTIAL BRIDGE', short: 'Medium', color: '#5ad4ff' }
  return { label: 'LIMITED POTENTIAL BRIDGE', short: 'Weak', color: '#7f8cab' }
}

export function connectivityLabel(diffusion) {
  if (diffusion >= 0.75) return 'Strong'
  if (diffusion >= 0.5) return 'Moderate'
  return 'Limited'
}

export function tierDescription(score) {
  if (score >= 0.8)
    return 'Strong diffusion-based audience connectivity and related content signals were detected.'
  if (score >= 0.55)
    return 'Moderate diffusion-based audience connectivity was detected, supported by partial topic alignment.'
  return 'Limited diffusion connectivity was detected — commenter pathways and topic overlap between these channels are sparse.'
}

export function generateChannelInsight(channel, ranked, channelById) {
  const nonNews = ranked.filter((b) => channelById[b.otherId].category !== 'News')
  const news = ranked.filter((b) => channelById[b.otherId].category === 'News')
  const avg = (arr) => (arr.length ? arr.reduce((s, b) => s + b.bridgeScore, 0) / arr.length : null)
  const avgNonNews = avg(nonNews)
  const avgNews = avg(news)

  if (avgNonNews === null || avgNews === null) {
    return `${channel.name} shows measurable diffusion-based connectivity across the channels analysed, supported by shared commenter pathways and topic overlap in the heterogeneous network.`
  }

  const stronger = avgNonNews >= avgNews
  const strongGroup = stronger ? 'entertainment-focused' : 'news-oriented'
  const weakGroup = stronger ? 'news-oriented' : 'entertainment-focused'

  return `${channel.name} demonstrates stronger potential audience connectivity with ${strongGroup} channels than with ${weakGroup} channels. The relationship is supported by graph diffusion pathways and topic similarity.`
}

export function explainBridge(bridge, focus, target) {
  const tier = scoreTier(bridge.bridgeScore)
  const topicWord = bridge.topicSimilarity >= 0.6 ? 'strong' : bridge.topicSimilarity >= 0.4 ? 'moderate' : 'limited'
  const connectivity = connectivityLabel(bridge.diffusion)

  return [
    {
      title: 'Shared Network Pathways',
      body: `${bridge.sharedCommenters} commenter → video → channel pathways connect ${focus.name} and ${target.name} in the heterogeneous graph.`,
    },
    {
      title: 'Topic Relationship',
      body: `The two channels show a ${topicWord} relationship across shared content topics (similarity ${bridge.topicSimilarity.toFixed(2)}).`,
    },
    {
      title: 'Diffusion Connectivity',
      body: `Personalized diffusion analysis identifies ${connectivity.toLowerCase()} network reachability from ${focus.name} toward ${target.name} (diffusion ${bridge.diffusion.toFixed(2)}).`,
    },
    {
      title: 'Evidence Reliability',
      body:
        bridge.confidence === 'High'
          ? `Sufficient commenter data is available to support higher confidence in this relationship.`
          : bridge.confidence === 'Medium'
            ? `Commenter evidence is present but more limited, giving this relationship moderate confidence.`
            : `Commenter evidence is sparse for this pair, so this relationship carries lower confidence.`,
    },
  ]
}
