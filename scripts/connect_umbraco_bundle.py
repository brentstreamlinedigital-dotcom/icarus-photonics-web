import re

BUNDLE_PATH = 'icarus-photonics-web-dpfx.bolt.host/assets/index-BxJvU6ii.js'

with open(BUNDLE_PATH, 'r', encoding='utf-8') as f:
    content = f.read()

# Locate category declaration
# It looks like: ]})}const $s=[{"slug": "monocular-nightvision",
cat_match = re.search(r'const\s+\$s\s*=\s*\[\{"slug":\s*"monocular-nightvision"', content)
if not cat_match:
    raise Exception("Could not find category declaration in bundle!")

cat_start = cat_match.start()
print("Found category declaration at:", cat_start)

# Locate Cs declaration
cs_match = re.search(r'Cs\s*=\s*Object\.fromEntries\(An\.map\(i=>\[i\.slug,i\]\)\);', content)
if not cs_match:
    raise Exception("Could not find Cs declaration in bundle!")

cs_end = cs_match.end()
print("Found Cs declaration end at:", cs_end)

# Let's inspect the declaration block:
# Currently: const $s=[...],kf=Object.fromEntries($s.map(i=>[i.slug,i])),An=[...],Cs=Object.fromEntries(An.map(i=>[i.slug,i]));
# We want to change const $s to let $s, and add let kf, let An, let Cs, and attach our Umbraco Content Delivery API synchronization engine right after Cs!

snippet = content[cat_start:cat_start+20]
print("Snippet at cat_start:", repr(snippet))

# Replace 'const $s' with 'let $s'
content = content[:cat_start] + "let $s" + content[cat_start + len("const $s"):]

# Now find ',kf=' and ',An=' and ',Cs='
# In JavaScript: let $s=[...],kf=...,An=...,Cs=...; is valid (all will be 'let')!
# But let's verify if blogPosts is also declared with const
blog_match = re.search(r'const\s+blogPosts\s*=\s*\[', content)
if blog_match:
    b_start = blog_match.start()
    content = content[:b_start] + "let blogPosts" + content[b_start + len("const blogPosts"):]
    print("Changed const blogPosts to let blogPosts")

# Now let's craft the Umbraco Content Delivery sync function to inject right after Cs declaration
sync_engine = """
/* Headless Umbraco 18 Content Delivery API v2 Integration */
(function __initUmbracoDeliveryApi() {
  const isBrowser = typeof window !== "undefined";
  if (!isBrowser) return;

  const getApiUrl = () => {
    if (window.__UMBRACO_API_URL__) return window.__UMBRACO_API_URL__.replace(/\\/+$/, "");
    try {
      const stored = window.localStorage && window.localStorage.getItem("VITE_UMBRACO_API_URL");
      if (stored) return stored.replace(/\\/+$/, "");
    } catch (e) {}
    if (typeof import.meta !== "undefined" && import.meta.env && import.meta.env.VITE_UMBRACO_API_URL) {
      return import.meta.env.VITE_UMBRACO_API_URL.replace(/\\/+$/, "");
    }
    // If running directly on the Umbraco host (e.g. localhost:19116), use same-origin relative path
    if (window.location && (window.location.port === "19116" || window.location.port === "44396")) {
      return "";
    }
    return "http://localhost:19116";
  };

  const resolveUrl = (base, media) => {
    if (!media) return "";
    let u = typeof media === "string" ? media : (Array.isArray(media) && media[0]?.url) || media.url || "";
    if (!u) return "";
    if (u.startsWith("http://") || u.startsWith("https://") || u.startsWith("//")) return u;
    return base ? (base + (u.startsWith("/") ? "" : "/") + u) : u;
  };

  async function syncFromUmbraco() {
    const base = getApiUrl();
    try {
      const [catRes, prodRes, blogRes] = await Promise.allSettled([
        fetch(base + "/umbraco/delivery/api/v2/content?filter=contentType:categoryPage&take=50", { headers: { Accept: "application/json" } }),
        fetch(base + "/umbraco/delivery/api/v2/content?filter=contentType:productPage&take=100", { headers: { Accept: "application/json" } }),
        fetch(base + "/umbraco/delivery/api/v2/content?filter=contentType:blogPost&take=50", { headers: { Accept: "application/json" } })
      ]);

      let updated = false;

      // 1. Process Categories
      if (catRes.status === "fulfilled" && catRes.value.ok) {
        const catData = await catRes.value.json();
        if (catData && catData.items && catData.items.length > 0) {
          const cmsCats = catData.items.map(item => {
            const p = item.properties || {};
            const slug = p.categorySlug || item.route?.path?.replace(/^\\/|\\/$/g, "").split("/").pop() || item.name.toLowerCase().replace(/\\s+/g, "-");
            return {
              slug,
              name: p.categoryName || item.name,
              shortName: p.shortName || p.categoryName || item.name,
              blurb: p.blurb || "",
              description: p.description || "",
              image: resolveUrl(base, p.image),
              imageAlt: p.imageAlt || item.name
            };
          });
          if (cmsCats.length > 0) {
            $s.splice(0, $s.length, ...cmsCats);
            for (const k in kf) delete kf[k];
            Object.assign(kf, Object.fromEntries($s.map(i => [i.slug, i])));
            updated = true;
          }
        }
      }

      // 2. Process Products
      if (prodRes.status === "fulfilled" && prodRes.value.ok) {
        const prodData = await prodRes.value.json();
        if (prodData && prodData.items && prodData.items.length > 0) {
          const cmsProds = prodData.items.map(item => {
            const p = item.properties || {};
            const slug = p.productSlug || item.route?.path?.replace(/^\\/|\\/$/g, "").split("/").pop() || item.name.toLowerCase().replace(/\\s+/g, "-");
            const gallery = Array.isArray(p.galleryImages) ? p.galleryImages.map(img => resolveUrl(base, img)) : [];
            const features = Array.isArray(p.features) ? p.features.map(f => typeof f === "object" ? (f.featureText || String(f)) : String(f)) : [];
            const benefits = Array.isArray(p.benefits) ? p.benefits.map(b => typeof b === "object" ? (b.benefitText || String(b)) : String(b)) : [];
            const applications = Array.isArray(p.applications) ? p.applications.map(a => typeof a === "object" ? (a.applicationText || String(a)) : String(a)) : [];
            const specs = Array.isArray(p.specs) ? p.specs.map(s => typeof s === "object" ? s : { label: "Spec", value: String(s) }) : [];
            const accessories = Array.isArray(p.accessories) ? p.accessories.map(a => typeof a === "object" ? (a.accessoryName || String(a)) : String(a)) : [];

            return {
              slug,
              name: p.productName || item.name,
              category: p.category || "",
              categoryName: p.categoryName || "",
              tagline: p.tagline || "",
              summary: p.summary || "",
              overview: p.overview || "",
              image: resolveUrl(base, p.primaryImage),
              imageAlt: p.imageAlt || item.name,
              gallery: gallery.length > 0 ? gallery : [resolveUrl(base, p.primaryImage)].filter(Boolean),
              features,
              benefits,
              applications,
              specs,
              accessories,
              isPopular: Boolean(p.isPopular),
              isNew: Boolean(p.isNew),
              fomRating: p.fomRating,
              snrValue: p.snrValue,
              resolutionLpmm: p.resolutionLpmm
            };
          });
          if (cmsProds.length > 0) {
            An.splice(0, An.length, ...cmsProds);
            for (const k in Cs) delete Cs[k];
            Object.assign(Cs, Object.fromEntries(An.map(i => [i.slug, i])));
            updated = true;
          }
        }
      }

      // 3. Process Blog Posts
      if (blogRes.status === "fulfilled" && blogRes.value.ok) {
        const blogData = await blogRes.value.json();
        if (blogData && blogData.items && blogData.items.length > 0) {
          const cmsBlogs = blogData.items.map(item => {
            const p = item.properties || {};
            const slug = p.postSlug || item.route?.path?.replace(/^\\/|\\/$/g, "").split("/").pop() || item.name.toLowerCase().replace(/\\s+/g, "-");
            return {
              slug,
              title: p.title || item.name,
              category: p.category || "Article",
              readTime: p.readTime || "5 min read",
              date: p.publishDate || item.createDate,
              image: resolveUrl(base, p.featuredImage),
              summary: p.summary || "",
              content: p.bodyContent || ""
            };
          });
          if (cmsBlogs.length > 0 && typeof blogPosts !== "undefined") {
            blogPosts.splice(0, blogPosts.length, ...cmsBlogs);
            updated = true;
          }
        }
      }

      if (updated) {
        window.dispatchEvent(new CustomEvent("umbraco:content:updated", {
          detail: { categories: $s, products: An, blogPosts: typeof blogPosts !== "undefined" ? blogPosts : [] }
        }));
      }
    } catch (err) {
      // Seamless silent fallback - local hardcoded dataset remains active with zero downtime
    }
  }

  // Initial sync & expose on window for debugging or manual revalidation
  window.__syncUmbracoContentDelivery = syncFromUmbraco;
  syncFromUmbraco();
})();
"""

# Find cs_match again in case positions shifted
cs_match = re.search(r'Cs\s*=\s*Object\.fromEntries\(An\.map\(i=>\[i\.slug,i\]\)\);', content)
target_idx = cs_match.end()
content = content[:target_idx] + sync_engine + content[target_idx:]

with open(BUNDLE_PATH, 'w', encoding='utf-8') as f:
    f.write(content)

print("Successfully injected Umbraco Content Delivery API synchronization engine into bundle!")
