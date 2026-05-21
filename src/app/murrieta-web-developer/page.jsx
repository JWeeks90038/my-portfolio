import SeoContentPage from '../../components/SeoContentPage';
import StructuredData from '../../components/StructuredData';
import { locationPages } from '../../lib/seoContent';
import { buildBreadcrumbSchema, buildPageMetadata, buildWebPageSchema } from '../../lib/seo';

const page = locationPages.find((entry) => entry.slug === 'murrieta-web-developer');

export const metadata = buildPageMetadata(page);

export default function Page() {
  return (
    <>
      <StructuredData data={buildWebPageSchema(page)} id="murrieta-web-developer-webpage-jsonld" />
      <StructuredData
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Locations', path: '/locations' },
          { name: page.title, path: page.pathname },
        ])}
        id="murrieta-web-developer-breadcrumb-jsonld"
      />
      <SeoContentPage page={page} />
    </>
  );
}