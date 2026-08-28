import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Pipeline from "@/components/Pipeline";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Projects from "@/components/Projects";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <Pipeline>
          <About />
          <Skills />
          <Education />
          <Projects />
          <Certifications />
          <Contact />
        </Pipeline>
      </main>
      <footer className="footer mono">
        <span>Sanath Chinthamalla</span>
        <span>Built with Next.js &amp; GSAP</span>
      </footer>
    </>
  );
}
