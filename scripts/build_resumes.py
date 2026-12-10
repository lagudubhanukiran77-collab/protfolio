"""Build authentic PDF and DOCX resumes for Bhanu Kiran from supplied resume content."""

from pathlib import Path
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import nsdecls, qn
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "frontend" / "public" / "resume"
OUT_DIR.mkdir(parents=True, exist_ok=True)

PDF_PATH = OUT_DIR / "Bhanu_Kiran_Resume.pdf"
DOCX_PATH = OUT_DIR / "Bhanu_Kiran_Resume.docx"


def add_bottom_border(paragraph, hex_color="1E3A8A"):
    pPr = paragraph._p.get_or_add_pPr()
    pBdr = parse_xml(
        f'<w:pBdr {nsdecls("w")}>'
        f'<w:bottom w:val="single" w:sz="6" w:space="3" w:color="{hex_color}"/>'
        f"</w:pBdr>"
    )
    pPr.append(pBdr)


def add_hyperlink(paragraph, url, text, color_hex="1D4ED8"):
    part = paragraph.part
    r_id = part.relate_to(
        url,
        "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink",
        is_external=True,
    )
    hyperlink = OxmlElement("w:hyperlink")
    hyperlink.set(qn("r:id"), r_id)

    new_run = OxmlElement("w:r")
    rPr = OxmlElement("w:rPr")
    c = OxmlElement("w:color")
    c.set(qn("w:val"), color_hex)
    rPr.append(c)
    u = OxmlElement("w:u")
    u.set(qn("w:val"), "single")
    rPr.append(u)
    sz = OxmlElement("w:sz")
    sz.set(qn("w:val"), "19")
    rPr.append(sz)
    new_run.append(rPr)

    t = OxmlElement("w:t")
    t.text = text
    new_run.append(t)
    hyperlink.append(new_run)
    paragraph._p.append(hyperlink)


def build_docx():
    doc = Document()

    for section in doc.sections:
        section.top_margin = Inches(0.55)
        section.bottom_margin = Inches(0.55)
        section.left_margin = Inches(0.65)
        section.right_margin = Inches(0.65)

    normal_style = doc.styles["Normal"]
    normal_style.font.name = "Calibri"
    normal_style.font.size = Pt(10)
    normal_style.font.color.rgb = RGBColor(30, 41, 59)

    def add_section_heading(title):
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(10)
        p.paragraph_format.space_after = Pt(4)
        run = p.add_run(title)
        run.bold = True
        run.font.size = Pt(10.5)
        run.font.color.rgb = RGBColor(15, 23, 42)
        add_bottom_border(p, "CBD5E1")

    name_p = doc.add_paragraph()
    name_p.alignment = WD_ALIGN_PARAGRAPH.LEFT
    name_p.paragraph_format.space_after = Pt(2)
    name_run = name_p.add_run("BHANU KIRAN")
    name_run.bold = True
    name_run.font.size = Pt(20)
    name_run.font.color.rgb = RGBColor(15, 23, 42)

    role_p = doc.add_paragraph()
    role_p.paragraph_format.space_after = Pt(4)
    role_run = role_p.add_run("DATA ANALYST | FRESHER / INTERNSHIP  •  B.Tech Data Science Student (2024–2028)")
    role_run.bold = True
    role_run.font.size = Pt(10)
    role_run.font.color.rgb = RGBColor(37, 99, 235)

    contact_p = doc.add_paragraph()
    contact_p.paragraph_format.space_after = Pt(6)
    c_run1 = contact_p.add_run("+91 9502116787  |  ")
    c_run1.font.size = Pt(9.5)
    add_hyperlink(contact_p, "mailto:lagudubhanukiran77@gmail.com", "lagudubhanukiran77@gmail.com")
    c_run2 = contact_p.add_run("  |  ")
    c_run2.font.size = Pt(9.5)
    add_hyperlink(
        contact_p,
        "https://www.linkedin.com/in/bhanu-kiran-lagudu-1999b4330/",
        "LinkedIn: bhanu-kiran-lagudu",
    )
    c_run3 = contact_p.add_run("  |  ")
    c_run3.font.size = Pt(9.5)
    add_hyperlink(
        contact_p,
        "https://github.com/lagudubhanukiran77-collab",
        "GitHub: lagudubhanukiran77-collab",
    )

    add_section_heading("PROFESSIONAL SUMMARY")
    sum_p = doc.add_paragraph()
    sum_p.paragraph_format.space_after = Pt(4)
    sum_p.add_run(
        "B.Tech Data Science student seeking a Data Analyst internship or entry-level opportunity, "
        "with a long-term career goal in Data Engineering. Building foundational skills in Python, "
        "SQL and Power BI, with project exposure in data-driven problem solving and application development. "
        "Interested in preparing, analyzing and presenting information to support practical decisions."
    )

    add_section_heading("TECHNICAL SKILLS")
    skills_rows = [
        ("Programming & Querying:", "Python (Basic), SQL (Foundational)"),
        ("Data Analytics & Visualization:", "Power BI (Basic)"),
        ("Web Technologies:", "HTML, CSS, JavaScript"),
        ("Application Development & Database:", "React.js, Node.js, MongoDB"),
    ]
    for label, val in skills_rows:
        p = doc.add_paragraph()
        p.paragraph_format.space_after = Pt(2)
        r_l = p.add_run(f"{label} ")
        r_l.bold = True
        p.add_run(val)

    add_section_heading("PROJECTS")
    projects = [
        (
            "Cancer Prediction Project",
            "Healthcare Analytics / Machine Learning Exploration",
            [
                "Worked on a cancer-prediction use case focused on applying data-driven techniques to a healthcare problem.",
                "Structured around problem framing, data preprocessing exploration, and analytical workflow design (specific dataset, algorithm, and evaluation metrics pending formal verification).",
            ],
        ),
        (
            "DataSphere – AI-Powered College Department Management Platform",
            "Full-Stack Development | React.js, Node.js, MongoDB Atlas",
            [
                "Contributed to planning and development of a department-focused platform for organizing academic information and student-facing services.",
                "Designed around a React.js interface, Node.js backend services, and MongoDB Atlas data storage.",
            ],
        ),
        (
            "Course Hub – Learning Resources Platform",
            "Web Development Training Project | HTML, CSS, JavaScript",
            [
                "Worked on a learning platform concept to organize educational resources and present structured information about mentor guidance, subscriptions, certificates, and career roles.",
            ],
        ),
    ]
    for title, subtitle, bullets in projects:
        tp = doc.add_paragraph()
        tp.paragraph_format.space_before = Pt(4)
        tp.paragraph_format.space_after = Pt(1)
        tr = tp.add_run(title)
        tr.bold = True
        sr = tp.add_run(f"  —  {subtitle}")
        sr.italic = True
        sr.font.color.rgb = RGBColor(71, 85, 105)
        for b in bullets:
            bp = doc.add_paragraph(style="List Bullet")
            bp.paragraph_format.space_after = Pt(2)
            bp.add_run(b)

    add_section_heading("LEADERSHIP & HACKATHONS")
    lh_items = [
        (
            "DSPIRE – Data Science Branch Club:",
            "Leadership involvement in student technical activities, team coordination, collaborative problem-solving, and student engagement.",
        ),
        (
            "HackWithAditya / AGRI-MIND:",
            "Hackathon and project exposure on AGRI-MIND, an AI-enabled agriculture concept focused on supporting multiple crops and Indian languages.",
        ),
    ]
    for label, text in lh_items:
        bp = doc.add_paragraph(style="List Bullet")
        bp.paragraph_format.space_after = Pt(2)
        rl = bp.add_run(f"{label} ")
        rl.bold = True
        bp.add_run(text)

    add_section_heading("EDUCATION")
    ed_p = doc.add_paragraph()
    ed_p.paragraph_format.space_after = Pt(2)
    ed_r = ed_p.add_run("B.Tech, Data Science  |  Visakha Institute of Engineering and Technology (VIET)")
    ed_r.bold = True
    ed_sub = doc.add_paragraph()
    ed_sub.paragraph_format.space_after = Pt(4)
    ed_sub.add_run("Academic Period: 2024–2028  |  Expected Graduation: 2028")

    add_section_heading("TRAINING")
    tr_p = doc.add_paragraph()
    tr_p.paragraph_format.space_after = Pt(2)
    tr_r = tr_p.add_run("MSME Web Development Training")
    tr_r.bold = True
    tr_p.add_run(" — Practical exposure to web technologies (HTML, CSS, JavaScript) and AI tools.")

    doc.save(DOCX_PATH)
    print(f"Generated DOCX: {DOCX_PATH}")


def build_pdf():
    html_content = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Bhanu Kiran - Resume</title>
<style>
  @page { size: A4; margin: 14mm 16mm; }
  * { box-sizing: border-box; }
  body {
    font-family: 'Segoe UI', Inter, Arial, sans-serif;
    color: #0f172a;
    font-size: 10pt;
    line-height: 1.44;
    margin: 0;
  }
  .header {
    border-bottom: 2px solid #0f172a;
    padding-bottom: 10px;
    margin-bottom: 12px;
  }
  .name {
    font-size: 21pt;
    font-weight: 700;
    letter-spacing: 0.03em;
    color: #090d1a;
    margin: 0 0 2px 0;
  }
  .headline {
    font-size: 9.8pt;
    font-weight: 600;
    color: #1d4ed8;
    letter-spacing: 0.04em;
    margin-bottom: 6px;
  }
  .contact-row {
    font-size: 9pt;
    color: #334155;
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }
  .contact-row a {
    color: #1d4ed8;
    text-decoration: none;
  }
  .section {
    margin-top: 11px;
  }
  .section-title {
    font-size: 9.5pt;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #0f172a;
    border-bottom: 1px solid #cbd5e1;
    padding-bottom: 3px;
    margin-bottom: 7px;
  }
  p { margin: 0 0 6px 0; color: #1e293b; }
  .skills-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 4px;
  }
  .skill-line strong { color: #0f172a; }
  .item { margin-bottom: 8px; }
  .item-head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 8px;
  }
  .item-title { font-weight: 700; color: #0f172a; font-size: 10pt; }
  .item-meta { font-size: 8.8pt; color: #475569; font-style: italic; }
  ul {
    margin: 3px 0 0 18px;
    padding: 0;
  }
  li {
    margin-bottom: 3px;
    color: #1e293b;
  }
</style>
</head>
<body>
  <div class="header">
    <h1 class="name">BHANU KIRAN</h1>
    <div class="headline">DATA ANALYST | FRESHER / INTERNSHIP &nbsp;•&nbsp; B.TECH DATA SCIENCE STUDENT (2024–2028)</div>
    <div class="contact-row">
      <span>+91 9502116787</span>
      <span>•</span>
      <a href="mailto:lagudubhanukiran77@gmail.com">lagudubhanukiran77@gmail.com</a>
      <span>•</span>
      <a href="https://www.linkedin.com/in/bhanu-kiran-lagudu-1999b4330/">linkedin.com/in/bhanu-kiran-lagudu-1999b4330</a>
      <span>•</span>
      <a href="https://github.com/lagudubhanukiran77-collab">github.com/lagudubhanukiran77-collab</a>
    </div>
  </div>

  <div class="section">
    <div class="section-title">Professional Summary</div>
    <p>
      B.Tech Data Science student seeking a Data Analyst internship or entry-level opportunity, with a long-term career goal in Data Engineering. Building foundational skills in Python, SQL and Power BI, with project exposure in data-driven problem solving and application development. Interested in preparing, analyzing and presenting information to support practical decisions.
    </p>
  </div>

  <div class="section">
    <div class="section-title">Technical Skills</div>
    <div class="skills-grid">
      <div class="skill-line"><strong>Programming &amp; Querying:</strong> Python (Basic), SQL (Foundational)</div>
      <div class="skill-line"><strong>Data Analytics &amp; Visualization:</strong> Power BI (Basic)</div>
      <div class="skill-line"><strong>Web Technologies:</strong> HTML, CSS, JavaScript</div>
      <div class="skill-line"><strong>Development &amp; Database:</strong> React.js, Node.js, MongoDB</div>
    </div>
  </div>

  <div class="section">
    <div class="section-title">Projects</div>
    <div class="item">
      <div class="item-head">
        <span class="item-title">Cancer Prediction Project</span>
        <span class="item-meta">Healthcare Analytics / Machine Learning Exploration</span>
      </div>
      <ul>
        <li>Worked on a cancer-prediction use case focused on applying data-driven techniques to a healthcare problem.</li>
        <li>Structured around problem framing, preprocessing exploration, and analytical workflow design (specific dataset, model, and evaluation metrics pending formal verification).</li>
      </ul>
    </div>
    <div class="item">
      <div class="item-head">
        <span class="item-title">DataSphere – AI-Powered College Department Management Platform</span>
        <span class="item-meta">React.js, Node.js, MongoDB Atlas</span>
      </div>
      <ul>
        <li>Contributed to planning and development of a department-focused platform for organizing academic information and student-facing services.</li>
        <li>Designed using React.js frontend architecture, Node.js service APIs, and MongoDB Atlas cloud data persistence.</li>
      </ul>
    </div>
    <div class="item">
      <div class="item-head">
        <span class="item-title">Course Hub – Learning Resources Platform</span>
        <span class="item-meta">HTML, CSS, JavaScript</span>
      </div>
      <ul>
        <li>Worked on a web development training project concept to organize learning resources and provide structured information about mentor guidance, subscriptions, certificates, and career roles.</li>
      </ul>
    </div>
  </div>

  <div class="section">
    <div class="section-title">Leadership &amp; Hackathons</div>
    <ul>
      <li><strong>DSPIRE – Data Science Branch Club:</strong> Leadership involvement in student technical activities, team coordination, collaborative problem-solving, and student engagement.</li>
      <li><strong>HackWithAditya / AGRI-MIND:</strong> Hackathon and project exposure on AGRI-MIND, an AI-enabled agriculture concept focused on supporting multiple crops and Indian languages.</li>
    </ul>
  </div>

  <div class="section">
    <div class="section-title">Education</div>
    <div class="item">
      <div class="item-head">
        <span class="item-title">B.Tech, Data Science — Visakha Institute of Engineering and Technology (VIET)</span>
        <span class="item-meta">2024 – 2028 (Expected Graduation: 2028)</span>
      </div>
    </div>
  </div>

  <div class="section">
    <div class="section-title">Training</div>
    <div class="item">
      <div class="item-head">
        <span class="item-title">MSME Web Development Training</span>
        <span class="item-meta">Web Technologies &amp; AI Tools</span>
      </div>
      <p>Practical exposure to web technologies (HTML, CSS, JavaScript) and modern AI tools.</p>
    </div>
  </div>
</body>
</html>
"""
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        page.set_content(html_content, wait_until="load")
        page.pdf(path=str(PDF_PATH), format="A4", print_background=True)
        browser.close()
    print(f"Generated PDF: {PDF_PATH}")


if __name__ == "__main__":
    build_docx()
    build_pdf()
