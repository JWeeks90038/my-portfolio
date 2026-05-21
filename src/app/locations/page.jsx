import SeoIndexPage from '../../components/SeoIndexPage';
import StructuredData from '../../components/StructuredData';
import { locationPages } from '../../lib/seoContent';
import { buildPageMetadata, buildWebPageSchema } from '../../lib/seo';

const seo = {
  pathname: '/locations',
  title: 'Service Areas | Murrieta, Temecula, Inland Empire Development',
  description:
    'Service-area pages for Jonas Weeks covering web development and mobile app development work in Murrieta, Temecula, Riverside County, and the Inland Empire.',
};

export const metadata = buildPageMetadata(seo);

export default function Page() {
  return (
    <>
      <StructuredData data={buildWebPageSchema(seo)} id="locations-jsonld" />
      <SeoIndexPage
        sectionLabel="Locations"
        title="Development work for Murrieta, Temecula, and the Inland Empire."
        intro="These pages are built around the local search terms already reflected in the site positioning: Murrieta web development, Temecula web development, and Inland Empire mobile app development."
        items={locationPages}
      />
    </>
  );
}