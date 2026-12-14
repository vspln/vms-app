import Link from "next/link";
import styles from "./TagCloud.module.css";
const technologies = [
  "AI",
  "Cloud",
  "Software",
  "Data",
  "DevOps",
  "Innovation",
];
export default function TagCloud() {
  return (
    <section className={styles.hero} id="hero">
      {/* Background effects */}
      <div className={styles.heroGlow}></div>
      <div className={styles.heroRing}></div>
      {/* Left content */}
      <div className={styles.heroContent}>
        <span className={styles.eyebrow}>ENGINEERING THE FUTURE</span>
        <h1>Building what&apos;s next.</h1>
        <p>
          We transform complex challenges into intelligent software solutions
          that move businesses forward.
        </p>
        <div className={styles.heroActions}>
          <Link href="/services" className={styles.primaryBtn}>
            Explore our services <span>↗</span>
          </Link>
          <Link href="/contact" className={styles.secondaryBtn}>
            Let&apos;s talk
          </Link>
        </div>
      </div>
      {/* Right technology visual */}
      <div className={styles.heroVisual}>
        <div className={styles.cloudOrbit}>
          <div className={`${styles.orbitCircle} ${styles.orbitOne}`}></div>
          <div className={`${styles.orbitCircle} ${styles.orbitTwo}`}></div>
          <div className={styles.technologyTags}>
            {technologies.map((technology, index) => (
              <Link
                key={technology}
                href="/services"
                className={styles.techTag}
                style={{
                  "--index": index,
                }}
              >
                {technology}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
