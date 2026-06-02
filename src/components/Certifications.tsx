/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Award, ShieldCheck, CheckCircle2, AwardIcon } from "lucide-react";
import { resumeData } from "../data";
import FadeIn from "./FadeIn";

export default function Certifications() {
  // Map icons or gradients to certification items
  const certificateMetaData = [
    { issuer: "Simplilearn", colorClass: "text-[#DFB6B2] border-[#DFB6B2]/25 bg-[#DFB6B2]/5", keySkill: "Advanced Pivot Tables & Slicers" },
    { issuer: "IBM", colorClass: "text-[#854F6C] border-[#854F6C]/25 bg-[#854F6C]/5", keySkill: "Pandas, Matplotlib, Seaborn Visualization" },
    { issuer: "CodeCademy", colorClass: "text-[#DFB6B2] border-[#DFB6B2]/25 bg-[#DFB6B2]/5", keySkill: "Python Syntax & Programming Logic" }
  ];

  return (
    <section id="certifications" className="py-24 bg-[#190019] relative overflow-hidden px-4 sm:px-6 lg:px-8 no-print pb-32">
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-[#854F6C]/5 blur-3xl pointer-events-none" />
      
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <FadeIn>
            <span className="text-xs font-bold uppercase tracking-widest text-[#DFB6B2] font-mono">Credential Verification</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-white mt-1 tracking-tight">
              Earned Certifications
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-[#DFB6B2] to-[#854F6C] rounded-full mt-4 mx-auto" />
            <p className="text-sm text-[#DFB6B2]/80 mt-4 max-w-lg mx-auto">
              Verified certifications proving deep functional understanding in data processing tools, python languages, and dashboard creation.
            </p>
          </FadeIn>
        </div>

        {/* Certifications cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resumeData.certifications.map((cert, idx) => {
            const meta = certificateMetaData[idx] || { issuer: "Verified Provider", colorClass: "text-[#DFB6B2] border-[#522B5B]/30 bg-[#2B124C]/40", keySkill: "Core analytical systems" };
            
            // Extract the main certificate name (everything before " - " or "with ")
            const nameParts = cert.split(" - ");
            const certName = nameParts[0];
            const certIssuer = nameParts[1] || meta.issuer;

            return (
              <FadeIn key={idx} delay={idx * 0.1}>
                <div
                  id={`certification-card-${idx}`}
                  className="group relative h-full bg-[#2B124C]/45 border border-[#522B5B]/30 rounded-2xl p-6 hover:border-[#854F6C]/50 hover:shadow-xl hover:shadow-[#854F6C]/5 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-[#854F6C]/5 to-transparent rounded-bl-full pointer-events-none" />
                  
                  <div>
                    {/* Header: Award Icon with customized gradient border */}
                    <div className="flex justify-between items-start mb-5">
                      <div className={`p-2.5 rounded-xl border ${meta.colorClass} group-hover:scale-110 transition-transform duration-300`}>
                        <Award size={20} />
                      </div>
                      <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#190019] border border-[#522B5B]/30 text-[9px] font-mono font-bold text-emerald-400">
                        <ShieldCheck size={10} />
                        <span>VERIFIED</span>
                      </div>
                    </div>

                    {/* Cert Title & Issuer */}
                    <h3 className="text-base font-bold text-white font-display group-hover:text-[#FBE4D8] transition-colors">
                      {certName}
                    </h3>
                    <p className="text-xs text-[#DFB6B2]/80 mt-1 font-mono font-medium uppercase tracking-wider">
                      Issued by: <span className="text-[#FBE4D8]">{certIssuer}</span>
                    </p>

                    {/* Skill verification */}
                    <div className="mt-4 pt-4 border-t border-[#522B5B]/20">
                      <span className="text-[10px] font-mono font-semibold tracking-wider text-[#DFB6B2]/50 uppercase">
                        Mastered Skills
                      </span>
                      <p className="text-xs text-[#DFB6B2]/80 mt-1 leading-relaxed">
                        {meta.keySkill}
                      </p>
                    </div>
                  </div>

                  {/* Footing credentials */}
                  <div className="mt-6 flex items-center gap-1.5 text-[10px] text-[#DFB6B2]/50 font-mono">
                    <CheckCircle2 size={11} className="text-emerald-500" />
                    <span>Direct accreditation complete</span>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
