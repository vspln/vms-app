"use client";
import { useState } from "react";
import Reveal from "./Reveal";
export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    organisation: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setSubmitted(false);
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Contact enquiry:", formData);
    setSubmitted(true);
    setFormData({
      name: "",
      email: "",
      mobile: "",
      organisation: "",
      message: "",
    });
  };
  return (
    <section className="py-5 bg-white border-top" id="contact">
      <div className="container py-lg-4">
        <div className="row g-5">
          <div className="col-lg-3 overflow-x-hidden">
            <Reveal direction="left">
              <h2 className="display-6 fw-bold mb-2 contact-heading-teal">
                Get in touch
              </h2>
              <p className="text-secondary small">
                Have a project in mind? Let&apos;s discuss how we can help your
                business grow.
              </p>
              <a
                className="text-decoration-none fw-bold small text-info"
                href="#footer"
              >
                SEE WHERE WE&apos;RE LOCATED
                <i className="bi bi-arrow-up-right ms-1"></i>
              </a>
            </Reveal>
          </div>
          <div className="col-lg-9 overflow-x-hidden">
            <Reveal direction="right" delay={0.15}>
              <form onSubmit={handleSubmit}>
                <div className="row g-4">
                  <div className="col-md-6">
                    <label className="form-label form-label-micro fw-bold">
                      YOUR NAME *
                    </label>
                    <input
                      type="text"
                      name="name"
                      className="form-control custom-underline-input"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label form-label-micro fw-bold">
                      WORK EMAIL *
                    </label>
                    <input
                      type="email"
                      name="email"
                      className="form-control custom-underline-input"
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label form-label-micro fw-bold">
                      MOBILE NUMBER *
                    </label>
                    <input
                      type="tel"
                      name="mobile"
                      className="form-control custom-underline-input"
                      placeholder="Enter mobile number"
                      value={formData.mobile}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label form-label-micro fw-bold">
                      ORGANISATION
                    </label>
                    <input
                      type="text"
                      name="organisation"
                      className="form-control custom-underline-input"
                      placeholder="Your company name"
                      value={formData.organisation}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label form-label-micro fw-bold">
                      HOW CAN WE HELP YOU? *
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      className="form-control custom-textarea"
                      placeholder="Tell us about your requirements..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="text-end mt-4">
                  <button type="submit" className="btn btn-teal px-5 py-2">
                    Submit Enquiry
                    <i className="bi bi-arrow-right ms-2"></i>
                  </button>
                </div>
                {submitted && (
                  <p className="text-success mt-3 text-end">
                    Thank you! Your form has been submitted successfully.
                  </p>
                )}
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
