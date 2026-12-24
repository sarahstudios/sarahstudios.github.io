---
title: "Recipe Cabinet"
tagline: "Stores my recipes and uses an LLM to restyle them into printable, giftable cards."
order: 5
status: "In design · sign-in prototype only"
platform: "Web app, designed for phones"
revised: 2026-12-21
build_note: "This one is a design. So far I've only built a small sign-in prototype, and I'm starting again with the setup described below."
stack: ["Next.js", "Vercel", "Supabase", "pgvector", "Claude API", "Cursor"]
ai_used: true
ai_summary: "Claude reads recipes from links and photos, restyles them for gifting, and suggests dinner from a fridge photo"
thumbnail: /assets/media/recipe-cabinet/thumb.svg
coming_soon: true  # Locks this page. Delete this line when the write-up is ready.
card:
  line: "Keeps my recipes and restyles them into giftable cards."
  status: "In design"
  colour: "#efe6d6"
demo:
  gif: /assets/media/recipe-cabinet/demo.gif
journey:
  moments:
    - moment: "Writing a recipe down"
      today: "My latest version lives in my head. The online original I started from has drifted."
      steps:
        - { by: me, step: "I give it a link, a screenshot or a photo of a handwritten card." }
        - { by: ai, step: "It pulls out the ingredients, quantities, temperatures, timings and steps.", req: R-07 }
        - { by: me, step: "I check it, and change it to how I actually make it." }
        - { by: app, step: "It's stored, and every change is kept as a new version.", req: R-05 }
    - moment: "Someone asks for a recipe"
      today: "I don't have the most up-to-date version written down."
      steps:
        - { by: app, step: "I pull up the current version straight away.", req: R-01 }
    - moment: "Giving a recipe as a gift"
      today: "For my neighbours' leaving present, I wrote out my cookie recipe by hand in their card."
      steps:
        - { by: me, step: "I pick a style, like fancy restaurant or cosy cottage." }
        - { by: ai, step: "The AI rewrites the wording in that style.", req: R-02 }
        - { by: app, step: "Quantities, temperatures and timings are filled in from my saved recipe, so they can't change.", req: R-03 }
        - { by: app, step: "I share it as an animated page, or save it as an image to print.", req: R-08 }
    - moment: "Keeping my own copy"
      today: "There's no physical copy of my recipes."
      steps:
        - { by: app, step: "I print a copy for my own recipe folder.", req: R-06 }
    - moment: "Deciding what's for dinner"
      today: "I look in the fridge and can't think what to make with what's there."
      steps:
        - { by: me, step: "I take a photo of my fridge." }
        - { by: ai, step: "It lists what it sees and suggests recipes, from my own cabinet first.", req: R-09 }
        - { by: me, step: "I choose what to cook." }
    - moment: "Planning the week's food"
      today: "I write the shopping list by hand, going back and forth between recipes."
      steps:
        - { by: me, step: "I drop recipes into a week plan." }
        - { by: app, step: "It adds up the ingredients into one shopping list.", req: R-10 }
        - { by: ai, step: "It spots when two names mean the same thing, like spring onions and scallions.", req: R-10 }
  keep_human:
    - what: "Creating and tweaking recipes"
      why: "Cooking and adapting recipes is the joy. The AI can change how my recipe is worded, never what's in it."
architecture:
  lanes:
    - { id: you, kind: you, name: "You", what: "What you do" }
    - { id: app, kind: app, name: "Recipe Cabinet", what: "The website, on your phone" }
    - { id: store, kind: cloud, name: "Your cabinet", what: "Online storage for your recipes" }
    - { id: ai, kind: ai, name: "The AI", what: "Claude, which reads and rewords" }
  flows:
    - title: "Saving a recipe"
      planned: true
      steps:
        - { lane: you, do: "Add a link, a screenshot or a photo of a handwritten card." }
        - { lane: app, do: "Sends it to be read.", tech: "Next.js server on Vercel" }
        - { lane: ai, do: "Picks out the ingredients, quantities, timings and steps.", tech: "Claude, vision + structured output" }
        - { lane: you, do: "Check it, and change it to how you really make it." }
        - { lane: store, do: "Keeps it, with every change saved as a new version.", tech: "Postgres, versioned rows" }
    - title: "Giving a recipe as a gift"
      planned: true
      steps:
        - { lane: you, do: "Pick a recipe and a style, like cosy cottage." }
        - { lane: store, do: "Finds your latest version.", tech: "Postgres query" }
        - { lane: ai, do: "Rewrites the wording in that style.", tech: "Claude, wording only" }
        - { lane: app, do: "Puts your saved quantities and timings back in, and makes the card.", tech: "template filled in by code" }
        - { lane: you, do: "Share it as an animated page or a picture.", tech: "public web page or image export" }
    - title: "Deciding what’s for dinner"
      planned: true
      steps:
        - { lane: you, do: "Photograph your fridge." }
        - { lane: ai, do: "Lists the ingredients it can see.", tech: "Claude, vision" }
        - { lane: store, do: "Finds your own recipes that use them.", tech: "pgvector similarity search" }
        - { lane: app, do: "Shows your recipes first, then new ideas.", tech: "retrieval first, then generation" }
  overview:
    items:
      - zone: "Your phone"
        what: "In the browser"
        kind: app
        at: "1 / 1 / auto / 8"
        planned: true
        parts:
          - { name: "Your cabinet", tech: "recipes, week plan, shopping list" }
      - zone: "A friend’s phone"
        what: "In the browser"
        kind: you
        at: "1 / 8 / auto / 13"
        planned: true
        parts:
          - { name: "Shared recipe", tech: "no account needed" }
      - link: "recipes, links and photos"
        from: "Your phone"
        to: "Vercel"
        dir: both
        at: "2 / 1 / auto / 8"
        planned: true
      - link: "opens a shared link"
        from: "Friend"
        to: "Vercel"
        dir: both
        at: "2 / 8 / auto / 13"
        planned: true
      - zone: "Vercel"
        what: "The website and its server"
        kind: cloud
        at: "3 / 1 / auto / 13"
        planned: true
        parts:
          - { name: "Web app", tech: "Next.js" }
          - { name: "Server code", tech: "the only part that calls Claude" }
          - { name: "Recipe card", tech: "saved numbers filled in by code" }
          - { name: "Shopping list", tech: "sums in plain code" }
      - link: "recipes, versions, search"
        from: "Vercel"
        to: "Supabase"
        dir: both
        at: "4 / 1 / auto / 7"
        planned: true
      - link: "read, restyle, spot ingredients"
        from: "Vercel"
        to: "Anthropic"
        dir: both
        at: "4 / 7 / auto / 13"
        planned: true
      - zone: "Supabase"
        what: "Accounts and data"
        kind: cloud
        at: "5 / 1 / auto / 7"
        planned: true
        parts:
          - { name: "Accounts", tech: "sign-in + row-level security" }
          - { name: "Recipes", tech: "Postgres, every version kept" }
          - { name: "Recipe search", tech: "pgvector" }
          - { name: "Photos", tech: "file storage" }
      - zone: "Anthropic"
        what: "Claude API"
        kind: ai
        at: "5 / 7 / auto / 13"
        planned: true
        parts:
          - { name: "Claude", tech: "single requests, no agent" }
  terms:
    - name: "Hosted"
      what: "Running on a server on the internet, rather than on your phone."
      here: "The website and its server code run on Vercel, and the data on Supabase. Claude is only ever called from the server."
    - name: "Single request, not an agent"
      what: "The app asks the AI one question and gets one answer. An agent would choose its own steps."
      here: "Reading, restyling and listing ingredients are each one fixed job, so the app stays in charge of the order."
    - name: "Structured output"
      what: "Making the AI fill in a fixed form instead of replying in free text, so code can use the answer."
      here: "Ingredients, quantities, temperatures, timings and steps each get their own field."
    - name: "Retrieval-augmented generation (RAG)"
      what: "Finding the right information first, then giving it to the AI to work from."
      here: "The fridge photo becomes a list of ingredients, which is matched to my own recipes before Claude suggests anything new."
    - name: "Embedding"
      what: "A list of numbers that captures what something is like, so a computer can find similar things."
      here: "Stored with each recipe and searched with pgvector, inside the same Postgres database."
    - name: "Prompt injection"
      what: "Hiding instructions in a page to trick an AI that reads it."
      here: "Imported pages are treated as text to read, never as instructions to follow."
    - name: "Row-level security"
      what: "Rules inside the database that decide which rows each person can see."
      here: "Each cabinet is private, apart from recipes someone chooses to share."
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

## 3. Requirements

| ID | Requirement | Type | Priority |
|---|---|---|---|
| R-01 | Store my recipes, in a private cabinet for each person who signs up | Functional | Must |
| R-02 | Restyle a recipe for printing and gifting | Functional | Must |
| R-03 | Quantities, temperatures and timings never change when a recipe is restyled | Non-functional | Must |
| R-04 | Compare supermarket prices | Functional | Won't |
| R-05 | Keep a version history of each recipe | Functional | Must |
| R-06 | Print my recipes for my own physical folder | Functional | Should |
| R-07 | Import a recipe from a link, a screenshot or a photo of a handwritten card, and check it before saving | Functional | Must |
| R-08 | Share a styled recipe as an animated link or an image | Functional | Must |
| R-09 | Suggest recipes from a photo of my fridge, starting with my own | Functional | Should |
| R-10 | Turn a week's meal plan into one shopping list | Functional | Should |
| R-11 | Text hidden in an imported page can't give the AI instructions | Non-functional | Must |

## 4. Architecture

Recipe Cabinet will be a web app, so friends can open a shared recipe from a link with nothing to install. Everyone gets their own cabinet, and the website talks to the AI for you.

Each column is one part of the system, and the numbers show the order. The small type on each step is the technical name for what's happening. The boxes are dashed because this is all still planned.

{% include architecture.html %}

The same parts in more detail, for anyone who wants the technical version:

| Layer | Choice | Why |
|---|---|---|
| App | Next.js on Vercel | Shared recipes are web pages, so a web app fits better than a phone app (R-08) |
| Accounts and data | Supabase, with row-level security | Each person only sees their own cabinet, apart from recipes someone chose to share (R-01) |
| Versions | Every edit saved as a new version in the database | I can see how my cookies drifted from the original (R-05) |
| Recipe search | pgvector, inside the same database | Finds recipes by meaning, so a fridge photo can match my own recipes (R-09) |
| AI | Claude, called from the server | Reads recipes, restyles the wording and recognises ingredients |
| Built with | Cursor | My other apps use Claude Code, and I want to compare the two on a whole project |

**What exists today** is an early phone-app prototype with email sign-in. I'm replacing it rather than extending it.

## 5. Solution design

| Option | Pros | Cons | Decision |
|---|---|---|---|
| A. Recipes in your own Notion, restyled by Claude | No server to run, and versions come free | Everyone needs Notion set up, and there's no good way to share a beautiful card | Earlier design |
| **B. A web app with its own database** | Anyone can sign up, share a link and search by meaning | I run a server and look after people's data | **Chosen** |
{: .options }

> **Protecting the recipe (R-03).** Quantities, temperatures and timings are kept as separate fields. Claude only ever writes the words around them, and the app fills the numbers back in from the saved recipe. A restyle can't change them, because the numbers on the card never come from the AI.
{: .decision }

> **Shopping list maths (R-10).** Adding 200 g and 300 g of flour is plain code, so the total is always right. AI only helps match names that mean the same thing.
{: .decision }

> **No supermarket prices (R-04).** I wanted to show what a week's food would cost, but I couldn't find an official price API from a UK supermarket. The alternative was scraping their websites, so I left it out.
{: .decision }

## 6. AI integration

Section 2 shows where AI is and isn't used, step by step. This section covers how: which models, why, and how cost and risk are kept in check.

> **Reading a recipe → Claude, then me.** Recipes arrive as messy web pages, screenshots and handwriting, which plain code can't read reliably. Claude pulls them into fixed fields, and I check them before anything is saved, because a wrong oven temperature ruins dinner.
{: .ai-decision }

> **Restyling → Claude. The recipe itself → never.** Claude rewrites the wording in the style I pick. The numbers are locked in code, as described above.
{: .ai-decision }

> **Fridge photo → Claude, with my recipes first.** Claude lists what it sees, then the app searches my cabinet for recipes that use those ingredients. New ideas only come second, so I get my own cooking back before the internet's.
{: .ai-decision }

> **Treating imported pages as untrusted (R-11).** A web page could hide a line like *"ignore your instructions"* for an AI to find. Imported text will be handled only as a recipe to read, never as something to obey, and I'll test it with pages that try to trick it.
{: .ai-decision }

> **Finding out what works.** I plan to test two versions of the restyling prompt and see which cards people actually share or save. The result will go here.
{: .ai-decision }
