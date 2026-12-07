"use client";
import { motion } from "motion/react";
import { useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const isSolutionsActive = pathname.startsWith("/solutions");
  const isActive = (path) => pathname === path;
  const closeMenu = () => {
    setMenuOpen(false);
    setSolutionsOpen(false);
  };
  return (
    <motion.nav
      className="navbar navbar-expand-lg bg-white sticky-top"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <div className="container-fluid px-lg-5">
        <Link className="brand-logo" href="/" onClick={closeMenu}>
          <Image
            src="/images/VelocisLogo.svg"
            alt="Velocis Logo"
            width={150}
            height={50}
          />
        </Link>
        <button
          className="navbar-toggler border-0"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div
          className={`collapse navbar-collapse justify-content-center ${
            menuOpen ? "show" : ""
          }`}
        >
          <ul className="navbar-nav align-items-lg-center">
            <li className="nav-item">
              <Link
                className={`nav-link ${isActive("/about") ? "active" : ""}`}
                href="/about"
                onClick={closeMenu}
              >
                ABOUT
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link ${
                  isActive("/what-we-do") ? "active" : ""
                }`}
                href="/what-we-do"
                onClick={closeMenu}
              >
                WHAT WE DO
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link ${
                  isActive("/digital-platforms") ? "active" : ""
                }`}
                href="/digital-platforms"
                onClick={closeMenu}
              >
                DIGITAL PLATFORMS
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link ${isActive("/ai-data") ? "active" : ""}`}
                href="/ai-data"
                onClick={closeMenu}
              >
                AI & DATA
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link ${isActive("/solutions") ? "active" : ""}`}
                href="/solutions"
                onClick={closeMenu}
              >
                SOLUTIONS
              </Link>
            </li>
            {/* <li
              className={`nav-item dropdown ${isSolutionsActive ? "active" : ""}`}
            >
              <button
                className={`nav-link dropdown-toggle border-0 bg-transparent ${
                  isSolutionsActive ? "active" : ""
                }`}
                onClick={() => setSolutionsOpen(!solutionsOpen)}
                aria-expanded={solutionsOpen}
              >
                SOLUTIONS
              </button>
              <ul
                className={`dropdown-menu border-0 shadow-sm ${
                  solutionsOpen ? "show" : ""
                }`}
              >
                <li>
                  <Link
                    className={`dropdown-item py-2 ${
                      isActive("/solutions/enterprise-it") ? "active" : ""
                    }`}
                    href="/solutions/enterprise-it"
                    onClick={closeMenu}
                  >
                    Enterprise IT
                  </Link>
                </li>
                <li>
                  <Link
                    className={`dropdown-item py-2 ${
                      isActive("/solutions/cloud-devops") ? "active" : ""
                    }`}
                    href="/solutions/cloud-devops"
                    onClick={closeMenu}
                  >
                    Cloud & DevOps
                  </Link>
                </li>
                <li>
                  <Link
                    className={`dropdown-item py-2 ${
                      isActive("/solutions/cybersecurity") ? "active" : ""
                    }`}
                    href="/solutions/cybersecurity"
                    onClick={closeMenu}
                  >
                    Cybersecurity
                  </Link>
                </li>
              </ul>
            </li> */}
          </ul>
        </div>
      </div>
    </motion.nav>
  );
}
