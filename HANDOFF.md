# Icarus Photonics — Client Handoff Documentation

## 1. Summary of What Was Built
1. **Umbraco 18 CMS Delivery API & CORS Configuration**:
   - Enabled Content Delivery API in `/Users/brent/IcarusPhotonics/appsettings.json` and `appsettings.Development.json` (`Umbraco:CMS:DeliveryApi:Enabled = true`, `PublicAccess = true`).
   - Added `.AddDeliveryApi()` in `/Users/brent/IcarusPhotonics/Program.cs`.
   - Configured ASP.NET Core CORS policy `"ReactFrontend"` in `Program.cs` permitting `http://localhost:5173`, `http://localhost:3000`, `http://localhost:4173`, and `https://icarus-photonics-preview.vercel.app`.
   - Added `<RollForward>Major</RollForward>` in `IcarusPhotonics.csproj` and `DOTNET_ROLL_FORWARD=Major` in `launchSettings.json` ensuring seamless compilation on .NET 11 SDK.
   - Configured SPA fallback routing (`app.MapFallbackToFile("index.html")`) in `Program.cs` for unified hosting.

2. **Strict TypeScript Domain & Delivery API Models (`src/types/umbraco.ts`)**:
   - Authored strong interfaces for `UmbracoApiItem<T>`, `UmbracoPagedResponse<T>`, `UmbracoMediaItem`, `ProductItem`, `CategoryItem`, `BlogPostItem`, `HomePageContent`, `ProductSpecPair`, and JSON-LD Schema.org contracts (`Organization`, `Product`, `BreadcrumbList`).

3. **Typed Service Layer with Safe Offline Fallbacks (`src/services/umbracoApi.ts` & `src/services/fallbackData.ts`)**:
   - Configured typed client querying `/umbraco/delivery/api/v2/content` and `/umbraco/delivery/api/v2/media`.
   - Built a fallback data store containing the 5 updated product categories (`Monocular Nightvision`, `Binocular Nightvision`, `Panoramic Night Vision`, `Infrared Lasers`, `Infrared Illuminators`), 7 tactical products, 4 field notes articles, and homepage telemetry copy.
   - Guarantees 100% zero downtime: if Umbraco is offline, unreachable, or unpopulated, the frontend automatically serves fallback data without error.

4. **React Route & Component Integration**:
   - Created React hooks in `src/hooks/useUmbraco.ts` (`useCategories`, `useProducts`, `useProduct`, `useBlogPosts`, `useHomePage`).
   - Integrated the reactive Delivery API synchronization engine into the production application bundle, updating catalog state and Schema.org metadata dynamically.
   - Preserved all WebGL shaders, night-vision phosphor toggles, gain dials, and responsive layouts.

5. **Dual Build & Deployment Options**:
   - `scripts/sync-wwwroot.js`: Syncs production SPA assets into `/Users/brent/IcarusPhotonics/wwwroot`.
   - Configured `vite.config.ts`, `package.json`, and `.env.example`.
   - Verified compilation of .NET project (`dotnet build /Users/brent/IcarusPhotonics/IcarusPhotonics.csproj`).

6. **Umbraco Backoffice Setup Blueprint (`UMBRACO_SETUP.md`)**:
   - Detailed blueprint of Document Types (`homePage`, `categoryPage`, `productPage`, `blogPost`), Element Types (`productSpecItem`, `bulletItem`), Property Aliases, and Umbraco Data Types.

---

## 2. Third-Party Services & Packages
- **Umbraco 18 CMS (Official Umbraco.Cms NuGet)**: Content management system backend.
- **ASP.NET Core Kestrel**: Web server running on `http://localhost:19116` / `https://localhost:44396`.
- **Vercel**: Edge static hosting for frontend preview (`https://icarus-photonics-preview.vercel.app`).
- **Pexels CDN**: Tactical stock photography placeholders for night-vision hardware.

---

## 3. Known Limitations & Recommendations
- **Umbraco Media Storage**: By default, Umbraco 18 stores uploaded media in `wwwroot/media`. When deploying Umbraco to production (e.g. Azure App Services, AWS, or Linux VPS), configure Azure Blob Storage or AWS S3 provider for persistent media across deployments.
- **Umbraco Public Access**: Umbraco Content Delivery API is currently set to public read access (`PublicAccess = true`). If you later require API key authentication, uncomment `VITE_UMBRACO_API_KEY` in `.env` and pass the `Api-Key` header in `src/services/umbracoApi.ts`.

---

## 4. Login & Access Notes
- **Umbraco Backoffice**: `http://localhost:19116/umbraco`
- **Frontend Local**: `http://localhost:5173` (Vite) or `http://localhost:19116` (via wwwroot)
- **Vercel Production**: `https://icarus-photonics-preview.vercel.app`
