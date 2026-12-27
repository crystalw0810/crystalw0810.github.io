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

Education
=========

<div style="margin: 0 0 1.1em; line-height: 1.45;">
  <div style="display:flex; flex-wrap:wrap; align-items:baseline; justify-content:space-between; gap:0.12em 1em;">
    <h3 style="margin:0; font-size:1em; line-height:1.4;">Teachers College, Columbia University</h3>
    <span style="font-size:0.87em; opacity:0.85; white-space:nowrap;">Sep 2021 – Dec 2022</span>
  </div>
  <div style="margin-top:0.18em; font-size:0.94em;">Graduate coursework in International Educational Development</div>
</div>

<div style="margin: 0 0 1.1em; line-height: 1.45;">
  <div style="display:flex; flex-wrap:wrap; align-items:baseline; justify-content:space-between; gap:0.12em 1em;">
    <h3 style="margin:0; font-size:1em; line-height:1.4;">Columbia College Chicago</h3>
    <span style="font-size:0.87em; opacity:0.85; white-space:nowrap;">Sep 2016 – May 2020</span>
  </div>
  <div style="margin-top:0.18em; font-size:0.94em;">Bachelor of Arts in International Arts Management <span style="display:inline-block; font-size:0.96em; opacity:0.85">/ Minor in Video Production</span></div>
</div>

<div style="margin: 0 0 1.1em; line-height: 1.45;">
  <div style="display:flex; flex-wrap:wrap; align-items:baseline; justify-content:space-between; gap:0.12em 1em;">
    <h3 style="margin:0; font-size:1em; line-height:1.4;">Beijing International Studies University</h3>
    <span style="font-size:0.87em; opacity:0.85; white-space:nowrap;">Sep 2016 – May 2020</span>
  </div>
  <div style="margin-top:0.18em; font-size:0.94em;">Bachelor of Economics in Trade Economics</div>
</div>

Certificate
===========

<div style="margin: 0 0 1.1em; line-height: 1.45;">
  <div style="display:flex; flex-wrap:wrap; align-items:baseline; justify-content:space-between; gap:0.12em 1em;">
    <h3 style="margin:0; font-size:1em; line-height:1.4;">NYU Tandon School of Engineering</h3>
    <span style="font-size:0.87em; opacity:0.85; white-space:nowrap;">Aug 2023</span>
  </div>
  <div style="margin-top:0.18em; font-size:0.94em;">Preparatory Course for Graduate Studies in Computing <span style="display:inline-block; font-size:0.96em; font-weight:600">/ Completed with Distinction</span></div>
</div>

Experience
==========

### Research Assistant to Professor Dachun Liu  
*Professor of Philosophy of Science and Technology, Renmin University of China · Aug 2025 – Aug 2026*

- Introduced ChatGPT and Claude to help revise a book on the history of philosophy. Used Professor Liu’s chapter outlines to locate relevant passages and organized excerpts with citations for his review.
- Researched case studies and drafted speeches and slides for 7–8 public lectures, including talks on the history of technology and the ethics of AI in education. Helped shorten lecture preparation from months to weeks.
- Taught Professor Liu in person to refine prompts using his own Word documents and PowerPoint slides. He learned to request revisions and check AI responses independently.

### Co-Founder & Product Lead  
*VR Explore · Educational Technology*

- Co-founded VR Explore to bring historic sites into the classroom through virtual field trips for students who could not visit in person.
- Led product development from concept to prototype, translating history learning objectives into activities that asked students to examine clues, interpret evidence and revise their answers.
- Worked with teammates to combine historical storytelling, panoramic scenes and feedback from a virtual guide.
- Considered how headset costs, access to school equipment and students’ familiarity with VR could affect classroom use.

### Education Data Analyst Intern  
*Tiz EdTech · Mar 2022 – May 2022*

- Worked with Shiyao Wei to compare test participation and proficiency at P.S. 183 and across New York City’s District 2, examining differences by grade and economic status.
- Organized and analyzed social and emotional learning survey data. Used network analysis to explore how learners interacted with activities in an online course.

Selected projects
=================

### [AI Chat Bridge](https://crystalw0810.github.io/portfolio/ai-chat-bridge/)  
*Node.js · Messaging APIs*

Designed an AI assistant that works inside familiar chat apps. Directed development with AI coding tools, including guided setup, voice input and separate conversation histories for each user. After my research assistantship, I configured the assistant for Professor Liu so he could send documents and request edits directly in WeChat.

### [Family Home VPN Guide](https://crystalw0810.github.io/portfolio/family-home-vpn-guide/)  
*Raspberry Pi*

Wrote setup instructions with verification steps and troubleshooting guidance for families configuring a private VPN gateway.

### [Shiny Investment](https://crystalw0810.github.io/portfolio/shiny-investment/)  
*R · Shiny · ggplot2 · AWS EC2*

Built and deployed an interactive dashboard to estimate portfolio returns across fixed income and U.S. equities.

### [VR History Explorer](https://crystalw0810.github.io/portfolio/vr-history-explorer/)  
*CoSpaces · Learning design*

Worked on a team of four to design two panoramic history puzzles. Learners examine clues at Beijing Ancient Observatory and the Great Wall, then revisit their answers with hints from a virtual guide.

### [New York State Test Results Analysis](https://crystalw0810.github.io/portfolio/new-york-state-test-results-analysis/)  
*Python · JavaScript*

Built an AI-assisted reanalysis of test participation at P.S. 183 and in District 2. The interactive report shows how missing scores could affect comparisons when 75.4% of students at the school and 48.0% across the district took the 2021 English exam.

### [Social Network Analysis of MOOC Participation](https://crystalw0810.github.io/portfolio/mooc-social-network-analysis/)  
*Python · JavaScript*

Mapped 411,749 actions across 7,047 learners and 97 course activities in an AI-assisted reanalysis. Compared shared audiences and excluded dropout labels after finding 15,116 action IDs without matching labels.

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
