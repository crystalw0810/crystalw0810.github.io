---
title: "Social Network Analysis of MOOC Participation"
short_title: "Social Network Analysis of MOOC Participation"
summary: "One course activity ranked third by action count but 27th by number of learners. Explore participation and audience overlap across 97 activities in an online course."
excerpt: "Which course activities reached the most learners, and which attracted the same people?"
order: 6
inline_slides: mooc
topics: ["Education", "Network analysis", "Python", "JavaScript"]
code: "https://github.com/crystalw0810/crystalw0810.github.io/tree/master/files/mooc"
collection: portfolio
---

**Code:** [Analysis and interactive report on GitHub]({{ page.code }})  
**Tools:** Python, JavaScript, HTML, CSS

{% include mooc-slides.html %}

## Who uses each course activity?

Activity 21 accounted for 16,182 actions, the third-highest count in the course. Yet it reached only 2,540 of the 7,047 learners, placing it 27th. Of those who used it, 85.6% took more than one action. A single attempt could involve several steps, so I would check the activity design before interpreting that figure as evidence of persistence.

## Which activities share an audience?

Select an activity and switch between the two rankings. For Activity 21, Activity 7 shares the most learners. Activity 51 comes closest to reaching the same group. Every learner who used 51 also used 21, although the overlap alone cannot tell us which came first.

<iframe src="{{ site.baseurl }}/files/mooc/explorer.html" title="Compare learner overlap across 97 course activities" loading="lazy" style="width:100%;height:510px;border:1px solid #94a3b855;border-radius:6px;box-sizing:border-box"></iframe>

## About the project

I revisited my social network analysis coursework using the [Stanford SNAP MOOC User Action Dataset](https://snap.stanford.edu/data/act-mooc.html). The cover shows the original network visualization. With AI assistance, I reconstructed the analysis in Python and built the interactive comparison in JavaScript.

I connected each learner to the activities they used, then counted how many learners each pair of activities shared. These connections describe participation. They do not establish friendships or learning outcomes. I excluded dropout labels because 15,116 action IDs had no match and 79 IDs had conflicting labels.
