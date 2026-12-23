import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import SceneBackdrop from "@/components/scene/SceneBackdrop";
import Contact from "@/components/site/Contact";
import CvGenerator from "@/components/site/CvGenerator";
import Experience from "@/components/site/Experience";
import Footer from "@/components/site/Footer";
import Hero from "@/components/site/Hero";
import Nav from "@/components/site/Nav";
import Projects from "@/components/site/Projects";
import Research from "@/components/site/Research";
import Voices from "@/components/site/Voices";
import { useSceneStage } from "@/hooks/useSceneStage";

const Index = () => {
  const location = useLocation();
  useSceneStage();

  // Arriving from the CV page as /#cv: jump to that section once it exists.
  useEffect(() => {
    if (!location.hash) return;
    const target = document.querySelector(location.hash);
    if (target) target.scrollIntoView();
  }, [location.hash]);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SceneBackdrop />
      <Nav />
      <main id="main" className="relative z-10">
        <Hero />
        <Research />
        <Experience />
        <Projects />
        <Voices />
        <CvGenerator />
        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default Index;
