import { About } from "@/components/About";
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
    </>
  );
};

export default HomePage;
