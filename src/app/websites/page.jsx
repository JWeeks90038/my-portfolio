import WebsitesPage from '../../WebsitesPage';
import StructuredData from '../../components/StructuredData';
import { buildPageMetadata, buildWebPageSchema } from '../../lib/seo';

export const metadata = buildPageMetadata('/websites');

export default function Page() {
  return (
    <>
      <StructuredData data={buildWebPageSchema('/websites')} id="websites-jsonld" />
      <WebsitesPage />
    </>
  );
}