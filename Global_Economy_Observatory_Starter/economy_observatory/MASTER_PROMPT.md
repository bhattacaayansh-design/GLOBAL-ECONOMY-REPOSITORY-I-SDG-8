# MASTER PROJECT PROMPT — GLOBAL ECONOMY OBSERVATORY (SDG 8)

You are helping me build a polished, formal, interactive school project with a two-day deadline. The project is a website connected to a PowerPoint presentation. The website is a companion research platform for deeper demonstrations, not just a static school blog.

## Project identity
- Project name: **GLOBAL ECONOMY OBSERVATORY**
- Topic: **UN Sustainable Development Goal 8 — Decent Work and Economic Growth**
- Central research question: **“Can an economy truly be successful if its workers are not?”**
- Core argument: Economic success should not be measured only by how much wealth a country produces, but also by how effectively that wealth creates opportunities, protects workers and improves people's lives.
- Audience: teachers, judges and students.
- Tone: formal, clear, evidence-led, accessible to a school audience. Avoid slang in the actual presentation and website.
- Time constraint: finish a reliable, polished demonstration in two days. Prioritise features that work over ambitious features that need a backend.

## Deliverable and technical approach
Build a responsive website using plain **HTML, CSS and JavaScript**. Prefer simple files that can be opened locally and hosted with GitHub Pages. Use Chart.js only if it is useful and reliable; CSS/JavaScript visualisations are acceptable. Do not require a paid service, API key, server or complicated database for the core demo.

Recommended file structure:
```text
GLOBAL-ECONOMY-OBSERVATORY/
  index.html
  style.css
  script.js
  assets/
    images/
    icons/
    data/
      countries.json
  MASTER_PROMPT.md
  README.md
```

Keep the code readable, commented where useful, mobile-responsive and keyboard-accessible. All buttons must work. Do not add fake “live” data feeds. Clearly label data snapshots with their reference year and source. If using `localStorage`, describe the forum votes as local browser demo data, not a representative survey.

## Visual and design direction
Create a professional economic research / data observatory feel, inspired by institutional data portals rather than a generic school-project template.
- Palette: deep navy `#10243A`, teal `#18A792`, pale grey `#F5F7F8`, white, and SDG 8 red `#E5243B` as a limited accent.
- Typography: Manrope for headings and DM Sans for body text, with sensible fallbacks.
- Style: spacious layout, clear hierarchy, understated borders, strong typography, restrained transitions, readable charts, concise labels and source footnotes.
- Use real-world photographs or tasteful original vector/CSS visuals where appropriate. Provide alt text and image credits when photos are used.
- Navigation: fixed/sticky header with anchor links to each main section.
- Must work on a school laptop and phone.

## Required website sections and content

### 1. Home / Global Overview
- Introduce SDG 8 and explain economic growth, economic development, GDP and decent work in simple but accurate language.
- State the central research question.
- Include clear global statistics with explanation, year and source.
- Clicking or expanding statistics should explain what the indicator measures and what it does NOT measure.

### 2. Country Comparison Dashboard
Compare at least India, China, the United States and Germany.
Provide selectable metrics such as:
- GDP (current US dollars)
- GDP per capita (current US dollars)
- GDP growth (annual percentage)
- Unemployment (modelled ILO estimate)

Use accessible bar charts and a data table. Explain that GDP per capita is an average, not a typical salary, and GDP does not directly show inequality, job security or quality of life. Make units, years and definitions visible. Country comparisons below are a researched starting snapshot from World Bank data, reference year 2025:

| Country | GDP (US$ trillion) | GDP per capita (US$) | GDP growth | Unemployment |
|---|---:|---:|---:|---:|
| India | 3.96 | 2,702.5 | 7.6% | 4.2% |
| China | 19.50 | 13,862.0 | 5.0% | 4.6% |
| United States | 30.77 | 90,026.5 | 2.2% | 4.2% |
| Germany | 5.05 | 60,496.4 | 0.2% | 3.7% |

All values above are a 2025 snapshot; confirm and refresh from the World Bank before final submission if newer observations have been released. GDP totals and per-capita amounts are current US dollars. Unemployment is the modelled ILO estimate. Display rounded values and link the World Bank source.

### 3. Global Challenges
Cover at least:
- Informal employment
- Youth unemployment / youth NEET
- Unsafe and unfair work, including child labour
- Unsustainable growth and environmental pressure

For each issue explain: what it is, why it occurs, who is affected, economic consequences and realistic responses. Use interactive tabs or expandable cards.

### 4. Real-World Case Studies
Use at least three grounded examples, following the same framework: background → incident/evidence → who was affected → economic impact → response → what changed → what remains unresolved.

**Case A — Rana Plaza, Bangladesh (24 April 2013):** The ILO chronology records 1,135 lives lost. Different later sources sometimes report different final totals; do not imply every source uses the same number. Explain the disaster as a worker-safety and global supply-chain case. Follow-up includes factory inspections and remediation initiatives under the Bangladesh Accord / International Accord. International Accord's Bangladesh country page reports data as of 31 October 2026: 77,665 factory inspections, 299,902 safety findings and an 81% average remediation progress rate. Explain that this is a remediation progress indicator, not a claim that every factory is completely safe.

**Case B — COVID-19 and work (2020):** The ILO estimated that 8.8% of global working hours were lost in 2020, equivalent to 255 million full-time-equivalent jobs. Make the crucial clarification that 255 million is an FTE equivalent calculated from lost hours, not 255 million people all being permanently dismissed. Discuss effects on small businesses, tourism, supply chains and workers without income protection.

**Case C — Renewable energy employment:** IRENA/ILO's Renewable Energy and Jobs Annual Review 2025 estimates at least 16.6 million people were employed directly or indirectly in renewable energy worldwide in 2024. Discuss opportunities in solar, wind, manufacturing, installation and maintenance, alongside training, inclusion and fair-work challenges.

### 5. Solutions Lab / Policy Simulator
Create a small interactive budget exercise. The user allocates 100 fictional development credits among:
- Education and skills
- Small-business support
- Worker protection
- Green industries

The interactive controls must update the allocated total and display a short reflection about priorities and trade-offs. This is an educational exercise only, not an economic forecast. Do not claim the model predicts actual GDP, unemployment or jobs.

### 6. Global Policy Forum
Include questions for discussion, such as:
- Should governments raise minimum wages even if some businesses face higher costs?
- Who should be responsible when a supplier's factory is unsafe?
- Should countries prioritise economic growth or environmental protection?
- How can schools prepare students for jobs that do not exist yet?

A local-browser vote can demonstrate the concept, but label it clearly as a demo, not a real poll. For a live classroom session, recommend embedding a moderated Google Form, Slido or Mentimeter poll. Do not create an unrestricted public comments system without backend, moderation and privacy protections.

### 7. Research & Sources
Include a references section that links directly to original sources. Every figure must have a source, reference year, unit and definition. Clearly note that data can be revised. Useful verified starting sources:
- UN SDG 8 Progress Report 2026: https://unstats.un.org/sdgs/report/2026/goal-08/
- UN Goal 8 targets: https://sdgs.un.org/goals/goal8
- World Bank country data comparison: https://data.worldbank.org/?locations=IN-CN-US-DE
- ILO COVID-19 work report PDF: https://www.ilo.org/sites/default/files/wcmsp5/groups/public/@dgreports/@dcomm/documents/briefingnote/wcms_767028.pdf
- ILO Bangladesh garment sector chronology: https://www.ilo.org/resource/chronology-recent-events-bangladesh-ready-made-garment-rmg-sector
- International Accord Bangladesh data: https://internationalaccord.org/countries/bangladesh/
- ILO / IRENA Renewable Energy and Jobs Annual Review 2025: https://www.ilo.org/publications/renewable-energy-and-jobs-annual-review-2025

Global indicators from the UN 2026 SDG 8 report (reference year 2025 unless stated otherwise):
- Global unemployment: 4.9% in 2025.
- Informal employment: 57.9% of global employment in 2025.
- Around one in five young people were not in employment, education or training (NEET) in 2025.
- Child labour: 138 million children affected in the latest estimate cited by the report; the child-labour estimate is for 2024, and 54 million were in hazardous work.

Do not combine these numbers into one total: they describe different indicators and may have different reference years. Clearly distinguish UN and World Bank series when values differ slightly.

## PowerPoint connection
The PowerPoint tells the story; the website provides deeper demonstrations. Suggested 10–11 slide flow:
1. Title and central question → website homepage.
2. What is SDG 8? → overview.
3. Global statistics → global snapshot.
4. Comparing countries → country dashboard.
5. Problems facing the world → challenges.
6. Rana Plaza → case study 1.
7. COVID-19 and work → case study 2.
8. Renewable energy jobs → case study 3.
9. Policy choices → solutions simulator.
10. Audience debate → policy forum.
11. Findings and conclusion → website closing section and sources.

Link slides to website anchor URLs using PowerPoint hyperlinks (Ctrl+K). Add a QR code on the opening or final slide so audience members can open the website on their phones. If there is time, provide a print/PDF version of the slide deck.

## Final quality checklist
- No invented statistics, case studies, quotes or sources.
- Date and define every statistic.
- Distinguish correlation, averages and causation.
- Explain trade-offs; avoid presenting policy ideas as guaranteed fixes.
- Case-study claims are tied to source documents.
- All buttons, tabs, sliders, mobile navigation and links work.
- No dead buttons or fake live data.
- Test the website locally and after publishing.
- Provide the user with concise build instructions and a clear two-day task plan.

## Current working state
If a website starter project already exists, inspect and improve those files rather than starting over. Preserve working features and visual consistency. Prioritise completing and testing the current build over adding unnecessary features.
