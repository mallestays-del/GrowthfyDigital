import { useEffect } from 'react';

export const SEO = ({ 
  title = "Growthify Digital - Website Development & Digital Marketing Agency Mumbai",
  description = "Leading digital agency in Mumbai offering website development, mobile app development, landing page design, SEO optimization, paid ads, and marketing automation.",
  keywords = "website development mumbai, mobile app development, digital marketing agency, SEO services, paid ads",
  image = "https://images.unsplash.com/photo-1573164713988-8665fc963095",
  type = "website"
}) => {
  const currentUrl = typeof window !== 'undefined' ? window.location.origin : "https://agency-accelerator-2.preview.emergentagent.com";

  useEffect(() => {
    // Update document title
    document.title = title;

    // Update meta tags
    const metaTags = [
      { name: 'description', content: description },
      { name: 'keywords', content: keywords },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:image', content: image },
      { property: 'og:url', content: currentUrl },
      { property: 'og:type', content: type },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: image },
      { name: 'twitter:url', content: currentUrl }
    ];

    metaTags.forEach(({ name, property, content }) => {
      const attr = name ? 'name' : 'property';
      const value = name || property;
      
      let element = document.querySelector(`meta[${attr}="${value}"]`);
      
      if (element) {
        element.setAttribute('content', content);
      } else {
        element = document.createElement('meta');
        element.setAttribute(attr, value);
        element.setAttribute('content', content);
        document.head.appendChild(element);
      }
    });

    // Update canonical link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', currentUrl);
    } else {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      canonical.setAttribute('href', currentUrl);
      document.head.appendChild(canonical);
    }
  }, [title, description, keywords, image, type, currentUrl]);

  return null;
};
