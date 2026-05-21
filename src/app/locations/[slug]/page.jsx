import { notFound } from 'next/navigation';
import SeoContentPage from '../../../components/SeoContentPage';
import StructuredData from '../../../components/StructuredData';
import { locationPages } from '../../../lib/seoContent';
import { buildBreadcrumbSchema, buildPageMetadata, buildWebPageSchema } from '../../../lib/seo';

export function generateStaticParams() {
  return locationPages.map((page) => ({ slug: page.slug }));
}

export function generateMetadata({ params }) {
  const page = locationPages.find((entry) => entry.slug === params.slug);

  return page ? buildPageMetadata(page) : {};
}

export default function Page({ params }) {
  const page = locationPages.find((entry) => entry.slug === params.slug);

  if (!page) {
    notFound();
  }

  return (
    <>
      <StructuredData data={buildWebPageSchema(page)} id={`${page.slug}-webpage-jsonld`} />
      <StructuredData
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Locations', path: '/locations' },
          { name: page.title, path: page.pathname },
        ])}
        id={`${page.slug}-breadcrumb-jsonld`}
      />
      <SeoContentPage page={page} />
    </>
  );
}