import Reveal from "./Reveal";
const services = [
  {
    icon: "bi-grid-3x3-gap-fill",
    title: "Portal Development",
    description:
      "Enterprise-grade digital experience platforms for unified internal and external communications.",
    partner: true,
  },
  {
    icon: "bi-file-earmark-code",
    title: "DMS Solutions",
    description:
      "Secure and scalable document management systems to streamline organizational knowledge assets.",
  },
  {
    icon: "bi-gear-wide-connected",
    title: "Application Modernization",
    description:
      "Transform legacy architectures into cloud-native, microservices-driven agile environments.",
  },
  {
    icon: "bi-arrow-left-right",
    title: "Data Migration",
    description:
      "Enterprise-grade digital experience platforms for unified internal and external communications.",
  },
  {
    icon: "bi-cpu",
    title: "Artificial Intelligence",
    description:
      "Secure and scalable document management systems to streamline organizational knowledge assets.",
  },
  {
    icon: "bi-bar-chart-steps",
    title: "Business Analytics",
    description:
      "Transform legacy architectures into cloud-native, microservices-driven agile environments.",
  },
];
export default function Services() {
  return (
    <section className="py-2 my-lg-2" id="what-we-do">
      <div className="container py-2">
        <div className="row align-items-end mb-5">
          <div className="col-lg-6 mb-3">
            <div className="pill-badge mb-3">What We Do</div>
            <h2 className="display-6 fw-bold text-dark mb-0">
              Tailored Application Services
            </h2>
          </div>
          <div className="col-lg-6">
            <p className="text-secondary mb-0 section-desc">
              Comprehensive solutions designed to tackle the most complex
              enterprise challenges with precision and innovation.
            </p>
          </div>
        </div>
        <div className="row g-4">
          {services.map((service, index) => (
            <div className="col-md-6 col-lg-4" key={service.title}>
              <Reveal delay={(index % 3) * 0.12} direction="up">
                <div className="service-card d-flex flex-column justify-content-between">
                  <div>
                    <div className="icon-box-sq">
                      <i className={`bi ${service.icon}`}></i>
                    </div>
                    <h5 className="fw-bold mb-2">{service.title}</h5>
                    <p className="text-muted-custom small mb-4">
                      {service.description}
                    </p>
                  </div>
                  {service.partner ? (
                    <div className="pt-3 border-top d-flex align-items-center gap-2 text-warning small fw-bold">
                      <i className="bi bi-award-fill"></i>
                      <span className="text-uppercase tracking-wider platinum-badge-text">
                        Platinum Partner
                      </span>
                    </div>
                  ) : (
                    <div className="text-end text-light">
                      <i className="bi bi-arrow-up-right-circle fs-4 text-black-50 opacity-25"></i>
                    </div>
                  )}
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
