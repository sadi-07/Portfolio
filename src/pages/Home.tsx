import Hero from '../sections/Hero';
import About from '../sections/About';
import Skills from '../sections/Skills';
import Services from '../sections/Services';
import Experience from '../sections/Experience';
import Projects from '../sections/Projects';
import Testimonials from '../sections/Testimonials';
import Contact from '../sections/Contact';

export default function Home() {
  return (
    <main className="pt-20">
      <Hero />
      <About />
      <Skills />
      <Services />
      <Experience />
      <Projects />
      <Testimonials />
      <Contact />
    </main>
  );
}
