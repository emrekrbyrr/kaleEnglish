import DetailPage from "@/components/DetailPage";
import { productPages } from "@/content/products";
import { pageMetadata } from "@/lib/site";

export const dynamicParams = false;

export const generateStaticParams = () => productPages.map(({ slug }) => ({ slug }));

const findPage = (slug) => productPages.find((page) => page.slug === slug);

export async function generateMetadata({ params }) {
  const page = findPage((await params).slug);
  return pageMetadata({
    title: page.title,
    description: page.metaDescription,
    path: `/products/${page.slug}`,
  });
}

export default async function ProductPage({ params }) {
  const page = findPage((await params).slug);
  return (
    <DetailPage
      page={page}
      path={`/products/${page.slug}`}
      parent={{ name: "Products", path: "/products" }}
    />
  );
}
