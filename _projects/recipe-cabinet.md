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
journey:
  moments:
    - moment: "Writing a recipe down"
      today: "My latest version lives in my head. The online original I started from has drifted."
      future:
        - { by: me, step: "I write down my version." }
        - { by: app, step: "It's stored, and every change is kept as a new version.", req: R-05 }
    - moment: "Someone asks for a recipe"
      today: "I don't have the most up-to-date version written down."
      future:
        - { by: app, step: "I pull up the current version straight away.", req: R-01 }
    - moment: "Giving a recipe as a gift"
      today: "For my neighbours' leaving present, I wrote out my cookie recipe by hand in their card."
      future:
        - { by: me, step: "I pick a style, like fancy restaurant or cosy cottage." }
        - { by: ai, step: "The AI restyles the recipe for printing.", req: R-02 }
        - { by: app, step: "Quantities, temperatures and timings are checked to be exactly as I wrote them.", req: R-03 }
    - moment: "Keeping my own copy"
      today: "There's no physical copy of my recipes."
      future:
        - { by: app, step: "I print a copy for my own recipe folder.", req: R-06 }
  keep_human:
    - what: "Creating and tweaking recipes"
      why: "Cooking and adapting recipes is the joy. The AI only changes how a recipe looks, never what's in it."
---

* TOC
{:toc}

## 1. Problem

I love to cook. And I love to cook **for** my friends and family. 
Sometimes my friends and families ask me for my recipes, but I don't actually have the most up to date version written down. Usually I start with a recipe online, but over time, I've morphed it to tailor it to my tastes.

Recently, my neighbours moved back to Australia. I would make these dark chocolate chip cookies that were inspired by the Fortnum and Mason Dark Chocolate Macadamia Nut biscuits. They're crumbly, and dark enough to almost be bitter but with the most amazing chocolate and cocoa flavour. 
They had asked about this recipe a few times before, so for their leaving present, I wrote the recipe in calligraphy in their leaving card I gave them - 'Sarah's top secret dark chocolate chip and macadamia cookies'. 

I'd love to be able to have a place to store my recipes, have a versioning control of the recipes, and also be able to print them off in a beautiful style that I choose (like a fancy restaurant, or cosy cottage) depending on how I want it, to then print to gift to friends and families as presents. It'd be great to also print off my recipes so I have a physical copy I can keep in a folder too. 

## 2. Today vs. with Recipe Cabinet

How storing and sharing my recipes changes with the app, and who does each step: the AI, plain app logic or me.

{% include journey.html %}

> Check these match how Recipe Cabinet works. R-05 (versions) and R-06 (printing my own copy) are new: they come from your problem statement, so set their priority.
{: .todo }

## 3. Requirements

| ID | Requirement | Type | Priority |
|---|---|---|---|
| R-01 | Store my recipes | Functional | Must |
| R-02 | Restyle a recipe for printing and gifting | Functional | *TODO* |
| R-03 | Quantities, temperatures and timings never change when a recipe is restyled | Non-functional | Must |
| R-04 | *TODO* | | Won't |
| R-05 | Keep a version history of each recipe | Functional | *TODO* |
| R-06 | Print my recipes for my own physical folder | Functional | *TODO* |

## 4. Architecture
## 5. Solution design
## 6. AI integration

Section 2 shows where AI is and isn't used, step by step. This section covers how: which models, why, and how cost and risk are kept in check.

> **Restyling → LLM; the recipe itself → never.** *TODO: how do you make sure quantities, temperatures and timings survive the rewrite? e.g. keep them as structured data and only let the model rewrite the text, or check the output against the original.*
{: .ai-decision }

