import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { LayoutDashboard, TrendingUp, Compass, Tv, Boxes } from 'lucide-react'
import AppSidebar from '../../components/AppSidebar'
import Overview from './pages/Overview'
import GrowthOpportunities from './pages/GrowthOpportunities'
import PredictionExplorer from './pages/PredictionExplorer'
import ChannelAnalysis from './pages/ChannelAnalysis'
import FeatureIntelligence from './pages/FeatureIntelligence'

const NAV_ITEMS = [
  { to: '', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: 'growth-opportunities', label: 'Growth Opportunities', icon: TrendingUp },
  { to: 'prediction-explorer', label: 'Prediction Explorer', icon: Compass },
  { to: 'channel-analysis', label: 'Channel Analysis', icon: Tv },
  { to: 'feature-intelligence', label: 'Feature Intelligence', icon: Boxes },
]

export default function GrowthSignalApp() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className="app-bg flex min-h-screen w-full text-slate-200">
      <AppSidebar
        basePath="/growthsignal"
        brandIcon={TrendingUp}
        brandName={
          <>
            GrowthSignal <span className="text-gradient">AI</span>
          </>
        }
        brandTag="Channel Growth Intelligence"
        frameworkLabel="Pillar 3 · Prediction"
        accent="cyan"
        navItems={NAV_ITEMS}
        collapsed={collapsed}
        onToggle={() => setCollapsed((c) => !c)}
      />
      <main className="min-w-0 flex-1">
        <div className="mx-auto max-w-[1400px] px-6 py-8 sm:px-10">
          <Routes>
            <Route index element={<Overview />} />
            <Route path="growth-opportunities" element={<GrowthOpportunities />} />
            <Route path="prediction-explorer" element={<PredictionExplorer />} />
            <Route path="channel-analysis" element={<ChannelAnalysis />} />
            <Route path="feature-intelligence" element={<FeatureIntelligence />} />
          </Routes>
        </div>
      </main>
    </div>
  )
}
