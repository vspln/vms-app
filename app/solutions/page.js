"use client";
import Reveal from "../components/Reveal";
import Link from "next/link";
import TagCloud from "../components/TagCloud/TagCloud";
const services = [
  {
    icon: "bi-window-stack",
    title: "Enterprise Application Development",
    description:
      "Building scalable, secure and high-performance enterprise applications tailored to your business requirements.",
  },
  {
    icon: "bi-arrow-repeat",
    title: "Application Modernization",
    description:
      "Transforming legacy applications into modern, agile and cloud-ready enterprise platforms.",
  },
  {
    icon: "bi-diagram-3",
    title: "Enterprise Integration",
    description:
      "Connecting enterprise systems, applications and data through seamless integration solutions.",
  },
  {
    icon: "bi-cloud-check",
    title: "Enterprise Cloud Solutions",
    description:
      "Enabling flexible and scalable enterprise infrastructure through modern cloud technologies.",
  },
  {
    icon: "bi-database-check",
    title: "Data Management",
    description:
      "Optimizing enterprise data management, accessibility and governance across business operations.",
  },
  {
    icon: "bi-gear-wide-connected",
    title: "Managed IT Services",
    description:
      "Ensuring reliable IT operations through proactive monitoring, maintenance and continuous improvement.",
  },
];
// export const metadata = {
//   title: "Solutions",
//   description:
//     "Discover Velocis, an enterprise technology company delivering innovative IT solutions, digital transformation and business technology services.",
//   keywords: [
//     "Solutions",
//     "Enterprise Technology Company",
//     "IT Consulting",
//     "Digital Transformation",
//   ],
//   openGraph: {
//     title: "Solutions | Velocis",
//     description: "Learn about Velocis and our enterprise technology expertise.",
//     url: "/solutions",
//   },
// };
export default function EnterpriseIT() {
  return (
    <>
      <main>
        {/* <section className="hero-section">
          <div className="container">
            <Reveal direction="up">
              <span className="hero-subtitle text-uppercase fw-bold">
                Our Solutions
              </span>
              <h1 className="display-4 fw-bold text-white mt-3 mb-3">
                Enterprise IT Solutions
              </h1>
              <p className="lead hero-desc mx-auto">
                Empowering enterprises with intelligent technology, modern
                applications and scalable IT solutions that accelerate business
                transformation.
              </p>
              <Link href="/#contact" className="btn btn-teal mt-4">
                Talk to Our Experts
                <i className="bi bi-arrow-right ms-2"></i>
              </Link>
            </Reveal>
          </div>
        </section> */}
        <TagCloud />
        <section className="py-5 my-lg-4">
          <div className="container py-4">
            <div className="row align-items-center g-5">
              <div className="col-lg-6">
                <Reveal direction="left">
                  <span className="pill-badge mb-3">Enterprise Technology</span>
                  <h2 className="display-6 fw-bold text-dark mb-4">
                    Building Technology That Moves Business Forward
                  </h2>
                  <p className="text-secondary section-desc">
                    Today&apos;s enterprises need technology that is adaptable,
                    integrated and built for continuous growth. Our enterprise
                    IT services help organizations modernize their technology
                    landscape and improve operational efficiency.
                  </p>
                  <p className="text-secondary">
                    From application development and modernization to enterprise
                    integration and managed services, we deliver technology
                    solutions aligned with your business objectives.
                  </p>
                </Reveal>
              </div>
              <div className="col-lg-6">
                <Reveal direction="right">
                  <div className="tech-showcase-bg rounded-4 p-5 d-flex align-items-center justify-content-center">
                    <div className="text-center text-white">
                      <i className="bi bi-diagram-3 display-1 text-info"></i>
                      <h3 className="fw-bold mt-4">Connected Enterprise</h3>
                      <p className="text-white-50 mb-0">
                        Intelligent. Integrated. Scalable.
                      </p>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>
        <div className="container py-4">
          <div className="row align-items-center g-5">
            <div className="col-lg-12">
              <div className="row g-3">
                <div className="col-md-4">
                  <div className="about-capability">
                    <i className="bi bi-check-circle-fill"></i>
                    <span>
                      <Link href="/solutions/cloud-devops">Cloud DevOps</Link>
                    </span>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="about-capability">
                    <i className="bi bi-check-circle-fill"></i>
                    <span>
                      <Link href="/solutions/cybersecurity">Cybersecurity</Link>
                    </span>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="about-capability">
                    <i className="bi bi-check-circle-fill"></i>
                    <span>
                      <Link href="/solutions/enterprise-it">Enterprise IT</Link>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <section className="py-5 bg-light">
          <div className="container py-4">
            <Reveal direction="up">
              <div className="text-center mb-5">
                <span className="pill-badge mb-3">What We Offer</span>
                <h2 className="display-6 fw-bold text-dark">
                  Our Enterprise IT Capabilities
                </h2>
                <p className="text-secondary section-desc mx-auto">
                  Comprehensive enterprise technology services designed to
                  support your evolving business needs.
                </p>
              </div>
            </Reveal>
            <div className="row g-4">
              {services.map((service, index) => (
                <div className="col-md-6 col-lg-4" key={service.title}>
                  <Reveal direction="up" delay={(index % 3) * 0.12}>
                    <div className="service-card">
                      <div className="icon-box-sq">
                        <i className={`bi ${service.icon}`}></i>
                      </div>
                      <h5 className="fw-bold mb-3">{service.title}</h5>
                      <p className="text-muted-custom small mb-0">
                        {service.description}
                      </p>
                    </div>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="py-5 my-lg-4">
          <div className="container py-4">
            <div className="row align-items-center g-5">
              <div className="col-lg-5">
                <Reveal direction="left">
                  <span className="pill-badge mb-3">Why Velocis</span>
                  <h2 className="display-6 fw-bold text-dark mb-3">
                    Technology Expertise.
                    <span className="contact-heading-teal">
                      {" "}
                      Business Impact.
                    </span>
                  </h2>
                  <p className="text-secondary section-desc">
                    We combine technology expertise, industry understanding and
                    a customer-centric approach to deliver meaningful enterprise
                    transformation.
                  </p>
                </Reveal>
              </div>
              <div className="col-lg-7">
                <div className="row g-3">
                  {[
                    "Enterprise-focused technology solutions",
                    "Scalable and future-ready architecture",
                    "Seamless system integration",
                    "Experienced technology professionals",
                    "Security-driven implementation",
                    "Long-term technology partnership",
                  ].map((item, index) => (
                    <div className="col-md-6" key={item}>
                      <Reveal direction="up" delay={index * 0.08}>
                        <div className="feature-pill-card h-100">
                          <div className="feature-icon-circle">
                            <i className="bi bi-check-lg"></i>
                          </div>
                          <span className="fw-semibold small">{item}</span>
                        </div>
                      </Reveal>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="py-5">
          <div className="container">
            <Reveal direction="up">
              <div className="tech-showcase-bg rounded-4 p-5 text-center">
                <h2 className="display-6 fw-bold text-white mb-3">
                  Ready to Transform Your Enterprise?
                </h2>
                <p className="text-white-50 mx-auto mb-4">
                  Let&apos;s discuss how our enterprise IT capabilities can help
                  your organization move forward.
                </p>
                <Link href="/#contact" className="btn btn-teal">
                  Get in Touch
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
