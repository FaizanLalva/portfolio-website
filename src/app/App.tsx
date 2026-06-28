"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import ProjectShowcase from "./components/ProjectShowcase";
import Contact from "./components/Contact";
import GrocereaseDetail from "./components/GrocereaseDetail";
import CuralinkDetail from "./components/CuralinkDetail";
import LushDetail from "./components/LushDetail";
import AboutPage from "./components/AboutPage";

const Footer = () => {
  return null;
};

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");

  // Debug: Log when App component mounts
  useEffect(() => {
    console.log("🚀 App component mounted");
    console.log("📊 Current page:", currentPage);

    // Check if sections exist
    const sections = ["hero", "projects", "contact"];
    sections.forEach((id) => {
      const element = document.getElementById(id);
      console.log(
        `🔍 Section ${id}:`,
        element ? "✅ Found" : "❌ Missing",
      );
    });
  }, []);

  const navigateToProject = (projectId) => {
    console.log("🔄 Navigating to project:", projectId);
    setCurrentPage(projectId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navigateHome = () => {
    console.log("🏠 Navigating home");
    setCurrentPage("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Project detail pages
  if (currentPage === "grocerease") {
    return (
      <div className="min-h-screen bg-white">
        <GrocereaseDetail onNavigateHome={navigateHome} />
        <Footer />
      </div>
    );
  }

  if (currentPage === "curalink") {
    return (
      <div className="min-h-screen bg-white">
        <CuralinkDetail onNavigateHome={navigateHome} />
        <Footer />
      </div>
    );
  }

  if (currentPage === "lush") {
    return (
      <div className="min-h-screen bg-white">
        <LushDetail onNavigateHome={navigateHome} />
        <Footer />
      </div>
    );
  }

  // About page
  if (currentPage === "about") {
    return (
      <div className="min-h-screen bg-white">
        <AboutPage onNavigateHome={navigateHome} />
        <Footer />
      </div>
    );
  }

  // Main portfolio page
  return (
    <div className="min-h-screen bg-white">
      <Navigation
        onNavigateToAbout={() => navigateToProject("about")}
      />

      <main>
        <Hero />
        <ProjectShowcase
          onNavigateToProject={navigateToProject}
        />
        <Contact />
      </main>

      <Footer />

      {/* Scroll to top button */}
      <motion.button
        className="fixed bottom-6 right-6 w-12 h-12 bg-gray-900 text-white rounded-full shadow-lg hover:bg-gray-800 transition-colors duration-200 z-40 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        onClick={() =>
          window.scrollTo({ top: 0, behavior: "smooth" })
        }
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2 }}
        aria-label="Scroll to top"
        style={{
          // Fallback styles
          position: "fixed",
          bottom: "24px",
          right: "24px",
          width: "48px",
          height: "48px",
          background: "#111827",
          color: "white",
          borderRadius: "50%",
          border: "none",
          cursor: "pointer",
          zIndex: 40,
        }}
      >
        <svg
          className="w-5 h-5 mx-auto"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          style={{
            width: "20px",
            height: "20px",
            margin: "0 auto",
          }}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 10l7-7m0 0l7 7m-7-7v18"
          />
        </svg>
      </motion.button>
    </div>
  );
}