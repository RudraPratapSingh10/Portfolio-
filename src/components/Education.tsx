/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GraduationCap, Calendar, MapPin } from "lucide-react";
import { resumeData } from "../data";
import FadeIn from "./FadeIn";

export default function Education() {
  return (
    <section id="education" className="py-24 bg-[#190019] border-t border-b border-[#522B5B]/30 relative overflow-hidden px-4 sm:px-6 lg:px-8 no-print">
      <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-[#854F6C]/5 blur-3xl pointer-events-none rounded-full" />
      <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-[#DFB6B2]/5 blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center md:text-left mb-16">
          <FadeIn>
            <span className="text-xs font-bold uppercase tracking-widest text-[#DFB6B2] font-mono">Academic Track</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-white mt-1 tracking-tight">
              Education History
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-[#DFB6B2] to-[#854F6C] rounded-full mt-4 mx-auto md:mx-0" />
            <p className="text-sm text-[#DFB6B2]/80 mt-4 max-w-lg">
              Structured background representing high-performing computer science and technical secondary schooling.
            </p>
          </FadeIn>
        </div>

        {/* Timeline Progress List */}
        <div className="relative mt-12 pl-6 sm:pl-8 border-l border-[#522B5B]/30 space-y-12">
          {resumeData.education.map((edu, idx) => (
            <div key={idx} className="relative">
              {/* Timeline Indicator Node */}
              <div className="absolute -left-[35px] sm:-left-[43px] top-1.5 p-1.5 sm:p-2 bg-[#190019] border-2 border-[#854F6C] rounded-full text-[#DFB6B2] z-10 shadow-lg shadow-[#854F6C]/20">
                <GraduationCap size={14} className="sm:w-4 sm:h-4 text-xs" />
              </div>

              {/* Card Container */}
              <FadeIn delay={idx * 0.1}>
                <div className="group relative bg-[#2B124C]/45 border border-[#522B5B]/30 rounded-2xl p-6 hover:border-[#854F6C]/50 hover:shadow-xl hover:shadow-[#854F6C]/2 transition-all duration-300">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#854F6C]/5 to-transparent rounded-bl-full pointer-events-none" />
                  
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      {/* Name & Title */}
                      <h3 className="text-lg font-bold text-white font-display group-hover:text-[#FBE4D8] transition-colors">
                        {edu.degree}
                      </h3>
                      <p className="text-sm text-[#DFB6B2] mt-1 font-medium">{edu.institution}</p>
                    </div>

                    {/* Meta Dates badges */}
                    <div className="flex flex-col sm:items-end gap-1.5 self-start sm:self-center">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#190019] border border-[#522B5B]/30 text-xs text-[#DFB6B2]/80 font-mono">
                        <Calendar size={12} className="text-[#DFB6B2]" />
                        <span>{edu.timeline}</span>
                      </div>
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#190019] border border-[#522B5B]/30 text-xs text-[#DFB6B2]/80 font-mono sm:mt-0 mt-1">
                        <MapPin size={12} className="text-[#854F6C]" />
                        <span>Kanpur, UP</span>
                      </div>
                    </div>
                  </div>

                  {/* Highlights section inside cards */}
                  <div className="pt-4 mt-5 border-t border-[#522B5B]/20 flex items-center justify-between text-xs text-[#DFB6B2]/50 font-mono">
                    <span>Institute Code: 07-MIPS-KV</span>
                    <span className="text-[10px] text-[#DFB6B2]/70 flex items-center gap-1">
                      <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full animate-ping" /> Verified Status
                    </span>
                  </div>
                </div>
              </FadeIn>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
