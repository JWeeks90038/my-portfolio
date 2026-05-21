import HomePage from '../components/HomePage';
import StructuredData from '../components/StructuredData';
import { buildPageMetadata, buildWebPageSchema } from '../lib/seo';

export const metadata = buildPageMetadata('/');

export default function Page() {
  return (
    <>
      <StructuredData data={buildWebPageSchema('/')} id="homepage-jsonld" />
      <HomePage />
    </>
  );
}