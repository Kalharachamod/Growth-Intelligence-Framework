import { Routes, Route } from 'react-router-dom'
import { AuthProvider, RequireAuth } from './auth/AuthContext'
import Login from './auth/Login'
import Hub from './hub/Hub'
import AudienceBridgeApp from './apps/audiencebridge/AudienceBridgeApp'
import DemandGapApp from './apps/demandgap/DemandGapApp'
import GrowthSignalApp from './apps/growthsignal/GrowthSignalApp'
import TrendPulseApp from './apps/trendpulse/TrendPulseApp'

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={
            <RequireAuth>
              <Hub />
            </RequireAuth>
          }
        />
        <Route
          path="/audiencebridge/*"
          element={
            <RequireAuth>
              <AudienceBridgeApp />
            </RequireAuth>
          }
        />
        <Route
          path="/demandgap/*"
          element={
            <RequireAuth>
              <DemandGapApp />
            </RequireAuth>
          }
        />
        <Route
          path="/growthsignal/*"
          element={
            <RequireAuth>
              <GrowthSignalApp />
            </RequireAuth>
          }
        />
        <Route
          path="/trendpulse/*"
          element={
            <RequireAuth>
              <TrendPulseApp />
            </RequireAuth>
          }
        />
      </Routes>
    </AuthProvider>
  )
}
