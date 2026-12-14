import InnerPageHero from "../components/InnerPageHero";
import Reveal from "../components/Reveal";
import Link from "next/link";
const highlights = [
  {
    icon: "bi-building",
    title: "Enterprise Expertise",
    description:
      "Delivering technology solutions that address complex enterprise requirements and business challenges.",
  },
  {
    icon: "bi-lightbulb",
    title: "Innovation Driven",
    description:
      "Combining emerging technologies with practical business understanding to create meaningful outcomes.",
  },
  {
    icon: "bi-people",
    title: "Customer Focus",
    description:
      "Building long-term partnerships through collaboration, transparency and measurable business value.",
  },
];
const capabilities = [
  "Application Development",
  "Application Modernization",
  "Digital Experience Platforms",
  "Enterprise Solutions",
  "Cloud & DevOps",
  "AI & Data Engineering",
];
// export const metadata = {
//   title: "About Us",
//   description:
//     "Discover Velocis, an enterprise technology company delivering innovative IT solutions, digital transformation and business technology services.",
//   keywords: [
//     "About Velocis",
//     "Enterprise Technology Company",
//     "IT Consulting",
//     "Digital Transformation",
//   ],
//   openGraph: {
//     title: "About Us | Velocis",
//     description: "Learn about Velocis and our enterprise technology expertise.",
//     url: "/about",
//   },
// };
export default function About() {
  return (
    <>
      <main>
        <InnerPageHero
          eyebrow="About Velocis Software Services"
          title="Driving Business Transformation Through Technology"
          description="We help enterprises navigate digital transformation through innovative technology, strategic expertise and reliable IT solutions."
        />
        {/* <section className="hero-section">
          <div className="container">
            <Reveal direction="up">
              <p className="hero-subtitle">About Velocis</p>
              <h1 className="display-4 fw-bold text-white mb-3">
                Driving Business Transformation Through Technology
              </h1>
              <p className="hero-desc mx-auto">
                We help enterprises navigate digital transformation through
                innovative technology, strategic expertise and reliable IT
                solutions.
              </p>
            </Reveal>
          </div>
        </section> */}
        <section className="inner-section">
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-6">
                <Reveal direction="left">
                  <span className="inner-section-title">Who We Are</span>
                  <h2 className="display-6 fw-bold mt-3 mb-4">
                    Technology That Moves Businesses Forward
                  </h2>
                  <p className="text-secondary section-desc">
                    Velocis is focused on helping organizations leverage
                    technology to improve operations, modernize applications and
                    create meaningful digital experiences.
                  </p>
                  <p className="text-secondary section-desc">
                    Our approach combines technology capabilities, industry
                    knowledge and a commitment to delivering sustainable
                    business value.
                  </p>
                  <p className="text-secondary section-desc mb-0">
                    We work alongside enterprises to understand their challenges
                    and build scalable solutions that support their evolving
                    business needs.
                  </p>
                </Reveal>
              </div>
              <div className="col-lg-6">
                <Reveal direction="right">
                  <div className="about-visual">
                    <div className="about-visual-content">
                      <i className="bi bi-globe2"></i>
                      <h3>Transforming Possibilities</h3>
                      <p>Through technology, expertise and innovation.</p>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>
        <section className="inner-section bg-light">
          <div className="container">
            <div className="text-center mb-5">
              <Reveal direction="up">
                <span className="inner-section-title">Why Velocis</span>
                <h2 className="display-6 fw-bold mt-2">
                  What Drives Us Forward
                </h2>
                <p className="text-secondary mx-auto section-desc">
                  We bring together technology, people and innovation to create
                  meaningful business transformation.
                </p>
              </Reveal>
            </div>
            <div className="row g-4">
              {highlights.map((item, index) => (
                <div className="col-md-4" key={item.title}>
                  <Reveal direction="up" delay={index * 0.12}>
                    <div className="inner-feature-card">
                      <div className="inner-feature-icon">
                        <i className={`bi ${item.icon}`}></i>
                      </div>
                      <h4 className="fw-bold mb-3">{item.title}</h4>
                      <p className="text-secondary mb-0">{item.description}</p>
                    </div>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="inner-section">
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-5">
                <Reveal direction="left">
                  <span className="inner-section-title">Our Expertise</span>
                  <h2 className="display-6 fw-bold mt-3 mb-4">
                    Comprehensive Technology Capabilities
                  </h2>
                  <p className="text-secondary section-desc">
                    From modernizing enterprise applications to developing
                    digital platforms, our capabilities help organizations
                    embrace the future with confidence.
                  </p>
                </Reveal>
              </div>
              <div className="col-lg-7">
                <div className="row g-3">
                  {capabilities.map((item, index) => (
                    <div className="col-md-6" key={item}>
                      <Reveal direction="up" delay={index * 0.08}>
                        <div className="about-capability">
                          <i className="bi bi-check-circle-fill"></i>
                          <span>{item}</span>
                        </div>
                      </Reveal>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="inner-section pt-0">
          <div className="container">
            <Reveal direction="up">
              <div className="inner-cta text-center">
                <h2 className="display-6 fw-bold mb-3">
                  Let&apos;s Build What&apos;s Next
                </h2>
                <p className="text-white-50 mb-4">
                  Discover how our technology expertise can help accelerate your
                  business transformation.
                </p>
                <Link href="/#contact" className="btn btn-teal">
                  Talk to Our Team
                  <i className="bi bi-arrow-right ms-2"></i>
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
    </>
  );
}
