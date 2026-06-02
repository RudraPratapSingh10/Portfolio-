/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Github, ExternalLink, BarChart3, TrendingUp, Compass, FileSpreadsheet, Database } from "lucide-react";
import { resumeData } from "../data";
import FadeIn from "./FadeIn";

export default function Projects() {
  // Associate each of the six projects with a beautiful dashboard icon
  const projectIcons = [
    <BarChart3 className="text-[#DFB6B2]" size={24} />, // AdventureWorks Sales
    <Database className="text-[#854F6C]" size={24} />, // DW & Analytics
    <TrendingUp className="text-[#DFB6B2]" size={24} />, // SQL Data Analytics
    <Compass className="text-[#854F6C]" size={24} />, // Road Accident
    <FileSpreadsheet className="text-[#DFB6B2]" size={24} />, // Sales Tracking
    <FileSpreadsheet className="text-[#854F6C]" size={24} />, // Netflix EDA
  ];

  return (
    <section id="projects" className="py-24 bg-[#190019] relative overflow-hidden px-4 sm:px-6 lg:px-8 no-print">
      {/* Visual background flares */}
      <div className="absolute top-1/3 left-0 w-80 h-80 rounded-full bg-[#854F6C]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-80 h-80 rounded-full bg-[#522B5B]/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <FadeIn>
            <span className="text-xs font-bold uppercase tracking-widest text-[#DFB6B2] font-mono">Case Studies</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-white mt-2 tracking-tight">
              Featured Dashboards
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-[#DFB6B2] to-[#854F6C] rounded-full mt-4 mx-auto" />
            <p className="text-sm text-[#DFB6B2]/80 mt-4 max-w-xl mx-auto">
              Clean end-to-end analytics workflows, moving from raw structural datasets to interactive intelligence and safety recommendations.
            </p>
          </FadeIn>
          
          {/* Numeric Stats Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto mt-12 bg-[#2B124C]/40 p-6 rounded-2xl border border-[#522B5B]/30 shadow-lg shadow-[#190019]">
             <div className="text-center">
                <div className="text-3xl font-extrabold text-[#FBE4D8] mb-1">{resumeData.stats.yearsOfAnalysis}+</div>
                <div className="text-[10px] text-[#DFB6B2]/70 uppercase tracking-widest font-mono">Years of Analysis</div>
             </div>
             <div className="text-center">
                <div className="text-3xl font-extrabold text-[#FBE4D8] mb-1">{resumeData.stats.datasetsProcessed}+</div>
                <div className="text-[10px] text-[#DFB6B2]/70 uppercase tracking-widest font-mono font-medium">Datasets Processed</div>
             </div>
             <div className="text-center">
                <div className="text-3xl font-extrabold text-[#FBE4D8] mb-1">{resumeData.stats.activeDashboards}</div>
                <div className="text-[10px] text-[#DFB6B2]/70 uppercase tracking-widest font-mono font-medium">Active Dashboards</div>
             </div>
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {resumeData.projects.map((proj, idx) => (
            <FadeIn key={idx} delay={idx * 0.1}>
              <div
                id={`project-card-${idx}`}
                className="group relative h-full bg-[#2B124C]/45 border border-[#522B5B]/30 rounded-2xl p-6 hover:border-[#854F6C]/60 hover:shadow-xl hover:shadow-[#854F6C]/5 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Underlay glow on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#854F6C]/5 via-transparent to-[#522B5B]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div>
                  {/* Top Bar (Icon + External Code Links) */}
                  <div className="flex justify-between items-center mb-6 relative">
                    <div className="p-3 bg-[#190019]/60 rounded-xl border border-[#522B5B]/30 group-hover:scale-110 transition-transform duration-300">
                      {projectIcons[idx] || <FileSpreadsheet />}
                    </div>
                    <div className="flex items-center gap-2">
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 bg-[#190019]/40 hover:bg-[#2B124C] rounded-lg text-[#DFB6B2]/80 hover:text-white border border-[#522B5B]/30 hover:border-[#854F6C]/50 transition-colors"
                        title="View Github Code Repository"
                      >
                        <Github size={16} />
                      </a>
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 bg-[#190019]/40 hover:bg-[#2B124C] rounded-lg text-[#DFB6B2]/80 hover:text-white border border-[#522B5B]/30 hover:border-[#854F6C]/50 transition-colors"
                        title="Live Repository Link"
                      >
                        <ExternalLink size={16} />
                      </a>
                    </div>
                  </div>

                  {/* Info Header */}
                  <h3 className="text-xl font-bold text-white font-display mt-4 group-hover:bg-gradient-to-r group-hover:from-[#FBE4D8] group-hover:to-[#DFB6B2] bg-clip-text group-hover:text-transparent transition-all duration-300">
                    {proj.title}
                  </h3>

                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {proj.skillsUsed.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="text-[10px] font-mono tracking-wide px-2.5 py-1 rounded-md bg-[#190019] border border-[#522B5B]/30 text-[#DFB6B2]/80 hover:text-white transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Bullet Listing descriptions */}
                  <ul className="text-xs text-[#DFB6B2]/80 space-y-2 mt-5 leading-relaxed font-light list-disc list-outside pl-4">
                    {proj.description.map((bullet, bIdx) => (
                      <li key={bIdx} className="text-justify hover:text-[#FBE4D8] transition-colors">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer link trigger */}
                <div className="pt-6 mt-6 border-t border-[#522B5B]/30 flex justify-between items-center relative z-10">
                  <span className="text-[10px] font-mono font-medium text-[#DFB6B2]/50 uppercase tracking-widest">
                    Interactive Project Code
                  </span>
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 text-xs text-[#DFB6B2] font-semibold hover:text-[#854F6C] hover:underline transition-all"
                  >
                    <span>View Repository</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
