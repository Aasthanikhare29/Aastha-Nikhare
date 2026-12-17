import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Expertise from "../components/sections/Expertise";
import TechStackBuilder from "../components/sections/TechStackBuilder";
import Projects from "../components/sections/Projects";
import GitHubActivity from "../components/sections/GitHubActivity";
import ThingsILove from "../components/sections/ThingsILove";
import Testimonials from "../components/sections/Testimonials";
import AnimatedSection from "../components/common/AnimatedSection";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <AnimatedSection><Expertise /></AnimatedSection>
      <AnimatedSection><TechStackBuilder /></AnimatedSection>
      <Projects />
      <AnimatedSection><GitHubActivity /></AnimatedSection>
      <AnimatedSection><ThingsILove /></AnimatedSection>
      <Testimonials />
    </>
  );
}
