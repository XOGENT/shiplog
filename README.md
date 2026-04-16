# ShipLog

**See what you shipped.** Track your GitHub activity — commits, PRs, reviews, and issues — broken down by day, week, month, and project. With team dashboards.

## Features

- **Personal Dashboard** — Commits, PRs, reviews, issues with trend indicators
- **Activity Heatmap** — Visual contribution heatmap like GitHub's, but better
- **Per-Repo Breakdown** — See which projects you're most active in
- **Time Range Filtering** — Today, this week, this month, quarter, year
- **Organizations** — Create teams, invite members, see everyone's activity
- **Team Leaderboard** — Ranked view of team contributions
- **Streak Tracking** — Track your daily contribution streaks
- **API-First** — Full REST API for integrations

## Tech Stack

- **Next.js** (App Router) + TypeScript
- **Tailwind CSS** + shadcn/ui
- **PostgreSQL** + Prisma ORM
- **NextAuth.js** (GitHub OAuth)
- **Octokit** (GitHub API)
- **Recharts** (Charts)

## Getting Started

### Prerequisites

- Node.js 20+
- PostgreSQL database
- GitHub OAuth App ([create one here](https://github.com/settings/developers))

### Setup

```bash
# Clone the repo
git clone https://github.com/XOGENT/shiplog.git
cd shiplog

# Install dependencies
npm install

# Copy env file and fill in your values
cp .env.example .env

# Generate Prisma client
npx prisma generate

# Run database migrations
npx prisma migrate dev

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `GITHUB_CLIENT_ID` | GitHub OAuth App client ID |
| `GITHUB_CLIENT_SECRET` | GitHub OAuth App client secret |
| `NEXTAUTH_URL` | Your app URL (http://localhost:3000 for dev) |
| `AUTH_SECRET` | Random secret for session encryption |

## API Endpoints

### Auth
- `GET/POST /api/auth/[...nextauth]` — GitHub OAuth

### Sync
- `POST /api/github/sync` — Sync GitHub data for authenticated user

### Stats
- `GET /api/users/:id/stats?range=week` — User activity stats
- `GET /api/users/:id/stats?view=repos&range=month` — Per-repo breakdown
- `GET /api/users/:id/stats?view=timeline&days=90` — Daily timeline data

### Organizations
- `GET /api/orgs` — List user's organizations
- `POST /api/orgs` — Create organization
- `GET /api/orgs/:id` — Org stats with member breakdown
- `GET /api/orgs/:id/members` — List members
- `POST /api/orgs/:id/members` — Invite member by username

## License

MIT
