import { useState, useEffect, useCallback } from 'react';
import { Driver, MicroHub, Delivery, RerouteVisualization, Metrics } from '../types';

const HYDERABAD_CENTER = { lat: 17.3850, lng: 78.4867 };

const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

const generateInitialDrivers = (): Driver[] => [
  {
    id: 'D1',
    name: 'Ramesh Kumar',
    lat: 17.3950,
    lng: 78.4967,
    status: 'active',
    packagesLeft: 8,
    trustScore: 94
  },
  {
    id: 'D2',
    name: 'Ali Ahmed',
    lat: 17.3750,
    lng: 78.4767,
    status: 'active',
    packagesLeft: 5,
    trustScore: 87
  },
  {
    id: 'D3',
    name: 'Suresh Reddy',
    lat: 17.4050,
    lng: 78.5067,
    status: 'active',
    packagesLeft: 12,
    trustScore: 92
  },
  {
    id: 'D4',
    name: 'Mohammed Shareef',
    lat: 17.3650,
    lng: 78.4567,
    status: 'active',
    packagesLeft: 6,
    trustScore: 89
  },
  {
    id: 'D5',
    name: 'Venkat Rao',
    lat: 17.4150,
    lng: 78.4667,
    status: 'active',
    packagesLeft: 9,
    trustScore: 96
  }
];

const generateInitialHubs = (): MicroHub[] => [
  {
    id: 'H1',
    name: 'Sri Balaji Traders',
    lat: 17.3900,
    lng: 78.4900,
    capacity: 50,
    packagesHolding: 12,
    acceptanceRate: 96,
    trustScore: 98,
    isOnline: true
  },
  {
    id: 'H2',
    name: 'Metro Pharmacy',
    lat: 17.3800,
    lng: 78.4800,
    capacity: 30,
    packagesHolding: 8,
    acceptanceRate: 92,
    trustScore: 94,
    isOnline: true
  },
  {
    id: 'H3',
    name: 'Gupta General Store',
    lat: 17.4000,
    lng: 78.5000,
    capacity: 40,
    packagesHolding: 15,
    acceptanceRate: 88,
    trustScore: 91,
    isOnline: true
  },
  {
    id: 'H4',
    name: 'Amma Kirana',
    lat: 17.3700,
    lng: 78.4600,
    capacity: 25,
    packagesHolding: 5,
    acceptanceRate: 94,
    trustScore: 93,
    isOnline: true
  },
  {
    id: 'H5',
    name: 'Sai Medical & General',
    lat: 17.4100,
    lng: 78.4700,
    capacity: 35,
    packagesHolding: 10,
    acceptanceRate: 90,
    trustScore: 95,
    isOnline: true
  }
];

const destinations = [
  'Jubilee Hills', 'Banjara Hills', 'Gachibowli', 'HITEC City', 'Kondapur',
  'Madhapur', 'Kukatpally', 'Miyapur', 'Ameerpet', 'Begumpet'
];

export const useMockFleetData = () => {
  const [drivers, setDrivers] = useState<Driver[]>(generateInitialDrivers());
  const [hubs, setHubs] = useState<MicroHub[]>(generateInitialHubs());
  const [deliveries, setDeliveries] = useState<Delivery[]>([]);
  const [reroutes, setReroutes] = useState<RerouteVisualization[]>([]);
  const [metrics, setMetrics] = useState<Metrics>({
    activeDeliveries: 42,
    successRate: 87.5,
    deadMilesSaved: [12, 15, 18, 22, 25, 28, 32, 35, 38, 42],
    carbonPrevented: [3.2, 4.1, 4.8, 5.5, 6.2, 6.9, 7.5, 8.2, 8.9, 9.5],
    activeMicroHubs: 5
  });

  const findNearestHub = useCallback((lat: number, lng: number): MicroHub => {
    let nearest = hubs[0];
    let minDist = Infinity;

    hubs.forEach(hub => {
      const dist = Math.sqrt(Math.pow(hub.lat - lat, 2) + Math.pow(hub.lng - lng, 2));
      if (dist < minDist) {
        minDist = dist;
        nearest = hub;
      }
    });

    return nearest;
  }, [hubs]);

  const simulateDriverMovement = useCallback(() => {
    setDrivers(prev => prev.map(driver => ({
      ...driver,
      lat: driver.lat + randomInRange(-0.002, 0.002),
      lng: driver.lng + randomInRange(-0.002, 0.002)
    })));
  }, []);

  const simulateDeliveryEvent = useCallback(() => {
    const eventType = Math.random();
    const driver = drivers[Math.floor(Math.random() * drivers.length)];
    const destination = destinations[Math.floor(Math.random() * destinations.length)];
    const destLat = HYDERABAD_CENTER.lat + randomInRange(-0.05, 0.05);
    const destLng = HYDERABAD_CENTER.lng + randomInRange(-0.05, 0.05);

    const newDelivery: Delivery = {
      id: `DEL${Date.now()}`,
      driverId: driver.id,
      driverName: driver.name,
      status: eventType < 0.6 ? 'delivered' : eventType < 0.8 ? 'pending' : 'failed',
      destination,
      lat: destLat,
      lng: destLng,
      timestamp: new Date()
    };

    setDeliveries(prev => [newDelivery, ...prev].slice(0, 20));

    if (newDelivery.status === 'failed') {
      setTimeout(() => {
        const nearestHub = findNearestHub(driver.lat, driver.lng);
        const pickupCode = `PKP${Math.floor(Math.random() * 9000) + 1000}`;

        setDeliveries(prev => prev.map(d =>
          d.id === newDelivery.id
            ? { ...d, status: 'rerouted', hubId: nearestHub.id, hubName: nearestHub.name, pickupCode }
            : d
        ));

        const reroute: RerouteVisualization = {
          id: `RR${Date.now()}`,
          fromLat: driver.lat,
          fromLng: driver.lng,
          toLat: nearestHub.lat,
          toLng: nearestHub.lng,
          hubName: nearestHub.name,
          timestamp: new Date()
        };

        setReroutes(prev => [reroute, ...prev].slice(0, 5));

        setHubs(prev => prev.map(h =>
          h.id === nearestHub.id
            ? { ...h, packagesHolding: h.packagesHolding + 1 }
            : h
        ));

        setMetrics(prev => ({
          ...prev,
          deadMilesSaved: [...prev.deadMilesSaved.slice(1), prev.deadMilesSaved[prev.deadMilesSaved.length - 1] + randomInRange(2, 5)],
          carbonPrevented: [...prev.carbonPrevented.slice(1), prev.carbonPrevented[prev.carbonPrevented.length - 1] + randomInRange(0.5, 1.2)]
        }));

        setTimeout(() => {
          setReroutes(prev => prev.filter(r => r.id !== reroute.id));
        }, 8000);
      }, 2000);
    }

    setMetrics(prev => ({
      ...prev,
      successRate: ((prev.successRate * 100 + (newDelivery.status === 'delivered' ? 100 : 0)) / 101)
    }));
  }, [drivers, findNearestHub]);

  useEffect(() => {
    const driverMovementInterval = setInterval(simulateDriverMovement, 3000);
    return () => clearInterval(driverMovementInterval);
  }, [simulateDriverMovement]);

  useEffect(() => {
    const deliveryEventInterval = setInterval(simulateDeliveryEvent, 10000);
    simulateDeliveryEvent();
    return () => clearInterval(deliveryEventInterval);
  }, [simulateDeliveryEvent]);

  return { drivers, hubs, deliveries, reroutes, metrics };
};
