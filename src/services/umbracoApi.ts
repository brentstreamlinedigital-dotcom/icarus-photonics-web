/**
 * Icarus Photonics — Umbraco 18 Content Delivery API v2 Client
 * 
 * High-performance, typed headless API service layer with built-in
 * zero-downtime offline fallbacks.
 */

import type {
  UmbracoApiItem,
  UmbracoPagedResponse,
  UmbracoMediaItem,
  UmbracoProductProperties,
  UmbracoCategoryProperties,
  UmbracoBlogPostProperties,
  UmbracoHomePageProperties,
  ProductItem,
  CategoryItem,
  BlogPostItem,
  HomePageContent,
  ProductSpecPair
} from '../types/umbraco';

import {
  FALLBACK_CATEGORIES,
  FALLBACK_PRODUCTS,
  FALLBACK_BLOG_POSTS,
  FALLBACK_HOMEPAGE
} from './fallbackData';

// API Base URL configuration
const DEFAULT_UMBRACO_URL = 'http://localhost:19116';

export const getUmbracoBaseUrl = (): string => {
  // Vite environment variable
  if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_UMBRACO_API_URL) {
    return import.meta.env.VITE_UMBRACO_API_URL.replace(/\/+$/, '');
  }
  // Node / Window environment fallback
  if (typeof window !== 'undefined' && (window as unknown as { __UMBRACO_API_URL__?: string }).__UMBRACO_API_URL__) {
    return (window as unknown as { __UMBRACO_API_URL__: string }).__UMBRACO_API_URL__.replace(/\/+$/, '');
  }
  return DEFAULT_UMBRACO_URL;
};

const REQUEST_TIMEOUT_MS = 4000;

/**
 * Fetch wrapper with timeout and resilience
 */
async function fetchWithTimeout(url: string, options: RequestInit = {}): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        'Accept': 'application/json',
        ...(options.headers || {})
      }
    });
    return response;
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * Normalizes absolute or relative media URLs from Umbraco
 */
export function resolveMediaUrl(media: UmbracoMediaItem[] | UmbracoMediaItem | string | undefined, fallbackUrl = ''): string {
  if (!media) return fallbackUrl;

  let rawUrl = '';
  if (typeof media === 'string') {
    rawUrl = media;
  } else if (Array.isArray(media) && media.length > 0) {
    rawUrl = media[0]?.url || '';
  } else if (typeof media === 'object' && 'url' in media) {
    rawUrl = (media as UmbracoMediaItem).url || '';
  }

  if (!rawUrl) return fallbackUrl;
  if (rawUrl.startsWith('http://') || rawUrl.startsWith('https://') || rawUrl.startsWith('//')) {
    return rawUrl;
  }

  const base = getUmbracoBaseUrl();
  return `${base}${rawUrl.startsWith('/') ? '' : '/'}${rawUrl}`;
}

/**
 * Extracts string array or block list items from Umbraco properties
 */
function extractStringList(val: unknown, fallback: string[] = []): string[] {
  if (!val) return fallback;
  if (Array.isArray(val)) {
    return val.map(item => {
      if (typeof item === 'string') return item;
      if (typeof item === 'object' && item !== null) {
        return (item as Record<string, unknown>).featureText as string ||
               (item as Record<string, unknown>).benefitText as string ||
               (item as Record<string, unknown>).applicationText as string ||
               (item as Record<string, unknown>).accessoryName as string ||
               String(item);
      }
      return String(item);
    });
  }
  if (typeof val === 'object' && val !== null && 'items' in val) {
    const items = (val as { items: Array<{ content?: Record<string, unknown> }> }).items;
    return items.map(i => {
      const c = i.content || {};
      return (c.featureText || c.benefitText || c.applicationText || c.accessoryName || '') as string;
    }).filter(Boolean);
  }
  return fallback;
}

/**
 * Extracts key-value spec pairs from Umbraco properties
 */
function extractSpecs(val: unknown, fallback: ProductSpecPair[] = []): ProductSpecPair[] {
  if (!val) return fallback;
  if (Array.isArray(val)) {
    return val.map(item => {
      if (typeof item === 'object' && item !== null && 'label' in item && 'value' in item) {
        return item as ProductSpecPair;
      }
      return { label: 'Specification', value: String(item) };
    });
  }
  if (typeof val === 'object' && val !== null && 'items' in val) {
    const items = (val as { items: Array<{ content?: { label?: string; value?: string } }> }).items;
    return items.map(i => ({
      label: i.content?.label || '',
      value: i.content?.value || ''
    })).filter(s => s.label.length > 0);
  }
  return fallback;
}

// ============================================================================
// Public API Methods (with Safe Fallbacks)
// ============================================================================

/**
 * Fetches all product categories
 */
export async function fetchCategories(): Promise<CategoryItem[]> {
  try {
    const base = getUmbracoBaseUrl();
    const url = `${base}/umbraco/delivery/api/v2/content?filter=contentType:categoryPage&take=50`;
    const res = await fetchWithTimeout(url);

    if (res.ok) {
      const data: UmbracoPagedResponse<UmbracoApiItem<UmbracoCategoryProperties, 'categoryPage'>> = await res.json();
      if (data && data.items && data.items.length > 0) {
        return data.items.map(item => {
          const props = item.properties || ({} as UmbracoCategoryProperties);
          const slug = props.categorySlug || item.route.path.replace(/^\/|\/$/g, '').split('/').pop() || item.name.toLowerCase().replace(/\s+/g, '-');
          return {
            slug,
            name: props.categoryName || item.name,
            shortName: props.shortName || props.categoryName || item.name,
            blurb: props.blurb || '',
            description: props.description || '',
            image: resolveMediaUrl(props.image, ''),
            imageAlt: props.imageAlt || item.name,
            metaTitle: props.metaTitle,
            metaDescription: props.metaDescription
          };
        });
      }
    }
  } catch (err) {
    // Graceful offline fallback
    if (typeof process !== 'undefined' && process.env?.NODE_ENV === 'development') {
      console.warn('[UmbracoApi] Umbraco CMS unreachable. Using safe fallback categories.', err);
    }
  }

  return FALLBACK_CATEGORIES;
}

/**
 * Fetches all products, optionally filtered by category slug
 */
export async function fetchProducts(categorySlug?: string): Promise<ProductItem[]> {
  try {
    const base = getUmbracoBaseUrl();
    let url = `${base}/umbraco/delivery/api/v2/content?filter=contentType:productPage&take=100`;
    if (categorySlug) {
      url += `&filter=category:${encodeURIComponent(categorySlug)}`;
    }
    const res = await fetchWithTimeout(url);

    if (res.ok) {
      const data: UmbracoPagedResponse<UmbracoApiItem<UmbracoProductProperties, 'productPage'>> = await res.json();
      if (data && data.items && data.items.length > 0) {
        const normalized = data.items.map(item => {
          const props = item.properties || ({} as UmbracoProductProperties);
          const slug = props.productSlug || item.route.path.replace(/^\/|\/$/g, '').split('/').pop() || item.name.toLowerCase().replace(/\s+/g, '-');
          
          let galleryUrls: string[] = [];
          if (Array.isArray(props.galleryImages)) {
            galleryUrls = props.galleryImages.map(img => resolveMediaUrl(img));
          }

          return {
            slug,
            name: props.productName || item.name,
            category: props.category || '',
            categoryName: props.categoryName || '',
            tagline: props.tagline || '',
            summary: props.summary || '',
            overview: props.overview || '',
            image: resolveMediaUrl(props.primaryImage),
            imageAlt: props.imageAlt || item.name,
            gallery: galleryUrls,
            features: extractStringList(props.features),
            benefits: extractStringList(props.benefits),
            applications: extractStringList(props.applications),
            specs: extractSpecs(props.specs),
            accessories: extractStringList(props.accessories),
            isPopular: Boolean(props.isPopular),
            isNew: Boolean(props.isNew),
            fomRating: props.fomRating,
            snrValue: props.snrValue,
            resolutionLpmm: props.resolutionLpmm,
            metaTitle: props.metaTitle,
            metaDescription: props.metaDescription
          };
        });

        if (categorySlug) {
          return normalized.filter(p => p.category === categorySlug);
        }
        return normalized;
      }
    }
  } catch (err) {
    if (typeof process !== 'undefined' && process.env?.NODE_ENV === 'development') {
      console.warn('[UmbracoApi] Umbraco CMS unreachable. Using safe fallback products.', err);
    }
  }

  // Fallback
  if (categorySlug) {
    return FALLBACK_PRODUCTS.filter(p => p.category === categorySlug);
  }
  return FALLBACK_PRODUCTS;
}

/**
 * Fetches single product by slug
 */
export async function fetchProductBySlug(slug: string): Promise<ProductItem | null> {
  try {
    const base = getUmbracoBaseUrl();
    const url = `${base}/umbraco/delivery/api/v2/content/item/products/${encodeURIComponent(slug)}`;
    const res = await fetchWithTimeout(url);

    if (res.ok) {
      const item: UmbracoApiItem<UmbracoProductProperties, 'productPage'> = await res.json();
      if (item && item.properties) {
        const props = item.properties;
        let galleryUrls: string[] = [];
        if (Array.isArray(props.galleryImages)) {
          galleryUrls = props.galleryImages.map(img => resolveMediaUrl(img));
        }

        return {
          slug: props.productSlug || slug,
          name: props.productName || item.name,
          category: props.category || '',
          categoryName: props.categoryName || '',
          tagline: props.tagline || '',
          summary: props.summary || '',
          overview: props.overview || '',
          image: resolveMediaUrl(props.primaryImage),
          imageAlt: props.imageAlt || item.name,
          gallery: galleryUrls,
          features: extractStringList(props.features),
          benefits: extractStringList(props.benefits),
          applications: extractStringList(props.applications),
          specs: extractSpecs(props.specs),
          accessories: extractStringList(props.accessories),
          isPopular: Boolean(props.isPopular),
          isNew: Boolean(props.isNew),
          fomRating: props.fomRating,
          snrValue: props.snrValue,
          resolutionLpmm: props.resolutionLpmm,
          metaTitle: props.metaTitle,
          metaDescription: props.metaDescription
        };
      }
    }
  } catch {
    // fall through to local fallback
  }

  // Fallback search
  const found = FALLBACK_PRODUCTS.find(p => p.slug === slug);
  return found || null;
}

/**
 * Fetches all blog posts
 */
export async function fetchBlogPosts(): Promise<BlogPostItem[]> {
  try {
    const base = getUmbracoBaseUrl();
    const url = `${base}/umbraco/delivery/api/v2/content?filter=contentType:blogPost&take=50`;
    const res = await fetchWithTimeout(url);

    if (res.ok) {
      const data: UmbracoPagedResponse<UmbracoApiItem<UmbracoBlogPostProperties, 'blogPost'>> = await res.json();
      if (data && data.items && data.items.length > 0) {
        return data.items.map(item => {
          const props = item.properties || ({} as UmbracoBlogPostProperties);
          const slug = props.postSlug || item.route.path.replace(/^\/|\/$/g, '').split('/').pop() || item.name.toLowerCase().replace(/\s+/g, '-');
          return {
            slug,
            title: props.title || item.name,
            category: props.category || 'Article',
            readTime: props.readTime || '5 min read',
            date: props.publishDate || item.createDate,
            image: resolveMediaUrl(props.featuredImage, ''),
            summary: props.summary || '',
            content: props.bodyContent || '',
            author: props.author
          };
        });
      }
    }
  } catch {
    // fall through
  }

  return FALLBACK_BLOG_POSTS;
}

/**
 * Fetches homepage copy and defaults
 */
export async function fetchHomePage(): Promise<HomePageContent> {
  try {
    const base = getUmbracoBaseUrl();
    const url = `${base}/umbraco/delivery/api/v2/content/item/`;
    const res = await fetchWithTimeout(url);

    if (res.ok) {
      const item: UmbracoApiItem<UmbracoHomePageProperties, 'homePage'> = await res.json();
      if (item && item.properties) {
        const p = item.properties;
        return {
          heroTagline: p.heroTagline || FALLBACK_HOMEPAGE.heroTagline,
          heroHeadline: p.heroHeadline || FALLBACK_HOMEPAGE.heroHeadline,
          heroSubtext: p.heroSubtext || FALLBACK_HOMEPAGE.heroSubtext,
          heroScopePrompt: p.heroScopePrompt || FALLBACK_HOMEPAGE.heroScopePrompt,
          section01Title: p.section01Title || FALLBACK_HOMEPAGE.section01Title,
          section01Body: p.section01Body || FALLBACK_HOMEPAGE.section01Body,
          section02Title: p.section02Title || FALLBACK_HOMEPAGE.section02Title,
          section02Body: p.section02Body || FALLBACK_HOMEPAGE.section02Body,
          section03Title: p.section03Title || FALLBACK_HOMEPAGE.section03Title,
          section03Body: p.section03Body || FALLBACK_HOMEPAGE.section03Body,
          section04Title: p.section04Title || FALLBACK_HOMEPAGE.section04Title,
          section04Body: p.section04Body || FALLBACK_HOMEPAGE.section04Body,
          contactHeading: p.contactHeading || FALLBACK_HOMEPAGE.contactHeading,
          contactSubtext: p.contactSubtext || FALLBACK_HOMEPAGE.contactSubtext,
          telemetryDefaults: {
            ...FALLBACK_HOMEPAGE.telemetryDefaults,
            fom: p.telemetryFom ?? FALLBACK_HOMEPAGE.telemetryDefaults.fom,
            snr: p.telemetrySnr ?? FALLBACK_HOMEPAGE.telemetryDefaults.snr,
            resolution: p.telemetryResolution ?? FALLBACK_HOMEPAGE.telemetryDefaults.resolution
          }
        };
      }
    }
  } catch {
    // fall through
  }

  return FALLBACK_HOMEPAGE;
}
