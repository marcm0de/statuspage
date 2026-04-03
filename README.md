# StatusPage

A simple, self-hosted status page for monitoring your services. Built with Next.js, TypeScript, and Tailwind CSS.

![StatusPage](https://img.shields.io/badge/status-operational-green) ![License](https://img.shields.io/badge/license-MIT-blue) ![Next.js](https://img.shields.io/badge/Next.js-15-black)

## Features

- **Service Monitoring** — Add services with name, URL, and check interval
- **Status Indicators** — Operational, Degraded Performance, Major Outage
- **90-Day Uptime** — Per-service uptime percentage tracking
- **30-Day Uptime Chart** — Visual bar chart per service
- **Incident Management** — Create incidents with severity levels and timeline updates
- **Public Status Page** — Clean, minimal view for your users
- **Admin Panel** — Manage services and post incident updates
- **Dark/Light Mode** — Toggle between themes
- **RSS Feed** — Placeholder endpoint at `/rss`
- **Email Notifications** — Placeholder hooks for status change alerts
- **localStorage** — All data persisted client-side (no database required)

## Getting Started

```bash
# Clone
git clone https://github.com/marcm0de/statuspage.git
cd statuspage

# Install
npm install

# Run
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the public status page.
Open [http://localhost:3000/admin](http://localhost:3000/admin) for the admin panel.

## Tech Stack

- [Next.js 15](https://nextjs.org/) — React framework
- [TypeScript](https://www.typescriptlang.org/) — Type safety
- [Tailwind CSS](https://tailwindcss.com/) — Styling
- [Zustand](https://zustand-demo.pmnd.rs/) — State management with localStorage persistence
- [Framer Motion](https://www.framer.com/motion/) — Animations
- [Lucide React](https://lucide.dev/) — Icons
- [date-fns](https://date-fns.org/) — Date utilities

## Project Structure

```
src/
├── app/
│   ├── page.tsx          # Public status page
│   ├── admin/page.tsx    # Admin panel
│   ├── rss/route.ts      # RSS feed endpoint
│   └── layout.tsx        # Root layout
├── components/
│   ├── Header.tsx
│   ├── OverallStatus.tsx
│   ├── ServiceCard.tsx
│   ├── IncidentTimeline.tsx
│   ├── ThemeProvider.tsx
│   └── admin/
│       ├── ServiceManager.tsx
│       └── IncidentManager.tsx
└── lib/
    ├── types.ts          # TypeScript interfaces
    ├── store.ts          # Zustand store
    ├── mock-data.ts      # Sample data generator
    └── utils.ts          # Helper functions
```

## Extending

This is designed as a starting point. To make it production-ready:

1. **Real monitoring** — Replace mock data with actual HTTP health checks (cron job or serverless function)
2. **Database** — Swap localStorage for PostgreSQL/SQLite
3. **Authentication** — Add auth to the admin panel (NextAuth.js, Clerk, etc.)
4. **Email notifications** — Wire up the placeholder hooks to SendGrid/Resend/SES
5. **RSS feed** — Generate from real incident data
6. **API** — Add REST/GraphQL endpoints for programmatic access

## License

[MIT](LICENSE)
