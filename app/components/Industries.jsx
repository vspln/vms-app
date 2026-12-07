import Reveal from "./Reveal";
import Image from "next/image";
const industries = [
  {
    number: "01",
    title: "Oil & Natural Gas",
    image: "/images/ongc.svg",
    alt: "Oil and Natural Gas Rig",
    description:
      "Secure and scalable document management systems to streamline organizational knowledge assets.",
  },
  {
    number: "02",
    title: "DMS Solutions",
    image: "/images/dms.svg",
    alt: "DMS Solutions",
    description:
      "Secure and scalable document management systems to streamline organizational knowledge assets.",
  },
  {
    number: "03",
    title: "Aviation",
    image: "/images/aviation.svg",
    alt: "Aviation engine maintenance",
    description:
      "Technology-driven solutions for aviation operations, maintenance and digital transformation.",
  },
  {
    number: "04",
    title: "Global Conglomerates",
    image: "/images/globalConglo.svg",
    alt: "Global Conglomerates Healthcare",
    description:
      "Enterprise technology solutions that streamline operations across diverse business units.",
  },
  {
    number: "05",
    title: "Global Solar Facility",
    image: "/images/globalSolar.svg",
    alt: "Global Solar Facility engineers",
    description:
      "Innovative digital solutions for renewable energy and solar infrastructure management.",
  },
  {
    number: "06",
    title: "Strategic Advisory",
    image: "/images/statAdv.svg",
    alt: "Strategic Advisory",
    description:
      "Strategic technology consulting to accelerate enterprise transformation and business growth.",
  },
];
export default function Industries() {
  return (
    <section className="py-5" id="digital-platforms">
      <div className="container py-lg-4">
        <div className="text-center mb-5">
          <span className="fw-bold text-uppercase small tracking-wide process-heading-badge">
            Our Process
          </span>
          <h2 className="display-6 fw-bold text-dark mt-1 mb-2">
            Global Scale. Industry Depth.
          </h2>
          <p className="text-secondary mx-auto process-desc">
            Delivering critical transformation where the stakes are highest.
          </p>
        </div>
        <div className="row g-4">
          {industries.map((industry, index) => (
            <div className="col-md-6 col-lg-4" key={industry.title}>
              <Reveal
                direction={index % 2 === 0 ? "up" : "down"}
                delay={(index % 3) * 0.12}
              >
                <div className="process-card">
                  <span className="step-badge">{industry.number}</span>
                  <div className="dotted-line"></div>
                  <Image
                    src={industry.image}
                    alt={industry.alt}
                    width={300}
                    height={200}
                  />
                  <div className="caption-bar">
                    <span>{industry.title}</span>
                    <i className="bi bi-chevron-double-right text-muted"></i>
                  </div>
                  <div className="process-text-card hover-content">
                    <div>
                      <h5 className="fw-bold text-white mb-2">
                        {industry.title}
                      </h5>
                      <p className="small text-white-50">
                        {industry.description}
                      </p>
                    </div>
                    <div>
                      <a
                        className="text-white text-decoration-none fw-semibold small d-inline-flex align-items-center gap-1"
                        href="#"
                      >
                        READ MORE
                        <i className="bi bi-arrow-up-right-circle ms-1"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
