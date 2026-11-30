---
title: "Recipe Cabinet"
tagline: "Stores my recipes and uses an LLM to restyle them into printable, giftable cards."
order: 5
status: "Personal build · not on a store"
platform: "Web · works across devices"
revised: 2026-11-30
stack: ["TODO", "LLM API"]
ai_used: true
ai_summary: "An LLM restyles saved recipes into printable, giftable cards"
thumbnail: /assets/media/recipe-cabinet/thumb.svg
demo:
  gif: /assets/media/recipe-cabinet/demo.gif
---

* TOC
{:toc}

## 1. Problem
## 2. Requirements

| ID | Requirement | Type | Priority |
|---|---|---|---|
| R-01 | Store my recipes | Functional | Must |
| R-02 | Restyle a recipe for printing and gifting | Functional | *TODO* |
| R-03 | Quantities, temperatures and timings never change when a recipe is restyled | Non-functional | Must |
| R-04 | *TODO* | | Won't |

## 3. Architecture
## 4. Solution design
## 5. AI integration

> **Restyling → LLM; the recipe itself → never.** *TODO: how do you make sure quantities, temperatures and timings survive the rewrite? e.g. keep them as structured data and only let the model rewrite the text, or check the output against the original.*
{: .ai-decision }

> **Where I deliberately didn't use AI.** *TODO: storage, search, print layout?*
{: .not-ai }
