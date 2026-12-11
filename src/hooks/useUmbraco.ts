/**
 * Icarus Photonics — React Hooks for Umbraco Content Delivery API v2
 * 
 * Provides reactive data fetching with automatic local fallback,
 * caching, and loading/error states.
 */

import { useState, useEffect } from 'react';
import type {
  ProductItem,
  CategoryItem,
  BlogPostItem,
  HomePageContent
} from '../types/umbraco';
import {
  fetchCategories,
  fetchProducts,
  fetchProductBySlug,
  fetchBlogPosts,
  fetchHomePage
} from '../services/umbracoApi';
import {
  FALLBACK_CATEGORIES,
  FALLBACK_PRODUCTS,
  FALLBACK_BLOG_POSTS,
  FALLBACK_HOMEPAGE
} from '../services/fallbackData';

/**
 * Hook to retrieve all product categories
 */
export function useCategories(): { categories: CategoryItem[]; loading: boolean } {
  const [categories, setCategories] = useState<CategoryItem[]>(FALLBACK_CATEGORIES);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    fetchCategories().then(data => {
      if (mounted) {
        setCategories(data);
        setLoading(false);
      }
    }).catch(() => {
      if (mounted) setLoading(false);
    });
    return () => { mounted = false; };
  }, []);

  return { categories, loading };
}

/**
 * Hook to retrieve products, optionally filtered by category slug
 */
export function useProducts(categorySlug?: string): { products: ProductItem[]; loading: boolean } {
  const [products, setProducts] = useState<ProductItem[]>(() => {
    if (categorySlug) {
      return FALLBACK_PRODUCTS.filter(p => p.category === categorySlug);
    }
    return FALLBACK_PRODUCTS;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    fetchProducts(categorySlug).then(data => {
      if (mounted) {
        setProducts(data);
        setLoading(false);
      }
    }).catch(() => {
      if (mounted) setLoading(false);
    });
    return () => { mounted = false; };
  }, [categorySlug]);

  return { products, loading };
}

/**
 * Hook to retrieve a single product by slug
 */
export function useProduct(slug: string): { product: ProductItem | null; loading: boolean } {
  const [product, setProduct] = useState<ProductItem | null>(() => {
    return FALLBACK_PRODUCTS.find(p => p.slug === slug) || null;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    fetchProductBySlug(slug).then(data => {
      if (mounted) {
        setProduct(data);
        setLoading(false);
      }
    }).catch(() => {
      if (mounted) setLoading(false);
    });
    return () => { mounted = false; };
  }, [slug]);

  return { product, loading };
}

/**
 * Hook to retrieve blog articles
 */
export function useBlogPosts(): { posts: BlogPostItem[]; loading: boolean } {
  const [posts, setPosts] = useState<BlogPostItem[]>(FALLBACK_BLOG_POSTS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    fetchBlogPosts().then(data => {
      if (mounted) {
        setPosts(data);
        setLoading(false);
      }
    }).catch(() => {
      if (mounted) setLoading(false);
    });
    return () => { mounted = false; };
  }, []);

  return { posts, loading };
}

/**
 * Hook to retrieve homepage CMS copy and telemetry defaults
 */
export function useHomePage(): { content: HomePageContent; loading: boolean } {
  const [content, setContent] = useState<HomePageContent>(FALLBACK_HOMEPAGE);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    fetchHomePage().then(data => {
      if (mounted) {
        setContent(data);
        setLoading(false);
      }
    }).catch(() => {
      if (mounted) setLoading(false);
    });
    return () => { mounted = false; };
  }, []);

  return { content, loading };
}
