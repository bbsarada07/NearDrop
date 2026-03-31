import { CheckCircle, Clock, XCircle, ArrowRight } from 'lucide-react';
import { Delivery } from '../types';

interface DeliveryFeedProps {
  deliveries: Delivery[];
}

export const DeliveryFeed = ({ deliveries }: DeliveryFeedProps) => {
  const getStatusConfig = (status: Delivery['status']) => {
    switch (status) {
      case 'delivered':
        return {
          icon: <CheckCircle className="w-4 h-4" />,
          label: 'DELIVERED',
          color: 'bg-green-500/20 text-green-400 border-green-500/30',
          dotColor: 'bg-green-500'
        };
      case 'pending':
        return {
          icon: <Clock className="w-4 h-4" />,
          label: 'PENDING',
          color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
          dotColor: 'bg-yellow-500'
        };
      case 'failed':
        return {
          icon: <XCircle className="w-4 h-4" />,
          label: 'FAILED: CUSTOMER UNAVAILABLE',
          color: 'bg-red-500/20 text-red-400 border-red-500/30',
          dotColor: 'bg-red-500'
        };
      case 'rerouted':
        return {
          icon: <ArrowRight className="w-4 h-4" />,
          label: 'REROUTED TO HUB',
          color: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
          dotColor: 'bg-blue-500'
        };
    }
  };

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }).format(date);
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-lg h-full flex flex-col">
      <div className="p-4 border-b border-slate-700/50">
        <h2 className="text-lg font-semibold text-white">Real-Time Delivery Feed</h2>
        <p className="text-sm text-slate-400">Live system events and reroutes</p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3 max-h-[600px]">
        {deliveries.length === 0 ? (
          <div className="text-center text-slate-500 py-8">
            <Clock className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p>Waiting for delivery events...</p>
          </div>
        ) : (
          deliveries.map((delivery) => {
            const config = getStatusConfig(delivery.status);
            return (
              <div
                key={delivery.id}
                className={`p-3 rounded-lg border transition-all duration-500 animate-slideIn ${
                  delivery.status === 'rerouted' ? 'ring-2 ring-blue-500/50' : ''
                }`}
                style={{
                  backgroundColor: delivery.status === 'rerouted'
                    ? 'rgba(59, 130, 246, 0.1)'
                    : 'rgba(30, 41, 59, 0.5)'
                }}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className={`flex items-center gap-2 px-2 py-1 rounded border text-xs font-medium ${config.color}`}>
                    {config.icon}
                    <span>{config.label}</span>
                  </div>
                  <div className="text-xs text-slate-500">{formatTime(delivery.timestamp)}</div>
                </div>

                <div className="space-y-1 text-sm">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${config.dotColor}`}></div>
                    <span className="text-slate-300">{delivery.driverName}</span>
                    <span className="text-slate-600">→</span>
                    <span className="text-slate-400">{delivery.destination}</span>
                  </div>

                  {delivery.status === 'rerouted' && delivery.hubName && delivery.pickupCode && (
                    <div className="mt-2 pt-2 border-t border-slate-700/50">
                      <div className="flex items-center gap-2 text-xs">
                        <ArrowRight className="w-3 h-3 text-blue-400" />
                        <span className="text-blue-400 font-medium">{delivery.hubName}</span>
                      </div>
                      <div className="text-xs text-slate-500 mt-1">
                        Pickup Code: <span className="text-blue-400 font-mono">{delivery.pickupCode}</span>
                      </div>
                    </div>
                  )}

                  {delivery.status === 'failed' && (
                    <div className="mt-2 pt-2 border-t border-slate-700/50">
                      <div className="text-xs text-amber-400 animate-pulse">
                        Broadcasting to nearest micro-hub...
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
