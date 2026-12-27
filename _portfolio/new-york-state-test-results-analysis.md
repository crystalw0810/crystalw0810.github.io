---
title: "New York State Test Results Analysis"
short_title: "New York State Test Results Analysis"
summary: "An education measurement study of how missing test outcomes change the interpretation of school proficiency."
excerpt: "How much can test scores tell us about a school when many students did not take the exam?"
order: 2
featured: true
preview: assessment
inline_slides: ps183
topics: ["Educational measurement", "Python", "Data visualization"]
evidence: "75.4% vs. 48.0% participation in the 2021 ELA exam."
code: "https://github.com/crystalw0810/New-York-State-Test-Results-Analysis"
collection: portfolio
---

<p class="case-meta">Tiz EdTech internship · Collaborative reporting assignment (2022) · Data: 2016–2019 and 2021</p>

**Research question:** How sensitive is a school–district proficiency comparison to differences in who takes the assessment?

<div class="case-evidence">
  <div><strong>90.1% / 84.5%</strong><span>ELA proficiency among test takers, P.S. 183 / District 2</span></div>
  <div><strong>75.4% / 48.0%</strong><span>ELA test participation, P.S. 183 / District 2</span></div>
</div>

In 2021, the observed English language arts (ELA) proficiency gap was 5.6 percentage points, but participation differed by 27.4 points. The grades 3–5 assessment data concern the students who took the test; they do not directly reveal outcomes for all enrolled students.

## Explore the results

Switch between ELA and math, explore grade and economic status, and change assumptions about the students who did not test. The report separately models the school and the remainder of District 2.

<a href="/files/ps183/interactive-report.html" target="_blank" rel="noopener">Open interactive report</a> · <a href="/files/ps183/interactive-report.html" download="PS183-interactive-report.html">Download for offline use</a> · [Reproducible Python analysis]({{ page.code }})

<iframe src="/files/ps183/interactive-report.html" title="P.S. 183 and District 2 interactive assessment report" loading="lazy" style="display:block;width:100%;height:720px;border:0;margin:1.25em 0;"></iframe>

## Data and measurement

I worked with Shiyao Wei on a simulated education reporting assignment during my internship at Tiz EdTech. The subsequent AI-assisted reconstruction uses 120 aggregate rows from archived school and district workbooks (see [data provenance]({{ page.code }}/blob/main/data/README.md)). The source institutions are [NYC Public Schools](https://infohub.nyced.org/reports/academics/test-results) and the [New York State education data system](https://data.nysed.gov/).

For each subject and reporting group:

- **Proficiency:** count at Level 3 or 4 divided by the number tested.
- **Participation:** number tested divided by enrollment (available for 2021).
- Rates pool counts across grades 3–5, rather than averaging grade-level percentages; school subgroups are analyzed separately. Suppressed or unavailable values remain missing.

<div class="case-table" role="region" aria-label="2021 ELA and math counts" tabindex="0">
<table>
  <thead><tr><th>2021 assessment</th><th>Population</th><th>Tested / enrolled</th><th>Proficient / tested</th></tr></thead>
  <tbody>
    <tr><td>ELA</td><td>P.S. 183</td><td>172 / 228</td><td>155 / 172</td></tr>
    <tr><td>ELA</td><td>District 2</td><td>3,865 / 8,050</td><td>3,266 / 3,865</td></tr>
    <tr><td>Math</td><td>P.S. 183</td><td>174 / 228</td><td>153 / 174</td></tr>
    <tr><td>Math</td><td>District 2</td><td>3,928 / 8,041</td><td>3,149 / 3,928</td></tr>
  </tbody>
</table>
</div>

## Sensitivity analysis

Let E denote enrollment, T the number tested, P the number proficient, and q the assumed proportion of untested students who would have met the proficiency standard. The hypothetical all-enrolled rate is:

<div class="case-note"><strong>(P + q × (E − T)) / E</strong><br>Setting q to 0 and 1 gives the range of possible rates under this model; these are bounds on missing outcomes, not confidence intervals.</div>

If 50% of untested P.S. 183 students and 80% of untested students in the remainder of District 2 would have met the ELA standard, the hypothetical rates would be 80.3% and 82.0%, respectively. The observed ranking can reverse under these assumptions; the data do not tell us which values of q are plausible.

## Limitations and implications

- District 2 includes P.S. 183; the groups are not independent. The interactive analysis applies assumptions to the school and the rest of the district separately to preserve that relationship.
- Missing test outcomes may not be random. The data cannot establish why a student did not test, school effectiveness or a pandemic effect.
- Small denominators can produce unstable subgroup percentages. No student-level records are used, and the archive has no 2020 observation.

Before deciding where reading support is needed, I would examine participation and the available evidence about students who missed assessments, rather than relying only on a school-level proficiency ranking.

## Reproducibility and contribution

The original reporting assignment was collaborative. I revisited that work with AI assistance to reconstruct pooled rates, perform suppression checks and build the sensitivity analysis in Python and JavaScript. The [repository]({{ page.code }}) contains aggregate data, the extraction and build scripts, and tests. Run `python3 build.py` and `python3 -m unittest discover -s tests` from the repository root to reproduce the report.

## Academic presentation

{% include ps183-slides.html %}

[Presentation PDF](/files/PS183-Study.pdf)
