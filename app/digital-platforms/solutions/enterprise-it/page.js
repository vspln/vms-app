import Reveal from "../../components/Reveal";
import Link from "next/link";
const solutions = [
  {
    number: "01",
    icon: "bi-building-gear",
    title: "Enterprise IT",
    description:
      "Comprehensive enterprise technology solutions designed to streamline business operations, modernize applications and improve organizational efficiency.",
    features: [
      "Enterprise Application Development",
      "IT Consulting & Strategy",
      "Application Modernization",
      "Enterprise Integration",
    ],
    link: "/solutions/enterprise-it",
  },
  {
    number: "02",
    icon: "bi-cloud-check",
    title: "Cloud & DevOps",
    description:
      "Accelerate digital transformation with scalable cloud infrastructure, automation and modern DevOps engineering practices.",
    features: [
      "Cloud Migration",
      "Cloud Infrastructure",
      "CI/CD Automation",
      "Infrastructure Optimization",
    ],
    link: "/solutions/cloud-devops",
  },
  {
    number: "03",
    icon: "bi-shield-lock",
    title: "Cybersecurity",
    description:
      "Protect enterprise applications, infrastructure and business information through comprehensive security solutions.",
    features: [
      "Security Assessment",
      "Application Security",
      "Infrastructure Protection",
      "Security Monitoring",
    ],
    link: "/solutions/cybersecurity",
  },
];
// export const metadata = {
//   title: "Enterprise IT Solutions",
//   description:
//     "Discover Velocis, an enterprise technology company delivering innovative IT solutions, digital transformation and business technology services.",
//   keywords: [
//     "Enterprise IT Solutions",
//     "Enterprise Technology Company",
//     "IT Consulting",
//     "Digital Transformation",
//   ],
//   openGraph: {
//     title: "Enterprise IT Solutions | Velocis",
//     description: "Learn about Velocis and our enterprise technology expertise.",
//     url: "/solutions/enterprise-it",
//   },
// };
export default function SolutionsPage() {
  return (
    <>
      <main>
        <section className="hero-section">
          <div className="container">
            <Reveal direction="up">
              <p className="hero-subtitle">ENTERPRISE TECHNOLOGY SOLUTIONS</p>
              <h1 className="display-4 fw-bold text-white mb-3">
                Business Solutions
              </h1>
              <p className="hero-desc mx-auto">
                Empowering organizations with secure, scalable and intelligent
                technology solutions that accelerate business transformation.
              </p>
            </Reveal>
          </div>
        </section>
        <section className="py-5 my-lg-4">
          <div className="container py-4">
            <div className="row align-items-center g-5">
              <div className="col-lg-6">
                <Reveal direction="left">
                  <span className="pill-badge mb-3">Our Solutions</span>
                  <h2 className="display-6 fw-bold text-dark mb-3">
                    Technology Solutions for Every Business Challenge
                  </h2>
                  <p className="text-secondary section-desc">
                    Every organization has unique technology requirements. We
                    bring together enterprise expertise, modern infrastructure
                    and security capabilities to solve complex business
                    challenges.
                  </p>
                  <p className="text-secondary">
                    Our solutions help enterprises improve productivity,
                    strengthen digital infrastructure and build future-ready
                    technology ecosystems.
                  </p>
                </Reveal>
              </div>
              <div className="col-lg-6">
                <Reveal direction="right">
                  <div className="tech-showcase-bg rounded-4 p-5">
                    <div className="row g-3 text-center">
                      <div className="col-6">
                        <div className="bg-white rounded-3 p-4">
                          <i className="bi bi-building-gear display-5 text-info"></i>
                          <h6 className="fw-bold mt-3 mb-0">Enterprise IT</h6>
                        </div>
                      </div>
                      <div className="col-6">
                        <div className="bg-white rounded-3 p-4">
                          <i className="bi bi-cloud-check display-5 text-info"></i>
                          <h6 className="fw-bold mt-3 mb-0">Cloud & DevOps</h6>
                        </div>
                      </div>
                      <div className="col-6">
                        <div className="bg-white rounded-3 p-4">
                          <i className="bi bi-shield-lock display-5 text-info"></i>
                          <h6 className="fw-bold mt-3 mb-0">Cybersecurity</h6>
                        </div>
                      </div>
                      <div className="col-6">
                        <div className="bg-white rounded-3 p-4">
                          <i className="bi bi-diagram-3 display-5 text-info"></i>
                          <h6 className="fw-bold mt-3 mb-0">Integration</h6>
                        </div>
                      </div>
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
                <span className="pill-badge mb-3">Explore Our Solutions</span>
                <h2 className="display-6 fw-bold text-dark">
                  Integrated Technology Capabilities
                </h2>
                <p className="text-secondary section-desc mx-auto">
                  Discover how our specialized technology solutions can support
                  your business objectives.
                </p>
              </div>
            </Reveal>
            <div className="row g-4">
              {solutions.map((solution, index) => (
                <div className="col-md-6 col-lg-4" key={solution.number}>
                  <Reveal direction="up" delay={index * 0.12}>
                    <div className="service-card h-100 d-flex flex-column">
                      <div className="d-flex justify-content-between align-items-center mb-4">
                        <div className="icon-box-sq mb-0">
                          <i className={`bi ${solution.icon}`}></i>
                        </div>
                        <span className="fw-bold text-secondary">
                          {solution.number}
                        </span>
                      </div>
                      <h4 className="fw-bold mb-3">{solution.title}</h4>
                      <p className="text-muted-custom small mb-4">
                        {solution.description}
                      </p>
                      <ul className="list-unstyled d-flex flex-column gap-2 mb-4">
                        {solution.features.map((feature) => (
                          <li
                            key={feature}
                            className="small d-flex align-items-center gap-2"
                          >
                            <i className="bi bi-check-circle-fill text-info"></i>
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-auto pt-3 border-top">
                        <a
                          href={solution.link}
                          className="case-study-link text-decoration-none fw-bold small d-inline-flex align-items-center gap-2"
                        >
                          EXPLORE SOLUTION
                          <i className="bi bi-arrow-up-right-circle-fill"></i>
                        </a>
                      </div>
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
                  Let&apos;s Solve Your Business Challenges
                </h2>
                <p className="text-white-50 mb-4">
                  Connect with our experts to discover the right technology
                  solutions for your enterprise.
                </p>
                <Link href="/#contact" className="btn btn-teal">
                  Talk to Our Experts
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
