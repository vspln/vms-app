"use client";
import Reveal from "../../components/Reveal";
import Link from "next/link";
const services = [
  {
    icon: "bi-cloud-arrow-up",
    title: "Cloud Migration",
    description:
      "Seamlessly migrate applications, workloads and enterprise infrastructure to modern cloud environments.",
  },
  {
    icon: "bi-cloud-check",
    title: "Cloud Infrastructure",
    description:
      "Design and manage scalable, resilient and secure cloud infrastructure aligned with business requirements.",
  },
  {
    icon: "bi-arrow-repeat",
    title: "DevOps Automation",
    description:
      "Streamline software delivery through automated development, testing and deployment workflows.",
  },
  {
    icon: "bi-boxes",
    title: "Containerization",
    description:
      "Modernize application deployment using container technologies and orchestration platforms.",
  },
  {
    icon: "bi-diagram-3",
    title: "CI/CD Implementation",
    description:
      "Accelerate application delivery with continuous integration and continuous deployment practices.",
  },
  {
    icon: "bi-shield-check",
    title: "Cloud Security",
    description:
      "Strengthen cloud environments with security controls, governance and continuous monitoring.",
  },
];
const benefits = [
  "Scalable cloud infrastructure",
  "Faster software delivery",
  "Automated deployment processes",
  "Improved application reliability",
  "Optimized infrastructure costs",
  "Secure cloud environments",
];
// export const metadata = {
//   title: "Cloud & DevOps Solutions",
//   description:
//     "Discover Velocis, an enterprise technology company delivering innovative IT solutions, digital transformation and business technology services.",
//   keywords: [
//     "Cloud & DevOps Solutions",
//     "Enterprise Technology Company",
//     "IT Consulting",
//     "Digital Transformation",
//   ],
//   openGraph: {
//     title: "Cloud & DevOps Solutions | Velocis",
//     description: "Learn about Velocis and our enterprise technology expertise.",
//     url: "/solutions/cloud-devops",
//   },
// };
export default function CloudDevOps() {
  return (
    <>
      <main>
        <section className="hero-section">
          <div className="container">
            <Reveal direction="up">
              <span className="hero-subtitle text-uppercase fw-bold">
                Our Solutions
              </span>
              <h1 className="display-4 fw-bold text-white mt-3 mb-3">
                Cloud & DevOps Solutions
              </h1>
              <p className="lead hero-desc mx-auto">
                Accelerating enterprise innovation through cloud transformation,
                intelligent automation and modern DevOps practices.
              </p>
              <Link href="/#contact" className="btn btn-teal mt-4">
                Talk to Our Experts
                <i className="bi bi-arrow-right ms-2"></i>
              </Link>
            </Reveal>
          </div>
        </section>
        <section className="py-5 my-lg-4">
          <div className="container py-4">
            <div className="row align-items-center g-5">
              <div className="col-lg-6">
                <Reveal direction="left">
                  <span className="pill-badge mb-3">Cloud Transformation</span>
                  <h2 className="display-6 fw-bold text-dark mb-4">
                    Build, Deploy and Scale with Confidence
                  </h2>
                  <p className="text-secondary section-desc">
                    Modern enterprises require flexible infrastructure and
                    efficient software delivery to remain competitive. Our Cloud
                    and DevOps capabilities help organizations modernize
                    infrastructure, automate operations and accelerate
                    innovation.
                  </p>
                  <p className="text-secondary">
                    We bring together cloud engineering, automation and
                    continuous delivery practices to create reliable and
                    future-ready technology environments.
                  </p>
                </Reveal>
              </div>
              <div className="col-lg-6">
                <Reveal direction="right">
                  <div className="tech-showcase-bg rounded-4 p-5 d-flex align-items-center justify-content-center">
                    <div className="text-center text-white">
                      <i className="bi bi-cloud-arrow-up display-1 text-info"></i>
                      <h3 className="fw-bold mt-4">Cloud Powered Innovation</h3>
                      <p className="text-white-50 mb-0">
                        Flexible. Automated. Scalable.
                      </p>
                    </div>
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
                <span className="pill-badge mb-3">Our Capabilities</span>
                <h2 className="display-6 fw-bold text-dark">
                  Cloud & DevOps Services
                </h2>
                <p className="text-secondary section-desc mx-auto">
                  Comprehensive cloud and automation services designed to
                  simplify enterprise IT operations.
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
            <Reveal direction="up">
              <div className="text-center mb-5">
                <span className="pill-badge mb-3">Our Approach</span>
                <h2 className="display-6 fw-bold text-dark">
                  A Smarter Software Delivery Lifecycle
                </h2>
              </div>
            </Reveal>
            <div className="row g-4 text-center">
              {[
                {
                  icon: "bi-code-slash",
                  title: "Plan & Develop",
                  desc: "Collaborative development and streamlined planning.",
                },
                {
                  icon: "bi-check2-circle",
                  title: "Build & Test",
                  desc: "Automated builds and continuous quality validation.",
                },
                {
                  icon: "bi-cloud-upload",
                  title: "Deploy",
                  desc: "Reliable and automated application deployments.",
                },
                {
                  icon: "bi-activity",
                  title: "Monitor & Optimize",
                  desc: "Continuous monitoring and performance improvement.",
                },
              ].map((step, index) => (
                <div className="col-md-6 col-lg-3" key={step.title}>
                  <Reveal direction="up" delay={index * 0.12}>
                    <div className="feature-pill-card h-100 flex-column text-center">
                      <div className="feature-icon-circle">
                        <i className={`bi ${step.icon}`}></i>
                      </div>
                      <h5 className="fw-bold mb-2">{step.title}</h5>
                      <p className="small text-secondary mb-0">{step.desc}</p>
                    </div>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="skills-section">
          <div className="container py-4">
            <div className="row align-items-center g-5">
              <div className="col-lg-5">
                <Reveal direction="left">
                  <span className="text-uppercase small fw-bold text-info">
                    Business Benefits
                  </span>
                  <h2 className="display-6 fw-bold mt-2 mb-3">
                    Transforming IT Operations for Tomorrow
                  </h2>
                  <p className="text-white-50">
                    Create a technology ecosystem that supports agility,
                    operational efficiency and continuous business growth.
                  </p>
                </Reveal>
              </div>
              <div className="col-lg-7">
                <div className="row g-3">
                  {benefits.map((benefit, index) => (
                    <div className="col-md-6" key={benefit}>
                      <Reveal direction="up" delay={index * 0.08}>
                        <div className="feature-pill-card h-100">
                          <div className="feature-icon-circle">
                            <i className="bi bi-check-lg"></i>
                          </div>
                          <span className="fw-semibold small">{benefit}</span>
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
                  Ready to Accelerate Your Cloud Journey?
                </h2>
                <p className="text-white-50 mx-auto mb-4">
                  Let&apos;s build a scalable, automated and future-ready
                  infrastructure for your enterprise.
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
