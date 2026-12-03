import { useEffect } from 'react';

const SITE = {
  origin: 'https://pointzero.com.np',
  name: 'Point Zero',
  defaultImage: 'https://pointzero.com.np/og-image.png',
};

const upsertMeta = (selector, attrs) => {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    Object.entries(attrs).forEach(([k, v]) => {
      if (k !== 'content') el.setAttribute(k, v);
    });
    document.head.appendChild(el);
  }
  if (attrs.content !== undefined) el.setAttribute('content', attrs.content);
};

const upsertLink = (rel, href, extra = {}) => {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
  Object.entries(extra).forEach(([k, v]) => el.setAttribute(k, v));
};

const upsertHreflang = (lang, href) => {
  let el = document.head.querySelector(`link[rel="alternate"][hreflang="${lang}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'alternate');
    el.setAttribute('hreflang', lang);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
};

const upsertJsonLd = (id, json) => {
  let el = document.head.querySelector(`script[type="application/ld+json"][data-id="${id}"]`);
  if (!el) {
    el = document.createElement('script');
    el.setAttribute('type', 'application/ld+json');
    el.setAttribute('data-id', id);
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(json);
};

const removeJsonLd = (id) => {
  const el = document.head.querySelector(`script[type="application/ld+json"][data-id="${id}"]`);
  if (el) el.remove();
};

export default function Seo({
  title,
  description,
  path = '/',
  image = SITE.defaultImage,
  keywords,
  type = 'website',
  noindex = false,
  jsonLd,
  breadcrumbs,
  article,
}) {
  useEffect(() => {
    const normalizedPath = path === '/' ? '/' : path.replace(/\/$/, '') || '/';
    const url = `${SITE.origin}${normalizedPath === '/' ? '/' : normalizedPath}`;
    if (title) document.title = title;

    if (description) {
      upsertMeta('meta[name="description"]', { name: 'description', content: description });
    }
    if (keywords) {
      upsertMeta('meta[name="keywords"]', { name: 'keywords', content: keywords });
    }

    upsertMeta('meta[name="robots"]', {
      name: 'robots',
      content: noindex
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    });

    upsertMeta('meta[property="og:type"]', { property: 'og:type', content: type });
    upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name', content: SITE.name });
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: title || document.title });
    if (description) upsertMeta('meta[property="og:description"]', { property: 'og:description', content: description });
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: url });
    upsertMeta('meta[property="og:image"]', { property: 'og:image', content: image });
    upsertMeta('meta[property="og:image:alt"]', { property: 'og:image:alt', content: title || SITE.name });

    upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' });
    upsertMeta('meta[name="twitter:url"]', { name: 'twitter:url', content: url });
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: title || document.title });
    if (description) upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: description });
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: image });
    upsertMeta('meta[name="twitter:image:alt"]', {
      name: 'twitter:image:alt',
      content: title || SITE.name,
    });

    const removeArticleMeta = () => {
      document.head
        .querySelectorAll(
          'meta[property="article:published_time"], meta[property="article:modified_time"], meta[property="article:author"], meta[property="article:publisher"], meta[property="article:section"], meta[property="article:tag"]',
        )
        .forEach((el) => el.remove());
    };

    if (type === 'article' && article) {
      removeArticleMeta();
      if (article.publishedTime) {
        upsertMeta('meta[property="article:published_time"]', {
          property: 'article:published_time',
          content: article.publishedTime,
        });
      }
      if (article.modifiedTime || article.publishedTime) {
        upsertMeta('meta[property="article:modified_time"]', {
          property: 'article:modified_time',
          content: article.modifiedTime || article.publishedTime,
        });
      }
      if (article.author) {
        upsertMeta('meta[property="article:author"]', {
          property: 'article:author',
          content: article.author,
        });
      }
      upsertMeta('meta[property="article:publisher"]', {
        property: 'article:publisher',
        content: `${SITE.origin}/`,
      });
      if (article.section) {
        upsertMeta('meta[property="article:section"]', {
          property: 'article:section',
          content: article.section,
        });
      }
      (article.tags || []).forEach((tag, i) => {
        const el = document.createElement('meta');
        el.setAttribute('property', 'article:tag');
        el.setAttribute('content', tag);
        el.setAttribute('data-article-tag', String(i));
        document.head.appendChild(el);
      });
    } else {
      removeArticleMeta();
    }

    upsertLink('canonical', url);
    upsertHreflang('en', url);
    upsertHreflang('en-NP', url);
    upsertHreflang('x-default', url);

    if (jsonLd) {
      upsertJsonLd(`page:${normalizedPath}`, jsonLd);
    } else {
      removeJsonLd(`page:${normalizedPath}`);
    }

    if (breadcrumbs && breadcrumbs.length) {
      upsertJsonLd(`breadcrumbs:${normalizedPath}`, {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((b, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: b.name,
          item: `${SITE.origin}${b.path}`,
        })),
      });
    } else {
      removeJsonLd(`breadcrumbs:${normalizedPath}`);
    }
  }, [title, description, path, image, keywords, type, noindex, jsonLd, breadcrumbs, article]);

  return null;
}
