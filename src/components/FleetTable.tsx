import { Truck, Store } from 'lucide-react';
import { Driver, MicroHub } from '../types';

interface FleetTableProps {
  drivers: Driver[];
  hubs: MicroHub[];
}

export const FleetTable = ({ drivers, hubs }: FleetTableProps) => {
  const getTrustScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-400 bg-green-500/20';
    if (score >= 70) return 'text-yellow-400 bg-yellow-500/20';
    return 'text-red-400 bg-red-500/20';
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-lg overflow-hidden">
        <div className="p-4 border-b border-slate-700/50 flex items-center gap-2">
          <Truck className="w-5 h-5 text-blue-400" />
          <h2 className="text-lg font-semibold text-white">Active Drivers</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-900/50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Driver
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Packages
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Trust Score
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
              {drivers.map((driver) => (
                <tr key={driver.id} className="hover:bg-slate-700/30 transition-colors">
                  <td className="px-4 py-3">
                    <div>
                      <div className="text-sm font-medium text-white">{driver.name}</div>
                      <div className="text-xs text-slate-500">{driver.id}</div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        driver.status === 'active'
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-slate-500/20 text-slate-400'
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                        driver.status === 'active' ? 'bg-green-400' : 'bg-slate-400'
                      }`}></span>
                      {driver.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-slate-300">{driver.packagesLeft}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-1 rounded text-xs font-bold ${getTrustScoreColor(driver.trustScore)}`}>
                        {driver.trustScore}
                      </span>
                      <div className="flex-1 bg-slate-700 rounded-full h-1.5 max-w-[60px]">
                        <div
                          className={`h-1.5 rounded-full transition-all ${
                            driver.trustScore >= 90 ? 'bg-green-400' :
                            driver.trustScore >= 70 ? 'bg-yellow-400' : 'bg-red-400'
                          }`}
                          style={{ width: `${driver.trustScore}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-lg overflow-hidden">
        <div className="p-4 border-b border-slate-700/50 flex items-center gap-2">
          <Store className="w-5 h-5 text-orange-400" />
          <h2 className="text-lg font-semibold text-white">Micro-Hub Network</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-900/50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Store Name
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Capacity
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Accept Rate
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Trust Score
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
              {hubs.map((hub) => (
                <tr key={hub.id} className="hover:bg-slate-700/30 transition-colors">
                  <td className="px-4 py-3">
                    <div>
                      <div className="text-sm font-medium text-white">{hub.name}</div>
                      <div className="text-xs text-slate-500">{hub.id}</div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-sm">
                      <span className="text-white font-medium">{hub.packagesHolding}</span>
                      <span className="text-slate-500">/{hub.capacity}</span>
                    </div>
                    <div className="mt-1 bg-slate-700 rounded-full h-1.5">
                      <div
                        className={`h-1.5 rounded-full transition-all ${
                          (hub.packagesHolding / hub.capacity) > 0.8 ? 'bg-red-400' :
                          (hub.packagesHolding / hub.capacity) > 0.6 ? 'bg-yellow-400' : 'bg-green-400'
                        }`}
                        style={{ width: `${(hub.packagesHolding / hub.capacity) * 100}%` }}
                      ></div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-slate-300">{hub.acceptanceRate}%</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-1 rounded text-xs font-bold ${getTrustScoreColor(hub.trustScore)}`}>
                        {hub.trustScore}
                      </span>
                      <div className="flex-1 bg-slate-700 rounded-full h-1.5 max-w-[60px]">
                        <div
                          className={`h-1.5 rounded-full transition-all ${
                            hub.trustScore >= 90 ? 'bg-green-400' :
                            hub.trustScore >= 70 ? 'bg-yellow-400' : 'bg-red-400'
                          }`}
                          style={{ width: `${hub.trustScore}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
