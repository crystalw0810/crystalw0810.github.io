# Social Network Analysis of MOOC Participation

[Project page](https://crystalw0810.github.io/portfolio/mooc-social-network-analysis/) · [Interactive comparison](https://crystalw0810.github.io/files/mooc/explorer.html) · [Presentation](MOOC-Network-Study.pdf)

Activity 21 ranked third by action count and 27th by unique learners. Of its 2,540 learners, 2,175 recorded multiple actions. How much of that repetition comes from the way the activity was designed? The log alone cannot answer this question.

## Explore the network

Open explorer.html locally. Pick one of the 97 activities, then rank the five closest activities by shared learners or Jaccard similarity. Activity 7 shares 2,510 learners with Activity 21, while Activity 51 shares 2,344. The latter pair has much higher similarity (92.3% versus 47.9%) because its combined audience is smaller.

Each learner and activity is a node in a bipartite network. The 411,749 actions form 178,443 distinct learner–activity links. The activity projection counts shared learners across 4,656 pairs. This measures co-participation. It cannot establish interactions between people, ordering, separate sessions or learning gains.

## Reproduce with Python 3.10 or later

Download and extract the [Stanford SNAP act-mooc archive](https://snap.stanford.edu/data/act-mooc.html). Run these commands from this directory, pointing the first command to the folder containing mooc_actions.tsv and mooc_action_labels.tsv. No third-party packages are required.

```sh
python3 analyze.py /path/to/act-mooc
python3 build.py
python3 -m unittest
```

- results/activities.csv contains action count, unique learners (reach), participants with multiple actions (repeaters), median actions per participant and descending ranks. Ties share a rank.
- results/network.json adds totals, label checks and triples of two activity IDs and their shared learner count. Pairs below ten are omitted. Jaccard similarity divides shared reach by the sum of both reaches minus shared reach.
- build.py refreshes the data embedded in explorer.html. The presentation is a fixed snapshot. The viewer files support the portfolio slideshow.

The label file contains 411,749 rows but only 396,633 distinct action IDs. 15,116 action IDs are missing and 79 have conflicting labels. Only the action log contributes to the participation results. No learner-level records are distributed here.

## Credits

Yingxuan Wang. The original coursework supplied the network graphic and sketches. The Python reconstruction, interactive report and revised presentation were developed with AI assistance.

Data source: Stanford Network Analysis Project, MOOC User Action Dataset. Srijan Kumar, Xikun Zhang and Jure Leskovec, “Predicting Dynamic Embedding Trajectory in Temporal Interaction Networks,” KDD 2019.
