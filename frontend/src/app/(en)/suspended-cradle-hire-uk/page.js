import DetailPage from "@/components/DetailPage";
import { ukPage } from "@/content/pages";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: ukPage.title,
  description: ukPage.metaDescription,
  path: ukPage.path,
});

export default function Page() {
  return <DetailPage page={ukPage} path={ukPage.path} />;
}
