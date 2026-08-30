import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { LayoutDashboard, Flame, Radar, Tv, LineChart } from 'lucide-react'
import AppSidebar from '../../components/AppSidebar'
import Overview from './pages/Overview'
import EmergingTopics from './pages/EmergingTopics'
import MomentumExplorer from './pages/MomentumExplorer'
import ChannelAnalysis from './pages/ChannelAnalysis'
import TopicTrends from './pages/TopicTrends'

const NAV_ITEMS = [
  { to: '', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: 'emerging-topics', label: 'Emerging Topics', icon: Flame },
  { to: 'momentum-explorer', label: 'Momentum Explorer', icon: Radar },
  { to: 'channel-analysis', label: 'Channel Analysis', icon: Tv },
  { to: 'topic-trends', label: 'Topic Trends', icon: LineChart },
]

export default function TrendPulseApp() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className="app-bg flex min-h-screen w-full text-slate-200">
      <AppSidebar
        basePath="/trendpulse"
        brandIcon={Flame}
        brandName={
          <>
            TrendPulse <span className="text-gradient">AI</span>
          </>
        }
        brandTag="Topic Momentum Intelligence"
        frameworkLabel="Pillar 2 · Momentum"
        accent="amber"
        navItems={NAV_ITEMS}
        collapsed={collapsed}
        onToggle={() => setCollapsed((c) => !c)}
      />
      <main className="min-w-0 flex-1">
        <div className="mx-auto max-w-[1400px] px-6 py-8 sm:px-10">
          <Routes>
            <Route index element={<Overview />} />
            <Route path="emerging-topics" element={<EmergingTopics />} />
            <Route path="momentum-explorer" element={<MomentumExplorer />} />
            <Route path="channel-analysis" element={<ChannelAnalysis />} />
            <Route path="topic-trends" element={<TopicTrends />} />
          </Routes>
        </div>
      </main>
    </div>
  )
}
