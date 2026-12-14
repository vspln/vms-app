import Reveal from "./Reveal";
export default function InnerPageHero({
  eyebrow,
  title,
  description,
  image = "https://cdn.prod.website-files.com/6408da47732708fc99764215/64759ec6eeea08d13255da5a_My%20project%20(1).jpg",
}) {
  return (
    <section
      className="inner-page-hero"
      style={{
        backgroundImage: `linear-gradient(rgba(3,19,38,.78), rgba(3,19,38,.82)), url("${image}")`,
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
