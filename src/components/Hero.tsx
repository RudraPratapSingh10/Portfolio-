/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { ArrowRight, Github, Linkedin, Mail, Target, Award } from "lucide-react";
import { resumeData } from "../data";
import ParticleBackground from "./ParticleBackground";
import TypingEffect from "./TypingEffect";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 25, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100, damping: 20 },
    },
  };

  return (
    <section id="about" className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-[#190019] pt-16 no-print">
      {/* Neural Background */}
      <ParticleBackground />

      {/* Decorative ambient spotlight gradients */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[#854F6C]/10 blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-[#522B5B]/10 blur-3xl -z-10 pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 z-10 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          {/* Tagline Badge */}
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2B124C]/60 border border-[#522B5B]/40 text-xs text-[#DFB6B2] font-mono tracking-wide">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Open for Opportunities • Kanpur, IN</span>
          </motion.div>

          {/* Name Header */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold font-display tracking-tight text-[#FBE4D8] leading-none"
          >
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-[#FBE4D8] via-[#DFB6B2] to-[#854F6C] bg-clip-text text-transparent font-bold">
              {resumeData.name}
            </span>
          </motion.h1>

          {/* Scrolling typing labels */}
          <motion.h2
            variants={itemVariants}
            className="text-xl sm:text-3xl font-medium font-display text-[#DFB6B2] flex items-center justify-center gap-2"
          >
            I am an Entry-level <TypingEffect words={[resumeData.role, "B.Tech CSE Student"]} />
          </motion.h2>

          {/* Compact summary */}
          <motion.p
            variants={itemVariants}
            className="max-w-2xl mx-auto text-base sm:text-lg text-[#DFB6B2]/80 leading-relaxed font-sans font-light"
          >
            {resumeData.roleDescription}
          </motion.p>

          {/* Highlight best achievement prominently inside Hero */}
          <motion.div
            variants={itemVariants}
            className="max-w-xl mx-auto bg-[#2B124C]/40 backdrop-blur-sm border border-[#854F6C]/35 p-5 rounded-2xl relative shadow-2xl overflow-hidden group hover:border-[#DFB6B2]/50 transition-all duration-300 animate-pulse-slow"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#854F6C]/5 to-transparent rounded-bl-full pointer-events-none" />
            <div className="flex items-start gap-4 text-left">
              <div className="p-2.5 rounded-xl bg-[#854F6C]/10 border border-[#854F6C]/20 text-[#DFB6B2] group-hover:scale-110 transition-transform duration-300">
                <Award size={22} className="text-[#DFB6B2] animate-pulse" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#DFB6B2] font-mono flex items-center gap-1.5">
                  <Target size={10} className="text-[#854F6C]" /> Key Portfolio Achievement
                </span>
                <h3 className="text-sm font-bold text-white font-display group-hover:text-[#FBE4D8] transition-colors">
                  {resumeData.bestAchievement.highlight}
                </h3>
                <p className="text-xs text-[#DFB6B2]/70 leading-relaxed font-light">
                  {resumeData.bestAchievement.description}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Trigger Action Group */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a
              href="#projects"
              className="group flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#854F6C] to-[#522B5B] text-sm font-semibold text-[#FBE4D8] shadow-lg shadow-[#854F6C]/15 hover:shadow-[#522B5B]/15 hover:from-[#522B5B] hover:to-[#854F6C] transition-all duration-300 hover:scale-[1.02] active:scale-95 w-full sm:w-auto text-center justify-center cursor-pointer"
            >
              <span>Explore Dashboards</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
            
            <div className="flex items-center gap-3 w-full sm:w-auto justify-center">
              <a
                href={resumeData.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-xl bg-[#2B124C]/40 hover:bg-[#522B5B]/40 border border-[#522B5B]/30 text-[#DFB6B2] hover:text-[#FBE4D8] transition-all duration-300 hover:scale-105 active:scale-95"
                title="Linkedin Profile"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={resumeData.github}
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-xl bg-[#2B124C]/40 hover:bg-[#522B5B]/40 border border-[#522B5B]/30 text-[#DFB6B2] hover:text-[#854F6C] transition-all duration-300 hover:scale-105 active:scale-95"
                title="Github Profile"
              >
                <Github size={18} />
              </a>
              <a
                href={`mailto:${resumeData.email}`}
                className="p-3 rounded-xl bg-[#2B124C]/40 hover:bg-[#522B5B]/40 border border-[#522B5B]/30 text-[#DFB6B2] hover:text-[#DFB6B2] transition-all duration-300 hover:scale-105 active:scale-95"
                title="Send Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bounce indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-40 hover:opacity-100 pointer-events-none"
      >
        <span className="text-[10px] font-mono tracking-widest text-[#DFB6B2]/70">SCROLL</span>
        <div className="w-5 h-8 rounded-full border border-[#522B5B]/70 flex justify-center pt-1.5">
          <div className="w-1 h-2 bg-gradient-to-b from-[#854F6C] to-[#DFB6B2] rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
