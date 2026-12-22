---
title: "Threadbook"
tagline: "My virtual wardrobe, kept like a book: better outfits from what I own, less fashion waste, and more conscious spending on clothes."
order: 1
status: "Version 2 in progress · not on a store"
platform: "Android"
revised: 2026-12-21
build_note: "I'm rebuilding Threadbook on its own backend. Sign-in, the wardrobe and automatic tagging are built and in testing. The stylist agent behind outfit ideas, shopping checks and wardrobe gaps comes next, along with outfit ratings and care labels."
stack: ["Expo", "React Native", "TypeScript", "Supabase", "pgvector", "Claude API", "Vercel"]
ai_used: true
ai_summary: "Claude tags each garment from a photo, and a stylist agent will suggest outfits from what you own"
thumbnail: /assets/media/threadbook/thumb.svg
coming_soon: true  # Locks this page. Delete this line when the write-up is ready.
card:
  line: "My virtual wardrobe: better outfits from what I own."
  status: "Version 2 in progress"
  colour: "#f4e6dc"
demo:
  video: /assets/media/threadbook/demo.mp4
  poster: /assets/media/threadbook/poster.png
  apk: ""   # e.g. https://github.com/YOU/YOU.github.io/releases/download/wardrobe-v0.1/wardrobe.apk
  apk_sha256: ""
  apk_note: "You sign in and add your own Claude key, so no API key ships in the APK."
  caption: "Adding a garment, auto-tagging it, then asking for an outfit suggestion."
journey:
  moments:
    - moment: "Knowing what I own"
      group: "At home"
      today: "I don't really know what's in my wardrobe."
      steps:
        - { by: me, step: "I photograph each item." }
        - { by: ai, step: "It's tagged in the background: type, colour, season and fabric.", req: R-01 }
        - { by: me, step: "I check the tags and fix any that are wrong." }
        - { by: app, step: "I can browse and search my virtual wardrobe." }
    - moment: "Picking an outfit"
      group: "At home"
      today: "I find it hard to put good outfit combinations together."
      steps:
        - { by: ai, step: "The app suggests outfits from what I own.", req: R-02 }
        - { by: me, step: "I pick one, or mix my own." }
        - { by: me, step: "I like or dislike its suggestions.", req: R-07 }
        - { by: ai, step: "It learns my style, so the next suggestions fit me better.", req: R-07 }
    - moment: "Checking the outfit"
      group: "At home"
      today: "I can't tell if my outfit works, or it feels like something's missing."
      steps:
        - { by: me, step: "I photograph the outfit." }
        - { by: app, step: "A guide on the camera crops my face out before anything is sent.", req: R-11 }
        - { by: ai, step: "The app rates the outfit and suggests how to improve it.", req: R-04 }
        - { by: me, step: "I decide what to change." }
    - moment: "Tempted in a shop"
      group: "Out shopping"
      today: "I buy something I like, then find it doesn't go with anything I own."
      steps:
        - { by: me, step: "I snap the item." }
        - { by: ai, step: "The app checks what outfits it would make with my wardrobe.", req: R-03 }
        - { by: me, step: "I decide whether to buy it." }
    - moment: "Checking the label"
      group: "Out shopping"
      today: "Clothes that felt nice in the shop turn itchy, sweaty or tired after a few wears. I don't know which materials to trust, apart from avoiding polyester."
      steps:
        - { by: me, step: "I photograph the care label." }
        - { by: ai, step: "The app explains the fabric blend: how it'll feel, how it'll wear over time, how to wash it, and whether the price is worth it.", req: R-10 }
        - { by: me, step: "I decide if it's worth it." }
    - moment: "Knowing what I spend"
      group: "Over time"
      today: "I don't know how much I spend on clothes, or how much I waste on clothes I never wear."
      steps:
        - { by: app, step: "The app tracks spend, wears per item and the money sitting in unworn clothes.", req: R-05 }
    - moment: "Clearing out"
      group: "Over time"
      today: "I don't know which clothes I hardly ever wear."
      steps:
        - { by: app, step: "The app shows which clothes I wear least.", req: R-05 }
        - { by: me, step: "I decide what to give away or throw out." }
    - moment: "Filling the gaps"
      group: "Over time"
      today: "My outfits feel like they're lacking something, but I don't know what."
      steps:
        - { by: ai, step: "The app looks across my wardrobe and suggests the pieces that would tie more outfits together.", req: R-06 }
        - { by: me, step: "I decide whether to buy them." }
  keep_human:
    - what: "The final say on what I wear"
      why: "Style is personal. The AI suggests and rates; I decide."
    - what: "Shopping itself"
      why: "Browsing and finding something I love is part of the fun. The app only checks an item when I ask."
    - what: "What to give away or throw out"
      why: "The app shows what I wear least, but deciding what goes is mine."
    - what: "My face"
      why: "Outfit photos are cropped before they're sent, so the AI only ever sees the clothes."
---

* TOC
{:toc}

## 1. Problem statement from client (aka. Myself)

I have to confess - my wardrobe gives me quite of bit of anxiety. I suffer from the following problems:
1. I buy clothes that I end up never wearing. I do like the item when I buy it, but just doesn't seem to match with what I already have in the wardrobe.
2. On the point above - I don't really know what is in my wardrobe.
3. For clothes that I do wear for a while - a good number of them look like a shadow of their former self after a few wears. There are some where they were nice in the shop, but as I wear the item longer, I find it itchy, or it makes me sweat and is generally uncomfortable. I suspect it's the materials, but I don't know very much about materials to know what is good or not (except to avoid polyester). 
4. I think I'm spending a lot of money on clothes I don't wear, can I save up that money to buy pieces that I will wear all the time?
5. On the point above - I don't really know how much I am spending on clothes each year. Or how much I've wasted.
6. I find it hard to judge whether my outfit is good or not. And sometimes it feels like it's just lacking something, which I don't know what it could be. Could it be I'm missing certain pieces that could bind together lots of existing items into good outfits?

I would say my wardrobe woes are solved if:
- Buying new clothes
  - New clothes I buy match with existing clothes I have in my wardrobe
  - New clothes I buy get worn more than a few times, and lasts multiple seasons
  - I buy less clothes, but higher quality, and used more often

- Existing clothes
  - I get help on finding good outfit combos that I think look good to me
  - I get help on identifying what is missing from my wardrobe or my outfits

- Overall wardrobe health
  - I know what is in my wardrobe
  - I know how much I am spending on clothes each year
  - I know how much I am wasting on unused clothes each year

## 2. Today vs. with Threadbook

How the moments behind my wardrobe woes change with the app, and who does each step: the AI, plain app logic, or me.

{% include journey.html %}


## 3. Requirements

Prioritised with MoSCoW: **M**ust, **S**hould, **C**ould, **W**on't (this time).

| ID | Requirement | Type | Priority |
|---|---|---|---|
| R-01 | Able to take photograph of clothes to load into a virtual wardrobe | Functional | Must |
| R-02 | AI can give good outfits made from clothes from the virtual wardrobe | Functional | Must |
| R-03 | AI can assess whether new item of clothing that is considered being purchased can form outfits with existing wardrobe| Functional | Must |
| R-04 | AI can give daily outfit ratings, and give suggestions of how to improve the outfit | Functional | Must |
| R-05 | AI can hold stats of wardrobes : spend on clothes, number of times item is used, spend on unworn clothes | Functional | Should |
| R-06 | AI can analyse virtual wardrobe to work out what pieces are needed to make better outfits | Functional | Could |
| R-07 | User can like or dislike outfits recommended by the AI so AI can learn the user's style and tailor its future recommendations | Functional | Should |
| R-08 | AI running costs stay predictable | Non-functional | Must |
| R-09 | No developer API keys ship in the app; the user's own key is stored encrypted on the server and never sent back to the phone | Non-functional | Must |
| R-10 | AI explains the fabric blend from a photo of the care label: how it will feel, how it will wear, how to wash it, and whether it's worth the price | Functional | Could |
| R-11 | Outfit photos are cropped to remove the face before being sent to the AI | Non-functional | Must |
| R-12 | Each person signs in and can only ever see their own wardrobe | Non-functional | Must |
| R-13 | AI answers are checked against a fixed test set whenever I change a prompt or model | Non-functional | Should |

## 4. Architecture

Threadbook has its own backend. Your phone handles the camera and the screens. **Supabase** stores the wardrobe and tags each new photo in the background. A **stylist agent** on Vercel will do the styling: it's given tools to look through your wardrobe, and decides for itself what it needs to see.

```mermaid
flowchart TD
  U[You] --> App[Threadbook app]
  App -->|new photo| DB[(Supabase<br/>photos, wardrobe,<br/>outfit log)]
  DB -->|new item starts it| T[Tagging function]
  T <-->|photo in, tags out| H[Claude Haiku]
  T -->|tags| DB
  DB -->|live update| App
  App -->|what should I wear?| A[Stylist agent<br/>on Vercel]
  A <-->|search, photos,<br/>wear history| DB
  A <--> C[Claude]
  A --> WX[Weather]
```

| Layer | Choice | Why | Status |
|---|---|---|---|
| App | Expo and React Native | One TypeScript codebase, and I could keep the screens from version 1 | Built, new screens still being connected |
| Accounts | Supabase sign-in, with row-level security | The database itself makes sure you only see your own clothes (R-12) | Built |
| Photos | A private Supabase storage bucket | Photos open only through links that expire | Built |
| Wardrobe | Postgres, with pgvector for searching by similarity | Garments, outfits and wear counts belong in a proper database | Built |
| Tagging | A Supabase function that runs when a photo arrives | You can photograph a pile of clothes without waiting for each one (R-01) | Deployed, in testing |
| Your Claude key | Encrypted in Supabase Vault | The phone can save a key but never read it back (R-09) | Built |
| Stylist agent | Anthropic's SDK, on Vercel | Outfit ideas, shopping checks and wardrobe gaps (R-02, R-03, R-06) | Next |
| Photo questions | One Claude call each, no agent | Outfit ratings and care labels (R-04, R-10) | Next |
| Tracing and test sets | A record of every agent step, and a fixed set of test questions | To see what the agent did, what it cost and whether a change made it better (R-13) | Planned |

## 5. Solution design

### What I tried first

Version 1 kept the wardrobe in your own Notion and worked out colours on the phone. I built it and found two problems:

- **Photos went on a round trip.** Each one was uploaded to Notion, then downloaded again because Notion's links expire after about an hour. The AI never read from Notion at all, so it had become an awkward photo store.
- **Tagging took two steps.** The phone could only manage colour, so you had to press another button to get Claude to fill in the rest.

| Option | Pros | Cons | Decision |
|---|---|---|---|
| A. Your own Notion, with some tagging on the phone | Nothing for me to host | The two problems above | Version 1 |
| B. Everything on the phone | Private, works offline | One phone only, and nowhere to run an agent | Rejected |
| **C. A hosted backend with a stylist agent** | One smooth tagging step, wardrobe search, and an agent that can explore | I look after people's photos, so security matters much more | **Chosen** |
{: .options }

Where I can, I leave your data with you. [The small print]({{ '/small-print/' | relative_url }}#cloud-private) explains when I host it instead, and how it's protected.

### How it meets the non-functional requirements

- **R-08 (cost):** each person uses their own Claude key. Tagging uses Haiku, Claude's small and inexpensive model, and the cost of every run is recorded. The agent will fetch only the clothes it needs, not the whole wardrobe.
- **R-09 (keys):** your key is encrypted on the server, used only to run your own requests, and never sent back to the phone.
- **R-12 (privacy):** the rule that you only see your own wardrobe lives in the database, so a bug in a screen can't get round it.

## 6. AI integration

Section 2 shows where AI is and isn't used, step by step. This section covers how: which models, why, and how cost and risk are kept in check.

> **Garment tagging → Claude Haiku, in the background.**
> Tagging happens for every photo, it's repetitive, and the answer is narrow. So it goes to a small model with a fixed answer format, and you check the result. The same step turns the tags into an *embedding*, a list of numbers that lets the app find similar clothes. That part uses a small open model (gte-small) that runs inside Supabase.
{: .ai-decision }

> **Outfit suggestions → an agent with tools.** *Next to be built.*
> For *"what should I wear to a garden wedding on Saturday?"*, the agent can check the weather, search the wardrobe, look at a few photos, and see what I wore last time. Sending my whole wardrobe with every question would cost more, and get worse as the wardrobe grows. How this works is in [the small print]({{ '/small-print/' | relative_url }}#app-remembers).
{: .ai-decision }

> **Not everything needs an agent.** Rating an outfit or reading a care label is one photo and one answer, so each is a single request to Claude.
{: .ai-decision }

> **Token costs.** Before committing, I worked out the cost per request and per month. It came out lower than I'd expected. Real figures from the recorded runs will go here once the agent is working.
{: .ai-decision }

> **Checking it's any good.** I'm planning two test sets, one for tagging and one for outfits. They'll show whether Haiku is accurate enough, or whether some tags need a bigger model.
{: .ai-decision }

> **Where I deliberately didn't use AI.** Spend, wears per item and unworn clothes are sums, so the database does them. They're instant, free and always add up.
{: .not-ai }
