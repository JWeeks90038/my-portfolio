import SeoContentPage from '../../components/SeoContentPage';
import StructuredData from '../../components/StructuredData';
import { locationPages } from '../../lib/seoContent';
import { buildBreadcrumbSchema, buildPageMetadata, buildWebPageSchema } from '../../lib/seo';

const page = locationPages.find((entry) => entry.slug === 'temecula-web-developer');

export const metadata = buildPageMetadata(page);

export default function Page() {
  return (
    <>
      <StructuredData data={buildWebPageSchema(page)} id="temecula-web-developer-webpage-jsonld" />
      <StructuredData
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Locations', path: '/locations' },
          { name: page.title, path: page.pathname },
        ])}
        id="temecula-web-developer-breadcrumb-jsonld"
      />
      <SeoContentPage page={page} />
    </>
  );
}