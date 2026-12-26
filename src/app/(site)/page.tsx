import { About } from "@/components/About";
import { ContactSection } from "@/components/Contact";
import { ExperienceSection } from "@/components/Experience";
import { Hero } from "@/components/Hero/Hero";
import { HowIWork } from "@/components/HowIWork";
import { FeaturedProjects, MoreProjects } from "@/components/Projects";
import { getSiteSettings } from "@/lib/contentful";
import { pageMetadata } from "@/lib/metadata";
import { Metadata } from "next";

export const generateMetadata = async (): Promise<Metadata> => {
  const site = await getSiteSettings();

  return pageMetadata({
    site,
    title: site.seo.title,
    description: site.seo.description,
    path: "/",
  });
};

const HomePage = () => {
  return (
    <>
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
