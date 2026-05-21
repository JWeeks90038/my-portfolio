import { notFound } from 'next/navigation';
import CaseStudyDetailPage from '../../../components/CaseStudyDetailPage';
import StructuredData from '../../../components/StructuredData';
import { caseStudies } from '../../../portfolioData';
import { buildBreadcrumbSchema, buildPageMetadata, buildWebPageSchema } from '../../../lib/seo';

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export function generateMetadata({ params }) {
  const study = caseStudies.find((entry) => entry.slug === params.slug);

  return study
    ? buildPageMetadata({
        pathname: `/case-studies/${study.slug}`,
        title: study.seoTitle,
        description: study.seoDescription,
      })
    : {};
}

export default function Page({ params }) {
  const study = caseStudies.find((entry) => entry.slug === params.slug);

  if (!study) {
    notFound();
  }

  const seo = {
    pathname: `/case-studies/${study.slug}`,
    title: study.seoTitle,
    description: study.seoDescription,
  };

  return (
    <>
      <StructuredData data={buildWebPageSchema(seo)} id={`${study.slug}-webpage-jsonld`} />
      <StructuredData
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Case Studies', path: '/case-studies' },
          { name: study.title, path: seo.pathname },
        ])}
        id={`${study.slug}-breadcrumb-jsonld`}
      />
      <CaseStudyDetailPage study={study} />
    </>
  );
}