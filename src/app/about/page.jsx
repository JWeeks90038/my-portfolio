import AboutPage from '../../AboutPage';
import StructuredData from '../../components/StructuredData';
import { buildPageMetadata, buildWebPageSchema } from '../../lib/seo';

export const metadata = buildPageMetadata('/about');

export default function Page() {
  return (
    <>
      <StructuredData data={buildWebPageSchema('/about')} id="about-jsonld" />
      <AboutPage />
    </>
  );
}