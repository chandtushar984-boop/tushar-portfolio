import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import CurrentlyExploring from "./components/CurrentlyExploring";
import Projects from "./components/Projects";
import Timeline from "./components/Timeline";
import Goals from "./components/Goals";
import GitHubSection from "./components/GitHubSection";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import LiquidField from "./components/LiquidField";

export default function App() {
  return (
    <div className="relative min-h-screen bg-[var(--color-bg)] overflow-x-hidden">
      <LiquidField />
      <div className="relative z-10">
        <Nav />
        <main>
          <Hero />
          <About />
          <Skills />
          <CurrentlyExploring />
          <Projects />
          <Timeline />
          <Goals />
          <GitHubSection />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
