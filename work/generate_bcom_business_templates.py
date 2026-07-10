from __future__ import annotations

import html
import json
import re
from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import inch
from reportlab.platypus import PageBreak, Paragraph, SimpleDocTemplate, Spacer
from reportlab.pdfbase.pdfmetrics import stringWidth


ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "outputs" / "bcom-business-ats-templates"
PAGES = OUT / "pages"
PDFS = OUT / "pdfs"


TEMPLATES = [
    {
        "id": "fresher",
        "name": "B.Com Computers Fresher",
        "target": "Entry Level Business / Accounts Associate",
        "summary": [
            "B.Com (Computers) graduate with foundational knowledge of accounting, business operations, MS Excel, Tally/ERP basics, and data entry.",
            "Seeking an entry-level role to support finance, accounts, MIS, operations, or business administration teams with accurate reporting and strong documentation.",
        ],
        "skills": [
            "Accounting Basics",
            "Business Communication",
            "MS Excel",
            "Tally ERP",
            "Data Entry",
            "Bank Reconciliation",
            "GST Basics",
            "MS Word",
            "PowerPoint",
            "Email Documentation",
            "Problem Solving",
            "Team Coordination",
        ],
        "sections": {
            "Education": [
                "[Degree], [College/University], [City] - [Year]",
                "Relevant coursework: Financial Accounting, Business Statistics, Computer Applications, Database Management, Taxation, Business Law.",
            ],
            "Internship Experience": [
                "[Internship Title], [Company Name] - [Month Year to Month Year]",
                "Assisted with [accounts/data entry/reporting] tasks and maintained accurate records using [Excel/Tally/ERP tool].",
                "Prepared daily or weekly reports for [team/manager] and verified data for completeness and consistency.",
                "Coordinated with internal teams to collect documents, update trackers, and resolve basic process queries.",
            ],
            "Projects": [
                "[Project Title]: Created a [business/accounts/analytics] report using Excel to analyze [sales/expenses/customer/orders] data.",
                "[Project Title]: Built a simple database or spreadsheet tracker for [inventory/fees/vendor/customer] records.",
            ],
            "Certifications": [
                "[Tally/Excel/Accounting/Business Analytics Certification] - [Provider], [Year]",
            ],
            "Achievements": [
                "Completed [number] academic projects related to business, accounting, or computer applications.",
                "Participated in [seminar/workshop/college event] focused on [finance/analytics/technology/business].",
            ],
        },
    },
    {
        "id": "accountant",
        "name": "Accountant",
        "target": "Junior Accountant / Accounts Executive",
        "summary": [
            "Accounting graduate with knowledge of bookkeeping, journal entries, ledgers, GST basics, TDS basics, bank reconciliation, and financial documentation.",
            "Prepared to support month-end closing, invoice processing, vendor records, and accurate accounting reports using Tally ERP and MS Excel.",
        ],
        "skills": [
            "Bookkeeping",
            "Journal Entries",
            "Ledger Posting",
            "Tally ERP",
            "GST Filing Support",
            "TDS Basics",
            "Bank Reconciliation",
            "Accounts Payable",
            "Accounts Receivable",
            "Invoice Processing",
            "MS Excel",
            "Financial Reports",
        ],
        "sections": {
            "Work Experience": [
                "[Job Title], [Company Name] - [Month Year to Present]",
                "Recorded daily accounting transactions in [Tally/ERP software] and maintained ledgers for [customers/vendors/accounts].",
                "Processed [number] invoices per [day/week/month] and verified supporting documents before payment or posting.",
                "Prepared bank reconciliation statements and identified discrepancies for timely correction.",
                "Supported GST, TDS, and month-end reporting by organizing vouchers, invoices, and accounting schedules.",
            ],
            "Education": [
                "[B.Com/B.Com Computers], [College/University] - [Year]",
            ],
            "Projects": [
                "Prepared a sample final accounts file including trial balance, profit and loss account, and balance sheet.",
                "Created an Excel reconciliation tracker to compare bank statements with ledger balances.",
            ],
            "Certifications": [
                "[Tally Prime / GST / Advanced Excel Certification] - [Provider], [Year]",
            ],
            "Achievements": [
                "Improved document accuracy by [percentage] through structured invoice and voucher verification.",
            ],
        },
    },
    {
        "id": "banking",
        "name": "Banking",
        "target": "Banking Operations Associate / Relationship Trainee",
        "summary": [
            "Business graduate with knowledge of banking operations, KYC documentation, customer service, account opening, compliance basics, and financial products.",
            "Able to support branch operations, documentation checks, customer queries, and transaction coordination with accuracy and confidentiality.",
        ],
        "skills": [
            "Banking Operations",
            "KYC Documentation",
            "Customer Service",
            "Account Opening",
            "Cash Handling Basics",
            "Loan Documentation",
            "Financial Products",
            "MS Excel",
            "CRM Updates",
            "Compliance Basics",
            "Communication",
            "Record Maintenance",
        ],
        "sections": {
            "Work Experience": [
                "[Job Title], [Bank/Company Name] - [Month Year to Present]",
                "Verified customer documents for KYC, account opening, or service requests as per process guidelines.",
                "Handled customer queries related to [accounts/cards/loans/net banking] and escalated unresolved cases to the appropriate team.",
                "Updated customer records in [CBS/CRM/Excel tracker] and maintained accurate documentation for audit readiness.",
                "Supported daily branch or back-office operations including form checking, file movement, and report preparation.",
            ],
            "Education": [
                "[B.Com/BBA/B.Com Computers], [College/University] - [Year]",
            ],
            "Projects": [
                "Studied customer adoption of digital banking services and summarized key findings using charts and Excel reports.",
            ],
            "Certifications": [
                "[Banking / KYC / Financial Markets / Excel Certification] - [Provider], [Year]",
            ],
            "Achievements": [
                "Resolved [number] customer service requests within defined turnaround time during [internship/job/project].",
            ],
        },
    },
    {
        "id": "finance",
        "name": "Finance",
        "target": "Finance Associate / Financial Analyst Trainee",
        "summary": [
            "Finance-focused business graduate with knowledge of financial statements, ratio analysis, budgeting, variance tracking, Excel reporting, and business performance metrics.",
            "Interested in supporting financial planning, reporting, analysis, and decision-making through accurate data preparation and clear business insights.",
        ],
        "skills": [
            "Financial Analysis",
            "Ratio Analysis",
            "Budget Tracking",
            "Variance Analysis",
            "MS Excel",
            "Financial Statements",
            "MIS Reporting",
            "Forecasting Basics",
            "PowerPoint",
            "Accounting Principles",
            "Data Interpretation",
            "Business Research",
        ],
        "sections": {
            "Work Experience": [
                "[Job Title], [Company Name] - [Month Year to Present]",
                "Prepared financial reports using Excel and summarized key trends in revenue, costs, margins, or budget utilization.",
                "Assisted with variance analysis by comparing actual performance against budget or forecast figures.",
                "Maintained trackers for [expenses/vendors/payments/revenue] and validated source data before reporting.",
                "Created presentation-ready summaries for managers using concise observations, trend notes, and clear business commentary.",
            ],
            "Education": [
                "[B.Com/BBA/B.Com Computers], [College/University] - [Year]",
            ],
            "Projects": [
                "Analyzed financial statements of [company/sector] using ratios such as current ratio, debt-equity ratio, net profit margin, and return on equity.",
                "Created a monthly expense dashboard in Excel using formulas, pivot summaries, and variance notes.",
            ],
            "Certifications": [
                "[Financial Modeling / Advanced Excel / NISM / Accounting Certification] - [Provider], [Year]",
            ],
            "Achievements": [
                "Reduced reporting errors by [percentage] through source-data validation and formula checks.",
            ],
        },
    },
    {
        "id": "business-analyst",
        "name": "Business Analyst",
        "target": "Business Analyst Trainee / Junior Business Analyst",
        "summary": [
            "Business graduate with computer applications background and hands-on exposure to requirement gathering, process mapping, Excel analysis, documentation, and stakeholder coordination.",
            "Able to translate business needs into clear requirements, reports, and workflow improvements for operations, finance, sales, or technology teams.",
        ],
        "skills": [
            "Requirement Gathering",
            "Business Analysis",
            "Process Mapping",
            "User Stories",
            "MS Excel",
            "SQL Basics",
            "Power BI Basics",
            "Documentation",
            "Stakeholder Coordination",
            "UAT Support",
            "Data Analysis",
            "Problem Solving",
        ],
        "sections": {
            "Work Experience": [
                "[Job Title], [Company Name] - [Month Year to Present]",
                "Documented business requirements for [process/product/report] by coordinating with [users/managers/operations team].",
                "Prepared process notes, requirement documents, and test scenarios for [workflow/system/module].",
                "Analyzed operational data in Excel to identify trends, delays, errors, or improvement opportunities.",
                "Supported UAT by tracking issues, validating fixes, and updating status reports for stakeholders.",
            ],
            "Education": [
                "[B.Com Computers/BBA/B.Com], [College/University] - [Year]",
            ],
            "Projects": [
                "Created a business requirement document for [sample system/process] including scope, users, assumptions, and acceptance criteria.",
                "Mapped the as-is and to-be process for [sales/order/accounts/customer service] workflow.",
            ],
            "Certifications": [
                "[Business Analysis / SQL / Excel / Power BI Certification] - [Provider], [Year]",
            ],
            "Achievements": [
                "Improved process visibility by creating [tracker/report/document] used by [team/class/project group].",
            ],
        },
    },
    {
        "id": "mis-executive",
        "name": "MIS Executive",
        "target": "MIS Executive / Reporting Executive",
        "summary": [
            "B.Com (Computers) graduate with strong interest in MIS reporting, Excel automation, data validation, dashboard preparation, and business performance tracking.",
            "Able to prepare daily, weekly, and monthly reports for sales, finance, operations, or customer support teams with accuracy and timely delivery.",
        ],
        "skills": [
            "MIS Reporting",
            "Advanced Excel",
            "Pivot Tables",
            "VLOOKUP",
            "XLOOKUP",
            "Data Validation",
            "Dashboard Preparation",
            "Power BI Basics",
            "SQL Basics",
            "Report Automation",
            "Data Cleaning",
            "Email Reporting",
        ],
        "sections": {
            "Work Experience": [
                "[MIS Executive/Intern], [Company Name] - [Month Year to Present]",
                "Prepared daily and monthly MIS reports for [sales/finance/operations] using Excel formulas, pivots, and structured trackers.",
                "Validated source data from [CRM/ERP/spreadsheets] and corrected duplicate, missing, or inconsistent entries.",
                "Created dashboards to track [revenue/orders/collections/productivity/SLA] and shared summary observations with managers.",
                "Maintained report calendars and delivered recurring reports within defined timelines.",
            ],
            "Education": [
                "[B.Com Computers/B.Com], [College/University] - [Year]",
            ],
            "Projects": [
                "Built an Excel dashboard for [sales/expenses/attendance/inventory] using pivot tables, formulas, slicers, and summary insights.",
            ],
            "Certifications": [
                "[Advanced Excel / Power BI / SQL Certification] - [Provider], [Year]",
            ],
            "Achievements": [
                "Reduced manual report preparation time by [percentage/time] using formulas, templates, or automated trackers.",
            ],
        },
    },
    {
        "id": "data-analyst",
        "name": "Data Analyst",
        "target": "Data Analyst Trainee / Junior Data Analyst",
        "summary": [
            "B.Com (Computers) graduate with skills in Excel, SQL basics, data cleaning, business reporting, visualization, and analytical problem solving.",
            "Focused on converting business data into clear reports and insights for finance, sales, customer, or operations decision-making.",
        ],
        "skills": [
            "Data Analysis",
            "MS Excel",
            "SQL",
            "Power BI",
            "Data Cleaning",
            "Data Visualization",
            "Pivot Tables",
            "Business Metrics",
            "Dashboarding",
            "Basic Statistics",
            "Reporting",
            "Problem Solving",
        ],
        "sections": {
            "Work Experience": [
                "[Data Analyst Intern/Trainee], [Company Name] - [Month Year to Present]",
                "Cleaned and organized datasets with [number] records using Excel and SQL to support business reporting.",
                "Prepared dashboards or reports for [sales/finance/customer/operations] metrics and summarized key trends.",
                "Used SQL queries to extract, filter, join, and validate data from [database/source].",
                "Presented insights on [growth/cost/customer behavior/productivity] with clear observations and recommended next steps.",
            ],
            "Education": [
                "[B.Com Computers/B.Com/BBA], [College/University] - [Year]",
            ],
            "Projects": [
                "Analyzed [sales/customer/finance] dataset using Excel or Power BI and identified top drivers, trends, and exceptions.",
                "Wrote SQL queries to answer business questions related to [orders/customers/revenue/products].",
            ],
            "Certifications": [
                "[SQL / Power BI / Excel / Data Analytics Certification] - [Provider], [Year]",
            ],
            "Achievements": [
                "Improved data quality by removing duplicates, standardizing fields, and validating totals across sources.",
            ],
        },
    },
    {
        "id": "customer-support",
        "name": "Customer Support",
        "target": "Customer Support Executive / Customer Success Associate",
        "summary": [
            "Business graduate with strong communication, problem-solving, CRM documentation, email handling, and customer query resolution skills.",
            "Able to support customers through calls, email, chat, or ticketing tools while maintaining accurate records and service quality.",
        ],
        "skills": [
            "Customer Service",
            "CRM Updates",
            "Email Support",
            "Call Handling",
            "Ticket Management",
            "Problem Resolution",
            "Communication",
            "MS Excel",
            "Documentation",
            "SLA Tracking",
            "Escalation Handling",
            "Product Knowledge",
        ],
        "sections": {
            "Work Experience": [
                "[Customer Support Executive], [Company Name] - [Month Year to Present]",
                "Handled customer queries through [phone/email/chat] and recorded case details in [CRM/ticketing tool].",
                "Resolved [number] requests per [day/week/month] related to [billing/orders/products/service issues].",
                "Escalated complex cases to internal teams and followed up until closure within SLA timelines.",
                "Prepared customer issue summaries and updated knowledge base notes for repeated queries.",
            ],
            "Education": [
                "[B.Com/BBA/B.Com Computers], [College/University] - [Year]",
            ],
            "Projects": [
                "Created a customer feedback analysis report using Excel to identify common issues and service improvement areas.",
            ],
            "Certifications": [
                "[Customer Service / CRM / Communication / Excel Certification] - [Provider], [Year]",
            ],
            "Achievements": [
                "Maintained [CSAT score/quality score/response time] while resolving customer requests within defined timelines.",
            ],
        },
    },
    {
        "id": "operations-executive",
        "name": "Operations Executive",
        "target": "Operations Executive / Business Operations Associate",
        "summary": [
            "Business graduate with understanding of process coordination, documentation, vendor/customer follow-up, reporting, and operational workflow tracking.",
            "Able to support daily operations by maintaining trackers, coordinating with teams, improving process visibility, and ensuring timely task completion.",
        ],
        "skills": [
            "Operations Management",
            "Process Coordination",
            "Vendor Coordination",
            "MS Excel",
            "Documentation",
            "Inventory Tracking",
            "SLA Monitoring",
            "Reporting",
            "ERP Basics",
            "Email Communication",
            "Problem Solving",
            "Team Coordination",
        ],
        "sections": {
            "Work Experience": [
                "[Operations Executive], [Company Name] - [Month Year to Present]",
                "Tracked daily operational tasks for [orders/inventory/vendors/service requests] and updated status reports for managers.",
                "Coordinated with [sales/finance/warehouse/customer support/vendors] to resolve process delays and documentation gaps.",
                "Maintained Excel or ERP trackers for [stock/orders/payments/dispatches] and verified data accuracy.",
                "Prepared weekly reports on [turnaround time/productivity/pending cases/process exceptions].",
            ],
            "Education": [
                "[B.Com/BBA/B.Com Computers], [College/University] - [Year]",
            ],
            "Projects": [
                "Mapped an operations workflow and recommended improvements to reduce delays, rework, or manual tracking.",
            ],
            "Certifications": [
                "[Operations / Supply Chain / Excel / ERP Certification] - [Provider], [Year]",
            ],
            "Achievements": [
                "Reduced pending tasks by [percentage/number] through structured follow-up and tracker maintenance.",
            ],
        },
    },
    {
        "id": "erp-sap-consultant",
        "name": "ERP / SAP Consultant",
        "target": "ERP Support Executive / SAP Functional Consultant Trainee",
        "summary": [
            "B.Com (Computers) graduate with interest in ERP and SAP functional processes across finance, sales, procurement, inventory, and business reporting.",
            "Able to support master data maintenance, user documentation, issue tracking, testing, and process coordination for ERP or SAP modules.",
        ],
        "skills": [
            "ERP Basics",
            "SAP FICO Basics",
            "SAP MM Basics",
            "Master Data",
            "Business Process Mapping",
            "User Support",
            "UAT Support",
            "MS Excel",
            "Issue Tracking",
            "Finance Processes",
            "Procurement Processes",
            "Documentation",
        ],
        "sections": {
            "Work Experience": [
                "[ERP/SAP Trainee], [Company Name] - [Month Year to Present]",
                "Supported users with ERP or SAP process queries related to [finance/procurement/inventory/sales] transactions.",
                "Maintained master data records for [vendors/customers/materials/GL accounts] and validated required fields before updates.",
                "Documented issues, test cases, and process steps for [module/process] and tracked status until closure.",
                "Assisted with UAT by validating transaction flows, reporting defects, and confirming fixes with business users.",
            ],
            "Education": [
                "[B.Com Computers/B.Com], [College/University] - [Year]",
            ],
            "Projects": [
                "Created a process document for [purchase-to-pay/order-to-cash/record-to-report] workflow with key inputs, outputs, and controls.",
                "Prepared an ERP master data template and validation checklist for [vendor/customer/material] records.",
            ],
            "Certifications": [
                "[SAP FICO / SAP MM / ERP / Excel Certification] - [Provider], [Year]",
            ],
            "Achievements": [
                "Improved user documentation by creating clear step-by-step process notes for [module/process].",
            ],
        },
    },
]


def slug(text: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")


def esc(text: str) -> str:
    return html.escape(text, quote=True)


def editable(text: str, cls: str = "placeholder") -> str:
    return f'<span class="{cls}" contenteditable="true">{esc(text)}</span>'


def template_html(template: dict, standalone: bool) -> str:
    contact = [
        "[Phone Number]",
        "[Email Address]",
        "[City, State]",
        "[LinkedIn URL]",
    ]
    skill_items = "\n".join(f"<li>{editable(skill)}</li>" for skill in template["skills"])
    summary_items = "\n".join(f"<p>{editable(line)}</p>" for line in template["summary"])
    section_blocks = []
    for title, lines in template["sections"].items():
        body = "\n".join(f"<li>{editable(line)}</li>" for line in lines)
        section_blocks.append(
            f"""
            <section class="resume-section">
              <h2>{esc(title)}</h2>
              <ul>
                {body}
              </ul>
            </section>
            """
        )
    body = f"""
      <article class="resume-template" data-template-id="{esc(template['id'])}">
        <div class="resume-heading">
          <h1>{editable("[Full Name]", "name-placeholder")}</h1>
          <p>{editable(template["target"], "target-placeholder")}</p>
          <p>{' | '.join(editable(item) for item in contact)}</p>
        </div>

        <section class="resume-section">
          <h2>Professional Summary</h2>
          {summary_items}
        </section>

        <section class="resume-section">
          <h2>Skills</h2>
          <ul class="skills-list">
            {skill_items}
          </ul>
        </section>

        {''.join(section_blocks)}
      </article>
    """
    if not standalone:
        return body
    title = f"{template['name']} ATS Resume Template"
    return f"""<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>{esc(title)}</title>
    <link rel="stylesheet" href="../styles.css" />
  </head>
  <body>
    <main class="page-shell single-template-page">
      <div class="screen-toolbar">
        <a href="../index.html">Back to collection</a>
        <button type="button" onclick="window.print()">Print / Save PDF</button>
      </div>
      {body}
    </main>
  </body>
</html>
"""


def index_html() -> str:
    cards = "\n".join(
        f"""
        <button class="template-card" type="button" data-template-id="{esc(template['id'])}">
          <strong>{esc(template['name'])}</strong>
          <span>{esc(template['target'])}</span>
        </button>
        """
        for template in TEMPLATES
    )
    panes = "\n".join(
        f"""
        <section class="template-pane {'is-active' if i == 0 else ''}" id="pane-{esc(template['id'])}">
          <div class="screen-toolbar">
            <a href="pages/{esc(template['id'])}.html">Open individual page</a>
            <button type="button" onclick="window.print()">Print selected template</button>
          </div>
          {template_html(template, standalone=False)}
        </section>
        """
        for i, template in enumerate(TEMPLATES)
    )
    template_json = json.dumps([{"id": t["id"], "name": t["name"]} for t in TEMPLATES])
    return f"""<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>B.Com and Business ATS Resume Templates</title>
    <link rel="stylesheet" href="styles.css" />
  </head>
  <body>
    <div class="collection-shell">
      <aside class="template-sidebar screen-only">
        <div class="brand">
          <p>ATS Template Pack</p>
          <h1>B.Com & Business Graduates</h1>
        </div>
        <div class="template-card-list">
          {cards}
        </div>
        <div class="download-box">
          <a href="pdfs/all-10-bcom-business-ats-resume-templates.pdf">Download PDF Collection</a>
        </div>
      </aside>
      <main class="template-stage">
        <div class="screen-note screen-only">
          <strong>Editable placeholders:</strong> click any bracketed text or resume line and replace it. All templates use single-column ATS-friendly sections with no tables, icons, images, headers, footers, or text boxes.
        </div>
        {panes}
      </main>
    </div>
    <script>
      const templates = {template_json};
      const cards = Array.from(document.querySelectorAll(".template-card"));
      const panes = Array.from(document.querySelectorAll(".template-pane"));
      function activateTemplate(id) {{
        cards.forEach((card) => card.classList.toggle("is-active", card.dataset.templateId === id));
        panes.forEach((pane) => pane.classList.toggle("is-active", pane.id === "pane-" + id));
      }}
      cards.forEach((card, index) => {{
        if (index === 0) card.classList.add("is-active");
        card.addEventListener("click", () => activateTemplate(card.dataset.templateId));
      }});
    </script>
  </body>
</html>
"""


CSS = """
:root {
  --page: #f4f5f7;
  --ink: #17202a;
  --muted: #5d6673;
  --line: #d6dbe1;
  --accent: #0f766e;
  --paper: #ffffff;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: var(--page);
  color: var(--ink);
  font-family: Arial, Helvetica, sans-serif;
  font-size: 14px;
  line-height: 1.45;
}

button,
a {
  font: inherit;
}

button {
  cursor: pointer;
}

.collection-shell {
  display: grid;
  grid-template-columns: 310px minmax(0, 1fr);
  min-height: 100vh;
}

.template-sidebar {
  position: sticky;
  top: 0;
  height: 100vh;
  overflow: auto;
  border-right: 1px solid var(--line);
  background: #ffffff;
  padding: 20px;
}

.brand p {
  margin: 0 0 4px;
  color: var(--accent);
  font-size: 12px;
  font-weight: 800;
  text-transform: uppercase;
}

.brand h1 {
  margin: 0 0 18px;
  font-size: 22px;
  line-height: 1.16;
}

.template-card-list {
  display: grid;
  gap: 9px;
}

.template-card {
  width: 100%;
  min-height: 72px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: #fbfcfd;
  color: var(--ink);
  padding: 11px;
  text-align: left;
}

.template-card strong,
.template-card span {
  display: block;
}

.template-card span {
  margin-top: 4px;
  color: var(--muted);
  font-size: 12px;
}

.template-card.is-active {
  border-color: var(--accent);
  background: #eaf7f5;
}

.download-box {
  margin-top: 16px;
  padding: 12px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: #f8fafc;
}

.download-box a,
.screen-toolbar a {
  color: var(--accent);
  font-weight: 700;
  text-decoration: none;
}

.template-stage {
  padding: 24px;
}

.screen-note,
.screen-toolbar {
  width: min(100%, 850px);
  margin: 0 auto 14px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: #ffffff;
  padding: 12px 14px;
}

.screen-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.screen-toolbar button {
  min-height: 36px;
  border: 1px solid var(--accent);
  border-radius: 8px;
  background: var(--accent);
  color: #ffffff;
  padding: 8px 12px;
  font-weight: 700;
}

.template-pane {
  display: none;
}

.template-pane.is-active {
  display: block;
}

.page-shell {
  padding: 24px;
}

.resume-template {
  width: min(100%, 850px);
  min-height: 1100px;
  margin: 0 auto;
  background: var(--paper);
  border: 1px solid var(--line);
  border-radius: 8px;
  padding: 54px 58px;
  box-shadow: 0 18px 45px rgba(31, 41, 55, 0.08);
}

.resume-heading {
  margin-bottom: 18px;
  padding-bottom: 12px;
  border-bottom: 2px solid var(--ink);
  text-align: center;
}

.resume-heading h1 {
  margin: 0;
  font-size: 26px;
  line-height: 1.12;
  letter-spacing: 0;
  text-transform: uppercase;
}

.resume-heading p {
  margin: 6px 0 0;
  color: var(--muted);
}

.resume-section {
  margin-top: 16px;
}

.resume-section h2 {
  margin: 0 0 7px;
  border-bottom: 1px solid var(--line);
  padding-bottom: 4px;
  color: var(--ink);
  font-size: 14px;
  line-height: 1.2;
  text-transform: uppercase;
}

.resume-section p {
  margin: 0 0 7px;
}

.resume-section ul {
  margin: 0 0 0 18px;
  padding: 0;
}

.resume-section li {
  margin-bottom: 5px;
  padding-left: 2px;
}

.placeholder,
.name-placeholder,
.target-placeholder {
  outline: 0;
}

.placeholder:focus,
.name-placeholder:focus,
.target-placeholder:focus {
  background: #fff7d6;
  box-shadow: 0 0 0 2px #facc15;
}

@media (max-width: 900px) {
  .collection-shell {
    grid-template-columns: 1fr;
  }

  .template-sidebar {
    position: static;
    height: auto;
  }

  .resume-template {
    padding: 34px 24px;
  }

}

@media print {
  @page {
    size: A4;
    margin: 0.55in;
  }

  body {
    background: #ffffff;
    color: #000000;
    font-size: 10.8pt;
    line-height: 1.35;
  }

  .screen-only,
  .screen-toolbar,
  .template-sidebar,
  .screen-note,
  .template-pane:not(.is-active) {
    display: none !important;
  }

  .collection-shell,
  .template-stage,
  .page-shell,
  .template-pane.is-active {
    display: block;
    padding: 0;
  }

  .resume-template {
    width: auto;
    min-height: auto;
    margin: 0;
    border: 0;
    border-radius: 0;
    box-shadow: none;
    padding: 0;
  }

  .resume-heading {
    break-inside: avoid;
  }

  .resume-section {
    break-inside: avoid;
  }

}
"""


def ensure_dirs() -> None:
    PAGES.mkdir(parents=True, exist_ok=True)
    PDFS.mkdir(parents=True, exist_ok=True)


def write_html_files() -> None:
    (OUT / "index.html").write_text(index_html(), encoding="utf-8")
    (OUT / "styles.css").write_text(CSS.strip() + "\n", encoding="utf-8")
    for template in TEMPLATES:
        (PAGES / f"{template['id']}.html").write_text(template_html(template, standalone=True), encoding="utf-8")
    (OUT / "README.md").write_text(readme_text(), encoding="utf-8")


def readme_text() -> str:
    lines = [
        "# B.Com and Business ATS Resume Template Collection",
        "",
        "This collection contains 10 single-column ATS-friendly resume templates for B.Com (Computers), B.Com, BBA, finance, operations, analytics, and ERP/SAP early-career profiles.",
        "",
        "## Templates",
        "",
    ]
    for index, template in enumerate(TEMPLATES, start=1):
        lines.append(f"{index}. {template['name']} - {template['target']}")
    lines.extend(
        [
            "",
            "## ATS Rules Followed",
            "",
            "- Single-column layout.",
            "- No tables, icons, images, graphics, headers, footers, or text boxes.",
            "- Standard ATS-recognized section titles.",
            "- Plain selectable text in exported PDFs.",
            "- Consistent typography, spacing, and A4 print margins.",
            "- Editable placeholders in HTML templates.",
            "",
            "## Files",
            "",
            "- `index.html` - browsable editable template collection.",
            "- `pages/` - individual editable HTML template pages.",
            "- `pdfs/` - individual PDF templates and one combined PDF collection.",
        ]
    )
    return "\n".join(lines) + "\n"


styles = getSampleStyleSheet()


def pdf_styles() -> dict[str, ParagraphStyle]:
    return {
        "name": ParagraphStyle(
            "Name",
            parent=styles["Normal"],
            fontName="Helvetica-Bold",
            fontSize=16,
            leading=19,
            alignment=TA_CENTER,
            spaceAfter=4,
            textColor=colors.HexColor("#111827"),
        ),
        "target": ParagraphStyle(
            "Target",
            parent=styles["Normal"],
            fontName="Helvetica",
            fontSize=10.5,
            leading=13,
            alignment=TA_CENTER,
            spaceAfter=3,
            textColor=colors.HexColor("#374151"),
        ),
        "contact": ParagraphStyle(
            "Contact",
            parent=styles["Normal"],
            fontName="Helvetica",
            fontSize=9.5,
            leading=12,
            alignment=TA_CENTER,
            spaceAfter=10,
            textColor=colors.HexColor("#4b5563"),
        ),
        "section": ParagraphStyle(
            "Section",
            parent=styles["Normal"],
            fontName="Helvetica-Bold",
            fontSize=10.5,
            leading=13,
            spaceBefore=8,
            spaceAfter=4,
            textColor=colors.HexColor("#111827"),
        ),
        "body": ParagraphStyle(
            "Body",
            parent=styles["Normal"],
            fontName="Helvetica",
            fontSize=9.5,
            leading=12.3,
            spaceAfter=4,
            alignment=TA_LEFT,
        ),
        "bullet": ParagraphStyle(
            "Bullet",
            parent=styles["Normal"],
            fontName="Helvetica",
            fontSize=9.35,
            leading=12,
            leftIndent=12,
            firstLineIndent=-7,
            spaceAfter=2.8,
        ),
    }


def add_section(story: list, title: str, lines: list[str], ps: dict[str, ParagraphStyle]) -> None:
    story.append(Paragraph(title.upper(), ps["section"]))
    for line in lines:
        story.append(Paragraph(f"- {html.escape(line)}", ps["bullet"]))


def fit_skills_line(skills: list[str], width_points: float) -> list[str]:
    joined = ", ".join(skills)
    if stringWidth(joined, "Helvetica", 9.35) < width_points:
        return [joined]
    midpoint = len(skills) // 2
    return [", ".join(skills[:midpoint]), ", ".join(skills[midpoint:])]


def build_pdf_story(template: dict, include_title_page: bool = False) -> list:
    ps = pdf_styles()
    story = []
    if include_title_page:
        story.append(Paragraph(template["name"], ps["section"]))
    story.append(Paragraph("[FULL NAME]", ps["name"]))
    story.append(Paragraph(html.escape(template["target"]), ps["target"]))
    story.append(Paragraph("[Phone Number] | [Email Address] | [City, State] | [LinkedIn URL]", ps["contact"]))

    story.append(Paragraph("PROFESSIONAL SUMMARY", ps["section"]))
    for line in template["summary"]:
        story.append(Paragraph(html.escape(line), ps["body"]))

    add_section(story, "Skills", fit_skills_line(template["skills"], 6.2 * inch), ps)
    for title, lines in template["sections"].items():
        add_section(story, title, lines, ps)
    return story


def generate_pdf(path: Path, templates: list[dict]) -> None:
    doc = SimpleDocTemplate(
        str(path),
        pagesize=A4,
        rightMargin=0.62 * inch,
        leftMargin=0.62 * inch,
        topMargin=0.58 * inch,
        bottomMargin=0.58 * inch,
        title=path.stem,
        author="Codex ATS Template Generator",
    )
    story = []
    for index, template in enumerate(templates):
        if index:
            story.append(PageBreak())
        story.extend(build_pdf_story(template))
        story.append(Spacer(1, 0.08 * inch))
    doc.build(story)


def generate_pdfs() -> None:
    for template in TEMPLATES:
        generate_pdf(PDFS / f"{template['id']}-ats-resume-template.pdf", [template])
    generate_pdf(PDFS / "all-10-bcom-business-ats-resume-templates.pdf", TEMPLATES)


def main() -> None:
    ensure_dirs()
    write_html_files()
    generate_pdfs()


if __name__ == "__main__":
    main()
