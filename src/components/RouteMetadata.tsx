import { useEffect } from 'react';

type RouteMetadataProps = {
  title?: string;
  description?: string;
  canonical?: string;
  robots?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogUrl?: string;
  jsonLd?: Record<string, unknown>[];
};

function setMeta(selector: string, attributes: Record<string, string>) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    document.head.appendChild(element);
  }
  Object.entries(attributes).forEach(([key, value]) => element?.setAttribute(key, value));
}

export default function RouteMetadata({
  title,
  description,
  canonical,
  robots,
  ogTitle,
  ogDescription,
  ogUrl,
  jsonLd = [],
}: RouteMetadataProps) {
  useEffect(() => {
    if (title) document.title = title;
    if (description) setMeta('meta[name="description"]', { name: 'description', content: description });
    if (robots) setMeta('meta[name="robots"]', { name: 'robots', content: robots });
    if (ogTitle) setMeta('meta[property="og:title"]', { property: 'og:title', content: ogTitle });
    if (ogDescription) setMeta('meta[property="og:description"]', { property: 'og:description', content: ogDescription });
    if (ogUrl) setMeta('meta[property="og:url"]', { property: 'og:url', content: ogUrl });

    if (canonical) {
      let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        document.head.appendChild(link);
      }
      link.setAttribute('href', canonical);
    }

    document.head.querySelectorAll('script[data-lillian-route-schema="true"]').forEach((script) => script.remove());
    jsonLd.forEach((schema) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.dataset.lillianRouteSchema = 'true';
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });
  }, [title, description, canonical, robots, ogTitle, ogDescription, ogUrl, jsonLd]);

  return null;
}
