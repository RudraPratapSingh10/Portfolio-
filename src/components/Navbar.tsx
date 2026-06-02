/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Linkedin, Github, FileText, Mail, Download, Printer } from "lucide-react";
import { resumeData } from "../data";
import { handleDownloadTxt } from "../utils";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showDownloads, setShowDownloads] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Education", href: "#education" },
    { name: "Certifications", href: "#certifications" },
  ];

  const triggerPrint = () => {
    window.print();
    setShowDownloads(false);
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 no-print ${
        scrolled
          ? "bg-[#190019]/75 backdrop-blur-md border-b border-[#522B5B]/30 py-3 shadow-md"
          : "bg-transparent py-5"
      }`}
    >
      <div id="navbar-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="#about" className="font-display font-bold text-lg tracking-wider bg-gradient-to-r from-[#FBE4D8] via-[#DFB6B2] to-[#854F6C] bg-clip-text text-transparent">
              RPRATAP<span className="text-[#854F6C]">.</span>ANALYST
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex space-x-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-[#DFB6B2]/85 hover:text-[#FBE4D8] transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Resume Dropdown */}
            <div className="relative">
              <button
                id="resume-btn-desktop"
                onClick={() => setShowDownloads(!showDownloads)}
                className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-gradient-to-r from-[#854F6C] to-[#522B5B] hover:from-[#522B5B] hover:to-[#854F6C] text-[#FBE4D8] transition-all duration-300 shadow-md shadow-[#854F6C]/10 active:scale-95 cursor-pointer"
              >
                <FileText size={14} />
                <span>Resume options</span>
              </button>

              <AnimatePresence>
                {showDownloads && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setShowDownloads(false)} />
                    <motion.div
                      id="resume-dropdown-desktop"
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-56 rounded-xl bg-[#2B124C] border border-[#522B5B]/40 p-1 shadow-xl z-20"
                    >
                      <button
                        onClick={triggerPrint}
                        className="flex w-full items-center gap-3 px-3 py-2 text-xs rounded-lg text-[#DFB6B2] hover:text-[#FBE4D8] hover:bg-[#522B5B]/30 transition-all text-left"
                      >
                        <Printer size={14} className="text-[#DFB6B2]" />
                        <div>
                          <p className="font-medium">Print / Export PDF</p>
                          <p className="text-[10px] text-[#DFB6B2]/60">Perfect matching ATS structure</p>
                        </div>
                      </button>
                      <button
                        onClick={() => {
                          handleDownloadTxt();
                          setShowDownloads(false);
                        }}
                        className="flex w-full items-center gap-3 px-3 py-2 text-xs rounded-lg text-[#DFB6B2] hover:text-[#FBE4D8] hover:bg-[#522B5B]/30 transition-all text-left mt-0.5"
                      >
                        <Download size={14} className="text-[#854F6C]" />
                        <div>
                          <p className="font-medium">Download Text File</p>
                          <p className="text-[10px] text-[#DFB6B2]/60">Raw plain-text parsed layout</p>
                        </div>
                      </button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-4 border-l border-[#522B5B]/30 pl-6 h-5">
              <a
                href={resumeData.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-[#DFB6B2]/80 hover:text-white transition-colors duration-200"
                aria-label="LinkedIn Portfolio"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={resumeData.github}
                target="_blank"
                rel="noreferrer"
                className="text-[#DFB6B2]/80 hover:text-[#854F6C] transition-colors duration-200"
                aria-label="GitHub Portfolio"
              >
                <Github size={18} />
              </a>
              <a
                href={`mailto:${resumeData.email}`}
                className="text-[#DFB6B2]/80 hover:text-[#DFB6B2] transition-colors duration-200"
                aria-label="Direct Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Hamburger menu */}
          <div className="md:hidden flex items-center space-x-3">
            <button
              id="resume-btn-mobile-download"
              onClick={() => setShowDownloads(!showDownloads)}
              className="p-2 text-[#DFB6B2] hover:text-[#FBE4D8] bg-[#2B124C]/60 rounded-lg border border-[#522B5B]/40"
              aria-label="Resume Options"
            >
              <FileText size={18} />
            </button>
            <button
              id="hamburger-btn"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-[#DFB6B2] hover:text-[#FBE4D8] focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden bg-[#190019] border-b border-[#522B5B]/40 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block text-base font-medium text-[#DFB6B2]/85 hover:text-[#FBE4D8] px-3 py-2 rounded-lg hover:bg-[#2B124C]/30"
                >
                  {link.name}
                </a>
              ))}

              <div className="border-t border-[#522B5B]/30 pt-4 mt-2 space-y-3 px-3">
                <p className="text-xs text-[#DFB6B2]/50 font-mono">Resume Files:</p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={triggerPrint}
                    className="flex justify-center items-center gap-2 py-2 px-3 rounded-lg bg-[#2B124C] border border-[#522B5B]/40 text-xs text-[#DFB6B2] font-medium hover:text-[#FBE4D8]"
                  >
                    <Printer size={12} className="text-[#DFB6B2]" />
                    <span>Print PDF</span>
                  </button>
                  <button
                    onClick={() => {
                      handleDownloadTxt();
                      setIsOpen(false);
                    }}
                    className="flex justify-center items-center gap-2 py-2 px-3 rounded-lg bg-[#2B124C] border border-[#522B5B]/40 text-xs text-[#DFB6B2] font-medium hover:text-[#FBE4D8]"
                  >
                    <Download size={12} className="text-[#854F6C]" />
                    <span>Get TXT</span>
                  </button>
                </div>

                <div className="flex items-center justify-around pt-4 border-t border-[#522B5B]/30">
                  <a
                    href={resumeData.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 text-[#DFB6B2]/80 hover:text-white"
                  >
                    <Linkedin size={20} />
                  </a>
                  <a
                    href={resumeData.github}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 text-[#DFB6B2]/80 hover:text-[#854F6C]"
                  >
                    <Github size={20} />
                  </a>
                  <a
                    href={`mailto:${resumeData.email}`}
                    className="p-2 text-[#DFB6B2]/80 hover:text-[#DFB6B2]"
                  >
                    <Mail size={20} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating mobile downloads state */}
      <AnimatePresence>
        {showDownloads && !isOpen && (
          <div className="absolute top-16 right-4 z-50 w-52 bg-[#2B124C] border border-[#522B5B]/40 p-1.5 rounded-xl shadow-2xl md:hidden">
            <button
              onClick={triggerPrint}
              className="flex w-full items-center gap-2.5 px-3 py-2 text-xs rounded-lg text-[#DFB6B2] hover:text-[#FBE4D8] hover:bg-[#522B5B]/30"
            >
              <Printer size={13} className="text-[#DFB6B2]" />
              <span>Print/Export PDF</span>
            </button>
            <button
              onClick={() => {
                handleDownloadTxt();
                setShowDownloads(false);
              }}
              className="flex w-full items-center gap-2.5 px-3 py-2 text-xs rounded-lg text-[#DFB6B2] hover:text-[#FBE4D8] hover:bg-[#522B5B]/30 mt-1"
            >
              <Download size={13} className="text-[#854F6C]" />
              <span>Download Text Resume</span>
            </button>
          </div>
        )}
      </AnimatePresence>
    </nav>
  );
}
