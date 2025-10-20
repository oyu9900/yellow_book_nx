# Yellow Book NX (Next.js + Express + Prisma)

## Quick start
```bash
npm install
cp .env.example .env

npm run db:generate
npm run db:migrate
npx tsx prisma/seed.ts

# start api and web in parallel
npm run dev
# or individually
npm run dev:api
npm run dev:web
```
- Web: http://localhost:3000  
- API: http://localhost:4000/health

## Build & Deploy (EC2 + PM2)
```bash
npm run build
pm2 start ecosystem.config.cjs
```

## Project Layout
```
apps/
  web/   → Next.js 14 + Tailwind
  api/   → Express + Prisma
libs/
  contract/ → Zod schemas (shared)
  config/   → ENV validation
prisma/ → schema.prisma, seed.ts
```
