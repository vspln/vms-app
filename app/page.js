import Hero from "./components/Hero";
import Services from "./components/Services";
import Industries from "./components/Industries";
import Skills from "./components/Skills";
import CaseStudies from "./components/CaseStudies";
import Contact from "./components/Contact";
export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Services />
        <Industries />
        <Skills />
        <CaseStudies />
        <Contact />
      </main>
    </>
  );
}
