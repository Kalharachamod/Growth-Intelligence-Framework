import { PageHeader } from '../components/ui'
import HeteroGraph from '../components/graph/HeteroGraph'

export default function AudienceNetwork() {
  return (
    <div>
      <PageHeader
        eyebrow="Heterogeneous Graph"
        title="Heterogeneous Audience Network"
        subtitle="Explore relationships between commenters, videos, channels and topics. The same commenter can link two channels indirectly — Commenter → Video A → Channel X, then Commenter → Video B → Channel Y — which is exactly how an audience bridge forms."
      />
      <HeteroGraph />
    </div>
  )
}
