import FootagePage from '../../FootagePage';
import StructuredData from '../../components/StructuredData';
import { buildPageMetadata, buildWebPageSchema } from '../../lib/seo';

export const metadata = buildPageMetadata('/case-studies');

export default function Page() {
  return (
    <>
      <StructuredData data={buildWebPageSchema('/case-studies')} id="case-studies-jsonld" />
      <FootagePage />
    </>
  );
}