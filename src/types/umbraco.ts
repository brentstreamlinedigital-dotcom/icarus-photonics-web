/**
 * Icarus Photonics — Umbraco 18 Headless CMS Type Definitions
 * 
 * Strict TypeScript models matching Umbraco Content Delivery API v2 output
 * and normalized frontend domain interfaces.
 */

// ============================================================================
// Umbraco Content Delivery API v2 Standard Contracts
// ============================================================================

export interface UmbracoRoute {
  path: string;
  startItem: {
    id: string;
    path: string;
  };
}

export interface UmbracoMediaCrop {
  alias: string;
  width: number;
  height: number;
  coordinates?: {
    x1: number;
    y1: number;
    x2: number;
    y2: number;
  };
}

export interface UmbracoMediaItem {
  id: string;
  name: string;
  mediaType: string;
  url: string;
  extension?: string;
  width?: number;
  height?: number;
  bytes?: number;
  focalPoint?: {
    left: number;
    top: number;
  };
  crops?: UmbracoMediaCrop[];
}

export interface UmbracoApiItem<TProperties = Record<string, unknown>, TContentType extends string = string> {
  id: string;
  name: string;
  contentType: TContentType;
  createDate: string;
  updateDate: string;
  route: UmbracoRoute;
  properties: TProperties;
  cultures?: Record<string, { route: UmbracoRoute }>;
}

export interface UmbracoPagedResponse<T = UmbracoApiItem> {
  total: number;
  items: T[];
}

// ============================================================================
// Repeatable Element Types (Block List / Nested Content)
// ============================================================================

export interface ProductSpecPair {
  label: string;
  value: string;
}

export interface ApplicationItem {
  num: string;
  tag: string;
  title: string;
  body: string;
  gear: string;
  category: ProductCategorySlug;
}

export interface TelemetryDefaults {
  fom: number;
  snr: number;
  resolution: number;
  gain: number;
  batteryPercent: number;
  reticle: string;
  phosphorDefault: 'nvg' | 'white' | 'thermal' | 'blend';
  latitude: string;
  longitude: string;
  heading: string;
}

// ============================================================================
// Category Content Models
// ============================================================================

export type ProductCategorySlug =
  | 'monocular-nightvision'
  | 'binocular-nightvision'
  | 'panoramic-night-vision'
  | 'infrared-lasers'
  | 'infrared-illuminators';

export interface CategoryItem {
  slug: ProductCategorySlug | string;
  name: string;
  shortName: string;
  blurb: string;
  description: string;
  image: string;
  imageAlt: string;
  metaTitle?: string;
  metaDescription?: string;
}

export interface UmbracoCategoryProperties {
  categorySlug: string;
  categoryName: string;
  shortName: string;
  blurb: string;
  description: string;
  image?: UmbracoMediaItem[] | string;
  imageAlt?: string;
  metaTitle?: string;
  metaDescription?: string;
}

export type UmbracoCategoryApiItem = UmbracoApiItem<UmbracoCategoryProperties, 'categoryPage'>;

// ============================================================================
// Product Content Models
// ============================================================================

export interface ProductItem {
  slug: string;
  name: string;
  category: ProductCategorySlug | string;
  categoryName: string;
  tagline: string;
  summary: string;
  overview: string;
  image: string;
  imageAlt: string;
  gallery: string[];
  features: string[];
  benefits: string[];
  applications: string[];
  specs: ProductSpecPair[];
  accessories?: string[];
  isPopular?: boolean;
  isNew?: boolean;
  fomRating?: number;
  snrValue?: number;
  resolutionLpmm?: number;
  metaTitle?: string;
  metaDescription?: string;
}

export interface UmbracoProductProperties {
  productSlug: string;
  productName: string;
  category: string; // Document picker or string alias
  categoryName?: string;
  tagline: string;
  summary: string;
  overview: string;
  primaryImage?: UmbracoMediaItem[] | string;
  imageAlt?: string;
  galleryImages?: UmbracoMediaItem[] | string[];
  features?: string[] | { items: Array<{ content: { featureText: string } }> };
  benefits?: string[] | { items: Array<{ content: { benefitText: string } }> };
  applications?: string[] | { items: Array<{ content: { applicationText: string } }> };
  specs?: ProductSpecPair[] | { items: Array<{ content: { label: string; value: string } }> };
  accessories?: string[] | { items: Array<{ content: { accessoryName: string } }> };
  isPopular?: boolean;
  isNew?: boolean;
  fomRating?: number;
  snrValue?: number;
  resolutionLpmm?: number;
  metaTitle?: string;
  metaDescription?: string;
}

export type UmbracoProductApiItem = UmbracoApiItem<UmbracoProductProperties, 'productPage'>;

// ============================================================================
// Blog & Editorial Articles
// ============================================================================

export interface BlogPostItem {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  image: string;
  summary: string;
  content: string;
  author?: string;
}

export interface UmbracoBlogPostProperties {
  postSlug: string;
  title: string;
  category: string;
  readTime: string;
  publishDate: string;
  featuredImage?: UmbracoMediaItem[] | string;
  summary: string;
  bodyContent: string;
  author?: string;
}

export type UmbracoBlogPostApiItem = UmbracoApiItem<UmbracoBlogPostProperties, 'blogPost'>;

// ============================================================================
// Technology Guide Content Models
// ============================================================================

export interface TechnologyGuideItem {
  slug: string;
  name: string;
  subtitle: string;
  body: string;
  categories: string[];
  specs: ProductSpecPair[];
}

export interface UmbracoTechnologyProperties {
  techSlug: string;
  techName: string;
  subtitle: string;
  bodyContent: string;
  relatedCategories?: string[];
  keySpecs?: ProductSpecPair[];
}

export type UmbracoTechnologyApiItem = UmbracoApiItem<UmbracoTechnologyProperties, 'technologyGuidePage'>;

// ============================================================================
// Homepage & Site Settings Models
// ============================================================================

export interface HomePageContent {
  heroTagline: string;
  heroHeadline: string;
  heroSubtext: string;
  heroScopePrompt: string;
  section01Title: string;
  section01Body: string;
  section02Title: string;
  section02Body: string;
  section03Title: string;
  section03Body: string;
  section04Title: string;
  section04Body: string;
  contactHeading: string;
  contactSubtext: string;
  telemetryDefaults: TelemetryDefaults;
}

export interface UmbracoHomePageProperties {
  heroTagline: string;
  heroHeadline: string;
  heroSubtext: string;
  heroScopePrompt?: string;
  section01Title?: string;
  section01Body?: string;
  section02Title?: string;
  section02Body?: string;
  section03Title?: string;
  section03Body?: string;
  section04Title?: string;
  section04Body?: string;
  contactHeading?: string;
  contactSubtext?: string;
  telemetryFom?: number;
  telemetrySnr?: number;
  telemetryResolution?: number;
}

export type UmbracoHomePageApiItem = UmbracoApiItem<UmbracoHomePageProperties, 'homePage'>;

// ============================================================================
// SEO & JSON-LD Schema.org Metadata
// ============================================================================

export interface SeoMetadata {
  title: string;
  description: string;
  canonicalUrl?: string;
  ogImage?: string;
  ogType?: 'website' | 'article' | 'product';
  twitterCard?: 'summary' | 'summary_large_image';
}

export interface OrganizationJsonLd {
  '@context': 'https://schema.org';
  '@type': 'Organization';
  name: string;
  legalName?: string;
  url: string;
  description: string;
  areaServed: string;
  email?: string;
  logo?: string;
}

export interface ProductJsonLd {
  '@context': 'https://schema.org';
  '@type': 'Product';
  name: string;
  image: string[];
  description: string;
  category: string;
  brand: {
    '@type': 'Brand';
    name: string;
  };
  offers: {
    '@type': 'Offer';
    availability: string;
    priceCurrency: string;
    price: string;
    priceValidUntil?: string;
  };
}

export interface BreadcrumbListJsonLd {
  '@context': 'https://schema.org';
  '@type': 'BreadcrumbList';
  itemListElement: Array<{
    '@type': 'ListItem';
    position: number;
    name: string;
    item: string;
  }>;
}
