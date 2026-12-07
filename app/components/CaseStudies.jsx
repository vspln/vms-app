"use client";
import { useState } from "react";
import Image from "next/image";
const projects = [
  {
    name: "velocis",
    image: "/images/vel.svg",
    title:
      "Empowering Digital Transformation through Strategic IT Outsourcing for Application Modernisation",
    description:
      "The client is one of India's leading infrastructure companies, embarking on a digital transformation journey to streamline operations and increase efficiency across its diverse business units.",
  },
  {
    name: "BATA",
    image: "/images/bata.svg",
    title: "Transforming Retail Operations with Innovative Digital Solutions",
    description:
      "Delivering modern technology solutions to improve customer experiences, streamline retail operations and strengthen business performance.",
  },
  {
    name: "SSN SOLUTIONS",
    image: "/images/ssnSol.svg",
    title:
      "Building Intelligent Infrastructure with Next Generation IT Solutions",
    description:
      "Enabling businesses through scalable infrastructure, cloud technology and innovative digital solutions for improved operational efficiency.",
  },
];
export default function CaseStudies() {
  const [activeIndex, setActiveIndex] = useState(0);
  return (
    <section className="py-5 my-lg-4">
      <div className="container py-4">
        <div className="d-flex justify-content-between align-items-end mb-4">
          <div>
            <div className="pill-badge mb-2">Case Study</div>
            <h2 className="display-6 fw-bold text-dark mb-0">
              Our Success Stories
            </h2>
          </div>
          <a
            className="case-study-link text-decoration-none fw-bold small d-inline-flex align-items-center gap-1"
            href="#"
          >
            See All Case Study
            <i className="bi bi-arrow-up-right-circle-fill"></i>
          </a>
        </div>
        <div className="projects">
          {projects.map((project, index) => (
            <div
              key={project.name}
              className={`project-card ${
                activeIndex === index ? "active" : ""
              }`}
              onClick={() => setActiveIndex(index)}
            >
              <div className="card-content">
                <h2>{project.title}</h2>
                <p>{project.description}</p>
                <a
                  href="#"
                  className="read-more"
                  onClick={(e) => e.stopPropagation()}
                >
                  READ MORE ↗
                </a>
              </div>
              <div className="card-image">
                <Image
                  src={project.image}
                  alt={`${project.name} Case Study`}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <h2>{project.name}</h2>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
