import DetailPage from "@/components/DetailPage";
import { turkeyPage } from "@/content/pages";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: turkeyPage.title,
  description: turkeyPage.metaDescription,
  path: turkeyPage.path,
});

export default function Page() {
  return <DetailPage page={turkeyPage} path={turkeyPage.path} />;
}
