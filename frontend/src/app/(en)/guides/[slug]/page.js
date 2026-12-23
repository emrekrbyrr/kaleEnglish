import DetailPage from "@/components/DetailPage";
import { guidePages } from "@/content/pages";
import { pageMetadata } from "@/lib/site";

export const dynamicParams = false;

export const generateStaticParams = () => guidePages.map(({ slug }) => ({ slug }));

const findPage = (slug) => guidePages.find((page) => page.slug === slug);

export async function generateMetadata({ params }) {
  const page = findPage((await params).slug);
  return pageMetadata({
    title: page.title,
    description: page.metaDescription,
    path: `/guides/${page.slug}`,
  });
}

export default async function GuidePage({ params }) {
  const page = findPage((await params).slug);
  return <DetailPage page={page} path={`/guides/${page.slug}`} isService={false} />;
}
