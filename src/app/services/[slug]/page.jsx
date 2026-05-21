import { notFound } from 'next/navigation';
import SeoContentPage from '../../../components/SeoContentPage';
import StructuredData from '../../../components/StructuredData';
import { servicePages } from '../../../lib/seoContent';
import { buildBreadcrumbSchema, buildPageMetadata, buildWebPageSchema } from '../../../lib/seo';

export function generateStaticParams() {
  return servicePages.map((page) => ({ slug: page.slug }));
}

export function generateMetadata({ params }) {
  const page = servicePages.find((entry) => entry.slug === params.slug);

  return page ? buildPageMetadata(page) : {};
}

export default function Page({ params }) {
  const page = servicePages.find((entry) => entry.slug === params.slug);

  if (!page) {
    notFound();
  }

  return (
    <>
      <StructuredData data={buildWebPageSchema(page)} id={`${page.slug}-webpage-jsonld`} />
      <StructuredData
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: page.title, path: page.pathname },
        ])}
        id={`${page.slug}-breadcrumb-jsonld`}
      />
      <SeoContentPage page={page} />
    </>
  );
}