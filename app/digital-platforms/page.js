import Reveal from "../components/Reveal";
import Link from "next/link";
const platforms = [
  {
    number: "01",
    icon: "bi-grid-3x3-gap-fill",
    title: "Liferay Digital Experience",
    description:
      "Build connected digital experiences with enterprise-grade portals that bring employees, customers and partners together.",
    features: [
      "Enterprise Portal Development",
      "Liferay Implementation",
      "Portal Modernization",
      "Custom Module Development",
    ],
  },
  {
    number: "02",
    icon: "bi-folder2-open",
    title: "Document Management",
    description:
      "Manage enterprise information securely with intelligent document management and automated business workflows.",
    features: [
      "Document Digitization",
      "Enterprise Document Management",
      "Workflow Automation",
      "Document Security",
    ],
  },
  {
    number: "03",
    icon: "bi-diagram-3",
    title: "Enterprise Portals",
    description:
      "Create unified enterprise environments that simplify collaboration and improve organizational productivity.",
    features: [
      "Employee Portals",
      "Customer Portals",
      "Partner Portals",
      "Self-Service Applications",
    ],
  },
  {
    number: "04",
    icon: "bi-window-stack",
    title: "Digital Experience Platforms",
    description:
      "Deliver personalized, consistent and engaging digital experiences across multiple business channels.",
    features: [
      "Digital Experience Strategy",
      "Content Management",
      "Personalization",
      "Omnichannel Experiences",
    ],
  },
];
const capabilities = [
  {
    icon: "bi-shield-lock",
    title: "Enterprise Security",
    description:
      "Protect business information through secure access controls and enterprise-grade security practices.",
  },
  {
    icon: "bi-arrow-left-right",
    title: "Seamless Integration",
    description:
      "Connect enterprise applications, business systems and third-party platforms.",
  },
  {
    icon: "bi-graph-up-arrow",
    title: "Scalable Architecture",
    description:
      "Build flexible digital platforms that grow alongside changing business needs.",
  },
  {
    icon: "bi-lightning-charge",
    title: "Improved Productivity",
    description:
      "Simplify processes and empower teams with connected digital experiences.",
  },
];
// export const metadata = {
//   title: "Digital Platforms",
//   description:
//     "Discover Velocis, an enterprise technology company delivering innovative IT solutions, digital transformation and business technology services.",
//   keywords: [
//     "Digital Platforms",
//     "Enterprise Technology Company",
//     "IT Consulting",
//     "Digital Transformation",
//   ],
//   openGraph: {
//     title: "Digital Platforms | Velocis",
//     description: "Learn about Velocis and our enterprise technology expertise.",
//     url: "/digital-platforms",
//   },
// };
export default function DigitalPlatformsPage() {
  return (
    <>
      <main>
        <section className="hero-section">
          <div className="container">
            <Reveal direction="up">
              <p className="hero-subtitle">CONNECTED DIGITAL ECOSYSTEMS</p>
              <h1 className="display-4 fw-bold text-white mb-3">
                Digital Platforms
              </h1>
              <p className="hero-desc mx-auto">
                Empowering organizations with intelligent, integrated and
                scalable digital platforms that transform the way businesses
                operate.
              </p>
            </Reveal>
          </div>
        </section>
        <section className="py-5 my-lg-4">
          <div className="container py-4">
            <div className="row align-items-center g-5">
              <div className="col-lg-6">
                <Reveal direction="left">
                  <span className="pill-badge mb-3">Digital Innovation</span>
                  <h2 className="display-6 fw-bold text-dark mb-3">
                    Creating Connected Digital Experiences
                  </h2>
                  <p className="text-secondary section-desc">
                    Modern enterprises need more than standalone applications.
                    They need connected platforms that bring people, processes
                    and information together.
                  </p>
                  <p className="text-secondary">
                    We design, develop and manage enterprise digital platforms
                    that simplify collaboration, improve operational efficiency
                    and create better digital experiences.
                  </p>
                </Reveal>
              </div>
              <div className="col-lg-6">
                <Reveal direction="right">
                  <div className="tech-showcase-bg rounded-4 p-5">
                    <div className="row g-3 text-center">
                      {[
                        ["bi-people", "People"],
                        ["bi-diagram-3", "Processes"],
                        ["bi-database", "Information"],
                        ["bi-globe", "Experiences"],
                      ].map(([icon, label]) => (
                        <div className="col-6" key={label}>
                          <div className="bg-white rounded-3 p-4 h-100">
                            <i className={`bi ${icon} display-5 text-info`}></i>
                            <h6 className="fw-bold mt-3 mb-0">{label}</h6>
                          </div>
                        </div>
                      ))}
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
                <span className="pill-badge mb-3">Our Platforms</span>
                <h2 className="display-6 fw-bold text-dark">
                  Intelligent Platforms for Modern Enterprises
                </h2>
                <p className="text-secondary section-desc mx-auto">
                  Comprehensive digital capabilities designed around your
                  business ecosystem.
                </p>
              </div>
            </Reveal>
            <div className="row g-4">
              {platforms.map((platform, index) => (
                <div className="col-md-6" key={platform.number}>
                  <Reveal direction="up" delay={(index % 2) * 0.12}>
                    <div className="service-card h-100">
                      <div className="d-flex justify-content-between align-items-center mb-4">
                        <div className="icon-box-sq mb-0">
                          <i className={`bi ${platform.icon}`}></i>
                        </div>
                        <span className="fw-bold text-secondary">
                          {platform.number}
                        </span>
                      </div>
                      <h4 className="fw-bold mb-3">{platform.title}</h4>
                      <p className="text-muted-custom mb-4">
                        {platform.description}
                      </p>
                      <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
                        {platform.features.map((feature) => (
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
              <div className="text-center mb-5">
                <span className="pill-badge mb-3">Why Velocis</span>
                <h2 className="display-6 fw-bold text-dark">
                  Built Around Enterprise Needs
                </h2>
                <p className="text-secondary section-desc">
                  Our approach focuses on delivering meaningful business
                  outcomes through technology.
                </p>
              </div>
            </Reveal>
            <div className="row g-4">
              {capabilities.map((item, index) => (
                <div className="col-md-6 col-lg-3" key={item.title}>
                  <Reveal direction="up" delay={index * 0.1}>
                    <div className="feature-pill-card h-100 flex-column align-items-start">
                      <div className="feature-icon-circle">
                        <i className={`bi ${item.icon}`}></i>
                      </div>
                      <h5 className="fw-bold mt-3">{item.title}</h5>
                      <p className="text-secondary small mb-0">
                        {item.description}
                      </p>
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
                  Let&apos;s Build Your Digital Future
                </h2>
                <p className="text-white-50 mb-4">
                  Discover how enterprise digital platforms can transform your
                  organization.
                </p>
                <Link href="/#contact" className="btn btn-teal">
                  Contact Our Team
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
