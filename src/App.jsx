import { useFonts } from "./hooks/useFonts";
import { useActiveSection } from "./hooks/useActiveSection";
import NetworkCanvas from "./components/background/NetworkCanvas";
import CustomCursor from "./components/background/CustomCursor";
import Nav from "./components/layout/Nav";
import Hero from "./components/sections/Hero";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Experience from "./components/sections/Experience";
import Education from "./components/sections/Education";
import Credentials from "./components/sections/Credentials";
import Contact from "./components/sections/Contact";
import { NAV_LINKS } from "./data/portfolio";

const SECTION_IDS = ["hero", ...NAV_LINKS.map((l) => l.id)];

export default function App() {
  useFonts();
  const active = useActiveSection(SECTION_IDS);

  return (
    <div className="relative bg-void min-h-screen overflow-x-hidden">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[100] focus:bg-panel focus:text-textHi focus:px-4 focus:py-2 focus:border focus:border-aqua"
      >
        Skip to content
      </a>
      <NetworkCanvas />
      <CustomCursor />
      <div className="relative z-[1]">
        <Nav active={active} />
        <main id="main">
          <Hero />
          <Skills />
          <Projects />
          <Experience />
          <Education />
          <Credentials />
          <Contact />
        </main>
      </div>
    </div>
  );
}
