/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ResumeData } from "./types";

export const resumeData: ResumeData = {
  name: "Rudra Pratap Singh",
  role: "Data Analyst",
  roleDescription: "Detail-oriented Entry-level Data Analyst with a strong foundation in transforming raw data into actionable business intelligence. Proficient in executing the full data analysis lifecycle, including data cleaning, exploratory data analysis (EDA), and development of interactive dashboards. Adept at leveraging Excel, SQL, and Python to identify trends and generate KPI reports that drive data-driven decision-making.",
  email: "shashankya10@gmail.com",
  linkedin: "https://www.linkedin.com/in/rudra-pratap-singh10",
  github: "https://github.com/RudraPratapSingh10",
  bestAchievement: {
    highlight: "Transforming Raw Data into Actionable Decisions",
    description: "Successfully processed large-scale accident datasets to deliver critical safety trends and recommendations, while engineering dynamic performance trackers to identify business growth opportunities and optimize sales margins."
  },
  skillCategories: [
    {
      category: "Data Analysis",
      skills: [
        { name: "Exploratory Data Analysis (EDA)", level: 90 },
        { name: "Trend Analysis", level: 85 },
        { name: "Data Interpretation", level: 88 },
        { name: "Business Analytics", level: 82 }
      ]
    },
    {
      category: "Tools & Platforms",
      skills: [
        { name: "Microsoft Excel", level: 92 },
        { name: "SQL", level: 85 },
        { name: "Python", level: 80 },
        { name: "GitHub", level: 84 }
      ]
    },
    {
      category: "Visualization",
      skills: [
        { name: "Interactive Dashboard Creation", level: 90 },
        { name: "Pivot Tables", level: 95 },
        { name: "KPI Metrics Reporting", level: 88 },
        { name: "Slicers & Filter Controls", level: 92 }
      ]
    },
    {
      category: "SQL Proficiency",
      skills: [
        { name: "SQL Joins", level: 88 },
        { name: "Aggregate Functions", level: 90 },
        { name: "GROUP BYClause", level: 87 },
        { name: "Subqueries", level: 82 },
        { name: "Data Manipulation", level: 85 }
      ]
    },
    {
      category: "Python Libraries",
      skills: [
        { name: "Pandas", level: 85 },
        { name: "NumPy (Basic)", level: 75 },
        { name: "Data Wrangling", level: 82 }
      ]
    }
  ],
  projects: [
    {
      title: "AdventureWorks Sales Analytics Dashboard",
      skillsUsed: ["SQL Server", "Data Warehousing", "ETL Process", "Data Visualization", "Star Schema", "Multi-Level Filtering"],
      githubUrl: "https://github.com/RudraPratapSingh10/AdventureWorks-Sales-Analytics-Dashboard-",
      description: [
        "Developed an end-to-end Sales Analytics Dashboard using the AdventureWorks dataset, implementing a complete ETL pipeline and Star Schema Data Warehouse (Fact & Dimension tables).",
        "Built an interactive dashboard with 6 KPI cards, 8 dynamic visualizations, and multi-level filtering to analyze revenue, profit, customer behavior, product performance, and regional sales trends.",
        "Designed to simulate real-world Business Intelligence workflows where dashboards consume aggregated warehouse data rather than raw transactional data."
      ]
    },
    {
      title: "SQL Data Warehouse & Analytics Project",
      skillsUsed: ["SQL Server", "T-SQL", "ETL Pipelines", "Data Warehousing", "Star Schema", "Data Modeling", "Medallion Architecture", "Data Quality Testing"],
      githubUrl: "https://github.com/RudraPratapSingh10/SQL-Data-Warehouse-Project",
      description: [
        "Designed and implemented a complete Data Warehouse solution using SQL Server following the Medallion Architecture (Bronze, Silver, and Gold layers).",
        "Built ETL pipelines to ingest, clean, transform, and model raw ERP and CRM data into business-ready analytical datasets.",
        "Developed a Star Schema data model, implemented data quality checks, and created analytical queries to support reporting, decision-making, and business intelligence workflows."
      ]
    },
    {
      title: "SQL Data Analytics Project",
      skillsUsed: ["SQL Server", "T-SQL", "Data Analysis", "Exploratory Data Analysis (EDA)", "KPI Analysis", "Data Segmentation", "Business Reporting", "Growth Tracking"],
      githubUrl: "https://github.com/RudraPratapSingh10/SQL-Data-Analytics-Project",
      description: [
        "Developed a collection of advanced SQL analytics solutions using T-SQL and SQL Server to transform raw business data into actionable insights.",
        "Performed exploratory data analysis (EDA), trend analysis, cumulative growth tracking, KPI benchmarking, customer and product segmentation, contribution analysis, and reporting.",
        "Designed reusable SQL scripts that support business intelligence workflows and data-driven decision-making."
      ]
    },
    {
      title: "Road Accident Analysis Dashboard",
      skillsUsed: ["Microsoft Excel", "Pivot Tables", "Advanced Charting", "KPI Reporting"],
      githubUrl: "https://github.com/RudraPratapSingh10/Road-Accident-Dashboard-",
      description: [
        "Performed comprehensive data cleaning and preparation on large-scale accident datasets.",
        "Developed an interactive dashboard utilizing Pivot Tables and advanced charting to visualize safety trends.",
        "Established key KPI metrics to monitor accident frequency, vehicle types, and severity levels.",
        "Delivered data-driven recommendations aimed at improving road safety protocols."
      ]
    },
    {
      title: "Sales Performance Dashboard",
      skillsUsed: ["Microsoft Excel", "Slicers", "Conditional Formatting", "Margin Analysis"],
      githubUrl: "https://github.com/RudraPratapSingh10/Sales-Dashboard-",
      description: [
        "Engineered a dynamic sales tracking system using Excel to evaluate regional and category performance.",
        "Utilized slicers and conditional formatting to enable real-time filtering and deep-dive analysis.",
        "Analyzed profit margins and sales cycles to identify growth opportunities for business stakeholders."
      ]
    },
    {
      title: "Netflix Data Analytics Dashboard",
      skillsUsed: ["Exploratory Data Analysis (EDA)", "Metadata Distribution", "Data Visualization"],
      githubUrl: "https://github.com/RudraPratapSingh10/Netflix-DashBoard",
      description: [
        "Conducted Exploratory Data Analysis (EDA) on Netflix content libraries to identify audience preferences.",
        "Processed and structured raw metadata to uncover content distribution trends across genres and years.",
        "Created visual reports illustrating the correlation between content release timing and audience behavior."
      ]
    }
  ],
  stats: {
    yearsOfAnalysis: 2,
    datasetsProcessed: 12,
    activeDashboards: 6
  },
  education: [
    {
      degree: "Bachelor of Technology in Computer Science Engineering",
      institution: "Maharana Institute of Professional Studies, Kanpur",
      timeline: "2023 - 2027 (Expected)",
    },
    {
      degree: "Intermediate (Class XII)",
      institution: "Kendriya Vidyalaya No. 2 Chakeri, Kanpur",
      timeline: "Completed: 2023"
    },
    {
      degree: "High School (Class X)",
      institution: "Kendriya Vidyalaya No. 2 Chakeri, Kanpur",
      timeline: "Completed: 2021"
    }
  ],
  certifications: [
    "Introduction to MS Excel - Simplilearn",
    "Data Visualization with Python - IBM",
    "Learn Python - CodeCademy"
  ]
};
