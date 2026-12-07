import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { MotionConfig } from "motion/react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "./globals.css";
export const metadata = {
  metadataBase: new URL("https://www.velocis.in"),
  title: {
    default: "Velocis | Accelerating Digital Transformation",
    template: "%s | Velocis",
  },
  description:
    "Velocis delivers enterprise IT solutions, application modernization, digital platforms, cloud services and AI-driven technology solutions.",
  keywords: [
    "Velocis",
    "Enterprise IT Solutions",
    "Application Development",
    "Application Modernization",
    "Digital Transformation",
    "Cloud and DevOps",
    "AI and Data Solutions",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Velocis",
    title: "Velocis | Accelerating Digital Transformation",
    description:
      "Comprehensive enterprise IT solutions designed to accelerate digital transformation.",
    url: "https://www.velocis.in",
  },
  robots: {
    index: true,
    follow: true,
  },
};
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <MotionConfig reducedMotion="user">
          <Navbar />
          {children}
          <Footer />
        </MotionConfig>
      </body>
    </html>
  );
}
