import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import { Icon } from 'leaflet';
import { Driver, MicroHub, RerouteVisualization } from '../types';
import 'leaflet/dist/leaflet.css';

interface LiveFleetMapProps {
  drivers: Driver[];
  hubs: MicroHub[];
  reroutes: RerouteVisualization[];
}

const driverIcon = new Icon({
  iconUrl: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSIjMzc3MmZmIiBzdHJva2U9IiNmZmZmZmYiIHN0cm9rZS13aWR0aD0iMSI+PGNpcmNsZSBjeD0iMTIiIGN5PSIxMiIgcj0iOCIvPjxwYXRoIGQ9Ik0xMiA4djgiIHN0cm9rZT0iI2ZmZmZmZiIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48L3N2Zz4=',
  iconSize: [32, 32],
  iconAnchor: [16, 16],
  popupAnchor: [0, -16]
});

const hubIcon = new Icon({
  iconUrl: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSIjZjk3MzE2IiBzdHJva2U9IiNmZmZmZmYiIHN0cm9rZS13aWR0aD0iMSI+PHJlY3QgeD0iNCIgeT0iNCIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2IiByeD0iMiIvPjxyZWN0IHg9IjkiIHk9IjkiIHdpZHRoPSI2IiBoZWlnaHQ9IjYiIGZpbGw9IiNmZmZmZmYiLz48L3N2Zz4=',
  iconSize: [32, 32],
  iconAnchor: [16, 16],
  popupAnchor: [0, -16]
});

export const LiveFleetMap = ({ drivers, hubs, reroutes }: LiveFleetMapProps) => {
  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-lg overflow-hidden">
      <div className="p-4 border-b border-slate-700/50">
        <h2 className="text-lg font-semibold text-white">Live Fleet Map</h2>
        <p className="text-sm text-slate-400">Real-time driver positions and reroute visualizations</p>
      </div>

      <MapContainer
        center={[17.3850, 78.4867]}
        zoom={13}
        style={{ height: '500px', width: '100%' }}
        className="z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {drivers.map((driver) => (
          <Marker
            key={driver.id}
            position={[driver.lat, driver.lng]}
            icon={driverIcon}
          >
            <Popup>
              <div className="text-sm">
                <div className="font-semibold text-blue-600">{driver.name}</div>
                <div className="text-xs text-gray-600">ID: {driver.id}</div>
                <div className="text-xs mt-1">
                  <span className="font-medium">Packages:</span> {driver.packagesLeft}
                </div>
                <div className="text-xs">
                  <span className="font-medium">Trust Score:</span> {driver.trustScore}/100
                </div>
                <div className="text-xs">
                  <span className="font-medium">Status:</span>{' '}
                  <span className={driver.status === 'active' ? 'text-green-600' : 'text-gray-500'}>
                    {driver.status.toUpperCase()}
                  </span>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}

        {hubs.map((hub) => (
          <Marker
            key={hub.id}
            position={[hub.lat, hub.lng]}
            icon={hubIcon}
          >
            <Popup>
              <div className="text-sm">
                <div className="font-semibold text-orange-600">{hub.name}</div>
                <div className="text-xs text-gray-600">Micro-Hub {hub.id}</div>
                <div className="text-xs mt-1">
                  <span className="font-medium">Holding:</span> {hub.packagesHolding}/{hub.capacity}
                </div>
                <div className="text-xs">
                  <span className="font-medium">Acceptance Rate:</span> {hub.acceptanceRate}%
                </div>
                <div className="text-xs">
                  <span className="font-medium">Trust Score:</span> {hub.trustScore}/100
                </div>
                <div className="text-xs">
                  <span className="font-medium">Status:</span>{' '}
                  <span className={hub.isOnline ? 'text-green-600' : 'text-red-600'}>
                    {hub.isOnline ? 'ONLINE' : 'OFFLINE'}
                  </span>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}

        {reroutes.map((reroute) => (
          <Polyline
            key={reroute.id}
            positions={[
              [reroute.fromLat, reroute.fromLng],
              [reroute.toLat, reroute.toLng]
            ]}
            pathOptions={{
              color: '#f59e0b',
              weight: 3,
              opacity: 0.8,
              dashArray: '10, 10'
            }}
          >
            <Popup>
              <div className="text-sm">
                <div className="font-semibold text-amber-600">Active Reroute</div>
                <div className="text-xs mt-1">
                  <span className="font-medium">To Hub:</span> {reroute.hubName}
                </div>
                <div className="text-xs text-gray-500">
                  DeadMile Engine in action
                </div>
              </div>
            </Popup>
          </Polyline>
        ))}
      </MapContainer>

      <div className="p-3 bg-slate-900/50 border-t border-slate-700/50 flex items-center gap-6 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-500"></div>
          <span className="text-slate-300">Drivers ({drivers.length})</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-sm bg-orange-500"></div>
          <span className="text-slate-300">Micro-Hubs ({hubs.length})</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-0.5 border-t-2 border-dashed border-amber-500"></div>
          <span className="text-slate-300">Active Reroutes ({reroutes.length})</span>
        </div>
      </div>
    </div>
  );
};
