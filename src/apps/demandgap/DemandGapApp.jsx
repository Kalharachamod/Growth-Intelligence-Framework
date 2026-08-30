import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { LayoutDashboard, MessagesSquare, ScatterChart, Tv, Layers3 } from 'lucide-react'
import AppSidebar from '../../components/AppSidebar'
import Overview from './pages/Overview'
import DemandAnalysis from './pages/DemandAnalysis'
import GapExplorer from './pages/GapExplorer'
import ChannelAnalysis from './pages/ChannelAnalysis'
import TopicAnalysis from './pages/TopicAnalysis'

const NAV_ITEMS = [
  { to: '', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: 'demand-analysis', label: 'Demand Analysis', icon: MessagesSquare },
  { to: 'gap-explorer', label: 'Gap Explorer', icon: ScatterChart },
  { to: 'channel-analysis', label: 'Channel Analysis', icon: Tv },
  { to: 'topic-analysis', label: 'Topic Analysis', icon: Layers3 },
]

export default function DemandGapApp() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className="app-bg flex min-h-screen w-full text-slate-200">
      <AppSidebar
        basePath="/demandgap"
        brandIcon={ScatterChart}
        brandName={
          <>
            DemandGap <span className="text-gradient">AI</span>
          </>
        }
        brandTag="Audience Demand Intelligence"
        frameworkLabel="Pillar 1 · Demand"
        accent="violet"
        navItems={NAV_ITEMS}
        collapsed={collapsed}
        onToggle={() => setCollapsed((c) => !c)}
      />
      <main className="min-w-0 flex-1">
        <div className="mx-auto max-w-[1400px] px-6 py-8 sm:px-10">
          <Routes>
            <Route index element={<Overview />} />
            <Route path="demand-analysis" element={<DemandAnalysis />} />
            <Route path="gap-explorer" element={<GapExplorer />} />
            <Route path="channel-analysis" element={<ChannelAnalysis />} />
            <Route path="topic-analysis" element={<TopicAnalysis />} />
          </Routes>
        </div>
      </main>
    </div>
  )
}
