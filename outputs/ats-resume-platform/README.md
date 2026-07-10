# ATS Resume Optimizer Prototype

This is a self-contained MVP for an ATS resume optimization platform. It runs in the browser without installing dependencies.

## Open

- Local preview: http://127.0.0.1:8790/
- Static entry file: `index.html`

## Implemented

- Resume data stored and edited as JSON.
- Job description keyword extraction.
- Weighted ATS Compatibility Score:
  - Parser compatibility: 25
  - Formatting quality: 20
  - Keyword and semantic match: 25
  - Content quality: 20
  - Recruiter readability: 10
- Matched and missing keyword report.
- Action verb, metric, weak phrase, and readability suggestions.
- Local resume versioning.
- Template preview and browser print-to-PDF flow.
- Expanded Overleaf-inspired template gallery, including AltaCV, CurVe, Simple Hipster, ModernCV, SixtySecondsCV, Jake-style, entry-level, developer, academic, and research CV variants.
- B.Com & Business (ATS) template family with 10 role-specific starters: B.Com Computers Fresher, Accountant, Banking, Finance, Business Analyst, MIS Executive, Data Analyst, Customer Support, Operations Executive, and ERP/SAP Consultant. Selecting one loads editable, single-column ATS-friendly starter content.
- Exportable JSON report.

## Production Next Steps

- Replace deterministic suggestions with a guarded AI optimizer service.
- Add backend APIs for resumes, versions, job descriptions, reports, and exports.
- Persist data in PostgreSQL and generated files in S3 or R2.
- Add PDF/DOCX parsing with PyMuPDF, pdfplumber, and python-docx.
- Add semantic embeddings with sentence-transformers.
- Generate PDFs with Playwright/Puppeteer or LaTeX templates.
- Add authentication, analytics, and recruiter-mode parsed previews.
