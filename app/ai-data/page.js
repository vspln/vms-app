import Reveal from "../components/Reveal";
import Link from "next/link";
const solutions = [
  {
    number: "01",
    icon: "bi-cpu",
    title: "Artificial Intelligence & Machine Learning",
    description:
      "Leverage intelligent algorithms and machine learning models to uncover insights, automate processes and improve business decisions.",
    features: [
      "AI Application Development",
      "Machine Learning Models",
      "Predictive Intelligence",
      "Intelligent Decision Systems",
    ],
  },
  {
    number: "02",
    icon: "bi-database",
    title: "Data Engineering",
    description:
      "Build robust data ecosystems that transform complex information into accessible, reliable and actionable business assets.",
    features: [
      "Data Architecture",
      "Data Integration",
      "Data Warehousing",
      "Data Pipeline Development",
    ],
  },
  {
    number: "03",
    icon: "bi-bar-chart-line",
    title: "Analytics & Dashboards",
    description:
      "Turn enterprise data into meaningful insights through interactive dashboards, reporting and advanced analytics.",
    features: [
      "Business Intelligence",
      "Interactive Dashboards",
      "Data Visualization",
      "Performance Reporting",
    ],
  },
  {
    number: "04",
    icon: "bi-robot",
    title: "AI Agents",
    description:
      "Develop intelligent AI agents that assist employees, automate workflows and simplify complex business operations.",
    features: [
      "Intelligent AI Assistants",
      "Enterprise AI Agents",
      "Knowledge-Based Systems",
      "Workflow Automation",
    ],
  },
];
const advantages = [
  {
    icon: "bi-lightbulb",
    title: "Intelligent Innovation",
    description:
      "Apply modern AI technologies to solve complex enterprise challenges.",
  },
  {
    icon: "bi-diagram-3",
    title: "Connected Data",
    description:
      "Connect information across systems to create a unified data ecosystem.",
  },
  {
    icon: "bi-speedometer2",
    title: "Better Decisions",
    description: "Convert business information into actionable intelligence.",
  },
  {
    icon: "bi-shield-check",
    title: "Enterprise Ready",
    description: "Build secure, scalable and responsible AI-driven solutions.",
  },
];
// export const metadata = {
//   title: "AI & Data Solutions",
//   description:
//     "Discover Velocis, an enterprise technology company delivering innovative IT solutions, digital transformation and business technology services.",
//   keywords: [
//     "AI & Data Solutions",
//     "Enterprise Technology Company",
//     "IT Consulting",
//     "Digital Transformation",
//   ],
//   openGraph: {
//     title: "AI & Data Solutions | Velocis",
//     description: "Learn about Velocis and our enterprise technology expertise.",
//     url: "/ai-data",
//   },
// };
export default function AIDataPage() {
  return (
    <>
      <main>
        <section
          className="hero-section"
          style={{
            backgroundImage: `linear-gradient(rgba(3,19,38,.78), rgba(3,19,38,.82)), url("https://cdn.prod.website-files.com/6408da47732708fc99764215/64759be184c07e8593ee5011_My%20project.jpg")`,
          }}
        >
          <div className="container">
            <Reveal direction="up">
              <p className="hero-subtitle">INTELLIGENCE. INNOVATION. IMPACT.</p>
              <h1 className="display-4 fw-bold text-white mb-3">
                AI & Data Solutions
              </h1>
              <p className="hero-desc mx-auto">
                Unlock the power of enterprise data and artificial intelligence
                to drive smarter decisions, intelligent automation and business
                innovation.
              </p>
            </Reveal>
          </div>
        </section>
        <section className="py-5 my-lg-4">
          <div className="container py-4">
            <div className="row align-items-center g-5">
              <div className="col-lg-6">
                <Reveal direction="left">
                  <span className="pill-badge mb-3">
                    Intelligence Driven Transformation
                  </span>
                  <h2 className="display-6 fw-bold text-dark mb-3">
                    Transforming Data Into Business Intelligence
                  </h2>
                  <p className="text-secondary section-desc">
                    Data is one of the most valuable assets of a modern
                    enterprise. The ability to understand, process and utilize
                    that data creates new opportunities for growth.
                  </p>
                  <p className="text-secondary">
                    We combine artificial intelligence, advanced analytics and
                    modern data engineering to help organizations build
                    intelligent and future-ready business ecosystems.
                  </p>
                </Reveal>
              </div>
              <div className="col-lg-6">
                <Reveal direction="right">
                  <div className="tech-showcase-bg rounded-4 p-4 p-lg-5">
                    <div className="row g-3">
                      {[
                        ["bi-cpu", "Artificial Intelligence"],
                        ["bi-database", "Data Engineering"],
                        ["bi-graph-up-arrow", "Analytics"],
                        ["bi-robot", "AI Agents"],
                      ].map(([icon, label]) => (
                        <div className="col-6" key={label}>
                          <div className="bg-white rounded-3 p-3 p-lg-4 text-center h-100">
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
                <span className="pill-badge mb-3">Our Expertise</span>
                <h2 className="display-6 fw-bold text-dark">
                  Intelligent Solutions for Modern Enterprises
                </h2>
                <p className="text-secondary section-desc mx-auto">
                  From data foundations to intelligent automation, we help
                  businesses make technology work smarter.
                </p>
              </div>
            </Reveal>
            <div className="row g-4">
              {solutions.map((solution, index) => (
                <div className="col-md-6" key={solution.number}>
                  <Reveal direction="up" delay={(index % 2) * 0.12}>
                    <div className="service-card h-100">
                      <div className="d-flex justify-content-between align-items-center mb-4">
                        <div className="icon-box-sq mb-0">
                          <i className={`bi ${solution.icon}`}></i>
                        </div>
                        <span className="text-secondary fw-bold">
                          {solution.number}
                        </span>
                      </div>
                      <h4 className="fw-bold mb-3">{solution.title}</h4>
                      <p className="text-muted-custom mb-4">
                        {solution.description}
                      </p>
                      <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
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
                <span className="pill-badge mb-3">Business Impact</span>
                <h2 className="display-6 fw-bold text-dark">
                  Turning Intelligence Into Impact
                </h2>
                <p className="text-secondary section-desc">
                  Technology and data capabilities aligned with meaningful
                  business outcomes.
                </p>
              </div>
            </Reveal>
            <div className="row g-4">
              {advantages.map((item, index) => (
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
                  Make Your Enterprise More Intelligent
                </h2>
                <p className="text-white-50 mb-4">
                  Let&apos;s explore how AI, data and automation can create new
                  opportunities for your business.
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
