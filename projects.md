---
layout: default
title: Projects
permalink: /projects/
---
<div class="note"><header class="note-head"><p class="rubric">Projects</p><h1>Projects</h1>
<p class="standfirst">Things I've built, contributed to, or poked at until they did something interesting.</p></header>
<div class="prose projects" markdown="1">

## The Big Bang Theory Transcript Corpus

<p class="project-meta"><a href="https://github.com/skashyap7/TBBTCorpus">TBBTCorpus</a> · Python · ★ 51 · 18 forks</p>

Can a machine tell Sheldon from Penny by their lines alone? To find out, we scraped fan-sourced transcripts for nine seasons of *The Big Bang Theory* and turned them into a structured corpus. Each scene is broken into turns, and each turn records the speaker, the recipients, part-of-speech tags, a topic from an LDA model and a dialogue-act tag. Then we trained a small zoo of classifiers on it (Naive Bayes, MaxEnt, CRFs, SVMs and a multilayer perceptron) to guess who said what.

The hard part wasn't the models, it was the mess. Stage directions show up inside speaker names ("Penny (sitting quietly):"), characters wander in and out mid-scene, and half the cast has too few lines to learn from. Those minor characters got their own label: "Others".

It's become the repo people actually use, and it's still my most-starred work. Apparently there's real demand for a sitcom you can run `nltk` on.

## Git LFS: `ls-files --name-only`

<p class="project-meta"><a href="https://github.com/git-lfs/git-lfs/pull/3271">git-lfs/git-lfs#3271</a> · Go · merged October 2018</p>

Sometimes you just want the list of files Git LFS is tracking, without parsing hashes and markers out of the output first. I added a `--name-only` (`-n`) flag to `git lfs ls-files` that prints exactly that, which makes scripting against a working tree much simpler. It's a small change in a project with more than 14,000 stars, and it's the kind of contribution I like best: a papercut, removed.

## Apache Tika: teaching it two new file types

<p class="project-meta"><a href="https://issues.apache.org/jira/browse/TIKA-1892">TIKA-1892</a> · merged March 2016</p>

Apache Tika identifies and extracts content from thousands of file formats, partly by recognising the "magic bytes" at the start of a file. I added detection for Mobipocket ebooks and ESRI Shapefiles, one format for reading and one for maps. It came out of working with a large scientific dataset that kept handing Tika files it didn't recognise.

## Polar data science: making sense of the TREC Polar dataset

<p class="project-meta"><a href="https://github.com/skashyap7/TREC-POLAR-DataVisualization">TREC-POLAR-DataVisualization</a> · <a href="https://github.com/skashyap7/Content-Enrichment-in-TREC">Content-Enrichment-in-TREC</a> · <a href="https://github.com/skashyap7/TREC-Polar-Evaluation">TREC-Polar-Evaluation</a> · Python, D3</p>

The TREC Polar Dynamic Domain dataset is a large crawl of polar research data in every file format imaginable. With my team, I measured how diverse its file types really were, ran language and metadata detection across it, and evaluated how well different content-extraction methods worked. We visualised the results in D3, and the visualisations were merged into the [polar.usc.edu](https://github.com/USCDataScience/polar.usc.edu) showcase. This is also where the Tika fix came from.

## Research: benchmarking NoSQL technologies

<p class="project-meta"><em>Benchmarking and Analysis of NoSQL Technologies</em> · Suman Kashyap, Shruti Zamwar, Tanvi Bhavsar, Snigdha Singh · Cummins College of Engineering for Women, Pune · <em>International Journal of Emerging Technology and Advanced Engineering</em>, 3(9), pp. 422–426, September 2013 · Cited by 19 · <a href="https://www.ijetae.com/files/Volume3Issue9/IJETAE_0913_66.pdf">PDF</a></p>

In 2013 every NoSQL database promised speed, scale "on demand" and high availability, and almost nobody had tested those claims. So we did. We took the four most popular options of the day, two column stores (**Cassandra** and **HBase**) and two document stores (**MongoDB** and **CouchDB**), and benchmarked them with Yahoo!'s YCSB on three tiers:

- **Performance:** latency under load, from the average out to the 95th and 99th percentiles.
- **Scalability:** adding nodes, up to five of them on a single machine with 4 GB of RAM, and watching whether latency held.
- **Availability:** killing nodes over SSH and checking whether the data was still there.

We also wrote our own workloads, using a Node.js generator that produced up to 100 GB of data, and added aggregation queries on top.

<figure>
  <img src="{{ '/assets/images/nosql/fig-3-1-latency-histogram.png' | relative_url }}" alt="Bar chart: number of operations completed at 0, 1 and 2 milliseconds. HBase 7, 574 and 363; MongoDB 4,223, 729 and 28.">
  <figcaption>Fig. 3.1 from the paper. HBase vs MongoDB: how many operations finished at each latency.</figcaption>
</figure>

<figure>
  <img src="{{ '/assets/images/nosql/fig-3-2-min-max-insert-latency.png' | relative_url }}" alt="Bar chart of latency in milliseconds. Minimum: HBase 0.898, MongoDB 0.329. Maximum: HBase 575.17, MongoDB 132.9. Insert: HBase 6.24, MongoDB 3.613.">
  <figcaption>Fig. 3.2 from the paper. HBase vs MongoDB: minimum, maximum and insert latency.</figcaption>
</figure>

**What we found:** there's no free lunch. Cassandra had lower read latency on read-heavy workloads and scaled well as we added nodes. HBase won on write-heavy workloads, with lower update latency. Every result was a tradeoff baked into how the database was built, which is the "it depends" answer, now with graphs.

Nineteen citations later, it's still the start of a long habit: I don't trust a datastore until I've load-tested it.

## And one just for fun

<p class="project-meta"><a href="https://github.com/skashyap7/PinkFloydMOTD">PinkFloydMOTD</a> · Python</p>

A Pink Floyd lyric as your terminal's message of the day. I also wrote a Homebrew formula for it, which Homebrew politely declined.

</div></div>
