# Architecture

## System Overview

```mermaid
flowchart LR
  A[Visitor on Frontend] --> B[Audit Wizard]
  B --> C[POST /api/reports]
  C --> D[Backend audit engine]
  D --> E[Summary generator]
  D --> F[Report storage]
  F --> G[Public report URL]
  B --> H[Lead capture modal]
  H --> I[POST /api/reports/:id/leads]
  I --> F
  I --> J[Transactional email provider]
```

## Data Flow

1. A user adds tools, plans, seats, team size, and use case in the frontend.
2. The dashboard submits that input to the backend.
3. The backend calculates recommendations, generates the summary, and persists the report.
4. The frontend renders the returned result and exposes a shareable report URL.
5. When the user opts in, the backend stores the lead and can send a transactional email.

## Stack Choice

- React + Vite for the interactive client.
- Express for the API because the project needs a small, explicit backend boundary.
- File-based JSON storage for the current build so the app works without extra infrastructure.

## If This Had to Handle 10k Audits/Day

- Move report storage to Postgres or Supabase.
- Put transactional email on a queue.
- Cache audit calculations and shared report reads.
- Serve the frontend and OG pages behind a CDN with edge caching.
- Replace in-memory rate limiting with a distributed limiter.
