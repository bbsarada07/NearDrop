export interface Driver {
  id: string;
  name: string;
  lat: number;
  lng: number;
  status: 'active' | 'idle';
  packagesLeft: number;
  trustScore: number;
}

export interface MicroHub {
  id: string;
  name: string;
  lat: number;
  lng: number;
  capacity: number;
  packagesHolding: number;
  acceptanceRate: number;
  trustScore: number;
  isOnline: boolean;
}

export interface Delivery {
  id: string;
  driverId: string;
  driverName: string;
  status: 'delivered' | 'pending' | 'failed' | 'rerouted';
  destination: string;
  lat: number;
  lng: number;
  timestamp: Date;
  hubId?: string;
  hubName?: string;
  pickupCode?: string;
}

export interface RerouteVisualization {
  id: string;
  fromLat: number;
  fromLng: number;
  toLat: number;
  toLng: number;
  hubName: string;
  timestamp: Date;
}

export interface Metrics {
  activeDeliveries: number;
  successRate: number;
  deadMilesSaved: number[];
  carbonPrevented: number[];
  activeMicroHubs: number;
}
