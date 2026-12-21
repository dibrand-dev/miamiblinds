import { Hero } from "@/components/home/Hero";
import { Motion } from "@/components/home/Motion";
import { Areas, Collections, Offer, Process, TrustBar, Why } from "@/components/home/Sections";
import { ProjectsGallery } from "@/components/home/ProjectsGallery";
import { FabricExplainer } from "@/components/home/FabricSection";
import { Testimonials } from "@/components/home/Testimonials";
import { ContactSection } from "@/components/home/ContactSection";
import { findRoute } from "@/config/routes";
import { seoMetadata } from "@/lib/metadata";
import { getProjects, getTestimonials } from "@/lib/content";
import { PROJECTS, TESTIMONIALS } from "@/content/sample-home";

const route = findRoute("/");

export const generateMetadata = () => seoMetadata(route);

export default async function Page() {
  // Real rows from the admin panel replace the sample content as soon as one is published.
  const [realTestimonials, realProjects] = await Promise.all([getTestimonials(), getProjects()]);
  const testimonials = realTestimonials.length > 0 ? realTestimonials : TESTIMONIALS;
  const projects = realProjects.length > 0 ? realProjects : PROJECTS;
  return (
    <main id="main">
      <Hero />
      <TrustBar />
      <Offer />
      <Collections />
      <ProjectsGallery projects={projects} />
      {/* "Watch our work" (YouTube) is added once real videos are synced from the channel. */}
      <FabricExplainer />
      <Why />
      <Process />
      <Testimonials items={testimonials} />
      <Areas />
      <ContactSection />
      <Motion />
    </main>
  );
}
