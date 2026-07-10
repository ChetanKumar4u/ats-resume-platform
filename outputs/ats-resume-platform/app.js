const storageKeys = {
  draft: "ats-platform-draft-v1",
  versions: "ats-platform-versions-v1",
};

const templates = [
  {
    id: "minimal",
    name: "Minimal",
    note: "Single column, ATS-first",
    family: "Core",
  },
  {
    id: "classic",
    name: "Classic",
    note: "Traditional recruiter scan",
    family: "Core",
  },
  {
    id: "modern",
    name: "Modern",
    note: "Clean accent, low risk",
    family: "Core",
  },
  {
    id: "executive",
    name: "Executive",
    note: "Dense impact summary",
    family: "Core",
  },
  {
    id: "altacv",
    name: "AltaCV Inspired",
    note: "Profile rail with strong section blocks",
    family: "Overleaf-style",
  },
  {
    id: "curve",
    name: "CurVe Inspired",
    note: "Timeline CV with compact entries",
    family: "Overleaf-style",
  },
  {
    id: "simple-hipster",
    name: "Simple Hipster Inspired",
    note: "Modern sidebar and bold identity",
    family: "Overleaf-style",
  },
  {
    id: "moderncv",
    name: "ModernCV Inspired",
    note: "Classic LaTeX CV structure",
    family: "Overleaf-style",
  },
  {
    id: "sixty-seconds",
    name: "SixtySecondsCV Inspired",
    note: "Fast-scan sidebar with dense content",
    family: "Overleaf-style",
  },
  {
    id: "jake",
    name: "Jake Resume Inspired",
    note: "One-page engineering resume",
    family: "Overleaf-style",
  },
  {
    id: "entry-level",
    name: "Entry Level Resume",
    note: "Education and projects first",
    family: "Overleaf-style",
  },
  {
    id: "academic-cv",
    name: "Academic CV",
    note: "Research and credentials format",
    family: "Overleaf-style",
  },
  {
    id: "developer-cv",
    name: "Developer CV",
    note: "Technical rail plus impact body",
    family: "Overleaf-style",
  },
  {
    id: "research-cv",
    name: "Research CV",
    note: "Publication-friendly CV layout",
    family: "Overleaf-style",
  },
  {
    id: "bcom-fresher",
    name: "B.Com Computers Fresher",
    note: "Entry-level business / accounts associate",
    family: "B.Com & Business (ATS)",
    starter: {
      targetRole: "Entry Level Business / Accounts Associate",
      summary:
        "B.Com (Computers) graduate with foundational knowledge of accounting, business operations, MS Excel, Tally/ERP basics, and data entry. Seeking an entry-level role to support finance, accounts, MIS, operations, or business administration teams with accurate reporting and strong documentation.",
      skills: ["Accounting Basics", "Business Communication", "MS Excel", "Tally ERP", "Data Entry", "Bank Reconciliation", "GST Basics", "MS Word", "PowerPoint", "Email Documentation", "Problem Solving", "Team Coordination"],
      experience: [
        {
          role: "[Internship Title]",
          company: "[Company Name]",
          bullets: [
            "Assisted with [accounts/data entry/reporting] tasks and maintained accurate records using [Excel/Tally/ERP tool].",
            "Prepared daily or weekly reports for [team/manager] and verified data for completeness and consistency.",
            "Coordinated with internal teams to collect documents, update trackers, and resolve basic process queries.",
          ],
        },
      ],
      education: ["[Degree], [College/University], [City] - [Year]", "Relevant coursework: Financial Accounting, Business Statistics, Computer Applications, Database Management, Taxation, Business Law."],
      projects: ["[Project Title]: Created a [business/accounts/analytics] report using Excel to analyze [sales/expenses/customer/orders] data.", "[Project Title]: Built a simple database or spreadsheet tracker for [inventory/fees/vendor/customer] records."],
      certifications: ["[Tally/Excel/Accounting/Business Analytics Certification] - [Provider], [Year]"],
      achievements: ["Completed [number] academic projects related to business, accounting, or computer applications.", "Participated in [seminar/workshop/college event] focused on [finance/analytics/technology/business]."],
    },
  },
  {
    id: "bcom-accountant",
    name: "Accountant",
    note: "Junior accountant / accounts executive",
    family: "B.Com & Business (ATS)",
    starter: {
      targetRole: "Junior Accountant / Accounts Executive",
      summary:
        "Accounting graduate with knowledge of bookkeeping, journal entries, ledgers, GST basics, TDS basics, bank reconciliation, and financial documentation. Prepared to support month-end closing, invoice processing, vendor records, and accurate accounting reports using Tally ERP and MS Excel.",
      skills: ["Bookkeeping", "Journal Entries", "Ledger Posting", "Tally ERP", "GST Filing Support", "TDS Basics", "Bank Reconciliation", "Accounts Payable", "Accounts Receivable", "Invoice Processing", "MS Excel", "Financial Reports"],
      experience: [
        {
          role: "[Job Title]",
          company: "[Company Name]",
          bullets: [
            "Recorded daily accounting transactions in [Tally/ERP software] and maintained ledgers for [customers/vendors/accounts].",
            "Processed [number] invoices per [day/week/month] and verified supporting documents before payment or posting.",
            "Prepared bank reconciliation statements and identified discrepancies for timely correction.",
            "Supported GST, TDS, and month-end reporting by organizing vouchers, invoices, and accounting schedules.",
          ],
        },
      ],
      education: ["[B.Com/B.Com Computers], [College/University] - [Year]"],
      projects: ["Prepared a sample final accounts file including trial balance, profit and loss account, and balance sheet.", "Created an Excel reconciliation tracker to compare bank statements with ledger balances."],
      certifications: ["[Tally Prime / GST / Advanced Excel Certification] - [Provider], [Year]"],
      achievements: ["Improved document accuracy by [percentage] through structured invoice and voucher verification."],
    },
  },
  {
    id: "bcom-banking",
    name: "Banking",
    note: "Banking operations / relationship trainee",
    family: "B.Com & Business (ATS)",
    starter: {
      targetRole: "Banking Operations Associate / Relationship Trainee",
      summary:
        "Business graduate with knowledge of banking operations, KYC documentation, customer service, account opening, compliance basics, and financial products. Able to support branch operations, documentation checks, customer queries, and transaction coordination with accuracy and confidentiality.",
      skills: ["Banking Operations", "KYC Documentation", "Customer Service", "Account Opening", "Cash Handling Basics", "Loan Documentation", "Financial Products", "MS Excel", "CRM Updates", "Compliance Basics", "Communication", "Record Maintenance"],
      experience: [
        {
          role: "[Job Title]",
          company: "[Bank/Company Name]",
          bullets: [
            "Verified customer documents for KYC, account opening, or service requests as per process guidelines.",
            "Handled customer queries related to [accounts/cards/loans/net banking] and escalated unresolved cases to the appropriate team.",
            "Updated customer records in [CBS/CRM/Excel tracker] and maintained accurate documentation for audit readiness.",
            "Supported daily branch or back-office operations including form checking, file movement, and report preparation.",
          ],
        },
      ],
      education: ["[B.Com/BBA/B.Com Computers], [College/University] - [Year]"],
      projects: ["Studied customer adoption of digital banking services and summarized key findings using charts and Excel reports."],
      certifications: ["[Banking / KYC / Financial Markets / Excel Certification] - [Provider], [Year]"],
      achievements: ["Resolved [number] customer service requests within defined turnaround time during [internship/job/project]."],
    },
  },
  {
    id: "bcom-finance",
    name: "Finance",
    note: "Finance associate / analyst trainee",
    family: "B.Com & Business (ATS)",
    starter: {
      targetRole: "Finance Associate / Financial Analyst Trainee",
      summary:
        "Finance-focused business graduate with knowledge of financial statements, ratio analysis, budgeting, variance tracking, Excel reporting, and business performance metrics. Interested in supporting financial planning, reporting, analysis, and decision-making through accurate data preparation and clear business insights.",
      skills: ["Financial Analysis", "Ratio Analysis", "Budget Tracking", "Variance Analysis", "MS Excel", "Financial Statements", "MIS Reporting", "Forecasting Basics", "PowerPoint", "Accounting Principles", "Data Interpretation", "Business Research"],
      experience: [
        {
          role: "[Job Title]",
          company: "[Company Name]",
          bullets: [
            "Prepared financial reports using Excel and summarized key trends in revenue, costs, margins, or budget utilization.",
            "Assisted with variance analysis by comparing actual performance against budget or forecast figures.",
            "Maintained trackers for [expenses/vendors/payments/revenue] and validated source data before reporting.",
            "Created presentation-ready summaries for managers using concise observations, trend notes, and clear business commentary.",
          ],
        },
      ],
      education: ["[B.Com/BBA/B.Com Computers], [College/University] - [Year]"],
      projects: ["Analyzed financial statements of [company/sector] using ratios such as current ratio, debt-equity ratio, net profit margin, and return on equity.", "Created a monthly expense dashboard in Excel using formulas, pivot summaries, and variance notes."],
      certifications: ["[Financial Modeling / Advanced Excel / NISM / Accounting Certification] - [Provider], [Year]"],
      achievements: ["Reduced reporting errors by [percentage] through source-data validation and formula checks."],
    },
  },
  {
    id: "bcom-business-analyst",
    name: "Business Analyst",
    note: "Business analyst trainee",
    family: "B.Com & Business (ATS)",
    starter: {
      targetRole: "Business Analyst Trainee / Junior Business Analyst",
      summary:
        "Business graduate with computer applications background and hands-on exposure to requirement gathering, process mapping, Excel analysis, documentation, and stakeholder coordination. Able to translate business needs into clear requirements, reports, and workflow improvements for operations, finance, sales, or technology teams.",
      skills: ["Requirement Gathering", "Business Analysis", "Process Mapping", "User Stories", "MS Excel", "SQL Basics", "Power BI Basics", "Documentation", "Stakeholder Coordination", "UAT Support", "Data Analysis", "Problem Solving"],
      experience: [
        {
          role: "[Job Title]",
          company: "[Company Name]",
          bullets: [
            "Documented business requirements for [process/product/report] by coordinating with [users/managers/operations team].",
            "Prepared process notes, requirement documents, and test scenarios for [workflow/system/module].",
            "Analyzed operational data in Excel to identify trends, delays, errors, or improvement opportunities.",
            "Supported UAT by tracking issues, validating fixes, and updating status reports for stakeholders.",
          ],
        },
      ],
      education: ["[B.Com Computers/BBA/B.Com], [College/University] - [Year]"],
      projects: ["Created a business requirement document for [sample system/process] including scope, users, assumptions, and acceptance criteria.", "Mapped the as-is and to-be process for [sales/order/accounts/customer service] workflow."],
      certifications: ["[Business Analysis / SQL / Excel / Power BI Certification] - [Provider], [Year]"],
      achievements: ["Improved process visibility by creating [tracker/report/document] used by [team/class/project group]."],
    },
  },
  {
    id: "bcom-mis-executive",
    name: "MIS Executive",
    note: "MIS / reporting executive",
    family: "B.Com & Business (ATS)",
    starter: {
      targetRole: "MIS Executive / Reporting Executive",
      summary:
        "B.Com (Computers) graduate with strong interest in MIS reporting, Excel automation, data validation, dashboard preparation, and business performance tracking. Able to prepare daily, weekly, and monthly reports for sales, finance, operations, or customer support teams with accuracy and timely delivery.",
      skills: ["MIS Reporting", "Advanced Excel", "Pivot Tables", "VLOOKUP", "XLOOKUP", "Data Validation", "Dashboard Preparation", "Power BI Basics", "SQL Basics", "Report Automation", "Data Cleaning", "Email Reporting"],
      experience: [
        {
          role: "[MIS Executive/Intern]",
          company: "[Company Name]",
          bullets: [
            "Prepared daily and monthly MIS reports for [sales/finance/operations] using Excel formulas, pivots, and structured trackers.",
            "Validated source data from [CRM/ERP/spreadsheets] and corrected duplicate, missing, or inconsistent entries.",
            "Created dashboards to track [revenue/orders/collections/productivity/SLA] and shared summary observations with managers.",
            "Maintained report calendars and delivered recurring reports within defined timelines.",
          ],
        },
      ],
      education: ["[B.Com Computers/B.Com], [College/University] - [Year]"],
      projects: ["Built an Excel dashboard for [sales/expenses/attendance/inventory] using pivot tables, formulas, slicers, and summary insights."],
      certifications: ["[Advanced Excel / Power BI / SQL Certification] - [Provider], [Year]"],
      achievements: ["Reduced manual report preparation time by [percentage/time] using formulas, templates, or automated trackers."],
    },
  },
  {
    id: "bcom-data-analyst",
    name: "Data Analyst",
    note: "Data analyst trainee",
    family: "B.Com & Business (ATS)",
    starter: {
      targetRole: "Data Analyst Trainee / Junior Data Analyst",
      summary:
        "B.Com (Computers) graduate with skills in Excel, SQL basics, data cleaning, business reporting, visualization, and analytical problem solving. Focused on converting business data into clear reports and insights for finance, sales, customer, or operations decision-making.",
      skills: ["Data Analysis", "MS Excel", "SQL", "Power BI", "Data Cleaning", "Data Visualization", "Pivot Tables", "Business Metrics", "Dashboarding", "Basic Statistics", "Reporting", "Problem Solving"],
      experience: [
        {
          role: "[Data Analyst Intern/Trainee]",
          company: "[Company Name]",
          bullets: [
            "Cleaned and organized datasets with [number] records using Excel and SQL to support business reporting.",
            "Prepared dashboards or reports for [sales/finance/customer/operations] metrics and summarized key trends.",
            "Used SQL queries to extract, filter, join, and validate data from [database/source].",
            "Presented insights on [growth/cost/customer behavior/productivity] with clear observations and recommended next steps.",
          ],
        },
      ],
      education: ["[B.Com Computers/B.Com/BBA], [College/University] - [Year]"],
      projects: ["Analyzed [sales/customer/finance] dataset using Excel or Power BI and identified top drivers, trends, and exceptions.", "Wrote SQL queries to answer business questions related to [orders/customers/revenue/products]."],
      certifications: ["[SQL / Power BI / Excel / Data Analytics Certification] - [Provider], [Year]"],
      achievements: ["Improved data quality by removing duplicates, standardizing fields, and validating totals across sources."],
    },
  },
  {
    id: "bcom-customer-support",
    name: "Customer Support",
    note: "Customer support / success associate",
    family: "B.Com & Business (ATS)",
    starter: {
      targetRole: "Customer Support Executive / Customer Success Associate",
      summary:
        "Business graduate with strong communication, problem-solving, CRM documentation, email handling, and customer query resolution skills. Able to support customers through calls, email, chat, or ticketing tools while maintaining accurate records and service quality.",
      skills: ["Customer Service", "CRM Updates", "Email Support", "Call Handling", "Ticket Management", "Problem Resolution", "Communication", "MS Excel", "Documentation", "SLA Tracking", "Escalation Handling", "Product Knowledge"],
      experience: [
        {
          role: "[Customer Support Executive]",
          company: "[Company Name]",
          bullets: [
            "Handled customer queries through [phone/email/chat] and recorded case details in [CRM/ticketing tool].",
            "Resolved [number] requests per [day/week/month] related to [billing/orders/products/service issues].",
            "Escalated complex cases to internal teams and followed up until closure within SLA timelines.",
            "Prepared customer issue summaries and updated knowledge base notes for repeated queries.",
          ],
        },
      ],
      education: ["[B.Com/BBA/B.Com Computers], [College/University] - [Year]"],
      projects: ["Created a customer feedback analysis report using Excel to identify common issues and service improvement areas."],
      certifications: ["[Customer Service / CRM / Communication / Excel Certification] - [Provider], [Year]"],
      achievements: ["Maintained [CSAT score/quality score/response time] while resolving customer requests within defined timelines."],
    },
  },
  {
    id: "bcom-operations-executive",
    name: "Operations Executive",
    note: "Operations / business operations associate",
    family: "B.Com & Business (ATS)",
    starter: {
      targetRole: "Operations Executive / Business Operations Associate",
      summary:
        "Business graduate with understanding of process coordination, documentation, vendor/customer follow-up, reporting, and operational workflow tracking. Able to support daily operations by maintaining trackers, coordinating with teams, improving process visibility, and ensuring timely task completion.",
      skills: ["Operations Management", "Process Coordination", "Vendor Coordination", "MS Excel", "Documentation", "Inventory Tracking", "SLA Monitoring", "Reporting", "ERP Basics", "Email Communication", "Problem Solving", "Team Coordination"],
      experience: [
        {
          role: "[Operations Executive]",
          company: "[Company Name]",
          bullets: [
            "Tracked daily operational tasks for [orders/inventory/vendors/service requests] and updated status reports for managers.",
            "Coordinated with [sales/finance/warehouse/customer support/vendors] to resolve process delays and documentation gaps.",
            "Maintained Excel or ERP trackers for [stock/orders/payments/dispatches] and verified data accuracy.",
            "Prepared weekly reports on [turnaround time/productivity/pending cases/process exceptions].",
          ],
        },
      ],
      education: ["[B.Com/BBA/B.Com Computers], [College/University] - [Year]"],
      projects: ["Mapped an operations workflow and recommended improvements to reduce delays, rework, or manual tracking."],
      certifications: ["[Operations / Supply Chain / Excel / ERP Certification] - [Provider], [Year]"],
      achievements: ["Reduced pending tasks by [percentage/number] through structured follow-up and tracker maintenance."],
    },
  },
  {
    id: "bcom-erp-sap-consultant",
    name: "ERP / SAP Consultant",
    note: "ERP support / SAP functional trainee",
    family: "B.Com & Business (ATS)",
    starter: {
      targetRole: "ERP Support Executive / SAP Functional Consultant Trainee",
      summary:
        "B.Com (Computers) graduate with interest in ERP and SAP functional processes across finance, sales, procurement, inventory, and business reporting. Able to support master data maintenance, user documentation, issue tracking, testing, and process coordination for ERP or SAP modules.",
      skills: ["ERP Basics", "SAP FICO Basics", "SAP MM Basics", "Master Data", "Business Process Mapping", "User Support", "UAT Support", "MS Excel", "Issue Tracking", "Finance Processes", "Procurement Processes", "Documentation"],
      experience: [
        {
          role: "[ERP/SAP Trainee]",
          company: "[Company Name]",
          bullets: [
            "Supported users with ERP or SAP process queries related to [finance/procurement/inventory/sales] transactions.",
            "Maintained master data records for [vendors/customers/materials/GL accounts] and validated required fields before updates.",
            "Documented issues, test cases, and process steps for [module/process] and tracked status until closure.",
            "Assisted with UAT by validating transaction flows, reporting defects, and confirming fixes with business users.",
          ],
        },
      ],
      education: ["[B.Com Computers/B.Com], [College/University] - [Year]"],
      projects: ["Created a process document for [purchase-to-pay/order-to-cash/record-to-report] workflow with key inputs, outputs, and controls.", "Prepared an ERP master data template and validation checklist for [vendor/customer/material] records."],
      certifications: ["[SAP FICO / SAP MM / ERP / Excel Certification] - [Provider], [Year]"],
      achievements: ["Improved user documentation by creating clear step-by-step process notes for [module/process]."],
    },
  },
];

const sampleResume = {
  personalInfo: {
    name: "Aarav Mehta",
    email: "aarav.mehta@example.com",
    phone: "+1 415 555 0137",
    linkedin: "linkedin.com/in/aaravmehta",
    github: "github.com/aaravmehta",
  },
  targetRole: "Senior Frontend Engineer",
  summary:
    "Frontend engineer with 6 years of experience building React and TypeScript applications, design systems, and analytics dashboards for SaaS teams.",
  skills: [
    "React",
    "TypeScript",
    "JavaScript",
    "Next.js",
    "Node.js",
    "REST API",
    "GraphQL",
    "PostgreSQL",
    "AWS",
    "Git",
    "Testing",
    "Agile",
  ],
  experience: [
    {
      role: "Frontend Engineer",
      company: "Nimbus Analytics",
      bullets: [
        "Built a React analytics dashboard used by 18,000 monthly users across customer success and finance teams.",
        "Reduced reporting load time by 42% by splitting bundles, caching API responses, and optimizing chart rendering.",
        "Led migration from JavaScript to TypeScript across 120 shared components, reducing production UI defects by 28%.",
        "Partnered with product managers and designers to ship accessible workflows for billing, permissions, and onboarding.",
      ],
    },
  ],
  education: ["B.S. Computer Science, University of Texas at Dallas"],
  projects: [
    "Built an ATS resume analyzer using semantic keyword matching, weighted scoring, and JSON-based resume versioning.",
    "Created a Next.js portfolio generator that converts resume data into SEO-friendly project pages.",
  ],
  certifications: ["AWS Certified Cloud Practitioner"],
  achievements: ["Mentored 5 engineers on frontend architecture and automated testing practices."],
};

const sampleJobDescription = `Senior Frontend Engineer

We are looking for a Senior Frontend Engineer with 5+ years of experience building production SaaS applications. Required skills include React, TypeScript, JavaScript, REST APIs, GraphQL, CI/CD, AWS, testing, accessibility, and strong collaboration with product and design teams.

Preferred experience includes Next.js, Node.js, PostgreSQL, Docker, Redis, and building dashboards for analytics or customer workflows. The role requires ownership, leadership, performance optimization, clear communication, and measurable business impact.`;

const skillCatalog = [
  { canonical: "Python", variants: ["python", "py"], category: "language" },
  { canonical: "JavaScript", variants: ["javascript", "js", "ecmascript"], category: "language" },
  { canonical: "TypeScript", variants: ["typescript", "ts"], category: "language" },
  { canonical: "Java", variants: ["java"], category: "language" },
  { canonical: "C++", variants: ["c++", "cpp"], category: "language" },
  { canonical: "C#", variants: ["c#", "c sharp"], category: "language" },
  { canonical: "SQL", variants: ["sql", "queries"], category: "data" },
  { canonical: "React", variants: ["react", "react.js", "reactjs"], category: "frontend" },
  { canonical: "Next.js", variants: ["next.js", "nextjs", "next js"], category: "frontend" },
  { canonical: "Angular", variants: ["angular"], category: "frontend" },
  { canonical: "Vue", variants: ["vue", "vue.js", "vuejs"], category: "frontend" },
  { canonical: "Tailwind CSS", variants: ["tailwind", "tailwind css"], category: "frontend" },
  { canonical: "Node.js", variants: ["node", "node.js", "nodejs"], category: "backend" },
  { canonical: "NestJS", variants: ["nestjs", "nest js"], category: "backend" },
  { canonical: "FastAPI", variants: ["fastapi", "fast api"], category: "backend" },
  { canonical: "Django", variants: ["django"], category: "backend" },
  { canonical: "REST API", variants: ["rest api", "rest apis", "restful", "rest"], category: "backend" },
  { canonical: "GraphQL", variants: ["graphql", "graph ql"], category: "backend" },
  { canonical: "Microservices", variants: ["microservices", "microservice"], category: "architecture" },
  { canonical: "AWS", variants: ["aws", "amazon web services", "lambda", "s3", "ec2"], category: "cloud" },
  { canonical: "Azure", variants: ["azure", "microsoft azure"], category: "cloud" },
  { canonical: "GCP", variants: ["gcp", "google cloud"], category: "cloud" },
  { canonical: "Docker", variants: ["docker", "containerization", "containers"], category: "devops" },
  { canonical: "Kubernetes", variants: ["kubernetes", "k8s"], category: "devops" },
  { canonical: "CI/CD", variants: ["ci/cd", "cicd", "continuous integration", "continuous delivery"], category: "devops" },
  { canonical: "Redis", variants: ["redis"], category: "data" },
  { canonical: "PostgreSQL", variants: ["postgresql", "postgres"], category: "data" },
  { canonical: "MongoDB", variants: ["mongodb", "mongo"], category: "data" },
  { canonical: "Elasticsearch", variants: ["elasticsearch", "opensearch", "elastic search"], category: "data" },
  { canonical: "Machine Learning", variants: ["machine learning", "ml", "modeling"], category: "ai" },
  { canonical: "NLP", variants: ["nlp", "natural language processing"], category: "ai" },
  { canonical: "spaCy", variants: ["spacy"], category: "ai" },
  { canonical: "Sentence Transformers", variants: ["sentence transformers", "embeddings"], category: "ai" },
  { canonical: "Testing", variants: ["testing", "unit tests", "integration tests", "jest", "playwright", "cypress"], category: "quality" },
  { canonical: "Accessibility", variants: ["accessibility", "a11y", "wcag"], category: "quality" },
  { canonical: "Agile", variants: ["agile", "scrum", "kanban"], category: "delivery" },
  { canonical: "Git", variants: ["git", "github", "gitlab"], category: "delivery" },
  { canonical: "Leadership", variants: ["leadership", "led", "mentored", "owned", "ownership"], category: "soft" },
  { canonical: "Communication", variants: ["communication", "stakeholders", "collaboration", "cross-functional"], category: "soft" },
  { canonical: "Analytics", variants: ["analytics", "dashboard", "dashboards", "metrics", "reporting"], category: "domain" },
  { canonical: "SaaS", variants: ["saas", "software as a service"], category: "domain" },
];

const actionVerbs = [
  "accelerated",
  "achieved",
  "architected",
  "automated",
  "built",
  "created",
  "delivered",
  "designed",
  "developed",
  "drove",
  "enabled",
  "improved",
  "increased",
  "launched",
  "led",
  "migrated",
  "optimized",
  "owned",
  "reduced",
  "scaled",
  "shipped",
  "streamlined",
  "transformed",
];

const weakPhrases = [
  "worked on",
  "responsible for",
  "helped with",
  "assisted with",
  "participated in",
  "involved in",
  "familiar with",
];

const elements = {};

let state = {
  resume: sampleResume,
  jobDescription: sampleJobDescription,
  report: null,
  selectedTemplate: "minimal",
};

let inputTimer = null;

document.addEventListener("DOMContentLoaded", init);

function init() {
  cacheElements();
  loadDraft();
  bindEvents();
  populateFields(state.resume);
  elements.jobDescriptionInput.value = state.jobDescription;
  syncJsonFromFields();
  analyzeAll();
  renderTemplates();
  renderVersions();
}

function cacheElements() {
  [
    "saveStatus",
    "loadSampleButton",
    "saveVersionButton",
    "saveNamedVersionButton",
    "analyzeButton",
    "syncJsonButton",
    "applyJsonButton",
    "clearJdButton",
    "exportReportButton",
    "copyReportButton",
    "printResumeButton",
    "nameInput",
    "emailInput",
    "phoneInput",
    "linkedinInput",
    "githubInput",
    "targetRoleInput",
    "summaryInput",
    "skillsInput",
    "experienceInput",
    "educationInput",
    "projectsInput",
    "jsonInput",
    "jsonError",
    "jobDescriptionInput",
    "finalScore",
    "parserScore",
    "keywordScore",
    "contentScore",
    "readabilityScore",
    "requiredSkills",
    "suggestionsList",
    "scoreBreakdown",
    "matchedKeywords",
    "missingKeywords",
    "recruiterPreview",
    "versionsList",
    "templateOptions",
    "templatePreview",
  ].forEach((id) => {
    elements[id] = document.getElementById(id);
  });

  elements.navButtons = Array.from(document.querySelectorAll(".nav-button"));
  elements.tabViews = Array.from(document.querySelectorAll(".tab-view"));
  elements.formInputs = [
    elements.nameInput,
    elements.emailInput,
    elements.phoneInput,
    elements.linkedinInput,
    elements.githubInput,
    elements.targetRoleInput,
    elements.summaryInput,
    elements.skillsInput,
    elements.experienceInput,
    elements.educationInput,
    elements.projectsInput,
    elements.jobDescriptionInput,
  ];
}

function bindEvents() {
  elements.navButtons.forEach((button) => {
    button.addEventListener("click", () => setActiveTab(button.dataset.tab));
  });

  elements.formInputs.forEach((input) => {
    input.addEventListener("input", () => {
      markUnsaved();
      window.clearTimeout(inputTimer);
      inputTimer = window.setTimeout(() => {
        syncJsonFromFields();
        analyzeAll();
      }, 220);
    });
  });

  elements.analyzeButton.addEventListener("click", () => {
    syncJsonFromFields();
    analyzeAll();
    setActiveTab("report");
  });

  elements.syncJsonButton.addEventListener("click", () => {
    syncJsonFromFields();
    analyzeAll();
  });

  elements.applyJsonButton.addEventListener("click", applyJsonToBuilder);
  elements.clearJdButton.addEventListener("click", () => {
    elements.jobDescriptionInput.value = "";
    state.jobDescription = "";
    analyzeAll();
  });

  elements.loadSampleButton.addEventListener("click", () => {
    state.resume = clone(sampleResume);
    state.jobDescription = sampleJobDescription;
    populateFields(state.resume);
    elements.jobDescriptionInput.value = state.jobDescription;
    syncJsonFromFields();
    analyzeAll();
    markSaved("Sample loaded");
  });

  elements.saveVersionButton.addEventListener("click", saveVersion);
  elements.saveNamedVersionButton.addEventListener("click", saveVersion);
  elements.exportReportButton.addEventListener("click", exportReport);
  elements.copyReportButton.addEventListener("click", copyReport);
  elements.printResumeButton.addEventListener("click", () => window.print());
}

function setActiveTab(tabId) {
  elements.navButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.tab === tabId);
  });
  elements.tabViews.forEach((view) => {
    view.classList.toggle("is-active", view.id === tabId);
  });
}

function loadDraft() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKeys.draft));
    if (saved && saved.resume) {
      state = {
        resume: normalizeResume(saved.resume),
        jobDescription: saved.jobDescription || sampleJobDescription,
        report: null,
        selectedTemplate: saved.selectedTemplate || "minimal",
      };
    }
  } catch (error) {
    state = {
      resume: sampleResume,
      jobDescription: sampleJobDescription,
      report: null,
      selectedTemplate: "minimal",
    };
  }
}

function persistDraft() {
  localStorage.setItem(
    storageKeys.draft,
    JSON.stringify({
      resume: state.resume,
      jobDescription: state.jobDescription,
      selectedTemplate: state.selectedTemplate,
    }),
  );
}

function populateFields(resume) {
  const normalized = normalizeResume(resume);
  const info = normalized.personalInfo;
  elements.nameInput.value = info.name || "";
  elements.emailInput.value = info.email || "";
  elements.phoneInput.value = info.phone || "";
  elements.linkedinInput.value = info.linkedin || "";
  elements.githubInput.value = info.github || "";
  elements.targetRoleInput.value = normalized.targetRole || "";
  elements.summaryInput.value = normalized.summary || "";
  elements.skillsInput.value = normalized.skills.join(", ");
  elements.experienceInput.value = collectSectionLines(normalized.experience).join("\n");
  elements.educationInput.value = collectSectionLines(normalized.education).join("\n");
  elements.projectsInput.value = collectSectionLines(normalized.projects).join("\n");
  elements.jsonInput.value = JSON.stringify(normalized, null, 2);
  elements.jsonError.textContent = "";
}

function syncJsonFromFields() {
  const previous = normalizeResume(state.resume);
  state.resume = {
    ...previous,
    personalInfo: {
      name: elements.nameInput.value.trim(),
      email: elements.emailInput.value.trim(),
      phone: elements.phoneInput.value.trim(),
      linkedin: elements.linkedinInput.value.trim(),
      github: elements.githubInput.value.trim(),
    },
    targetRole: elements.targetRoleInput.value.trim(),
    summary: elements.summaryInput.value.trim(),
    skills: splitList(elements.skillsInput.value),
    experience: [
      {
        role: previous.experience[0]?.role || elements.targetRoleInput.value.trim(),
        company: previous.experience[0]?.company || "",
        bullets: splitLines(elements.experienceInput.value),
      },
    ],
    education: splitLines(elements.educationInput.value),
    projects: splitLines(elements.projectsInput.value),
  };
  state.jobDescription = elements.jobDescriptionInput.value.trim();
  elements.jsonInput.value = JSON.stringify(state.resume, null, 2);
  elements.jsonError.textContent = "";
  persistDraft();
}

function applyJsonToBuilder() {
  try {
    const parsed = JSON.parse(elements.jsonInput.value);
    state.resume = normalizeResume(parsed);
    populateFields(state.resume);
    analyzeAll();
    markUnsaved();
  } catch (error) {
    elements.jsonError.textContent = "Invalid JSON: " + error.message;
  }
}

function normalizeResume(resume) {
  const source = resume && typeof resume === "object" ? resume : {};
  const info = source.personalInfo && typeof source.personalInfo === "object" ? source.personalInfo : {};
  return {
    personalInfo: {
      name: safeString(info.name),
      email: safeString(info.email),
      phone: safeString(info.phone),
      linkedin: safeString(info.linkedin),
      github: safeString(info.github),
    },
    targetRole: safeString(source.targetRole),
    summary: safeString(source.summary),
    skills: normalizeStringArray(source.skills),
    experience: normalizeExperience(source.experience),
    education: normalizeStringArray(source.education),
    projects: normalizeStringArray(source.projects),
    certifications: normalizeStringArray(source.certifications),
    achievements: normalizeStringArray(source.achievements),
  };
}

function normalizeExperience(value) {
  if (!Array.isArray(value)) {
    return [];
  }
  return value
    .map((item) => {
      if (typeof item === "string") {
        return { role: "", company: "", bullets: [item.trim()].filter(Boolean) };
      }
      if (item && typeof item === "object") {
        return {
          role: safeString(item.role || item.title),
          company: safeString(item.company || item.organization),
          bullets: normalizeStringArray(item.bullets || item.highlights || item.description),
        };
      }
      return null;
    })
    .filter(Boolean);
}

function normalizeStringArray(value) {
  if (Array.isArray(value)) {
    return value
      .flatMap((item) => {
        if (typeof item === "string") {
          return item;
        }
        if (item && typeof item === "object") {
          if (Array.isArray(item.bullets)) return item.bullets;
          if (item.name) return String(item.name);
          if (item.title) return String(item.title);
        }
        return "";
      })
      .map((item) => String(item).trim())
      .filter(Boolean);
  }
  if (typeof value === "string") {
    return splitLines(value);
  }
  return [];
}

function splitList(value) {
  return value
    .split(/[\n,]+/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function splitLines(value) {
  return value
    .split(/\n+/)
    .map((item) => item.trim().replace(/^[-*]\s*/, ""))
    .filter(Boolean);
}

function safeString(value) {
  return typeof value === "string" ? value.trim() : "";
}

function collectSectionLines(section) {
  if (!Array.isArray(section)) return [];
  return section.flatMap((item) => {
    if (typeof item === "string") return item;
    if (item && typeof item === "object") {
      if (Array.isArray(item.bullets)) return item.bullets;
      if (item.name) return item.name;
      if (item.title) return item.title;
    }
    return [];
  });
}

function collectBullets(resume) {
  const normalized = normalizeResume(resume);
  return [
    ...collectSectionLines(normalized.experience),
    ...collectSectionLines(normalized.projects),
    ...collectSectionLines(normalized.achievements),
  ].filter(Boolean);
}

function getResumeText(resume) {
  const normalized = normalizeResume(resume);
  return [
    normalized.personalInfo.name,
    normalized.personalInfo.email,
    normalized.personalInfo.phone,
    normalized.personalInfo.linkedin,
    normalized.personalInfo.github,
    normalized.targetRole,
    normalized.summary,
    normalized.skills.join(" "),
    collectSectionLines(normalized.experience).join(" "),
    normalized.education.join(" "),
    normalized.projects.join(" "),
    normalized.certifications.join(" "),
    normalized.achievements.join(" "),
  ].join(" ");
}

function analyzeAll() {
  state.resume = normalizeResume(state.resume);
  state.jobDescription = elements.jobDescriptionInput.value.trim();
  const jd = parseJobDescription(state.jobDescription);
  const report = buildReport(state.resume, jd);
  state.report = report;
  persistDraft();
  renderReport(report, jd);
  renderTemplatePreview();
  markSaved("Draft saved");
}

function parseJobDescription(text) {
  const skills = extractSkills(text);
  const yearsMatches = Array.from(text.matchAll(/(\d+)\+?\s*(?:years|yrs|year)/gi)).map((match) => Number(match[1]));
  const degreeMatches = Array.from(text.matchAll(/\b(bachelor|master|phd|degree|b\.s\.|m\.s\.)\b/gi)).map((match) => match[0]);
  const actionTerms = actionVerbs.filter((verb) => hasTerm(text, verb));
  const softSkills = skills.filter((skill) => {
    const item = skillCatalog.find((entry) => entry.canonical === skill);
    return item?.category === "soft";
  });

  return {
    requiredSkills: skills,
    years: yearsMatches.length ? Math.max(...yearsMatches) : null,
    degree: unique(degreeMatches),
    actionVerbs: actionTerms,
    softSkills,
  };
}

function extractSkills(text) {
  const found = [];
  skillCatalog.forEach((entry) => {
    if (entry.variants.some((variant) => hasTerm(text, variant))) {
      found.push(entry.canonical);
    }
  });
  return unique(found);
}

function hasTerm(text, term) {
  if (!text || !term) return false;
  const normalizedText = " " + normalizeForMatch(text) + " ";
  const normalizedTerm = normalizeForMatch(term);
  if (!normalizedTerm) return false;
  return normalizedText.includes(" " + normalizedTerm + " ");
}

function normalizeForMatch(value) {
  return String(value)
    .toLowerCase()
    .replace(/c\+\+/g, "cplusplus")
    .replace(/c#/g, "csharp")
    .replace(/node\.js/g, "nodejs")
    .replace(/next\.js/g, "nextjs")
    .replace(/react\.js/g, "reactjs")
    .replace(/ci\/cd/g, "cicd")
    .replace(/[^a-z0-9+#]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function buildReport(resume, jd) {
  const resumeText = getResumeText(resume);
  const resumeSkills = unique([...extractSkills(resumeText), ...resume.skills.map(normalizeKnownSkill)]);
  const requiredSkills = jd.requiredSkills;
  const matchedSkills = requiredSkills.filter((skill) => resumeSkills.includes(skill));
  const missingSkills = requiredSkills.filter((skill) => !matchedSkills.includes(skill));
  const parserScore = scoreParserCompatibility(resume);
  const formattingScore = scoreFormatting(resume);
  const keywordScore = scoreKeywords(requiredSkills, matchedSkills);
  const contentScore = scoreContent(resume, jd);
  const readabilityScore = scoreReadability(resume);
  const totalScore = parserScore.value + formattingScore.value + keywordScore.value + contentScore.value + readabilityScore.value;
  const suggestions = buildSuggestions({
    resume,
    jd,
    parserScore,
    formattingScore,
    keywordScore,
    contentScore,
    readabilityScore,
    missingSkills,
  });

  return {
    totalScore: clamp(Math.round(totalScore), 0, 100),
    parserScore,
    formattingScore,
    keywordScore,
    contentScore,
    readabilityScore,
    requiredSkills,
    resumeSkills,
    matchedSkills,
    missingSkills,
    suggestions,
  };
}

function normalizeKnownSkill(skill) {
  const entry = skillCatalog.find((item) => {
    return item.canonical.toLowerCase() === String(skill).toLowerCase() || item.variants.some((variant) => hasTerm(skill, variant));
  });
  return entry ? entry.canonical : String(skill).trim();
}

function scoreParserCompatibility(resume) {
  const normalized = normalizeResume(resume);
  const bullets = collectBullets(normalized);
  const checks = [
    { label: "Contact fields", points: 4, passed: Boolean(normalized.personalInfo.name && normalized.personalInfo.email) },
    { label: "Machine readable contact links", points: 2, passed: Boolean(normalized.personalInfo.phone || normalized.personalInfo.linkedin) },
    { label: "Summary section", points: 4, passed: wordCount(normalized.summary) >= 12 },
    { label: "Skills section", points: 5, passed: normalized.skills.length >= 6 },
    { label: "Experience section", points: 5, passed: bullets.length >= 3 },
    { label: "Education section", points: 3, passed: normalized.education.length > 0 },
    { label: "Structured JSON source", points: 2, passed: true },
  ];
  const value = checks.reduce((sum, check) => sum + (check.passed ? check.points : 0), 0);
  return {
    label: "Parser compatibility",
    value,
    max: 25,
    checks,
  };
}

function scoreFormatting(resume) {
  const text = getResumeText(resume);
  const bullets = collectBullets(resume);
  const avgWords = average(bullets.map(wordCount));
  const penalties = [];
  let value = 20;

  if (/\|/.test(text)) penalties.push({ label: "Table-like separators", points: 5 });
  if (/[^\x00-\x7F]/.test(text)) penalties.push({ label: "Non-standard symbols", points: 2 });
  if (avgWords > 34) penalties.push({ label: "Long bullet blocks", points: 3 });
  if (wordCount(resume.summary) > 95) penalties.push({ label: "Long summary", points: 2 });

  penalties.forEach((penalty) => {
    value -= penalty.points;
  });

  return {
    label: "Formatting quality",
    value: clamp(value, 0, 20),
    max: 20,
    checks: penalties.length ? penalties : [{ label: "Single-column structured layout", points: 20, passed: true }],
  };
}

function scoreKeywords(requiredSkills, matchedSkills) {
  if (!requiredSkills.length) {
    return {
      label: "Keyword and semantic match",
      value: 0,
      max: 25,
      coverage: 0,
    };
  }
  const coverage = matchedSkills.length / requiredSkills.length;
  return {
    label: "Keyword and semantic match",
    value: Math.round(coverage * 25),
    max: 25,
    coverage,
  };
}

function scoreContent(resume, jd) {
  const bullets = collectBullets(resume);
  const summaryWords = wordCount(resume.summary);
  const strongStarts = bullets.filter(startsWithActionVerb).length;
  const quantified = bullets.filter(hasMetric).length;
  const weakCount = bullets.filter((bullet) => weakPhrases.some((phrase) => hasTerm(bullet, phrase))).length;
  const alignedSummary = jd.requiredSkills.length ? jd.requiredSkills.some((skill) => hasTerm(resume.summary, skill)) : summaryWords >= 12;
  const impactTerms = bullets.filter((bullet) => /\b(reduced|increased|improved|scaled|saved|grew|launched|delivered|optimized|revenue|users|customers|latency|cost)\b/i.test(bullet)).length;

  const verbScore = bullets.length ? (strongStarts / bullets.length) * 5 : 0;
  const metricScore = bullets.length ? (quantified / bullets.length) * 6 : 0;
  const impactScore = bullets.length ? (impactTerms / bullets.length) * 4 : 0;
  const summaryScore = alignedSummary && summaryWords <= 85 ? 3 : alignedSummary ? 2 : 0;
  const weakPenaltyScore = bullets.length ? Math.max(0, 2 - weakCount) : 0;

  return {
    label: "Content quality",
    value: Math.round(clamp(verbScore + metricScore + impactScore + summaryScore + weakPenaltyScore, 0, 20)),
    max: 20,
    stats: {
      bullets: bullets.length,
      strongStarts,
      quantified,
      weakCount,
      impactTerms,
      summaryWords,
    },
  };
}

function scoreReadability(resume) {
  const bullets = collectBullets(resume);
  const lengths = bullets.map(wordCount);
  const avgWords = average(lengths);
  const longBullets = lengths.filter((count) => count > 32).length;
  const repeated = repeatedWords(getResumeText(resume));
  const punctuationIssues = bullets.filter((bullet) => bullet.length > 0 && !/[.!?]$/.test(bullet)).length;

  let value = 10;
  if (avgWords > 28) value -= 3;
  if (longBullets > 1) value -= 2;
  if (repeated.length > 6) value -= 2;
  if (punctuationIssues > Math.max(1, bullets.length / 2)) value -= 1;

  return {
    label: "Recruiter readability",
    value: clamp(Math.round(value), 0, 10),
    max: 10,
    stats: {
      avgWords: Math.round(avgWords),
      longBullets,
      repeated,
      punctuationIssues,
    },
  };
}

function buildSuggestions(context) {
  const suggestions = [];
  const bullets = collectBullets(context.resume);
  const weakBullets = bullets.filter((bullet) => weakPhrases.some((phrase) => hasTerm(bullet, phrase))).slice(0, 2);

  if (context.missingSkills.length) {
    suggestions.push({
      title: "Keyword coverage",
      body: "Missing JD terms: " + context.missingSkills.slice(0, 8).join(", ") + ". Add them only where they reflect real experience.",
    });
  }

  if (context.parserScore.value < context.parserScore.max) {
    const failed = context.parserScore.checks.filter((check) => !check.passed).map((check) => check.label);
    suggestions.push({
      title: "Parser compatibility",
      body: "Strengthen structured sections: " + failed.join(", ") + ".",
    });
  }

  if (context.formattingScore.value < 18) {
    suggestions.push({
      title: "Formatting",
      body: "Use a single-column layout with standard headings, no tables, no icons, and simple text links.",
    });
  }

  if (context.contentScore.stats.quantified < Math.ceil(context.contentScore.stats.bullets * 0.45)) {
    suggestions.push({
      title: "Measurable impact",
      body: "Add truthful metrics for scale, time saved, revenue, latency, users, cost, or quality improvements.",
    });
  }

  if (context.contentScore.stats.strongStarts < Math.ceil(context.contentScore.stats.bullets * 0.7)) {
    suggestions.push({
      title: "Action verbs",
      body: "Open more bullets with verbs such as Built, Led, Reduced, Improved, Automated, Optimized, or Shipped.",
    });
  }

  weakBullets.forEach((bullet) => {
    suggestions.push({
      title: "Rewrite candidate",
      body: rewriteWeakBullet(bullet),
    });
  });

  if (context.readabilityScore.stats.avgWords > 28) {
    suggestions.push({
      title: "Readability",
      body: "Trim bullets toward 18 to 26 words so recruiters can scan impact quickly.",
    });
  }

  if (!suggestions.length) {
    suggestions.push({
      title: "Strong match",
      body: "The resume is structured, readable, and closely aligned with the pasted job description.",
    });
  }

  return suggestions.slice(0, 10);
}

function rewriteWeakBullet(bullet) {
  const trimmed = bullet.trim();
  const replacements = [
    [/^worked on\s+/i, "Built "],
    [/^responsible for\s+/i, "Owned "],
    [/^helped with\s+/i, "Improved "],
    [/^assisted with\s+/i, "Supported "],
    [/^participated in\s+/i, "Contributed to "],
  ];
  const replacement = replacements.find(([pattern]) => pattern.test(trimmed));
  const rewritten = replacement ? trimmed.replace(replacement[0], replacement[1]) : trimmed;
  if (hasMetric(rewritten)) {
    return rewritten;
  }
  return rewritten.replace(/[.!?]?$/, "") + "; add a truthful metric when available.";
}

function renderReport(report, jd) {
  elements.finalScore.textContent = report.totalScore;
  elements.parserScore.textContent = report.parserScore.value;
  elements.keywordScore.textContent = report.keywordScore.value;
  elements.contentScore.textContent = report.contentScore.value;
  elements.readabilityScore.textContent = report.readabilityScore.value;

  renderChips(elements.requiredSkills, jd.requiredSkills, "muted", "No keywords found");
  renderChips(elements.matchedKeywords, report.matchedSkills, "success", "No matches yet");
  renderChips(elements.missingKeywords, report.missingSkills, "warning", "No missing keywords");
  renderSuggestions(report.suggestions);
  renderScoreBreakdown(report);
  renderRecruiterPreview(state.resume);
  renderTemplatePreview();
}

function renderScoreBreakdown(report) {
  const rows = [
    report.parserScore,
    report.formattingScore,
    report.keywordScore,
    report.contentScore,
    report.readabilityScore,
  ];
  elements.scoreBreakdown.innerHTML = rows
    .map((row) => {
      const percent = row.max ? Math.round((row.value / row.max) * 100) : 0;
      return `
        <div class="breakdown-row">
          <div class="breakdown-title">
            <span>${escapeHtml(row.label)}</span>
            <span>${row.value}/${row.max}</span>
          </div>
          <div class="progress-track" aria-hidden="true">
            <div class="progress-fill" style="width: ${percent}%"></div>
          </div>
        </div>
      `;
    })
    .join("");
}

function renderChips(container, items, tone, emptyText) {
  const values = unique(items).filter(Boolean);
  if (!values.length) {
    container.innerHTML = `<span class="chip is-muted">${escapeHtml(emptyText)}</span>`;
    return;
  }
  const modifier = tone === "warning" ? " is-warning" : tone === "muted" ? " is-muted" : "";
  container.innerHTML = values.map((item) => `<span class="chip${modifier}">${escapeHtml(item)}</span>`).join("");
}

function renderSuggestions(suggestions) {
  elements.suggestionsList.innerHTML = suggestions
    .map(
      (suggestion) => `
        <article class="suggestion-card">
          <strong>${escapeHtml(suggestion.title)}</strong>
          <p>${escapeHtml(suggestion.body)}</p>
        </article>
      `,
    )
    .join("");
}

function renderRecruiterPreview(resume) {
  elements.recruiterPreview.innerHTML = buildResumeHtml(resume, "preview");
}

function renderTemplates() {
  const families = unique(templates.map((template) => template.family));
  elements.templateOptions.innerHTML = families
    .map((family) => {
      const choices = templates
        .filter((template) => template.family === family)
        .map(
          (template) => `
            <button class="template-choice ${state.selectedTemplate === template.id ? "is-active" : ""}" data-template="${template.id}" type="button" role="radio" aria-checked="${state.selectedTemplate === template.id}">
              <strong>${escapeHtml(template.name)}</strong>
              <span>${escapeHtml(template.note)}</span>
              ${template.starter ? '<small class="template-badge">Starter content</small>' : ""}
            </button>
          `,
        )
        .join("");
      return `
        <div class="template-group">
          <h3 class="template-group-title">${escapeHtml(family)}</h3>
          <div class="template-group-grid">${choices}</div>
        </div>
      `;
    })
    .join("");

  Array.from(elements.templateOptions.querySelectorAll(".template-choice")).forEach((button) => {
    button.addEventListener("click", () => {
      selectTemplate(button.dataset.template);
    });
  });
}

function selectTemplate(templateId) {
  const template = templates.find((item) => item.id === templateId);
  state.selectedTemplate = templateId;

  if (template && template.starter) {
    const roleLabel = template.name;
    const shouldLoad = window.confirm(
      `Load starter content for the "${roleLabel}" template? This replaces the current resume fields with editable ATS-friendly placeholders.`,
    );
    if (shouldLoad) {
      const existing = normalizeResume(state.resume);
      state.resume = normalizeResume({
        ...template.starter,
        personalInfo: existing.personalInfo,
      });
      populateFields(state.resume);
      syncJsonFromFields();
      analyzeAll();
      markSaved(`${roleLabel} template loaded`);
    }
  }

  persistDraft();
  renderTemplates();
  renderTemplatePreview();
}

function renderTemplatePreview() {
  if (!elements.templatePreview) return;
  elements.templatePreview.className = `print-sheet ${state.selectedTemplate}`;
  elements.templatePreview.innerHTML = buildResumeHtml(state.resume, "print");
}

function buildResumeHtml(resume, mode) {
  const normalized = normalizeResume(resume);
  const info = normalized.personalInfo;
  const templateId = mode === "print" ? state.selectedTemplate : "preview";
  const contactItems = [info.email, info.phone, info.linkedin, info.github].filter(Boolean);
  const sections = buildResumeSections(normalized);
  const header = `
    <header class="resume-header">
      <h2 class="${mode === "print" ? "print-name" : ""}">${escapeHtml(info.name || "Untitled Resume")}</h2>
      ${normalized.targetRole ? `<p class="resume-role">${escapeHtml(normalized.targetRole)}</p>` : ""}
      <p class="${mode === "print" ? "print-contact" : ""} resume-contact">${escapeHtml(contactItems.join(" | ") || "No contact details")}</p>
    </header>
  `;

  if (mode !== "print") {
    return `
      ${header}
      ${sections.map(renderResumeSection).join("")}
    `;
  }

  if (["altacv", "simple-hipster", "sixty-seconds", "developer-cv"].includes(templateId)) {
    return buildSidebarTemplate(header, sections);
  }

  if (templateId === "entry-level") {
    return buildSingleColumnTemplate(header, prioritizeSections(sections, ["Education", "Projects", "Skills", "Experience"]));
  }

  if (templateId === "academic-cv" || templateId === "research-cv") {
    return buildSingleColumnTemplate(header, prioritizeSections(sections, ["Education", "Certifications", "Projects", "Experience", "Achievements"]));
  }

  return buildSingleColumnTemplate(header, sections);
}

function buildResumeSections(resume) {
  const skills = resume.skills.length
    ? [
        {
          title: "Skills",
          type: "paragraph",
          body: resume.skills.join(", "),
          sidebar: true,
        },
      ]
    : [];

  const experience = resume.experience.length
    ? [
        {
          title: "Experience",
          type: "experience",
          items: resume.experience,
        },
      ]
    : [];

  return [
    resume.summary
      ? {
          title: "Summary",
          type: "paragraph",
          body: resume.summary,
        }
      : null,
    ...skills,
    ...experience,
    resume.projects.length
      ? {
          title: "Projects",
          type: "list",
          items: resume.projects,
        }
      : null,
    resume.education.length
      ? {
          title: "Education",
          type: "list",
          items: resume.education,
          sidebar: true,
        }
      : null,
    resume.certifications.length
      ? {
          title: "Certifications",
          type: "list",
          items: resume.certifications,
          sidebar: true,
        }
      : null,
    resume.achievements.length
      ? {
          title: "Achievements",
          type: "list",
          items: resume.achievements,
        }
      : null,
  ].filter(Boolean);
}

function buildSingleColumnTemplate(header, sections) {
  return `
    <article class="resume-doc layout-single">
      ${header}
      <main class="resume-body">
        ${sections.map(renderResumeSection).join("")}
      </main>
    </article>
  `;
}

function buildSidebarTemplate(header, sections) {
  const sidebarTitles = new Set(["Skills", "Education", "Certifications"]);
  const sidebarSections = sections.filter((section) => section.sidebar || sidebarTitles.has(section.title));
  const mainSections = sections.filter((section) => !sidebarSections.includes(section));
  return `
    <article class="resume-doc layout-sidebar">
      <aside class="resume-sidebar">
        ${header}
        ${sidebarSections.map(renderResumeSection).join("")}
      </aside>
      <main class="resume-body">
        ${mainSections.map(renderResumeSection).join("")}
      </main>
    </article>
  `;
}

function prioritizeSections(sections, priorityTitles) {
  const priority = new Map(priorityTitles.map((title, index) => [title, index]));
  return [...sections].sort((a, b) => {
    const aRank = priority.has(a.title) ? priority.get(a.title) : 99;
    const bRank = priority.has(b.title) ? priority.get(b.title) : 99;
    return aRank - bRank;
  });
}

function renderResumeSection(section) {
  if (section.type === "paragraph") {
    return `
      <section class="resume-section resume-section-${slugify(section.title)}">
        <h3>${escapeHtml(section.title)}</h3>
        <p>${escapeHtml(section.body)}</p>
      </section>
    `;
  }

  if (section.type === "experience") {
    return `
      <section class="resume-section resume-section-experience">
        <h3>${escapeHtml(section.title)}</h3>
        ${section.items
          .map((item) => {
            const title = [item.role, item.company].filter(Boolean).join(", ");
            return `
              <div class="resume-experience-item">
                ${title ? `<p class="resume-entry-title"><strong>${escapeHtml(title)}</strong></p>` : ""}
                ${listHtml(item.bullets)}
              </div>
            `;
          })
          .join("")}
      </section>
    `;
  }

  return `
    <section class="resume-section resume-section-${slugify(section.title)}">
      <h3>${escapeHtml(section.title)}</h3>
      ${listHtml(section.items)}
    </section>
  `;
}

function listHtml(items) {
  if (!items || !items.length) return "";
  return `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
}

function slugify(value) {
  return String(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function saveVersion() {
  syncJsonFromFields();
  analyzeAll();
  const versions = getVersions();
  const name =
    window.prompt("Version name", `${state.resume.targetRole || "Resume"} - ${new Date().toLocaleDateString()}`) ||
    `${state.resume.targetRole || "Resume"} - ${new Date().toLocaleDateString()}`;
  const version = {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    name,
    createdAt: new Date().toISOString(),
    score: state.report?.totalScore || 0,
    resume: clone(state.resume),
    jobDescription: state.jobDescription,
  };
  versions.unshift(version);
  localStorage.setItem(storageKeys.versions, JSON.stringify(versions.slice(0, 20)));
  renderVersions();
  markSaved("Version saved");
}

function getVersions() {
  try {
    const versions = JSON.parse(localStorage.getItem(storageKeys.versions));
    return Array.isArray(versions) ? versions : [];
  } catch (error) {
    return [];
  }
}

function renderVersions() {
  const versions = getVersions();
  if (!versions.length) {
    elements.versionsList.innerHTML = `<article class="suggestion-card"><strong>No saved versions</strong><p>Saved resumes will appear here.</p></article>`;
    return;
  }

  elements.versionsList.innerHTML = versions
    .map(
      (version) => `
        <article class="version-card">
          <div>
            <h3>${escapeHtml(version.name)}</h3>
            <p>${new Date(version.createdAt).toLocaleString()} | Score ${version.score}/100</p>
          </div>
          <div class="version-actions">
            <button class="secondary-button" data-load-version="${version.id}" type="button">Load</button>
            <button class="ghost-button" data-delete-version="${version.id}" type="button">Delete</button>
          </div>
        </article>
      `,
    )
    .join("");

  elements.versionsList.querySelectorAll("[data-load-version]").forEach((button) => {
    button.addEventListener("click", () => {
      const version = getVersions().find((item) => item.id === button.dataset.loadVersion);
      if (!version) return;
      state.resume = normalizeResume(version.resume);
      state.jobDescription = version.jobDescription || "";
      populateFields(state.resume);
      elements.jobDescriptionInput.value = state.jobDescription;
      syncJsonFromFields();
      analyzeAll();
      setActiveTab("workspace");
      markSaved("Version loaded");
    });
  });

  elements.versionsList.querySelectorAll("[data-delete-version]").forEach((button) => {
    button.addEventListener("click", () => {
      const next = getVersions().filter((item) => item.id !== button.dataset.deleteVersion);
      localStorage.setItem(storageKeys.versions, JSON.stringify(next));
      renderVersions();
    });
  });
}

function exportReport() {
  syncJsonFromFields();
  analyzeAll();
  const payload = {
    exportedAt: new Date().toISOString(),
    resume: state.resume,
    jobDescription: state.jobDescription,
    report: state.report,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `ats-report-${Date.now()}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(link.href);
}

function copyReport() {
  const text = createReportText();
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).then(() => markSaved("Report copied"));
  } else {
    const area = document.createElement("textarea");
    area.value = text;
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    area.remove();
    markSaved("Report copied");
  }
}

function createReportText() {
  const report = state.report || buildReport(state.resume, parseJobDescription(state.jobDescription));
  return [
    `ATS Compatibility Score: ${report.totalScore}/100`,
    `${report.parserScore.label}: ${report.parserScore.value}/${report.parserScore.max}`,
    `${report.formattingScore.label}: ${report.formattingScore.value}/${report.formattingScore.max}`,
    `${report.keywordScore.label}: ${report.keywordScore.value}/${report.keywordScore.max}`,
    `${report.contentScore.label}: ${report.contentScore.value}/${report.contentScore.max}`,
    `${report.readabilityScore.label}: ${report.readabilityScore.value}/${report.readabilityScore.max}`,
    "",
    `Matched keywords: ${report.matchedSkills.join(", ") || "None"}`,
    `Missing keywords: ${report.missingSkills.join(", ") || "None"}`,
    "",
    "Suggestions:",
    ...report.suggestions.map((suggestion) => `- ${suggestion.title}: ${suggestion.body}`),
  ].join("\n");
}

function markUnsaved() {
  elements.saveStatus.textContent = "Unsaved";
}

function markSaved(text) {
  elements.saveStatus.textContent = text;
}

function startsWithActionVerb(bullet) {
  const firstWord = bullet.trim().split(/\s+/)[0]?.toLowerCase().replace(/[^a-z]/g, "");
  return actionVerbs.includes(firstWord);
}

function hasMetric(text) {
  return /(\d|%|\$|\busers\b|\bcustomers\b|\brevenue\b|\blatency\b|\bcost\b|\bsaved\b|\bminutes\b|\bhours\b|\bdays\b|\bweeks\b|\bdefects\b|\bperformance\b)/i.test(
    text,
  );
}

function wordCount(text) {
  return String(text || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

function average(numbers) {
  const valid = numbers.filter((value) => Number.isFinite(value));
  if (!valid.length) return 0;
  return valid.reduce((sum, value) => sum + value, 0) / valid.length;
}

function repeatedWords(text) {
  const ignored = new Set(["and", "the", "for", "with", "that", "from", "this", "using", "into", "across", "resume"]);
  const counts = new Map();
  normalizeForMatch(text)
    .split(" ")
    .filter((word) => word.length > 4 && !ignored.has(word))
    .forEach((word) => counts.set(word, (counts.get(word) || 0) + 1));
  return Array.from(counts.entries())
    .filter((entry) => entry[1] > 2)
    .sort((a, b) => b[1] - a[1])
    .map((entry) => entry[0]);
}

function unique(items) {
  return Array.from(new Set(items.filter(Boolean)));
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
