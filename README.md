# Icarus Photonics — Headless Web Application & Umbraco 18 CMS

## Project Overview
Icarus Photonics is a high-performance web platform for an electro-optics and night-vision supplier in South Africa. The architecture uses a decoupled **Headless CMS** design:
- **Frontend**: React 18, Vite, Tailwind CSS, Three.js / WebGL with custom GLSL shaders (procedural night-vision HUD, Bushveld heat-signature terrain generator, dual-phosphor physics).
- **Backend / CMS**: Umbraco 18 running on ASP.NET Core (.NET 10 / .NET 11) using the Umbraco **Content Delivery API v2**.
- **Resilience Engine**: Built-in safe offline fallback cache guaranteeing zero downtime and immediate rendering regardless of CMS state.

---

## Tech Stack
- **Frontend**: React 18, React Router v6, TypeScript 5, Tailwind CSS, WebGL / GLSL Shaders, Web Workers
- **Backend CMS**: Umbraco 18 (.NET 10 / 11 SDK), ASP.NET Core Kestrel
- **API Protocol**: Umbraco Content Delivery API v2 (`/umbraco/delivery/api/v2/content`, `/umbraco/delivery/api/v2/media`)
- **Hosting / Deploy Targets**:
  - Vercel Edge Network (`https://icarus-photonics-preview.vercel.app`)
  - Direct ASP.NET Core static hosting (`/Users/brent/IcarusPhotonics/wwwroot`) with SPA fallback routing

---

## Environment Setup Steps

### 1. Umbraco CMS Setup & Launch
1. Ensure .NET SDK is installed (`dotnet --version` >= 10.0 or 11.0).
2. Open terminal and run:
   ```bash
   cd /Users/brent/IcarusPhotonics
   dotnet run
   ```
3. The Umbraco CMS runs on:
   - **Backoffice**: `http://localhost:19116/umbraco` (or `https://localhost:44396/umbraco`)
   - **Content Delivery API**: `http://localhost:19116/umbraco/delivery/api/v2/content`

### 2. Frontend Environment Setup
1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Configure `VITE_UMBRACO_API_URL` to point to your Umbraco API instance (defaults to `http://localhost:19116`).

---

## Deployment & Build Workflows

### Option A: Deploy to Vercel (Cloud Edge)
Deploy the frontend directly to Vercel edge infrastructure:
```bash
npm run deploy:vercel
```
In your Vercel Project Settings > Environment Variables, add:
`VITE_UMBRACO_API_URL` = your public Umbraco CMS domain (e.g. `https://cms.icarusphotonics.co.za`).

### Option B: Unified Deployment (Serve Frontend from Umbraco wwwroot)
Sync the production React SPA directly into Umbraco's `wwwroot`:
```bash
npm run sync:wwwroot
```
When running `dotnet run` on the Umbraco project, ASP.NET Core automatically serves the React frontend from the root URL (`http://localhost:19116/`) with full SPA routing (`app.MapFallbackToFile("index.html")`), while `http://localhost:19116/umbraco` remains the content management backoffice.

---

## Directory Structure
```
/
├── src/
│   ├── types/
│   │   └── umbraco.ts          → Strict TypeScript interfaces for Umbraco Content Delivery API
│   ├── services/
│   │   ├── umbracoApi.ts       → Typed API client with timeout, normalizer, and safe fallbacks
│   │   └── fallbackData.ts     → Verified fallback data (categories, products, blog, homepage)
│   └── hooks/
│       └── useUmbraco.ts       → React hooks for reactive CMS data consumption
├── scripts/
│   ├── sync-wwwroot.js         → Sync script copying production build into Umbraco wwwroot
│   └── connect_umbraco_bundle.py → Automated bundle injector
├── icarus-photonics-web-dpfx.bolt.host/ → Production bundle & assets
├── UMBRACO_SETUP.md            → Step-by-step backoffice schema blueprint
└── HANDOFF.md                  → Handoff notes and limitations
```
