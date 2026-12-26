---
layout: archive
title: "CV"
permalink: /cv/
author_profile: true
redirect_from:
  - /resume
---

{% include base_path %}

[Download CV (PDF)](/files/crystal-wang-cv.pdf)

Education and Training
======================

### NYU Tandon School of Engineering  
*Aug 2023*

Preparatory Course for Graduate Studies in Computing · Completed with Distinction

### Teachers College, Columbia University  
*Sep 2021 – Dec 2022*

Graduate coursework in International Educational Development

### Beijing International Studies University  
*Jun 2021*

Bachelor of Economics in Trade Economics

### Columbia College Chicago  
*May 2020*

Bachelor of Arts in International Arts Management · Minor in Video Production

Experience
==========

### Tiz EdTech · Internship  
*2022*

- Worked with Shiyao Wei to compare test participation and proficiency at P.S. 183 and across New York City’s District 2, examining differences by grade and economic status.
- Organized and analyzed social and emotional learning survey data. Used network analysis to explore how learners interacted with activities in an online course.

### The Human Rights Educational Center and the Ecovillage  
*Spring 2021*

- Designed a human rights and environmental curriculum for students in Mpumalanga, South Africa. Guided research on housing and water pollution and assessed student work.

Selected projects
=================

### [New York State Test Results Analysis](https://crystalw0810.github.io/portfolio/new-york-state-test-results-analysis/)  
*Python · JavaScript*

Built an AI-assisted reanalysis of test participation at P.S. 183 and in District 2. The interactive report shows how missing scores could affect comparisons when 75.4% of students at the school and 48.0% across the district took the 2021 English exam.

### [AI Chat Bridge](https://crystalw0810.github.io/portfolio/ai-chat-bridge/)  
*Node.js · Messaging APIs*

Designed an AI assistant that works inside familiar chat apps. Directed development with AI coding tools, including guided setup, voice input and separate conversation histories for each user.

### [VR History Explorer](https://crystalw0810.github.io/portfolio/vr-history-explorer/)  
*CoSpaces · Learning design*

Worked on a team of four to design two panoramic history puzzles. Learners examine clues at Beijing Ancient Observatory and the Great Wall, then revisit their answers with hints from a virtual guide.

### [Family Home VPN Guide](https://crystalw0810.github.io/portfolio/family-home-vpn-guide/)  
*Raspberry Pi*

Wrote setup instructions with verification steps and troubleshooting guidance for families configuring a private VPN gateway.

### [Social Network Analysis of MOOC Participation](https://crystalw0810.github.io/portfolio/mooc-social-network-analysis/)  
*Python · JavaScript*

Mapped 411,749 actions across 7,047 learners and 97 course activities in an AI-assisted reanalysis. Compared shared audiences and excluded dropout labels after finding 15,116 action IDs without matching labels.

### [Shiny Investment](https://crystalw0810.github.io/portfolio/shiny-investment/)  
*R · Shiny · ggplot2 · AWS EC2*

Built and deployed an interactive dashboard to estimate portfolio returns across fixed income and U.S. equities.

Publications
============

Feng, Y., Li, K., & **Wang, Y.** (2021). [Portfolio construction of energy-related assets](/publication/Portfolio-Construction-of-Energy-Related-Assets). *E3S Web of Conferences, 275*, 01001. [DOI](https://doi.org/10.1051/e3sconf/202127501001)

Skills
======

- **Programming and analysis** — Python, R, Java, C++, JavaScript, Shiny, ggplot2
- **Learning design and media** — Curriculum design, CoSpaces, Adobe Photoshop, Adobe Premiere

{% for post in site.publications reversed %}
  {% unless post.url contains 'Portfolio-Construction-of-Energy-Related-Assets' %}
    {% include archive-single-cv.html %}
  {% endunless %}
{% endfor %}
