import Reveal from "../components/Reveal";
import Link from "next/link";
const services = [
  {
    number: "01",
    icon: "bi-code-slash",
    title: "Application Development",
    description:
      "Build scalable, secure and high-performance enterprise applications tailored to your business requirements.",
    features: [
      "Custom Application Development",
      "Enterprise Web Applications",
      "Mobile Application Development",
      "API Development",
    ],
  },
  {
    number: "02",
    icon: "bi-arrow-repeat",
    title: "Application Modernization",
    description:
      "Transform legacy applications into modern, agile and cloud-ready digital solutions.",
    features: [
      "Legacy Modernization",
      "Cloud Migration",
      "Microservices Architecture",
      "Technology Upgrades",
    ],
  },
  {
    number: "03",
    icon: "bi-gear-wide-connected",
    title: "Application Managed Services",
    description:
      "Ensure seamless business operations through proactive application management and continuous optimization.",
    features: [
      "Application Maintenance",
      "Performance Monitoring",
      "Technical Support",
      "Continuous Improvements",
    ],
  },
  {
    number: "04",
    icon: "bi-diagram-3",
    title: "API & Integration",
    description:
      "Connect enterprise applications, platforms and business systems through seamless integration solutions.",
    features: [
      "API Management",
      "Enterprise Integration",
      "System Connectivity",
      "Data Synchronization",
    ],
  },
  {
    number: "05",
    icon: "bi-cloud-check",
    title: "Cloud & DevOps",
    description:
      "Accelerate delivery and improve scalability with modern cloud infrastructure and DevOps practices.",
    features: [
      "Cloud Infrastructure",
      "CI/CD Automation",
      "Containerization",
      "Cloud Optimization",
    ],
  },
  {
    number: "06",
    icon: "bi-shield-check",
    title: "Quality Engineering",
    description:
      "Deliver reliable digital experiences through comprehensive testing and quality engineering practices.",
    features: [
      "Automation Testing",
      "Performance Testing",
      "Quality Assurance",
      "Security Testing",
    ],
  },
];
// export const metadata = {
//   title: "What We Do",
//   description:
//     "Discover Velocis, an enterprise technology company delivering innovative IT solutions, digital transformation and business technology services.",
//   keywords: [
//     "What We Do",
//     "Enterprise Technology Company",
//     "IT Consulting",
//     "Digital Transformation",
//   ],
//   openGraph: {
//     title: "What We Do | Velocis",
//     description: "Learn about Velocis and our enterprise technology expertise.",
//     url: "/what-we-do",
//   },
// };
export default function WhatWeDoPage() {
  return (
    <>
      <main>
        <section
          className="hero-section"
          style={{
            backgroundImage: `linear-gradient(rgba(3,19,38,.78), rgba(3,19,38,.82)), url("https://cdn.prod.website-files.com/6408da47732708fc99764215/6475a03202da73a4229fe2aa_My%20project%20(4).jpg")`,
          }}
        >
          <div className="container">
            <Reveal direction="up">
              <span className="hero-subtitle">OUR EXPERTISE</span>
              <h1 className="display-4 fw-bold text-white my-3">What We Do</h1>
              <p className="hero-desc mx-auto">
                Empowering enterprises through innovative technology,
                intelligent engineering and comprehensive digital transformation
                solutions.
              </p>
            </Reveal>
          </div>
        </section>
        <section className="py-5 my-lg-4">
          <div className="container py-4">
            <div className="row align-items-center g-5">
              <div className="col-lg-6">
                <Reveal direction="left">
                  <span className="pill-badge mb-3">Our Capabilities</span>
                  <h2 className="display-6 fw-bold text-dark mb-3">
                    Technology That Moves Your Business Forward
                  </h2>
                  <p className="text-secondary section-desc">
                    We combine deep technology expertise with industry knowledge
                    to help organizations solve complex business challenges.
                  </p>
                  <p className="text-secondary">
                    From application development and modernization to cloud
                    engineering and managed services, we deliver solutions that
                    create measurable business value.
                  </p>
                </Reveal>
              </div>
              <div className="col-lg-6">
                <Reveal direction="right">
                  <div className="tech-showcase-bg rounded-4 p-5 d-flex flex-column justify-content-center">
                    <i className="bi bi-cpu text-info display-1 mb-4"></i>
                    <h3 className="text-white fw-bold">
                      Engineering Digital Excellence
                    </h3>
                    <p className="text-white-50 mb-0">
                      Building future-ready technology ecosystems through
                      innovation, collaboration and engineering excellence.
                    </p>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>
        <section className="py-5 bg-light">
          <div className="container py-4">
            <Reveal direction="up">
              <div className="text-center mb-5">
                <span className="pill-badge mb-3">Our Services</span>
                <h2 className="display-6 fw-bold text-dark">
                  Comprehensive Technology Solutions
                </h2>
                <p className="text-secondary section-desc mx-auto">
                  End-to-end IT services designed to accelerate innovation,
                  improve efficiency and support sustainable business growth.
                </p>
              </div>
            </Reveal>
            <div className="row g-4">
              {services.map((service, index) => (
                <div className="col-md-6 col-lg-4" key={service.number}>
                  <Reveal direction="up" delay={(index % 3) * 0.12}>
                    <div className="service-card h-100">
                      <div className="d-flex justify-content-between align-items-center mb-4">
                        <div className="icon-box-sq mb-0">
                          <i className={`bi ${service.icon}`}></i>
                        </div>
                        <span className="text-secondary fw-bold">
                          {service.number}
                        </span>
                      </div>
                      <h4 className="fw-bold mb-3">{service.title}</h4>
                      <p className="text-muted-custom small mb-4">
                        {service.description}
                      </p>
                      <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
                        {service.features.map((feature) => (
                          <li
                            key={feature}
                            className="small d-flex align-items-center gap-2"
                          >
                            <i className="bi bi-check-circle-fill text-info"></i>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="py-5">
          <div className="container py-4">
            <Reveal direction="up">
              <div className="tech-showcase-bg rounded-4 p-4 p-lg-5 text-center">
                <h2 className="display-6 fw-bold text-white mb-3">
                  Ready to Transform Your Business?
                </h2>
                <p className="text-white-50 mb-4">
                  Let&apos;s discuss how our technology expertise can help
                  achieve your business goals.
                </p>
                <Link href="/#contact" className="btn btn-teal">
                  Let&apos;s Talk
                  <i className="bi bi-arrow-up-right ms-2"></i>
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
    </>
  );
}
