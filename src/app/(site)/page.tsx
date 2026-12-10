import { About } from "@/components/About";
import { ContactSection } from "@/components/Contact";
import { ExperienceSection } from "@/components/Experience";
import { Hero } from "@/components/Hero/Hero";
import { HowIWork } from "@/components/HowIWork";
import { FeaturedProjects, MoreProjects } from "@/components/Projects";
import { getSiteSettings } from "@/lib/contentful";
import { Metadata } from "next";

export const generateMetadata = async (): Promise<Metadata> => {
  const site = await getSiteSettings();

  return {
    title: site.seo?.title || "Shivam Glotra",
    description: site.seo?.description || "Welcome to my portfolio website.",
  };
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
