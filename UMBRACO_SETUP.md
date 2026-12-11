# Umbraco 18 Backoffice Setup Blueprint

This blueprint provides the exact configuration required in the Umbraco 18 backoffice to model the Icarus Photonics content schema, matching the typed contracts in `src/types/umbraco.ts` and `src/services/umbracoApi.ts`.

---

## 1. Prerequisites & Backoffice Access
1. Start your Umbraco instance:
   ```bash
   dotnet run --project /Users/brent/IcarusPhotonics/IcarusPhotonics.csproj
   ```
2. Navigate to: `http://localhost:19116/umbraco` (or `https://localhost:44396/umbraco`)
3. Complete initial admin setup if prompted, and open the **Settings** section.

---

## 2. Element Types (For Repeatable Lists & Block Lists)
Before creating Document Types, create these Element Types under **Settings > Document Types > Element Types**:

### A. `productSpecItem` (Product Specification Pair)
- **Name**: `Product Specification Item`
- **Alias**: `productSpecItem`
- **Is an Element Type**: Checked
- **Properties**:
  | Tab / Group | Property Name | Alias | Data Type / Editor | Description |
  |---|---|---|---|---|
  | Content | Spec Label | `label` | `Textstring` | e.g. "Figure of Merit (FOM)", "Weight" |
  | Content | Spec Value | `value` | `Textstring` | e.g. "1800 - 2200+", "495g" |

### B. `bulletItem` (Repeatable Text Bullets)
- **Name**: `Bullet Item`
- **Alias**: `bulletItem`
- **Is an Element Type**: Checked
- **Properties**:
  | Tab / Group | Property Name | Alias | Data Type / Editor | Description |
  |---|---|---|---|---|
  | Content | Item Text | `itemText` | `Textstring` | Bullet point for features, benefits, applications |

---

## 3. Data Types Configuration
Under **Settings > Data Types**, configure:
1. **`Icarus - Product Specs Block List`**:
   - Property Editor: `Block List`
   - Available Blocks: Add `productSpecItem`
2. **`Icarus - Features Block List`**:
   - Property Editor: `Block List`
   - Available Blocks: Add `bulletItem`
3. **`Icarus - Benefits Block List`**:
   - Property Editor: `Block List`
   - Available Blocks: Add `bulletItem`
4. **`Icarus - Applications Block List`**:
   - Property Editor: `Block List`
   - Available Blocks: Add `bulletItem`

---

## 4. Document Types

### 1. `homePage` (Home Page)
- **Name**: `Home Page`
- **Alias**: `homePage`
- **Permissions**: Allow as Root = **Yes**
- **Content Delivery API**: Enabled
- **Allowed Child Node Types**: `categoryPage`, `productPage`, `blogPost`
- **Properties**:
  | Group | Property Name | Alias | Data Type | Notes |
  |---|---|---|---|---|
  | Hero | Hero Tagline | `heroTagline` | `Textstring` | "South African Optical & Electro-Optics Supplier" |
  | Hero | Hero Headline | `heroHeadline` | `Textstring` | "See beyond the visible." |
  | Hero | Hero Subtext | `heroSubtext` | `Textarea` | Intro narrative copy |
  | Hero | Scope Prompt | `heroScopePrompt` | `Textstring` | "MOVE ACROSS THE SCOPE TO SCAN" |
  | Sections | Section 01 Title | `section01Title` | `Textstring` | "Specialised electro-optics expertise" |
  | Sections | Section 01 Body | `section01Body` | `Textarea` | Narrative paragraph |
  | Sections | Section 02 Title | `section02Title` | `Textstring` | "Considered, field-tested curation" |
  | Sections | Section 02 Body | `section02Body` | `Textarea` | Narrative paragraph |
  | Sections | Section 03 Title | `section03Title` | `Textstring` | "Dedicated technical & after-sales support" |
  | Sections | Section 03 Body | `section03Body` | `Textarea` | Narrative paragraph |
  | Sections | Section 04 Title | `section04Title` | `Textstring` | "In-country South African supply" |
  | Sections | Section 04 Body | `section04Body` | `Textarea` | Narrative paragraph |
  | Contact CTA | Contact Heading | `contactHeading` | `Textstring` | "The right optics start with the right conversation." |
  | Contact CTA | Contact Subtext | `contactSubtext` | `Textarea` | Enquiry call-to-action body |
  | Telemetry | Default FOM | `telemetryFom` | `Numeric` (or `Decimal`) | e.g. 1800 |
  | Telemetry | Default SNR | `telemetrySnr` | `Decimal` | e.g. 28.5 |
  | Telemetry | Default Resolution | `telemetryResolution` | `Numeric` | e.g. 64 |

---

### 2. `categoryPage` (Category Page)
- **Name**: `Category Page`
- **Alias**: `categoryPage`
- **Permissions**: Allowed under `homePage`
- **Content Delivery API**: Enabled
- **Properties**:
  | Group | Property Name | Alias | Data Type | Notes |
  |---|---|---|---|---|
  | Details | Category Slug | `categorySlug` | `Textstring` | e.g. `monocular-nightvision`, `binocular-nightvision`, `panoramic-night-vision`, `infrared-lasers`, `infrared-illuminators` |
  | Details | Category Name | `categoryName` | `Textstring` | Full title (e.g. "Monocular Nightvision") |
  | Details | Short Name | `shortName` | `Textstring` | Navigation pill label (e.g. "Monoculars") |
  | Details | Blurb | `blurb` | `Textarea` | Short summary for cards |
  | Details | Full Description | `description` | `Textarea` | Full page category description |
  | Media | Category Image | `image` | `Media Picker 3` | Representative tactical image |
  | Media | Image Alt Text | `imageAlt` | `Textstring` | Accessible image description |
  | SEO | Meta Title | `metaTitle` | `Textstring` | Custom browser title |
  | SEO | Meta Description | `metaDescription` | `Textarea` | Search snippet |

---

### 3. `productPage` (Product Page)
- **Name**: `Product Page`
- **Alias**: `productPage`
- **Permissions**: Allowed under `categoryPage` or `homePage`
- **Content Delivery API**: Enabled
- **Properties**:
  | Group | Property Name | Alias | Data Type | Notes |
  |---|---|---|---|---|
  | General | Product Slug | `productSlug` | `Textstring` | e.g. `icarus-dual-tube-nvg` |
  | General | Product Name | `productName` | `Textstring` | e.g. "Icarus Dual-Tube NVG" |
  | General | Category Slug | `category` | `Textstring` | Matches parent category slug |
  | General | Category Name | `categoryName` | `Textstring` | Display category name |
  | General | Tagline | `tagline` | `Textstring` | Brief one-liner |
  | General | Summary | `summary` | `Textarea` | Catalog card summary |
  | General | Full Overview | `overview` | `Textarea` or `Rich Text` | Detailed product narrative |
  | Media | Primary Image | `primaryImage` | `Media Picker 3` | Main hero product photography |
  | Media | Image Alt Text | `imageAlt` | `Textstring` | Accessible description |
  | Media | Gallery Images | `galleryImages` | `Media Picker 3` (Multiple) | Gallery thumbnails & views |
  | Content | Features | `features` | `Icarus - Features Block List` | Repeatable feature bullets |
  | Content | Benefits | `benefits` | `Icarus - Benefits Block List` | Operational benefit points |
  | Content | Applications | `applications` | `Icarus - Applications Block List` | Field deployment scenarios |
  | Content | Specifications | `specs` | `Icarus - Product Specs Block List` | Technical key/value pairs |
  | Content | Accessories | `accessories` | `Icarus - Features Block List` | In-box kit accessories |
  | Flags | Is Popular | `isPopular` | `True/False` | Featured highlight |
  | Flags | Is New | `isNew` | `True/False` | "New Arrival" badge |
  | Telemetry | FOM Rating | `fomRating` | `Numeric` | e.g. 1800 |
  | Telemetry | SNR Value | `snrValue` | `Decimal` | e.g. 28.5 |
  | Telemetry | Resolution (lp/mm) | `resolutionLpmm` | `Numeric` | e.g. 64 |
  | SEO | Meta Title | `metaTitle` | `Textstring` | Head title tag |
  | SEO | Meta Description | `metaDescription` | `Textarea` | Head meta description |

---

### 4. `blogPost` (Field Notes / Guide Article)
- **Name**: `Blog Post`
- **Alias**: `blogPost`
- **Permissions**: Allowed under `homePage`
- **Content Delivery API**: Enabled
- **Properties**:
  | Group | Property Name | Alias | Data Type | Notes |
  |---|---|---|---|---|
  | Details | Post Slug | `postSlug` | `Textstring` | URL slug |
  | Details | Title | `title` | `Textstring` | Article title |
  | Details | Category | `category` | `Textstring` | "Guide", "Technical", "Field Maintenance" |
  | Details | Read Time | `readTime` | `Textstring` | e.g. "5 min read" |
  | Details | Publish Date | `publishDate` | `Date / Time` | Display date |
  | Details | Author | `author` | `Textstring` | e.g. "Technical Director" |
  | Media | Featured Image | `featuredImage` | `Media Picker 3` | Header banner image |
  | Content | Summary | `summary` | `Textarea` | Card lead |
  | Content | Body Content | `bodyContent` | `Rich Text Editor` | Article narrative |

---

## 5. Delivery API Verification
Once configured and published in the Umbraco backoffice:
1. Request categories:
   ```bash
   curl "http://localhost:19116/umbraco/delivery/api/v2/content?filter=contentType:categoryPage"
   ```
2. Request products:
   ```bash
   curl "http://localhost:19116/umbraco/delivery/api/v2/content?filter=contentType:productPage"
   ```
3. Request single item:
   ```bash
   curl "http://localhost:19116/umbraco/delivery/api/v2/content/item/products/icarus-dual-tube-nvg"
   ```

The React frontend automatically consumes this output and transparently falls back to local data if any item is unpublished or unavailable.
