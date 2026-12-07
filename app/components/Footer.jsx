import Reveal from "./Reveal";
const footerGroups = [
  {
    title: "What We Do",
    links: [
      "Application Development",
      "Application Modernization",
      "Application Managed Services",
      "Digital Platforms",
      "API & Integration",
      "Cloud & DevOps",
      "Quality Engineering",
    ],
  },
  {
    title: "Digital Platforms",
    links: [
      "Liferay",
      "Document Management",
      "Enterprise Portals",
      "Digital Experience",
    ],
  },
  {
    title: "AI & Data",
    links: [
      "AI / ML",
      "Data Engineering",
      "Analytics & Dashboards",
      "AI Agents",
    ],
  },
  {
    title: "Solutions",
    links: [
      "Enterprise DMS",
      "HRMS & Employee Platforms",
      "CRM & Customer Platforms",
      "Lending Applications",
      "Workflow & Case Management",
      "Industrial / IoT Intelligence",
    ],
  },
];
export default function Footer() {
  return (
    <footer className="pt-5 pb-3" id="footer">
      <div className="container py-4">
        <div className="row g-4">
          {footerGroups.map((group, index) => (
            <div className="col-6 col-md-4 col-lg" key={group.title}>
              <Reveal direction="up" delay={index * 0.1}>
                <p className="footer-heading">{group.title}</p>
                <ul className="list-unstyled d-flex flex-column gap-2">
                  {group.links.map((link) => (
                    <li key={link}>
                      <a href="#">{link}</a>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          ))}
          <div className="col-6 col-md-4 col-lg">
            <Reveal direction="up" delay={0.4}>
              <p className="footer-heading">CONTACT US</p>
              <p className="mb-1">
                <a href="mailto:contact@velocis.in">contact@velocis.in</a>
              </p>
              <p className="mb-4">
                <a href="tel:+919520000903">+91 95200 00903</a>
              </p>
              <p className="footer-heading mb-1">OUR HEAD OFFICE</p>
              <p className="text-white-50 mb-4 footer-address">
                A-25, Sector - 67 Noida
                <br />
                Uttar Pradesh, India - 201301
              </p>
              <p className="footer-heading mb-2">FIND US ON</p>
              <div className="d-flex gap-3">
                <a
                  className="fs-5 text-white"
                  href="https://www.linkedin.com/"
                  aria-label="LinkedIn"
                >
                  <i className="bi bi-linkedin"></i>
                </a>
                <a
                  className="fs-5 text-white"
                  href="https://www.facebook.com/"
                  aria-label="Facebook"
                >
                  <i className="bi bi-facebook"></i>
                </a>
                <a
                  className="fs-5 text-white"
                  href="https://x.com/"
                  aria-label="X"
                >
                  <i className="bi bi-twitter-x"></i>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
        {/* <div className="border-top border-secondary border-opacity-25 mt-5 pt-4 d-flex flex-wrap justify-content-between align-items-center gap-3 small">
          <div className="d-flex flex-wrap gap-3">
            <a
              className="text-uppercase text-white-50 fw-semibold"
              href="#contact"
            >
              CONTACT US
            </a>
            <a className="text-uppercase text-white-50 fw-semibold" href="#">
              CAREERS
            </a>
            <a className="text-uppercase text-white-50 fw-semibold" href="#">
              FEEDBACK
            </a>
            <a className="text-uppercase text-white-50 fw-semibold" href="#">
              CASE STUDIES
            </a>
          </div>
          <div className="d-flex flex-wrap gap-3 text-muted">
            <a href="#">Extended Producer Responsibility</a>
            <a href="#">Vendor Registration</a>
            <a href="#">Terms of Use</a>
            <span>Copyright © 2022 Velocis Systems Pvt. Ltd.</span>
          </div>
        </div> */}
      </div>
    </footer>
  );
}
