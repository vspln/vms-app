"use client";
import { motion } from "motion/react";
export default function Hero() {
  return (
    <header className="hero-section">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-9">
            <motion.p
              className="hero-subtitle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              Enterprise Excellence
            </motion.p>
            <motion.h1
              className="display-4 fw-bold text-white mb-3"
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Accelerating Digital Transformation
            </motion.h1>
            <motion.p
              className="lead hero-desc mx-auto"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Comprehensive solutions designed to tackle the most complex
              enterprise challenges with precision and innovation.
            </motion.p>
          </div>
        </div>
      </div>
    </header>
  );
}
