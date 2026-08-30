import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { LayoutDashboard, Share2, Waypoints, Tv, Layers } from 'lucide-react'
import AppSidebar from '../../components/AppSidebar'
import Overview from './pages/Overview'
import AudienceNetwork from './pages/AudienceNetwork'
import BridgeExplorer from './pages/BridgeExplorer'
import ChannelAnalysis from './pages/ChannelAnalysis'
import TopicRelationships from './pages/TopicRelationships'

const NAV_ITEMS = [
  { to: '', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: 'network', label: 'Audience Network', icon: Share2 },
  { to: 'bridge-explorer', label: 'Bridge Explorer', icon: Waypoints },
  { to: 'channel-analysis', label: 'Channel Analysis', icon: Tv },
  { to: 'topics', label: 'Topic Relationships', icon: Layers },
]

export default function AudienceBridgeApp() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className="app-bg flex min-h-screen w-full text-slate-200">
      <AppSidebar
        basePath="/audiencebridge"
        brandIcon={Share2}
        brandName={
          <>
            AudienceBridge <span className="text-gradient">AI</span>
          </>
        }
        brandTag="Cross-Channel Bridge Scoring"
        frameworkLabel="Pillar 4 · Audience Transfer"
        accent="electric"
        navItems={NAV_ITEMS}
        collapsed={collapsed}
        onToggle={() => setCollapsed((c) => !c)}
      />
      <main className="min-w-0 flex-1">
        <div className="mx-auto max-w-[1400px] px-6 py-8 sm:px-10">
          <Routes>
            <Route index element={<Overview />} />
            <Route path="network" element={<AudienceNetwork />} />
            <Route path="bridge-explorer" element={<BridgeExplorer />} />
            <Route path="channel-analysis" element={<ChannelAnalysis />} />
            <Route path="topics" element={<TopicRelationships />} />
          </Routes>
        </div>
      </main>
    </div>
  )
}
