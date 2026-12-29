---
id: "youtube-semantic-search"
title: "YouTube Semantic Search"
href: "https://github.com/atullchaurasia/youtube-semantic-search"
dates: "Jun 2025 - Jul 2025"
active: false
order: 3
status: "Completed"
category: "Products"
description: "Searches video transcripts by meaning and returns the exact timestamp."
technologies:
  - "Python"
  - "Pinecone"
  - "Sentence Transformers"
  - "Gradio"
links:
  - label: "Source"
    url: "https://github.com/atullchaurasia/youtube-semantic-search"
    icon: "github"
metrics:
  - label: "Transcripts"
    value: 10000
  - label: "GitHub stars"
    value: 15
---

## Overview

Searching a video usually means scrubbing through it. This engine searches what was said, by meaning instead of exact words, and points to the moment it was said.

## How it works

1. Fetches captions with yt-dlp.
2. Splits them into timestamped chunks.
3. Embeds each chunk with all-mpnet-base-v2.
4. Stores and searches the vectors in Pinecone.

There is a command line for adding and searching videos, and an optional Gradio interface.

## Results

Over more than 10,000 transcripts, it reached 78% retrieval precision in under 200 ms.
