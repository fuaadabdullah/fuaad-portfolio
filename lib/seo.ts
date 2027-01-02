export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Fuaad Abdullah",
  "url": "https://heyimfuaad.is-a.dev/profile",
  "@id": "https://heyimfuaad.is-a.dev/profile#person",
  "mainEntityOfPage": "https://heyimfuaad.is-a.dev/profile",
  "email": "mailto:ayahos.dev@gmail.com",
  "image": "https://heyimfuaad.is-a.dev/fuaad-professional-portrait.jpg",
  "description": "Atlanta-area software developer and current undergraduate student at Georgia State University.",
  "knowsAbout": ["software engineering", "web development", "AI tools", "data analysis", "financial software"],
  "jobTitle": "Software Developer",
  "affiliation": {"@type":"Organization","name":"Georgia State University"},
  "sameAs": [
    "https://www.linkedin.com/in/fuaadabdullah",
    "https://github.com/fuaadabdullah"
  ]
};

export const servicesJsonLd = (
  services: Array<{ title: string; slug: string }>,
): Record<string, unknown> => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  "itemListElement": services.map((s, i) => ({
    "@type": "Service",
    "position": i + 1,
    "name": s.title,
    "serviceType": s.slug,
    "provider": {
      "@type": "Person",
      "name": "Fuaad Abdullah"
    }
  }))
});
