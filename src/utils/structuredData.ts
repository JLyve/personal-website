export const JASON_LINKEDIN_URL = 'https://www.linkedin.com/in/jason-lyvers/';
export const JASON_PORTRAIT_PATH = 'images/jason-portrait-window-896.webp';

const jasonName = 'Jason Lyvers';
const context = 'https://schema.org';

export type StructuredData = Record<string, unknown>;

export function articleAuthor(name: string, canonicalURL: URL, base: string) {
  const person = { '@type': 'Person', name };
  if (name !== jasonName) return person;

  const aboutURL = new URL(`${base}about/`, canonicalURL);
  return {
    ...person,
    '@id': new URL('#jason-lyvers', aboutURL).href,
    url: aboutURL.href,
  };
}

export function pageStructuredData(path: string, canonicalURL: URL, base: string): StructuredData | undefined {
  const page = { '@context': context, url: canonicalURL.href };
  switch (path) {
    case '/':
      return { ...page, '@type': 'WebSite', name: 'Not Entirely Unrelated' };
    case '/about/':
      return {
        ...page,
        '@type': 'ProfilePage',
        mainEntity: {
          ...articleAuthor(jasonName, canonicalURL, base),
          sameAs: [JASON_LINKEDIN_URL],
          image: new URL(`${base}${JASON_PORTRAIT_PATH}`, canonicalURL).href,
        },
      };
    case '/blog/':
      return { ...page, '@type': 'CollectionPage', name: 'Notes' };
    case '/reading/':
      return { ...page, '@type': 'CollectionPage', name: 'Reading' };
    default:
      return undefined;
  }
}
