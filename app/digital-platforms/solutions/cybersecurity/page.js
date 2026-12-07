"use client";
import Reveal from "../../components/Reveal";
import Link from "next/link";
const services = [
  {
    icon: "bi-shield-lock",
    title: "Cybersecurity Consulting",
    description:
      "Develop security strategies and frameworks aligned with enterprise risk management and business objectives.",
  },
  {
    icon: "bi-globe",
    title: "Network Security",
    description:
      "Protect enterprise networks through security architecture, access controls and continuous monitoring.",
  },
  {
    icon: "bi-cloud-check",
    title: "Cloud Security",
    description:
      "Secure cloud environments, workloads and infrastructure with comprehensive cloud security practices.",
  },
  {
    icon: "bi-person-lock",
    title: "Identity & Access Management",
    description:
      "Manage user identities and access privileges to strengthen enterprise security and governance.",
  },
  {
    icon: "bi-search",
    title: "Security Assessment",
    description:
      "Identify security weaknesses and evaluate organizational security posture through structured assessments.",
  },
  {
    icon: "bi-activity",
    title: "Security Monitoring",
    description:
      "Improve threat visibility through continuous monitoring, security analysis and incident management.",
  },
];
const benefits = [
  "Improved enterprise security posture",
  "Protection of critical business data",
  "Stronger identity and access controls",
  "Reduced security risks",
  "Better security governance",
  "Continuous threat visibility",
];
// export const metadata = {
//   title: "Cybersecurity Solutions",
//   description:
//     "Discover Velocis, an enterprise technology company delivering innovative IT solutions, digital transformation and business technology services.",
//   keywords: [
//     "Cybersecurity Solutions",
//     "Enterprise Technology Company",
//     "IT Consulting",
//     "Digital Transformation",
//   ],
//   openGraph: {
//     title: "Cybersecurity Solutions | Velocis",
//     description: "Learn about Velocis and our enterprise technology expertise.",
//     url: "/solutions/cybersecurity",
//   },
// };
export default function CybersecurityPage() {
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
                Cybersecurity Solutions
              </h1>
              <p className="lead hero-desc mx-auto">
                Strengthening enterprise security with intelligent protection,
                proactive risk management and comprehensive cybersecurity
                solutions.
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
                  <span className="pill-badge mb-3">Enterprise Security</span>
                  <h2 className="display-6 fw-bold text-dark mb-4">
                    Protecting Your Digital Enterprise
                  </h2>
                  <p className="text-secondary section-desc">
                    As enterprises become increasingly connected, protecting
                    digital assets, business applications and critical
                    information is essential.
                  </p>
                  <p className="text-secondary">
                    Our cybersecurity capabilities help organizations strengthen
                    their security architecture, manage technology risks and
                    establish a resilient digital environment.
                  </p>
                </Reveal>
              </div>
              <div className="col-lg-6">
                <Reveal direction="right">
                  <div className="tech-showcase-bg rounded-4 p-5 d-flex align-items-center justify-content-center">
                    <div className="text-center text-white">
                      <i className="bi bi-shield-lock display-1 text-info"></i>
                      <h3 className="fw-bold mt-4">Secure Digital Future</h3>
                      <p className="text-white-50 mb-0">
                        Protect. Monitor. Strengthen.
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
                  Comprehensive Security Services
                </h2>
                <p className="text-secondary section-desc mx-auto">
                  Enterprise-focused security services designed to protect
                  infrastructure, applications and data.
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
                  A Proactive Approach to Enterprise Security
                </h2>
                <p className="text-secondary section-desc mx-auto">
                  A structured approach to understanding, managing and improving
                  your security posture.
                </p>
              </div>
            </Reveal>
            <div className="row g-4">
              {[
                {
                  number: "01",
                  icon: "bi-search",
                  title: "Assess",
                  description:
                    "Understand existing security infrastructure, risks and business requirements.",
                },
                {
                  number: "02",
                  icon: "bi-shield-check",
                  title: "Protect",
                  description:
                    "Implement appropriate security controls and protection mechanisms.",
                },
                {
                  number: "03",
                  icon: "bi-eye",
                  title: "Monitor",
                  description:
                    "Improve visibility into security events and potential threats.",
                },
                {
                  number: "04",
                  icon: "bi-arrow-repeat",
                  title: "Improve",
                  description:
                    "Continuously strengthen security practices and organizational resilience.",
                },
              ].map((step, index) => (
                <div className="col-md-6 col-lg-3" key={step.number}>
                  <Reveal direction="up" delay={index * 0.12}>
                    <div className="feature-pill-card h-100 flex-column align-items-start">
                      <span className="fw-bold text-info">{step.number}</span>
                      <div className="feature-icon-circle mt-3">
                        <i className={`bi ${step.icon}`}></i>
                      </div>
                      <h5 className="fw-bold mt-3">{step.title}</h5>
                      <p className="small text-secondary mb-0">
                        {step.description}
                      </p>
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
                    Why Cybersecurity Matters
                  </span>
                  <h2 className="display-6 fw-bold mt-2 mb-3">
                    Building a More Resilient Digital Enterprise
                  </h2>
                  <p className="text-white-50">
                    Protect business continuity, strengthen technology
                    governance and build confidence across your digital
                    ecosystem.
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
                  Let&apos;s Strengthen Your Enterprise Security
                </h2>
                <p className="text-white-50 mx-auto mb-4">
                  Connect with our team to discuss your cybersecurity
                  requirements and build a more secure digital environment.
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
