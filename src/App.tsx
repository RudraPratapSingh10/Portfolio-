/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useSpring } from "motion/react";
import { Mail, Linkedin, Github, ExternalLink, GraduationCap, Laptop, ChevronUp, FileText } from "lucide-react";
import { useEffect, useState } from "react";
import { resumeData } from "./data";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Certifications from "./components/Certifications";
import PrintResume from "./components/PrintResume";

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const checkScrollProgress = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", checkScrollProgress);
    return () => window.removeEventListener("scroll", checkScrollProgress);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div id="portfolio-app" className="relative min-h-screen bg-[#190019] text-[#FBE4D8] selection:bg-[#854F6C]/30 selection:text-[#FBE4D8] font-sans overflow-x-hidden antialiased font-light">
      {/* 1. Scroll Progress Bar */}
      <motion.div
        id="scroll-progress"
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[6px] bg-gradient-to-r from-[#DFB6B2] via-[#854F6C] to-[#522B5B] origin-left z-50 shadow-lg shadow-[#854F6C]/20 no-print"
      />

      {/* 2. Interactive Screens (Screen Media) */}
      <div className="no-print">
        {/* Navigation header */}
        <Navbar />

        {/* Home hero container */}
        <Hero />

        {/* Specialized technical layout matrix */}
        <main id="portfolio-main">
          {/* Skills competence progress */}
          <Skills />

          {/* Dashboards and studies listing */}
          <Projects />

          {/* Educational chronological milestones */}
          <Education />

          {/* Industry accreditations */}
          <Certifications />

          {/* Quick contact panel */}
          <section id="contact" className="py-20 bg-[#2B124C]/30 border-t border-[#522B5B]/40 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            <div className="absolute top-1/2 left-1/3 w-72 h-72 rounded-full bg-[#854F6C]/10 blur-3xl pointer-events-none" />
            <div className="max-w-4xl mx-auto text-center relative z-10 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#DFB6B2] font-mono">Let's Connect</span>
              <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-white tracking-tight">
                Request Analytics Collaboration
              </h2>
              <p className="text-sm text-[#DFB6B2]/80 max-w-lg mx-auto leading-relaxed">
                Interested in high-impact Excel modeling, custom database schemas, or automated python processing pipelines? Get directly in touch.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <a
                  href={`mailto:${resumeData.email}`}
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-[#190019] hover:bg-[#2B124C] border border-[#522B5B]/50 hover:border-[#854F6C] rounded-xl text-sm font-semibold text-[#FBE4D8] transition-all w-full sm:w-auto"
                >
                  <Mail size={16} className="text-[#DFB6B2] animate-pulse" />
                  <span>{resumeData.email}</span>
                </a>
                <a
                  href={resumeData.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-[#190019] hover:bg-[#2B124C] border border-[#522B5B]/50 hover:border-[#854F6C] rounded-xl text-sm font-semibold text-[#FBE4D8] transition-all w-full sm:w-auto"
                >
                  <Linkedin size={16} className="text-[#DFB6B2]" />
                  <span>LinkedIn Profile</span>
                </a>
              </div>
            </div>
          </section>
        </main>

        {/* Global Footer (only links from resume) */}
        <footer id="portfolio-footer" className="bg-[#190019] border-t border-[#522B5B]/40 py-12 relative overflow-hidden px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
            <div>
              <p className="font-display font-bold text-lg tracking-wider bg-gradient-to-r from-[#FBE4D8] to-[#DFB6B2] bg-clip-text text-transparent">
                {resumeData.name.toUpperCase()}
              </p>
              <p className="text-xs text-[#DFB6B2]/70 mt-1.5 font-mono">
                B.Tech CSE Student & Entry Data Analyst • Kanpur, Uttar Pradesh
              </p>
            </div>

            {/* Resume social nodes only */}
            <div className="flex items-center gap-5">
              <a
                href={resumeData.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-[#DFB6B2]/80 hover:text-white p-2 rounded-lg bg-[#2B124C]/40 border border-[#522B5B]/30 hover:border-[#854F6C]/50 transition-all text-xs flex items-center gap-1.5 font-mono"
                title="LinkedIn Network Connection"
              >
                <Linkedin size={14} className="text-[#DFB6B2]" />
                <span>LinkedIn</span>
              </a>
              <a
                href={resumeData.github}
                target="_blank"
                rel="noreferrer"
                className="text-[#DFB6B2]/80 hover:text-white p-2 rounded-lg bg-[#2B124C]/40 border border-[#522B5B]/30 hover:border-[#854F6C]/50 transition-all text-xs flex items-center gap-1.5 font-mono"
                title="GitHub Repositories"
              >
                <Github size={14} className="text-[#854F6C]" />
                <span>GitHub</span>
              </a>
              <a
                href={`mailto:${resumeData.email}`}
                className="text-[#DFB6B2]/80 hover:text-white p-2 rounded-lg bg-[#2B124C]/40 border border-[#522B5B]/30 hover:border-[#854F6C]/50 transition-all text-xs flex items-center gap-1.5 font-mono"
                title="Email Connection"
              >
                <Mail size={14} className="text-[#DFB6B2]" />
                <span>Email</span>
              </a>
            </div>

            <div>
              <p className="text-xs text-[#DFB6B2]/50 font-mono font-medium">
                © {new Date().getFullYear()} {resumeData.name}. All rights reserved.
              </p>
            </div>
          </div>
        </footer>

        {/* Back to top dynamic float badge */}
        {showScrollTop && (
          <button
            id="scroll-top-btn"
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-40 p-3.5 rounded-xl bg-[#2B124C] hover:bg-[#522B5B] border border-[#522B5B]/50 hover:border-[#854F6C] text-[#FBE4D8] transition-all shadow-xl backdrop-blur-sm cursor-pointer hover:scale-105 active:scale-95"
            aria-label="Scroll back to top"
          >
            <ChevronUp size={18} />
          </button>
        )}
      </div>

      {/* 3. Printable White PDF Layout (Only activates on media print) */}
      <PrintResume />
    </div>
  );
}
