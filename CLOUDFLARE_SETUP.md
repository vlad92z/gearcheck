# Cloudflare Pages Deployment Guide

This guide walks you through deploying the GearCheck application to Cloudflare Pages with D1 database integration.

## Prerequisites

1. A Cloudflare account
2. Wrangler CLI installed globally: `npm install -g wrangler`
3. Node.js 18+ installed

## Step 1: Create a Cloudflare D1 Database

```bash
# Log in to Cloudflare
wrangler login

# Create a new D1 database
wrangler d1 create gearcheck-db
```

This will output:
```
✅ Successfully created DB 'gearcheck-db'!

[[d1_databases]]
binding = "DB"
database_name = "gearcheck-db"
database_id = "xxxx-xxxx-xxxx-xxxx"
```

**Important:** Copy the `database_id` from the output.

## Step 2: Update wrangler.toml

Open `wrangler.toml` and replace `YOUR_DATABASE_ID` with the actual database ID from Step 1:

```toml
[[d1_databases]]
binding = "DB"
database_name = "gearcheck-db"
database_id = "your-actual-database-id-here"
```

## Step 3: Apply Database Migrations

Run the initial migration to create the tables and seed data:

```bash
# For production database
wrangler d1 execute gearcheck-db --file=./drizzle/migrations/0000_initial.sql

# For local development
wrangler d1 execute gearcheck-db --local --file=./drizzle/migrations/0000_initial.sql
```

## Step 4: Test Locally with Wrangler

```bash
# Start local dev server with D1 binding
npx wrangler pages dev .next --binding DB=gearcheck-db

# Or use the standard Next.js dev server (uses mock data)
npm run dev
```

## Step 5: Deploy to Cloudflare Pages

### Option A: Using Cloudflare Dashboard (Recommended for first deployment)

1. Go to the [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. Navigate to **Workers & Pages** > **Create Application** > **Pages** > **Connect to Git**
3. Select your GitHub repository
4. Configure the build settings:
   - **Build command:** `npm run build`
   - **Build output directory:** `.next`
   - **Framework preset:** Next.js
5. Add environment variables if needed
6. Click **Save and Deploy**

### Option B: Using Wrangler CLI

```bash
# Build the project
npm run build

# Deploy to Cloudflare Pages
npx wrangler pages deploy .next --project-name=gearcheck
```

## Step 6: Bind D1 Database in Cloudflare Dashboard

After deployment:

1. Go to your Cloudflare Pages project
2. Navigate to **Settings** > **Functions** > **D1 database bindings**
3. Click **Add binding**
4. Set:
   - **Variable name:** `DB`
   - **D1 database:** Select `gearcheck-db`
5. Click **Save**
6. Redeploy your project for changes to take effect

## Step 7: Verify Deployment

1. Visit your Cloudflare Pages URL
2. Navigate to `/guitars` to see the guitar list
3. Click on a guitar to view details
4. Test the API endpoints at `/api/guitars`

## Working with D1 Database

### View data in the database

```bash
# Production database
wrangler d1 execute gearcheck-db --command "SELECT * FROM guitars"

# Local database
wrangler d1 execute gearcheck-db --local --command "SELECT * FROM guitars"
```

### Add new data

```bash
wrangler d1 execute gearcheck-db --command "INSERT INTO guitars (name, brand, model, year, price, rating, image_url, description) VALUES ('SG Standard', 'Gibson', 'SG Standard', 2024, 1699, 9, 'https://placehold.co/600x400', 'Classic rock guitar with dual humbuckers')"
```

### Create new migrations

1. Update the schema in `drizzle/schema.ts`
2. Generate a migration:
   ```bash
   npm run db:generate
   ```
3. Apply the migration:
   ```bash
   wrangler d1 execute gearcheck-db --file=./drizzle/migrations/XXXX_migration_name.sql
   ```

## Environment Variables

For Cloudflare Images support, add these in the Cloudflare Dashboard under **Settings** > **Environment variables**:

- `CLOUDFLARE_IMAGES_ACCOUNT_HASH` - Your account hash for Cloudflare Images
- `CLOUDFLARE_API_TOKEN` - API token with Images write permissions (optional, for uploads)

## Troubleshooting

### Issue: API routes return 500 error

**Solution:** Make sure the D1 binding is configured correctly in the Cloudflare Dashboard and the project has been redeployed.

### Issue: Database not found

**Solution:** Verify that:
1. The database was created: `wrangler d1 list`
2. The database ID in `wrangler.toml` matches the actual database ID
3. Migrations were applied successfully

### Issue: Build fails on Cloudflare

**Solution:** 
1. Ensure all dependencies are in `dependencies`, not just `devDependencies`
2. Check build logs in Cloudflare Dashboard
3. Verify that the build command is correct: `npm run build`

## Local Development Tips

1. Use mock data during development (already configured in the app)
2. Test with local D1 database: `wrangler d1 execute gearcheck-db --local --file=...`
3. Use `npx wrangler pages dev` to simulate the Cloudflare Pages environment locally

## Additional Resources

- [Cloudflare Pages Documentation](https://developers.cloudflare.com/pages/)
- [Cloudflare D1 Documentation](https://developers.cloudflare.com/d1/)
- [Next.js on Cloudflare Pages](https://developers.cloudflare.com/pages/framework-guides/nextjs/)
- [Drizzle ORM Documentation](https://orm.drizzle.team/)
