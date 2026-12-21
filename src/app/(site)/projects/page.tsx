import { ProjectsPage } from "@/components/page/ProjectsPage";
import { findRoute } from "@/config/routes";
import { seoMetadata } from "@/lib/metadata";

const route = findRoute("/projects/");

export const generateMetadata = () => seoMetadata(route);

export default async function Page() {
  return <ProjectsPage />;
}
