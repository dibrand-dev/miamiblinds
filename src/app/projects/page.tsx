import { ProjectsPage } from "@/components/page/ProjectsPage";
import { findRoute } from "@/config/routes";
import { metadataFor } from "@/lib/metadata";

const route = findRoute("/projects/");

export const metadata = metadataFor(route);

export default function Page() {
  return <ProjectsPage />;
}
