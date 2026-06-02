/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { resumeData } from "../data";

export default function PrintResume() {
  return (
    <div id="ats-resume" className="print-only text-black bg-white p-6 leading-relaxed text-sm font-sans mx-auto max-w-[21cm]">
      {/* Header */}
      <div className="border-b-2 border-gray-900 pb-4 text-center">
        <h1 className="text-3xl font-bold uppercase tracking-tight text-black font-display">{resumeData.name}</h1>
        <p className="text-sm font-semibold tracking-wide text-gray-700 uppercase mt-1">{resumeData.role}</p>
        <div className="flex justify-center flex-wrap gap-x-4 gap-y-1 text-xs text-gray-800 mt-2 font-mono">
          <span>Email: {resumeData.email}</span>
          <span>•</span>
          <span>LinkedIn: {resumeData.linkedin.replace("https://", "")}</span>
          <span>•</span>
          <span>GitHub: {resumeData.github.replace("https://", "")}</span>
        </div>
      </div>

      {/* Summary */}
      <div className="mt-5 print-section">
        <h2 className="text-base font-bold uppercase tracking-wider text-gray-900 border-b border-gray-400 pb-0.5">Professional Summary</h2>
        <p className="text-xs text-justify text-gray-800 mt-2 leading-relaxed">{resumeData.roleDescription}</p>
      </div>

      {/* Technical Skills */}
      <div className="mt-5 print-section">
        <h2 className="text-base font-bold uppercase tracking-wider text-gray-900 border-b border-gray-400 pb-0.5">Technical Skills</h2>
        <div className="grid grid-cols-1 gap-2 mt-2">
          {resumeData.skillCategories.map((cat, i) => (
            <div key={i} className="text-xs">
              <strong className="text-gray-900">{cat.category}: </strong>
              <span className="text-gray-800">{cat.skills.map(s => s.name).join(", ")}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Projects */}
      <div className="mt-5 print-section">
        <h2 className="text-base font-bold uppercase tracking-wider text-gray-900 border-b border-gray-400 pb-0.5">Projects</h2>
        <div className="space-y-4 mt-2">
          {resumeData.projects.map((proj, idx) => (
            <div key={idx} className="page-break-inside-avoid">
              <div className="flex justify-between items-baseline font-semibold text-xs">
                <span className="text-gray-900 text-sm font-bold">{proj.title}</span>
                <span className="text-gray-600 font-mono text-[10px] underline">{proj.githubUrl}</span>
              </div>
              <div className="text-[11px] text-gray-700 italic mt-0.5">
                Tools Used: {proj.skillsUsed.join(", ")}
              </div>
              <ul className="list-disc list-inside mt-1 text-xs text-gray-800 space-y-1 pl-1">
                {proj.description.map((desc, i) => (
                  <li key={i} className="text-justify leading-relaxed">{desc}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div className="mt-5 print-section">
        <h2 className="text-base font-bold uppercase tracking-wider text-gray-900 border-b border-gray-400 pb-0.5">Education</h2>
        <div className="space-y-3 mt-2">
          {resumeData.education.map((edu, idx) => (
            <div key={idx} className="flex justify-between items-start text-xs">
              <div>
                <div className="font-bold text-gray-900">{edu.degree}</div>
                <div className="text-gray-700">{edu.institution}</div>
              </div>
              <div className="text-gray-600 font-mono whitespace-nowrap text-right">{edu.timeline}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Certifications */}
      <div className="mt-5 print-section">
        <h2 className="text-base font-bold uppercase tracking-wider text-gray-900 border-b border-gray-400 pb-0.5">Certifications</h2>
        <ul className="list-disc list-inside mt-2 text-xs text-gray-800 space-y-1 pl-1">
          {resumeData.certifications.map((cert, i) => (
            <li key={i}>{cert}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
