# NearDrop — Smart Proximity-Based Drop Management Platform

> Built for the **DP World Hackathon** at BITS Pilani Hyderabad Campus, 2026

A web-based logistics intelligence platform that uses real-time map visualisation and proximity detection to optimise last-mile delivery drop points, reduce delivery failures, and improve supply chain efficiency for port and freight operators.

---

## The Problem

Last-mile delivery and port logistics face a critical inefficiency — drop points are assigned without considering real-time proximity, congestion, or availability. This leads to failed deliveries, wasted fuel, driver overtime, and poor customer experience. DP World, operating one of the world's largest port and logistics networks, loses significant operational efficiency due to static drop assignment systems that cannot adapt to live conditions.

---

## Our Solution

NearDrop is a real-time proximity-based drop management platform that intelligently matches shipments to the nearest available, optimal drop point using live map data. It gives logistics operators a single visual dashboard to monitor, assign, and optimise drops across an entire network — reducing failed deliveries and improving turnaround time.

---

## Key Features

### Live Map Dashboard
- Interactive map powered by Leaflet and React Leaflet
- Real-time visualisation of all drop points, vehicles, and shipments
- Proximity radius indicators showing coverage zones
- Click any point on the map to see drop details instantly

### Proximity Matching Engine
- Automatically identifies the nearest available drop point for each shipment
- Calculates distance and estimated arrival time
- Flags drop points that are overloaded or unavailable
- Prioritises drops based on urgency, distance, and capacity

### Analytics and Reporting
- Live charts powered by Recharts showing delivery success rates
- Drop point utilisation heatmap
- Peak time analysis — identify when and where congestion builds
- Exportable summary reports for operations managers

### Supabase Backend
- Real-time database sync — all operators see the same live data
- Drop point status updates in under 500ms across all connected clients
- Secure authentication for operators and administrators
- Persistent history of all drop assignments and outcomes

### Responsive Design
- Works on desktop monitors in operations centres
- Accessible on tablets for field supervisors
- Built with Tailwind CSS for a clean, professional interface

---

## Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | Frontend UI framework |
| TypeScript | Type-safe development |
| Vite | Fast build tool and dev server |
| Tailwind CSS | Utility-first styling |
| Leaflet + React Leaflet | Interactive maps and proximity visualisation |
| Recharts | Analytics charts and data visualisation |
| Supabase | Realtime database, authentication, and backend |
| ESLint | Code quality and linting |
| PostCSS + Autoprefixer | CSS processing |

---

## System Architecture

```
Operator Browser
      |
      v
React + TypeScript Frontend  (Vite dev server / production build)
      |
      |-- Leaflet Map Layer        (drop points, vehicles, zones)
      |-- Recharts Analytics       (utilisation, success rates)
      |-- Proximity Engine         (nearest drop calculation)
      |
      v
Supabase Realtime Database
      |
      |-- drop_points table        (location, capacity, status)
      |-- shipments table          (origin, destination, status)
      |-- assignments table        (shipment to drop mapping)
      |-- operators table          (auth and access control)
      |
      v
Live Updates (WebSocket)
      |
      v
All connected operator dashboards update simultaneously
```

---

## Project Structure

```
neardrop/
 |
 |-- index.html                   App entry point
 |-- package.json                 Dependencies and scripts
 |-- vite.config.ts               Vite configuration
 |-- tailwind.config.js           Tailwind CSS configuration
 |-- tsconfig.json                TypeScript configuration
 |-- eslint.config.js             ESLint rules
 |
 |-- src/
      |-- main.tsx                React app entry
      |-- App.tsx                 Root component and routing
      |
      |-- components/
      |    |-- Map/               Leaflet map components
      |    |-- Dashboard/         Operator dashboard panels
      |    |-- Analytics/         Recharts visualisation components
      |    |-- DropPoint/         Drop point cards and status
      |    |-- Shipment/          Shipment tracking components
      |
      |-- lib/
      |    |-- supabase.ts        Supabase client initialisation
      |    |-- proximity.ts       Nearest drop point calculation logic
      |    |-- utils.ts           Helper functions
      |
      |-- hooks/
      |    |-- useDropPoints.ts   Realtime drop point data hook
      |    |-- useShipments.ts    Realtime shipment tracking hook
      |    |-- useProximity.ts    Proximity matching hook
      |
      |-- types/
           |-- index.ts           TypeScript type definitions
```

---

## Getting Started

### Prerequisites
- Node.js 18 or higher
- A Supabase account (free tier is sufficient)

### Installation

```bash
git clone https://github.com/bbsarada07/neardrop.git
cd neardrop
npm install
```

### Environment Setup

Create a `.env` file in the project root. Never commit this file.

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key_here
```

Find these values in your Supabase project under Settings → API.

### Run Locally

```bash
npm run dev
```

Open your browser at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

---

## Supabase Database Schema

Run these SQL commands in your Supabase SQL editor to set up the database:

```sql
create table drop_points (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  latitude float not null,
  longitude float not null,
  capacity int default 100,
  current_load int default 0,
  status text default 'available',
  created_at timestamp default now()
);

create table shipments (
  id uuid default gen_random_uuid() primary key,
  tracking_id text unique not null,
  origin_lat float,
  origin_lng float,
  status text default 'pending',
  assigned_drop_id uuid references drop_points(id),
  created_at timestamp default now()
);

alter table drop_points enable row level security;
alter table shipments enable row level security;
```

---

## What Makes This Different

| Feature | NearDrop | Traditional systems |
|---|---|---|
| Real-time map visualisation | Yes | No — static lists only |
| Automatic proximity matching | Yes | Manual assignment |
| Live operator sync | Yes — under 500ms | Refresh required |
| Capacity-aware assignment | Yes | No |
| Analytics dashboard | Yes | Separate reporting tool |
| Open source and customisable | Yes | Proprietary |

---

## Hackathon Context

- **Event:** DP World Hackathon
- **Venue:** BITS Pilani Hyderabad Campus
- **Year:** 2026
- **Challenge:** Optimise last-mile logistics and drop point management for port and freight operations
- **Theme:** Smart logistics, real-time operations, supply chain efficiency

---

## Team

- **Repository:** bbsarada07/neardrop
- **Institution:** G Narayanamma Institute of Technology and Sciences, Hyderabad

---

## Licence

MIT Licence — free to use, modify, and distribute with attribution.
