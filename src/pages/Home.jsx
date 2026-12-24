import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Expertise from "../components/sections/Expertise";
import TechStackBuilder from "../components/sections/TechStackBuilder";
import Projects from "../components/sections/Projects";
import GitHubActivity from "../components/sections/GitHubActivity";
import ThingsILove from "../components/sections/ThingsILove";
import Testimonials from "../components/sections/Testimonials";
import AnimatedSection from "../components/common/AnimatedSection";
import { usePublicData } from "../hooks/usePublicData";
import { publicSettingsService } from "../admin/services/adminDataService";

export default function Home() {
  const { homepageSections: show } = usePublicData(() => publicSettingsService.get());

  return (
    <>
      <Hero />
      {show.about && <About />}
      {show.projects && <Projects />}
      {show.expertise && <AnimatedSection><Expertise /></AnimatedSection>}
      {show.techStack && <AnimatedSection><TechStackBuilder /></AnimatedSection>}
      {show.github && <AnimatedSection><GitHubActivity /></AnimatedSection>}
      {show.thingsILove && <AnimatedSection><ThingsILove /></AnimatedSection>}
      {show.testimonials && <Testimonials />}
    </>
  );
}
