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
        <div className="fullpage-container">
          <section className="fullpage-section">
            <Hero />
          </section>
          <section className="fullpage-section">
            <Services />
          </section>
          <section className="fullpage-section">
            <Industries />
          </section>
          <section className="fullpage-section">
            <Skills />
          </section>
          <section className="fullpage-section">
            <CaseStudies />
          </section>
          <section className="fullpage-section">
            <Contact />
          </section>
        </div>
      </main>
    </>
  );
}
