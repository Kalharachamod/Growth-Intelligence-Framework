import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell,
} from 'recharts'
import { Boxes } from 'lucide-react'
import { PageHeader, GlassCard, SectionTitle, ResearchDisclaimer } from '../components/ui'
import FeatureContributionChart from '../components/FeatureContributionChart'
import { GLOBAL_FEATURE_IMPORTANCE, INDIVIDUAL_SHAP_EXAMPLE, channelById } from '../data/mockData'

const importanceData = GLOBAL_FEATURE_IMPORTANCE.map((f, i) => ({
  name: f.name,
  importance: f.importance,
  fill: i < 3 ? '#3feee0' : i < 6 ? '#5ad4ff' : '#a78bfa',
}))

const shapContributions = INDIVIDUAL_SHAP_EXAMPLE.rows.map((r) => ({
  feature: r.feature,
  value: r.contribution,
}))

export default function FeatureIntelligence() {
  const ch = channelById[INDIVIDUAL_SHAP_EXAMPLE.channelId]

  return (
    <div>
      <PageHeader
        eyebrow="Growth Driver Intelligence"
        title="Growth Driver Intelligence"
        subtitle="Which observable, public features influence above-baseline performance?"
      />

      <GlassCard className="p-6" hover={false}>
        <SectionTitle className="mb-1">Global Feature Importance</SectionTitle>
        <p className="mb-4 mt-1 text-[12.5px] text-slate-500">
          Mean absolute contribution across the test set (XGBoost, normalized to 100). Importance reflects association
          with the above-baseline outcome — it is not a causal effect size.
        </p>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={importanceData} layout="vertical" margin={{ left: 8, right: 24 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" horizontal={false} />
            <XAxis type="number" unit="%" tick={{ fill: '#7f8cab', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis type="category" dataKey="name" width={170} tick={{ fill: '#c7d0e3', fontSize: 12, fontWeight: 600 }} axisLine={false} tickLine={false} />
            <Tooltip
              cursor={{ fill: 'rgba(255,255,255,0.04)' }}
              contentStyle={{ background: '#0e1526', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, fontSize: 12 }}
              formatter={(v) => [`${v}%`, 'Importance']}
            />
            <Bar dataKey="importance" radius={[0, 6, 6, 0]}>
              {importanceData.map((d) => <Cell key={d.name} fill={d.fill} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </GlassCard>

      <GlassCard className="mt-6 p-6" hover={false}>
        <SectionTitle className="mb-1">Model Explainability — Individual Prediction</SectionTitle>
        <p className="mb-4 mt-1 text-[12.5px] text-slate-500">
          SHAP-style explanation for one prediction: <span className="font-semibold text-slate-200">{ch.name}</span> ·{' '}
          {INDIVIDUAL_SHAP_EXAMPLE.topic} · {INDIVIDUAL_SHAP_EXAMPLE.format}.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-[13px]">
            <thead>
              <tr className="border-b divider text-[11px] uppercase tracking-wider text-slate-500">
                <th className="py-2.5 pr-4 font-semibold">Feature</th>
                <th className="py-2.5 pr-4 font-semibold">Value</th>
                <th className="py-2.5 pr-4 font-semibold">Contribution</th>
                <th className="py-2.5 pr-4 font-semibold">Direction</th>
              </tr>
            </thead>
            <tbody>
              {INDIVIDUAL_SHAP_EXAMPLE.rows.map((r) => (
                <tr key={r.feature} className="border-b divider transition hover:bg-white/[0.03]">
                  <td className="py-3 pr-4 font-semibold text-white">{r.feature}</td>
                  <td className="py-3 pr-4 text-slate-400">{r.value}</td>
                  <td className={`py-3 pr-4 font-mono font-semibold ${r.contribution >= 0 ? 'text-cyan-300' : 'text-red-300'}`}>
                    {r.contribution >= 0 ? '+' : ''}{r.contribution.toFixed(2)}
                  </td>
                  <td className="py-3 pr-4">
                    <span className={`pill ${r.direction === 'Positive' ? 'confidence-high' : 'confidence-low'}`}>{r.direction}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6">
          <FeatureContributionChart
            contributions={shapContributions}
            title="Contribution breakdown"
            baseValue={INDIVIDUAL_SHAP_EXAMPLE.baseValue}
            output={INDIVIDUAL_SHAP_EXAMPLE.output}
          />
        </div>
      </GlassCard>

      <ResearchDisclaimer className="mt-5">
        Feature importance and SHAP contributions describe how the model uses observable signals to estimate an
        above-baseline probability. They are associations within the training data, not proof that changing a feature
        will change real performance.
      </ResearchDisclaimer>
    </div>
  )
}
