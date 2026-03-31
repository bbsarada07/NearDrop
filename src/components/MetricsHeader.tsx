import { TrendingUp, Package, CheckCircle, Store } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { Metrics } from '../types';

interface MetricsHeaderProps {
  metrics: Metrics;
}

export const MetricsHeader = ({ metrics }: MetricsHeaderProps) => {
  const deadMilesData = metrics.deadMilesSaved.map((value, index) => ({ value, index }));
  const carbonData = metrics.carbonPrevented.map((value, index) => ({ value, index }));

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
      <MetricCard
        icon={<Package className="w-5 h-5" />}
        label="Active Deliveries"
        value={metrics.activeDeliveries.toString()}
        iconColor="text-blue-400"
        bgColor="bg-blue-500/10"
      />

      <MetricCard
        icon={<CheckCircle className="w-5 h-5" />}
        label="First-Attempt Success"
        value={`${metrics.successRate.toFixed(1)}%`}
        iconColor="text-green-400"
        bgColor="bg-green-500/10"
      />

      <MetricCard
        icon={<TrendingUp className="w-5 h-5" />}
        label="DeadMiles Saved"
        value={`${metrics.deadMilesSaved[metrics.deadMilesSaved.length - 1].toFixed(1)} km`}
        iconColor="text-purple-400"
        bgColor="bg-purple-500/10"
        chart={
          <ResponsiveContainer width="100%" height={40}>
            <LineChart data={deadMilesData}>
              <Line type="monotone" dataKey="value" stroke="#a78bfa" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        }
      />

      <MetricCard
        icon={<TrendingUp className="w-5 h-5" />}
        label="Carbon Prevented"
        value={`${metrics.carbonPrevented[metrics.carbonPrevented.length - 1].toFixed(1)} kg CO₂`}
        iconColor="text-emerald-400"
        bgColor="bg-emerald-500/10"
        chart={
          <ResponsiveContainer width="100%" height={40}>
            <LineChart data={carbonData}>
              <Line type="monotone" dataKey="value" stroke="#34d399" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        }
      />

      <MetricCard
        icon={<Store className="w-5 h-5" />}
        label="Active Micro-Hubs"
        value={metrics.activeMicroHubs.toString()}
        iconColor="text-orange-400"
        bgColor="bg-orange-500/10"
      />
    </div>
  );
};

interface MetricCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  iconColor: string;
  bgColor: string;
  chart?: React.ReactNode;
}

const MetricCard = ({ icon, label, value, iconColor, bgColor, chart }: MetricCardProps) => {
  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-lg p-4 hover:border-slate-600/50 transition-all">
      <div className="flex items-center justify-between mb-2">
        <div className={`${bgColor} ${iconColor} p-2 rounded-lg`}>
          {icon}
        </div>
      </div>
      <div className="text-2xl font-bold text-white mb-1">{value}</div>
      <div className="text-sm text-slate-400">{label}</div>
      {chart && <div className="mt-3">{chart}</div>}
    </div>
  );
};
