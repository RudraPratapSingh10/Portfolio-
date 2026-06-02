/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion } from "motion/react";
import { Cpu, Terminal, TrendingUp, BarChart3, Database } from "lucide-react";
import { resumeData } from "../data";
import FadeIn from "./FadeIn";

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<number>(0);

  // Map category titles to clean visual icons
  const categoryIcons = [
    <TrendingUp size={20} className="text-[#DFB6B2]" />,
    <Cpu size={20} className="text-[#854F6C]" />,
    <BarChart3 size={20} className="text-[#DFB6B2]" />,
    <Database size={20} className="text-[#854F6C]" />,
    <Terminal size={20} className="text-[#DFB6B2]" />,
  ];

  return (
    <section id="skills" className="py-24 bg-[#2B124C]/10 relative overflow-hidden px-4 sm:px-6 lg:px-8 no-print border-t border-b border-[#522B5B]/30">
      <div className="absolute top-0 right-1/4 w-72 h-72 rounded-full bg-[#854F6C]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-72 h-72 rounded-full bg-[#DFB6B2]/5 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center md:text-left mb-16">
          <FadeIn>
            <span className="text-xs font-bold uppercase tracking-widest text-[#DFB6B2] font-mono">Expertise Matrix</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-white mt-2 tracking-tight">
              Technical Skillset
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-[#DFB6B2] to-[#854F6C] rounded-full mt-4 mx-auto md:mx-0" />
            <p className="text-sm text-[#DFB6B2]/80 mt-4 max-w-xl">
              Strictly curated qualifications in full-lifecycle data analytics, exploratory programming, database structures, and visualization setups.
            </p>
          </FadeIn>
        </div>

        {/* Layout: Interactive categorization side-tab on desktop, slider on mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Categories Selector */}
          <div className="lg:col-span-4 space-y-2.5">
            {resumeData.skillCategories.map((cat, idx) => (
              <FadeIn key={idx} delay={idx * 0.05}>
                <button
                  id={`skill-category-tab-${idx}`}
                  onClick={() => setActiveCategory(idx)}
                  className={`w-full flex items-center justify-between p-4 rounded-xl border text-left transition-all duration-300 group cursor-pointer ${
                    activeCategory === idx
                      ? "bg-[#2B124C] border-[#854F6C]/50 shadow-lg shadow-[#854F6C]/5"
                      : "bg-transparent border-[#522B5B]/30 hover:border-[#854F6C]/40"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className={`p-2.5 rounded-lg transition-transform duration-300 group-hover:scale-105 ${
                      activeCategory === idx ? "bg-[#854F6C]/20 text-[#DFB6B2]" : "bg-[#2B124C]/60 text-[#DFB6B2]/60"
                    }`}>
                      {categoryIcons[idx] || <Cpu size={20} />}
                    </div>
                    <div>
                      <h4 className={`text-sm font-semibold transition-colors ${
                        activeCategory === idx ? "text-[#FBE4D8]" : "text-[#DFB6B2]/70 group-hover:text-[#FBE4D8]"
                      }`}>
                        {cat.category}
                      </h4>
                      <p className="text-[10px] text-[#DFB6B2]/50 mt-0.5">
                        {cat.skills.length} core parameters mapped
                      </p>
                    </div>
                  </div>
                  <div className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                    activeCategory === idx ? "bg-[#854F6C] scale-125" : "bg-transparent"
                  }`} />
                </button>
              </FadeIn>
            ))}
          </div>

          {/* Active Skills List Panel */}
          <div className="lg:col-span-8 bg-[#2B124C]/25 border border-[#522B5B]/30 p-6 sm:p-8 rounded-2xl relative overflow-hidden backdrop-blur-sm shadow-xl min-h-[380px]">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#854F6C]/10 to-transparent rounded-bl-full pointer-events-none" />
            
            <FadeIn>
              <div className="flex items-center gap-3 border-b border-[#522B5B]/25 pb-5 mb-6">
                <div className="p-2 rounded-lg bg-[#190019] border border-[#522B5B]/30">
                  {categoryIcons[activeCategory]}
                </div>
                <div>
                  <h3 className="text-lg font-bold font-display text-white">
                    {resumeData.skillCategories[activeCategory].category}
                  </h3>
                  <p className="text-xs text-[#DFB6B2]/70 font-mono">
                    Skill competency & practical capability ratio
                  </p>
                </div>
              </div>

              {/* Progress bars */}
              <div id="skills-list" className="space-y-6">
                {resumeData.skillCategories[activeCategory].skills.map((skill, sIdx) => (
                  <div key={sIdx} className="space-y-2">
                    <div className="flex justify-between items-baseline text-xs">
                      <span className="font-semibold text-[#FBE4D8] tracking-wide">{skill.name}</span>
                      <span className="font-mono text-[#DFB6B2]/70 font-medium">Competency Rating</span>
                    </div>
                    <div className="h-2.5 w-full bg-[#190019] rounded-full overflow-hidden border border-[#522B5B]/40">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut", delay: sIdx * 0.1 }}
                        className="h-full bg-gradient-to-r from-[#DFB6B2] via-[#854F6C] to-[#522B5B] rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Verified Badge footnote */}
              <div className="mt-8 pt-6 border-t border-[#522B5B]/20 flex items-center gap-2 text-[11px] text-[#DFB6B2]/50 font-mono">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span>Fully vetted via resume portfolio projects, deliverables, and coursework.</span>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
