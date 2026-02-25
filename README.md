# Kavaraa — Food as Medicine Platform (POC)

> Two experiences. One mission: connect culturally-rooted food with community health outcomes.

---

## What is Kavaraa?

**Kavaraa** is a dual-experience web app:

1. **Kavaraa Consumer App** (`/app`) — A youthful, culture-forward food & wellness app for individuals. Think recipes, meal plans, challenges, and community.

2. **Kavaraa Health Portal** (`/health`) — A professional, data-driven portal for Prince George's County, insurance partners, clinics, and food vendors running a Food-as-Medicine pilot.

---

## Quick Start (5 steps)

### Step 1 — Install Node.js
You need Node.js version 18 or higher. Download from: https://nodejs.org

To check if you already have it, open your terminal and type:
```
node --version
```

### Step 2 — Get the project
If you have git:
```bash
git clone [your-repo-url]
cd kavaraa
```

Or just download the folder and open your terminal inside it.

### Step 3 — Run setup (installs everything + creates database + seeds demo data)
```bash
npm run setup
```

This one command:
- Installs all dependencies
- Creates the SQLite database
- Runs database migrations
- Seeds 15 recipes, 20 participants, demo accounts, and all sample data

### Step 4 — Start the app
```bash
npm run dev
```

### Step 5 — Open your browser
Go to: **http://localhost:3000**

---

## Demo Accounts

All passwords: `Password123!`

| Role | Email | Lands on |
|------|-------|----------|
| Consumer | consumer@kavaraa.com | /app/home |
| Provider (Clinic) | provider@kavaraa.com | /health/provider |
| Payer (Insurance) | payer@kavaraa.com | /health/payer |
| County Admin | county@kavaraa.com | /health/county |
| Super Admin | admin@kavaraa.com | /health/county |

---

## Key Routes

### Consumer App (`/app`)
| Route | Description |
|-------|-------------|
| `/app/home` | Today's suggestions, streak, featured recipe |
| `/app/recipes` | Browse + filter all 15 recipes |
| `/app/recipes/[id]` | Recipe detail with ingredients, steps, cultural note |
| `/app/plans` | Meal plan templates + 7-day plan + grocery list |
| `/app/market` | Products marketplace (placeholder) |
| `/app/community` | Feed + challenges |
| `/app/profile` | User profile + progress |

### Health Portal (`/health`)
| Route | Description |
|-------|-------------|
| `/health/county` | County Admin dashboard — enrollment + outcomes |
| `/health/county/participants` | All 20 participants table |
| `/health/county/partners` | Partner directory |
| `/health/provider` | Provider dashboard — participant management |
| `/health/payer` | Payer dashboard — cohort performance + ROI |
| `/health/food-partner` | Jollof Bowl order management |

---

## Database

The app uses **SQLite** — a simple file-based database stored at `prisma/dev.db`. No external database server needed.

### Useful database commands:
```bash
npm run db:seed       # Add demo data (safe to re-run, upserts)
npm run db:reset      # Wipe and re-seed from scratch
npm run db:generate   # Regenerate Prisma client after schema changes
npm run db:migrate    # Run new migrations
```

---

## Replacing Assets (Branding Guide)

### 🎨 Colors
Open `tailwind.config.js` — find the comments marked `REPLACE ASSETS`.

**Consumer brand colors** (warm, bold):
```js
kav: {
  orange: '#F5671F',   // Primary brand color
  gold: '#F5A623',     // Accent
  red: '#D94F3D',      // Secondary
  green: '#2D7A4F',    // Health/positive
  cream: '#FBF5EE',    // Background
}
```

**Health portal colors** (clinical, professional):
```js
health: {
  navy: '#0D2340',     // Primary dark
  teal: '#0B7A75',     // Accent
  accent: '#00A878',   // Success/positive
  light: '#F0F4F8',    // Background
}
```

### 🔤 Fonts
In `app/globals.css`, add your Google Fonts import:
```css
@import url('https://fonts.googleapis.com/css2?family=YourFont:wght@400;700;900&display=swap');
```

Then update `tailwind.config.js`:
```js
fontFamily: {
  display: ['YourBrandFont', 'Georgia', 'serif'],
  sans: ['YourBodyFont', 'system-ui', 'sans-serif'],
}
```

### 🖼️ Logo
Replace the text logo in:
- `app/app/layout.tsx` — Consumer header
- `app/health/layout.tsx` — Health portal sidebar

Replace the text `Kavaraa` with an `<Image>` tag pointing to your logo file.

### 🖼️ Recipe Images
Currently uses emoji placeholders. To add real images:
1. Add your images to `public/images/`
2. Update the `imageUrl` field in your recipe seed data
3. Replace the emoji `div` in recipe cards with `<Image src={recipe.imageUrl} .../>`

---

## Data Model Summary

```
User → ConsumerProfile (prefs, goals)
     → MealPlan
     → ChallengeCheckIn

Recipe (ingredients, steps, tags, healthFocus, culturalNote, cost)
Challenge → ChallengeCheckIn

Participant (health portal)
  → ParticipantMetric (BP, A1C, Weight, Glucose)
  → ProgramAssignment (track, modules)
  → ProducePrescription (issued, redeemed, vendor)
  → Fulfillment (food partner orders)

Partner (PROVIDER | PAYER | FOOD_PARTNER | FARM)
```

---

## Next Steps to Production

### 🏗️ Infrastructure
- [ ] Deploy to Vercel, Railway, or AWS (Next.js deploys easily to Vercel)
- [ ] Migrate from SQLite → PostgreSQL (change `provider = "postgresql"` in schema)
- [ ] Set up a production database (Supabase, Railway, or RDS)
- [ ] Configure environment variables (NEXTAUTH_SECRET, DATABASE_URL)
- [ ] Set up a CDN for recipe images (Cloudflare, AWS CloudFront)

### 🔐 Authentication & Security
- [ ] Replace simple email/password with OAuth (Google, Apple) for consumers
- [ ] Add MFA for health portal users
- [ ] Implement proper RBAC middleware (check role in every health portal route)
- [ ] Rate limiting on auth endpoints
- [ ] Audit logging for health data access

### 🏥 HIPAA Compliance (Health Portal)
- [ ] Business Associate Agreement (BAA) with all cloud vendors
- [ ] Data encryption at rest and in transit (database + backups)
- [ ] Audit trails for all participant data access and modifications
- [ ] Minimum necessary data principle — only collect what you need
- [ ] Data retention and deletion policy
- [ ] Security risk assessment
- [ ] Staff training on HIPAA
- [ ] Consider a HIPAA-compliant hosting option (AWS GovCloud, Azure Government)
- [ ] Patient consent and authorization forms

### 📊 Features for V1
- [ ] Real meal plan generator (AI-powered based on goals)
- [ ] Push notifications / SMS for challenge reminders
- [ ] Provider mobile app (they're often on the go)
- [ ] Produce prescription barcode/QR scanning at farmers markets
- [ ] EHR integration (Epic, Cerner) for provider workflows
- [ ] Insurance claims integration for prescription reimbursement
- [ ] Multilingual support (Spanish, Amharic, French for communities)
- [ ] Telehealth integration

### 🔗 Integrations
- [ ] Epic/Cerner for referral from EHR
- [ ] Stripe or Square for marketplace payments
- [ ] Twilio for SMS check-in reminders
- [ ] Airtable or Google Sheets for non-technical admin reporting
- [ ] Analytics: Mixpanel or PostHog for consumer behavior

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Database ORM | Prisma |
| Database | SQLite (POC) → PostgreSQL (production) |
| Auth | NextAuth.js |
| Charts | Recharts |
| UI Components | Custom + Tailwind |

---

## Project Structure

```
kavaraa/
├── app/
│   ├── app/              # Consumer-facing Kavaraa
│   │   ├── home/
│   │   ├── recipes/
│   │   ├── plans/
│   │   ├── market/
│   │   ├── community/
│   │   └── profile/
│   ├── health/           # Kavaraa Health Portal
│   │   ├── county/       # County Admin
│   │   ├── provider/     # Clinic/Provider
│   │   ├── payer/        # Insurance
│   │   └── food-partner/ # Jollof Bowl etc.
│   ├── api/              # API routes
│   └── login/            # Auth page
├── components/
│   ├── consumer/         # Consumer UI components
│   └── health/           # Health portal components
├── lib/
│   ├── prisma.ts         # Database client
│   ├── auth.ts           # Auth config
│   └── utils.ts          # Utilities
├── prisma/
│   ├── schema.prisma     # Database schema
│   └── seed.ts           # Demo data
└── public/               # Static assets (add logos/images here)
```

---

*Built as a POC for the Prince George's County Food-as-Medicine Pilot. Kavaraa connects cultural food traditions with health outcomes data.*
