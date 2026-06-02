/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { resumeData } from "./data";

export function handleDownloadTxt() {
  const content = `======================================================================
RUDRA PRATAP SINGH - DATA ANALYST RESUME (ATS OPTIMIZED)
======================================================================

CONTACT DETAILS:
----------------------------------
Email: ${resumeData.email}
LinkedIn: ${resumeData.linkedin}
GitHub: ${resumeData.github}

----------------------------------
PROFESSIONAL SUMMARY:
----------------------------------
${resumeData.roleDescription}

----------------------------------
CORE ACHIEVEMENT HIGHLIGHT:
----------------------------------
${resumeData.bestAchievement.highlight}:
${resumeData.bestAchievement.description}

----------------------------------
TECHNICAL SKILLS:
----------------------------------
${resumeData.skillCategories
  .map(
    (cat) =>
      `* ${cat.category}:\n  ${cat.skills.map((s) => s.name).join(", ")}`
  )
  .join("\n\n")}

----------------------------------
PROJECTS:
----------------------------------
${resumeData.projects
  .map(
    (proj) =>
      `* ${proj.title}\n  URL: ${proj.githubUrl}\n  Skills Used: ${proj.skillsUsed.join(", ")}\n  Key Action Details:\n${proj.description.map((d) => `    - ${d}`).join("\n")}`
  )
  .join("\n\n")}

----------------------------------
EDUCATION:
----------------------------------
${resumeData.education
  .map((edu) => `* ${edu.degree}\n  ${edu.institution}\n  Timeline: ${edu.timeline}`)
  .join("\n\n")}

----------------------------------
CERTIFICATIONS:
----------------------------------
${resumeData.certifications.map((cert) => `- ${cert}`).join("\n")}

======================================================================
Generated via Rudra Pratap Singh's Professional Portfolio.
======================================================================`;

  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `Rudra_Pratap_Singh_Resume.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
