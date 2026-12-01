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

I love to cook. And I love to cook **for** my friends and family. 
Sometimes my friends and families ask me for my recipes, but I don't actually have the most up to date version written down. Usually I start with a recipe online, but over time, I've morphed it to tailor it to my tastes.

Recently, my neighbours moved back to Australia. I would make these dark chocolate chip cookies that were inspired by the Fortnum and Mason Dark Chocolate Macadamia Nut biscuits. They're crumbly, and dark enough to almost be bitter but with the most amazing chocolate and cocoa flavour. 
They had asked about this recipe a few times before, so for their leaving present, I wrote the recipe in calligraphy in their leaving card I gave them - 'Sarah's top secret dark chocolate chip and macadamia cookies'. 

I'd love to be able to have a place to store my recipes, have a versioning control of the recipes, and also be able to print them off in a beautiful style that I choose (like a fancy restaurant, or cosy cottage) depending on how I want it, to then print to gift to friends and families as presents. It'd be great to also print off my recipes so I have a physical copy I can keep in a folder too. 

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
