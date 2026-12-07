import Reveal from "./Reveal";
export default function InnerPageHero({
  eyebrow,
  title,
  description,
  image = "/images/banner.svg",
}) {
  return (
    <section
      className="inner-page-hero"
      style={{
        backgroundImage: `linear-gradient(rgba(3,19,38,.78), rgba(3,19,38,.82)), url(${image})`,
      }}
    >
      <div className="container">
        <div className="row">
          <div className="col-lg-9">
            <Reveal direction="up">
              <span className="hero-subtitle text-uppercase fw-bold">
                {eyebrow}
              </span>
              <h1 className="display-4 fw-bold text-white mt-3 mb-4">
                {title}
              </h1>
              <p className="hero-desc">{description}</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
