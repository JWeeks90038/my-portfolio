import ProjectsPage from '../../ProjectsPage';
import StructuredData from '../../components/StructuredData';
import { buildPageMetadata, buildWebPageSchema } from '../../lib/seo';

export const metadata = buildPageMetadata('/apps');

export default function Page() {
  return (
    <>
      <StructuredData data={buildWebPageSchema('/apps')} id="apps-jsonld" />
      <ProjectsPage />
    </>
  );
}