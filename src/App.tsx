import { Activity } from 'lucide-react';
import { MetricsHeader } from './components/MetricsHeader';
import { LiveFleetMap } from './components/LiveFleetMap';
import { DeliveryFeed } from './components/DeliveryFeed';
import { FleetTable } from './components/FleetTable';
import { useMockFleetData } from './hooks/useMockFleetData';

function App() {
  const { drivers, hubs, deliveries, reroutes, metrics } = useMockFleetData();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="bg-slate-900/80 backdrop-blur-sm border-b border-slate-700/50 sticky top-0 z-50">
        <div className="max-w-[1920px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-2 rounded-lg">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">NearDrop</h1>
                <p className="text-sm text-slate-400">Operator Dashboard</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-slate-300">System Online</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1920px] mx-auto px-6 py-6">
        <MetricsHeader metrics={metrics} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2">
            <LiveFleetMap drivers={drivers} hubs={hubs} reroutes={reroutes} />
          </div>
          <div>
            <DeliveryFeed deliveries={deliveries} />
          </div>
        </div>

        <FleetTable drivers={drivers} hubs={hubs} />
      </div>
    </div>
  );
}

export default App;
