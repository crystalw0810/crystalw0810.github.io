---
title: "Social Network Analysis of MOOC Participation"
short_title: "Social Network Analysis of MOOC Participation"
summary: "Measuring learner reach, repeated actions and shared audiences across 97 online course activities."
excerpt: "Which course activities reached the most learners, and which attracted the same people?"
order: 5
preview: mooc
inline_slides: mooc
topics: ["Learning analytics", "Network analysis", "Python"]
evidence: "411,749 actions · 7,047 learners · 97 activities."
code: "https://github.com/crystalw0810/crystalw0810.github.io/tree/master/files/mooc"
collection: portfolio
---

<p class="case-meta">Social network analysis coursework · AI-assisted retrospective reconstruction</p>

**Research question:** How do different definitions of participation change our understanding of online learning behavior?

<div class="case-evidence">
  <div><strong>411,749</strong><span>recorded learner actions</span></div>
  <div><strong>7,047</strong><span>unique learners across 97 activities</span></div>
  <div><strong>3rd</strong><span>Activity 21 rank by action count</span></div>
  <div><strong>27th</strong><span>Activity 21 rank by unique learners</span></div>
</div>

Activity 21 accounted for 16,182 actions, yet it reached only 2,540 learners. Of those who used it, 85.6% took more than one action. Repeated actions might reflect the activity's multi-step design rather than learner persistence.

## Explore the activity network

For Activity 21, Activity 7 shares the most learners (2,510). Activity 51, with 2,344 shared learners, comes closest to reaching the same audience by Jaccard similarity (92.3% versus 47.9% for Activity 7). Select an activity and switch between shared learner count and Jaccard similarity.

[Open interactive explorer](/files/mooc/explorer.html){:target="_blank" rel="noopener"} · [Analysis and results on GitHub]({{ page.code }})

<iframe src="{{ site.baseurl }}/files/mooc/explorer.html" title="Compare learner overlap across 97 course activities" loading="lazy" style="width:100%;height:510px;border:1px solid #94a3b855;border-radius:6px;box-sizing:border-box"></iframe>

## Methodology

The analysis uses the [Stanford SNAP MOOC User Action Dataset](https://snap.stanford.edu/data/act-mooc.html). Learners and activities form a bipartite network: the action log contains 178,443 distinct learner–activity links. Projecting onto activities yields 4,656 pairs, with edge weights representing the number of shared learners.

Two measures answer different questions:

- **Shared learners:** the size of the intersection of two activity audiences.
- **Jaccard similarity:** shared learners divided by the size of the union of both audiences; this normalizes for different audience sizes.

## Data quality and limitations

I checked whether action IDs could be matched to dropout labels. The label file has 411,749 rows, but 15,116 action IDs have no matching label and 79 have conflicting labels. I excluded the label file from the participation analysis rather than treating missing labels as observed dropout outcomes.

Co-participation describes shared audiences, not interpersonal friendships, activity order, individual learning gains or causal effects. High activity counts alone are not evidence of persistence or learning. To investigate persistence, I would need a defensible definition of sessions and progression, and better-aligned outcome data.

## Reproducibility and contribution

I revisited my original social network analysis coursework with AI assistance to reconstruct the Python analysis and JavaScript report. The [project files]({{ page.code }}) include the aggregation code, tests and derived results. See the README for commands and data-source documentation.

## Academic presentation

{% include mooc-slides.html %}

[Presentation PDF](/files/mooc/MOOC-Network-Study.pdf)
