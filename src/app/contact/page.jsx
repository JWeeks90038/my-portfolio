import ContactPage from '../../ContactPage';
import StructuredData from '../../components/StructuredData';
import { buildPageMetadata, buildWebPageSchema } from '../../lib/seo';

export const metadata = buildPageMetadata('/contact');

export default function Page() {
  return (
    <>
      <StructuredData data={buildWebPageSchema('/contact')} id="contact-jsonld" />
      <ContactPage />
    </>
  );
}