import Hero from "./components/Hero.client";
import About from "./components/About.client";
import Projects from "./components/Projects.client";
import Experience from "./components/Experience.client";
import Skills from "./components/Skills.client";
import Contact from "./components/Contact.client";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Skills />
      <Contact />
    </main>
  );
}
