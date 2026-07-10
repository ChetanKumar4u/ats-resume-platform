ATS Resume Toolkit

A self-contained toolkit for building, scoring, and exporting ATS-friendly resumes. It runs entirely in the browser with no build step, no server framework, and no external dependencies.
The repository contains two complementary parts:
ATS Resume Optimizer — an interactive web app that scores a resume against a job description and renders it through a gallery of ATS-safe templates.
B.Com & Business ATS Template Collection — 10 ready-to-edit, single-column resume templates for early-career business, finance, analytics, and ERP/SAP roles.

Features
ATS Resume Optimizer (outputs/ats-resume-platform)
Edit resume data through a form or directly as JSON.
Paste a job description to extract keywords automatically.
Weighted ATS Compatibility Score (0–100):
Parser compatibility — 25
Formatting quality — 20
Keyword & semantic match — 25
Content quality — 20
Recruiter readability — 10
Matched vs. missing keyword report.
Suggestions for action verbs, measurable impact, weak phrasing, and readability.
Local resume versioning (saved in the browser).

Template gallery with three families:
Core — Minimal, Classic, Modern, Executive.
Overleaf-style — AltaCV, CurVe, Simple Hipster, ModernCV, SixtySecondsCV, Jake, Entry Level, Academic CV, Developer CV, Research CV.
B.Com & Business (ATS) — 10 role-specific starters that load editable, ATS-friendly content on selection.
Print-to-PDF export that preserves selectable, parsable text.
Exportable JSON report.
B.Com & Business ATS Templates (outputs/bcom-business-ats-templates)
Ten single-column, ATS-friendly templates:
B.Com Computers Fresher — Entry Level Business / Accounts Associat
Accountant — Junior Accountant / Accounts Executive
Banking — Banking Operations Associate / Relationship Trainee
Finance — Finance Associate / Financial Analyst Trainee
Business Analyst — Business Analyst Trainee / Junior Business Analyst
MIS Executive — MIS Executive / Reporting Executive
Data Analyst — Data Analyst Trainee / Junior Data Analyst
Customer Support — Customer Support Executive / Customer Success Associate
Operations Executive — Operations Executive / Business Operations Associate
ERP / SAP Consultant — ERP Support Executive / SAP Functional Consultant Trainee
Each template is available as an editable HTML page and as a ready-to-print PDF (individual and combined).

Project Structure

.
├── outputs/
│   ├── ats-resume-platform/          # Interactive ATS optimizer web app
│   │   ├── index.html
│   │   ├── app.js
│   │   ├── styles.css
│   │   └── README.md
│   └── bcom-business-ats-templates/  # 10 role-specific ATS resume templates
│       ├── index.html                # Browsable template collection
│       ├── styles.css
│       ├── pages/                    # Individual editable HTML templates
│       ├── pdfs/                     # Individual + combined PDF exports
│       └── README.md
└── work/
    └── generate_bcom_business_templates.py  # Generator for the template collection





Getting Started

No installation is required — everything is static HTML, CSS, and JavaScript.

Run the ATS Resume Optimizer

From the repository root, start a simple static server and open the app:

cd outputs/ats-resume-platform
python -m http.server 8790

Then open http://127.0.0.1:8790/ in your browser.
You can also open index.html directly in a browser, but running a local server is recommended for consistent behavior.

Use the B.Com & Business templates
Open outputs/bcom-business-ats-templates/index.html in a browser to browse the collection, edit any template in place, and print/save it as a PDF. Pre-rendered PDFs are available in the pdfs/ folder.

ATS Best Practices Followed
Single-column layout.
No tables, icons, images, graphics, headers, footers, or text boxes in resume output.
Standard, ATS-recognized section titles.
Plain, selectable text in exported PDFs.
Consistent typography, spacing, and A4 print margins.
Editable placeholders in HTML templates.

Tech Stack
HTML, CSS, and vanilla JavaScript (no frameworks).
Python (standard library) for the template generator.
Browser localStorage for drafts and resume versions.

Roadmap
Replace deterministic suggestions with a guarded AI optimizer service.
Add backend APIs for resumes, versions, job descriptions, reports, and exports.
Persist data in PostgreSQL and store generated files in S3 or R2.
Add PDF/DOCX parsing (PyMuPDF, pdfplumber, python-docx).
Add semantic embeddings (sentence-transformers).
Generate PDFs with Playwright/Puppeteer or LaTeX templates.
Add authentication, analytics, and a recruiter-mode parsed preview.





License

No license has been specified yet. Add one (for example, MIT) if you intend to share or open-source this project.
