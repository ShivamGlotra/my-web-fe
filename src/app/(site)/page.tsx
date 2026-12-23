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
  const name = [site.firstName, site?.middleName, site.lastName].filter(Boolean).join(" ");

  return {
    title: site.seo?.title ?? `${name} · ${site.role}`,
    description: site.seo?.description,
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
