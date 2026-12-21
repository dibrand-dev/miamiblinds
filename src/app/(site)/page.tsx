import { Hero } from "@/components/home/Hero";
import { Motion } from "@/components/home/Motion";
import { Areas, Collections, Offer, Process, TrustBar, Why } from "@/components/home/Sections";
import { ProjectsGallery } from "@/components/home/ProjectsGallery";
import { FabricExplainer } from "@/components/home/FabricExplainer";
import { Testimonials } from "@/components/home/Testimonials";
import { ContactSection } from "@/components/home/ContactSection";
import { findRoute } from "@/config/routes";
import { metadataFor } from "@/lib/metadata";

const route = findRoute("/");

export const metadata = metadataFor(route);

export default function Page() {
  return (
    <main id="main">
      <Hero />
      <TrustBar />
      <Offer />
      <Collections />
      <ProjectsGallery />
      {/* "Watch our work" (YouTube) is added once real videos are synced from the channel. */}
      <FabricExplainer />
      <Why />
      <Process />
      <Testimonials />
      <Areas />
      <ContactSection />
      <Motion />
    </main>
  );
}
