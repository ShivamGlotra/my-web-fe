import { About } from "@/components/About";
import { ContactSection } from "@/components/Contact";
import { ExperienceSection } from "@/components/Experience";
import { Hero } from "@/components/Hero/Hero";
import { HowIWork } from "@/components/HowIWork";
import { PersonJsonLd } from "@/components/PersonJsonLd";
import { FeaturedProjects, MoreProjects } from "@/components/Projects";
import { SectionUrlSync } from "@/components/SectionUrlSync";
import { getSiteSettings } from "@/lib/contentful";
import { pageMetadata } from "@/lib/metadata";
import { Metadata } from "next";

export const generateMetadata = async (): Promise<Metadata> => {
  const site = await getSiteSettings();

  return pageMetadata({
    site,
    title: site.seo?.title ?? `${site.firstName} ${site.lastName} | ${site.role}`,
    description: site.seo?.description ?? `Portfolio of ${site.firstName} ${site.lastName}, ${site.role}`,
    path: "/",
  });
};

const HomePage = () => {
  return (
    <>
      <SectionUrlSync /> {/* Sync URL with section in view */}
      <PersonJsonLd /> {/* JSON-LD for SEO */}
      <Hero /> {/* plain */}
      <FeaturedProjects /> {/* band,  id="work" */}
      <HowIWork /> {/* plain(default),  id="how" */}
      <MoreProjects /> {/* band,  id="more-projects" */}
      <ExperienceSection /> {/* plain(default), id="experience" */}
      <About /> {/* band,  id="about" */}
      <ContactSection /> {/* plain(default), id="contact" */}
    </>
  );
};

export default HomePage;
