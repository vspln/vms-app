"use client";
import { motion } from "motion/react";
import Image from "next/image";
const technologies = [
  { name: "Git", image: "/images/git.svg" },
  { name: "AWS", image: "/images/aws.svg" },
  { name: "Angular", image: "/images/angular.svg" },
  { name: "MySQL", image: "/images/mysql.svg" },
  { name: "Python", image: "/images/python.svg" },
  { name: "PHP", image: "/images/php.svg" },
  { name: "HTML5", image: "/images/html5.svg" },
  { name: "Node.js", image: "/images/node.svg" },
  { name: "jQuery", image: "/images/jquery.svg" },
  { name: "Oracle", image: "/images/oracle.svg" },
  { name: ".NET", image: "/images/net.svg" },
  { name: "C++", image: "/images/cpp.svg" },
  { name: "Hadoop", image: "/images/hadoop.svg" },
  { name: "React", image: "/images/reactjs.svg" },
  { name: "Java", image: "/images/java.svg" },
  { name: "Android", image: "/images/android.svg" },
];
function AnimatedDots() {
  return (
    <div className="animated-dots-grid" aria-hidden="true">
      {Array.from({ length: 132 }, (_, i) => {
        const row = Math.floor(i / 12);
        const col = i % 12;
        return (
          <span
            key={i}
            style={{
              animationDelay: `${(row + col) * 0.08}s`,
            }}
          />
        );
      })}
    </div>
  );
}
export default function Skills() {
  return (
    <section className="skills-section position-relative" id="ai-data">
      <div className="position-absolute start-0 top-0 d-none d-lg-block">
        <AnimatedDots />
      </div>
      <div className="container text-center">
        <p className="text-uppercase small tracking-widest text-info mb-1 fw-bold">
          Skills
        </p>
        <h2 className="display-6 fw-bold mb-2">
          Automated Evaluation of all Technical skills at your fingertips
        </h2>
        <p className="text-light opacity-75 mb-5">
          Just few easy steps &amp; you are done!
        </p>
        <div className="d-flex align-items-center justify-content-center py-4 px-2 position-relative">
          <div
            className="d-flex flex-wrap flex-lg-nowrap justify-content-center align-items-start gap-3 gap-md-4 overflow-x-auto py-3 px-3 w-100"
            style={{ maxWidth: "1360px" }}
          >
            {Array.from({ length: 8 }, (_, columnIndex) => (
              <div
                key={columnIndex}
                className={`d-flex flex-column card-gap col-stagger-${columnIndex + 1}`}
              >
                {technologies
                  .slice(columnIndex * 2, columnIndex * 2 + 2)
                  .map((tech) => (
                    <motion.div
                      className="tech-card size-standard"
                      title={tech.name}
                      key={tech.name}
                      initial={{ opacity: 0, scale: 0.7, y: 25 }}
                      whileInView={{ opacity: 1, scale: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.5,
                        delay: columnIndex * 0.07,
                      }}
                    >
                      <Image
                        src={tech.image}
                        alt={tech.name}
                        width={100}
                        height={100}
                      />
                    </motion.div>
                  ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
