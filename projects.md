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

## And one just for fun

<p class="project-meta"><a href="https://github.com/skashyap7/PinkFloydMOTD">PinkFloydMOTD</a> · Python</p>

A Pink Floyd lyric as your terminal's message of the day. I also wrote a Homebrew formula for it, which Homebrew politely declined.

</div></div>
