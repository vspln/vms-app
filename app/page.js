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
          <div className="fullpage-section">
            <Hero />
          </div>
          <div className="fullpage-section">
            <Services />
          </div>
          <div className="fullpage-section">
            <Industries />
          </div>
          <div className="fullpage-section">
            <Skills />
          </div>
          <div className="fullpage-section">
            <CaseStudies />
          </div>
          <div className="fullpage-section">
            <Contact />
          </div>
        </div>
      </main>
    </>
  );
}
