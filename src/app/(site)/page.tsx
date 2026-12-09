import { About } from "@/components/About";
import { ContactSection } from "@/components/Contact";
import { ExperienceSection } from "@/components/Experience";
import { Hero } from "@/components/Hero/Hero";
import { HowIWork } from "@/components/HowIWork";
import { FeaturedProjects, MoreProjects } from "@/components/Projects";

const HomePage = () => {
  return (
    <>
      <Hero />
      <FeaturedProjects />
      <HowIWork />
      <MoreProjects />
      <ExperienceSection />
      <About />
      <ContactSection />
    </>
  );
};

export default HomePage;
