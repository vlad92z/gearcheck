# GearCheck - Guitar Review Website

A modern guitar review website built with Next.js App Router, TypeScript, Tailwind CSS, Drizzle ORM, and Cloudflare Pages with D1 database.

## Tech Stack

- **Next.js 16** - App Router with React Server Components
- **TypeScript** - Full type safety
- **Tailwind CSS 4** - Utility-first styling
- **Drizzle ORM** - Type-safe database queries
- **Cloudflare D1** - SQLite database at the edge
- **Cloudflare Pages** - Fast, global deployment
- **Cloudflare Images** - Image optimization and delivery

## Project Structure

```
├── app/                      # Next.js App Router pages
│   ├── api/                  # API route handlers
│   │   └── guitars/          # Guitar API endpoints
│   ├── guitars/              # Guitar pages
│   │   ├── [id]/             # Individual guitar detail page
│   │   └── page.tsx          # Guitars listing page
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Home page
├── components/               # React components
│   ├── ui/                   # UI components (Card, Button)
│   └── GuitarCard.tsx        # Guitar card component
├── drizzle/                  # Drizzle ORM configuration
│   ├── migrations/           # Database migrations
│   └── schema.ts             # Database schema
├── lib/                      # Library code
│   └── db/                   # Database utilities
│       └── client.ts         # D1 database client
├── utils/                    # Utility functions
│   └── cloudflare-images.ts  # Cloudflare Images helpers
└── types/                    # TypeScript type definitions
    └── cloudflare.d.ts       # Cloudflare environment types
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Cloudflare account (for D1 database and deployment)
- Wrangler CLI installed: `npm install -g wrangler`

### Installation

1. Clone the repository:
```bash
git clone https://github.com/vlad92z/gearcheck.git
cd gearcheck
```

2. Install dependencies:
```bash
npm install
```

3. Set up Cloudflare D1 database:
```bash
# Create a new D1 database
wrangler d1 create gearcheck-db

# This will output your database ID. Update wrangler.toml with this ID.

# Apply the initial migration
wrangler d1 execute gearcheck-db --file=./drizzle/migrations/0000_initial.sql
```

4. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## Database Schema

The application uses a single `guitars` table:

```typescript
{
  id: number;              // Primary key, auto-increment
  name: string;            // Guitar name
  brand: string;           // Manufacturer (e.g., Fender, Gibson)
  model: string;           // Model name
  year: number;            // Year of manufacture
  price: number;           // Price in USD
  rating: number;          // Rating out of 10
  imageUrl: string;        // Image URL
  description: string;     // Full description
  createdAt: Date;         // Created timestamp
}
```

## API Routes

### GET /api/guitars
Fetch all guitars from the D1 database.

### GET /api/guitars/[id]
Fetch a single guitar by ID.

### POST /api/guitars
Create a new guitar entry.

## Cloudflare Images

The project includes helper utilities for working with Cloudflare Images:

```typescript
import { getCloudflareImageUrl } from '@/utils/cloudflare-images';

// Get an image URL with transformations
const imageUrl = getCloudflareImageUrl(
  'YOUR_ACCOUNT_HASH',
  'IMAGE_ID',
  'public',
  {
    width: 800,
    height: 600,
    fit: 'cover',
    quality: 85,
  }
);
```

## Deployment to Cloudflare Pages

1. Build the project:
```bash
npm run build
```

2. Deploy to Cloudflare Pages using Wrangler:
```bash
npx @cloudflare/next-on-pages
```

3. Connect your D1 database in the Cloudflare dashboard:
   - Go to your Cloudflare Pages project settings
   - Navigate to Settings > Functions > D1 database bindings
   - Add a binding named `DB` and select your `gearcheck-db` database

## Development Notes

- The app uses edge runtime for API routes to work with Cloudflare D1
- Mock data is used in development; production will use D1 database
- Drizzle ORM provides type-safe database queries
- Migrations are stored in `drizzle/migrations/`

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## License

MIT
