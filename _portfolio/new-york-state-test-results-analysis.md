---
title: "New York State Test Results Analysis"
short_title: "New York State Test Results Analysis"
summary: "An interactive study of how test participation affects comparisons between a Manhattan elementary school and its district in English and math."
excerpt: "How much can test scores tell us about a school when many students did not take the exam?"
order: 5
topics: ["Education", "Python", "Data visualization"]
code: "https://github.com/crystalw0810/New-York-State-Test-Results-Analysis"
collection: portfolio
---

**Code:** [github.com/crystalw0810/New-York-State-Test-Results-Analysis](https://github.com/crystalw0810/New-York-State-Test-Results-Analysis)  
**Tools:** Python, JavaScript, HTML, CSS

<div id="ps183" role="region" aria-label="Who took the test? Presentation" aria-roledescription="slideshow" tabindex="0">
  <div class="ps-track" tabindex="-1">
    {% for number in (1..13) %}
    {% assign filename = number | prepend: "0" | slice: -2, 2 %}
    <img src="{{ site.baseurl }}/files/ps183/slide-{{ filename }}.png" alt="Slide {{ number }} of 13" width="1680" height="945" {% unless forloop.first %}loading="lazy"{% endunless %} draggable="false" />
    {% endfor %}
  </div>
  <div class="ps-nav" hidden>
    <button type="button" data-ps="prev" aria-label="Previous slide" disabled>←</button>
    <span aria-live="polite" aria-atomic="true">1 / 13</span>
    <button type="button" data-ps="next" aria-label="Next slide">→</button>
    <button type="button" data-ps="expand" aria-expanded="false">Expand</button>
  </div>
</div>
<link rel="stylesheet" href="{{ site.baseurl }}/files/ps183/viewer.css" />
<script defer src="{{ site.baseurl }}/files/ps183/viewer.js"></script>

## Who took the test?

In 2021, 90.1% of students who took the English language arts exam at P.S. 183 in Manhattan met the proficiency standard, compared with 84.5% in District 2. But the two groups differed in another important way. At P.S. 183, 75.4% of students in grades 3–5 took the exam. Across the district, only 48.0% did.

That difference led me to ask how much the comparison might change if everyone had taken the test.

## Explore the results

[Download the interactive report](https://github.com/crystalw0810/New-York-State-Test-Results-Analysis/raw/refs/heads/main/docs/index.html) and open it in a browser. Switch between English and math, then move the sliders to explore how different assumptions about students who missed the exam affect the comparison. The report also shows results by grade and economic status.

## About the project

Shiyao Wei and I originally analyzed New York State assessment results for a class project. I revisited our work with AI assistance to build a reproducible Python analysis and an interactive report. The study covers 2016–2019 and 2021.
