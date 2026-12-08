# FindIt AI

FindIt AI is a responsive community lost-and-found application. It helps people report lost or found belongings, discover nearby reports, review possible matches, and coordinate safer reunions. The project is a fully interactive frontend demo: sample data and simulated services make the main workflows usable without a backend.

## Features

- **Discover reports:** Search and filter lost and found items by category, community, date, and other report details. Switch between grid and list views.
- **Create a report:** Submit a lost or found item with its category, date, location, and description. The demo simulates image and description analysis.
- **Review matches:** Compare possible lost/found pairs using category, location, timing, and description signals. Reports created in the demo can produce new comparison routes.
- **Verify ownership:** Walk through a private-clue verification flow before coordinating a handover.
- **Manage recovery:** Track recovery steps and status through a guided workflow.
- **Participate in communities:** Browse community boards, manage moderation items, and explore local events.
- **Use the workspace:** View an overview, analytics charts, map and weather context, notifications, messages, rewards, profile, settings, and safety guidance.
- **Keep demo state:** Reports and supported account/workflow actions persist in browser `localStorage`.
- **Use on mobile:** Responsive public and dashboard layouts include mobile navigation.

## Technology

- Next.js App Router and React
- TypeScript
- Tailwind CSS with reusable Radix-based UI primitives
- Lucide React icons
- Recharts visualizations
- Framer Motion for motion where appropriate
- React Hook Form and Zod for form validation

## Architecture

```text
src/
├── app/                    # App Router routes and layouts
│   ├── dashboard/          # Workspace routes and nested features
│   ├── explore/
│   ├── items/[id]/
│   ├── report/[type]/
│   └── sign-in/
├── components/
│   ├── dashboard/          # Dashboard pages and workflow panels
│   ├── forms/              # Report and sign-in forms
│   ├── home/               # Landing page sections
│   ├── items/              # Report cards, browser, and details
│   ├── layout/             # Public and workspace shells/navigation
│   └── ui/                 # Shared buttons, cards, dialogs, inputs, etc.
├── data/                   # Typed mock reports, profile, and analytics
├── hooks/                  # Reusable hooks, including persisted state
├── lib/                    # Storage and general utilities
├── services/               # Demo business logic and workflows
└── types/                  # Shared TypeScript data models
```

- **Pages and layouts** live in `src/app`; shared navigation and shells live in `src/components/layout`.
- **Reusable feature components** are grouped by domain under `src/components`, with shared UI primitives in `src/components/ui`.
- **Static/demo content** is defined separately in `src/data`.
- **Business logic** is separated into services for reports, matching, AI analysis, account actions, communities, notifications, rewards, and recovery workflows.
- **Shared contracts** are declared in `src/types`. `usePersistedState` and helpers in `src/lib` support local demo persistence.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Public landing page |
| `/explore` | Search and filter community reports |
| `/report/lost` | Create a lost-item report |
| `/report/found` | Create a found-item report |
| `/items/[id]` | View report details and recovery actions |
| `/sign-in` | Simulated sign-in experience |
| `/dashboard` | Community overview |
| `/dashboard/matches` | Review possible matches |
| `/dashboard/matches/[id]` | Compare a possible match |
| `/dashboard/ai-analysis` | Simulated item analysis |
| `/dashboard/verification` | Ownership verification |
| `/dashboard/recovery` | Recovery workflow |
| `/dashboard/community` | Community boards |
| `/dashboard/community/manage` | Community moderation |
| `/dashboard/events` | Community events |
| `/dashboard/map` | Map view |
| `/dashboard/weather` | Weather context |
| `/dashboard/notifications` | Notification center |
| `/dashboard/messages` | Demo conversations |
| `/dashboard/rewards` | Kindness points and rewards |
| `/dashboard/analytics` | Community impact charts |
| `/dashboard/profile` | Profile details |
| `/dashboard/settings` | Notification preferences |
| `/dashboard/help` | Help and safety guidance |

## Getting started

### Requirements

- Node.js 20.9 or newer
- npm

### Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). If that port is already in use, Next.js will select another available port.

### Available scripts

```bash
npm run dev        # Start the development server
npm run build      # Create a production build
npm run start      # Serve the production build
npm run lint       # Lint application source
npm run typecheck  # Run the TypeScript compiler without emitting files
```

## Demo scope and data

This repository does not include a production API, database, external AI integration, real authentication, or real-time messaging. Services currently simulate those operations in the frontend, and applicable state is saved in the current browser's `localStorage`. Clearing site data resets those demo changes. Do not enter sensitive personal information into the demo.

The `.gitignore` excludes `node_modules`, Next.js build output, local environment files, logs, and common local tooling artifacts. Keep real credentials out of source control; use environment variables for any future integrations.
