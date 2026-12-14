# Project rules

- Canonical URLs use the existing `https://www.jibaroenlaluna.com` origin. AppContent supplies route-specific Helmet metadata, mapping language aliases to one preferred path; page-level Helmet tags must agree, so routes never inherit the homepage canonical.
- Keep the blog on the SPA fallback rather than a static redirect document in `public/blog/index.html`, so direct blog visits render the indexable blog page.
- Maintain the existing static sitemap with preferred public paths, retaining distinct services and consulting pages; do not add lastmod without a page-specific authoritative timestamp.