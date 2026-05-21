import SeoIndexPage from '../../components/SeoIndexPage';
import StructuredData from '../../components/StructuredData';
import { servicePages } from '../../lib/seoContent';
import { buildPageMetadata, buildWebPageSchema } from '../../lib/seo';

const seo = {
  pathname: '/services',
  title: 'Development Services | Full Stack Web and Mobile App Development',
  description:
    'Development services from Jonas Weeks covering full stack web development, React and Next.js implementation, and mobile app development for iOS and Android products.',
};

export const metadata = buildPageMetadata(seo);

export default function Page() {
  return (
    <>
      <StructuredData data={buildWebPageSchema(seo)} id="services-jsonld" />
      <SeoIndexPage
        sectionLabel="Services"
        title="Full stack web and mobile app development services."
        intro="These pages describe the project types I am best suited for: production-ready websites, full stack web builds, and mobile app work that needs stronger engineering and release discipline."
        items={servicePages}
      />
    </>
  );
}