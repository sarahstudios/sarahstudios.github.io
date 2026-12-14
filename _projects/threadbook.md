---
title: "Threadbook"
tagline: "My virtual wardrobe, kept like a book: better outfits from what I own, less fashion waste, and more conscious spending on clothes."
order: 1
status: "Personal build · not on a store"
platform: "Android"
revised: 2026-11-30
stack: ["Claude API", "Notion", "MCP", "On-device vision model", "TODO: app framework"]
ai_used: true
ai_summary: "A model on the phone tags each garment from a photo; Claude suggests outfits from your wardrobe in your own Notion"
thumbnail: /assets/media/threadbook/thumb.svg
demo:
  video: /assets/media/threadbook/demo.mp4
  poster: /assets/media/threadbook/poster.png
  apk: ""   # e.g. https://github.com/YOU/YOU.github.io/releases/download/wardrobe-v0.1/wardrobe.apk
  apk_sha256: ""
  apk_note: "You add your own Claude key and connect your own Notion, so no API key ships in the APK."
  caption: "Adding a garment, auto-tagging it, then asking for an outfit suggestion."
journey:
  moments:
    - moment: "Knowing what I own"
      group: "At home"
      today: "I don't really know what's in my wardrobe."
      steps:
        - { by: me, step: "I photograph each item." }
        - { by: ai, step: "It's tagged automatically on my phone: type, colour, season.", req: R-01 }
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
| R-09 | No developer API keys ship in the app; the user's own key is kept in encrypted storage | Non-functional | Must |
| R-10 | AI explains the fabric blend from a photo of the care label: how it will feel, how it will wear, how to wash it, and whether it's worth the price | Functional | Could |
| R-11 | Outfit photos are cropped to remove the face before being sent to the AI | Non-functional | Must |

## 4. Architecture

Threadbook keeps your wardrobe in **your own Notion**, with each garment's photo stored on its page. The app on your phone handles the camera, the free on-device tagger and a cached copy for fast, offline browsing. **Claude** reads your Notion over MCP to suggest outfits. This follows the "your own Notion" pattern in [the small print]({{ '/small-print/' | relative_url }}#notion).

```mermaid
flowchart LR
  U[You] --> App[Threadbook app]
  App -->|new garment photo| Local[On-device model<br/>tagging, supported phones]
  Local --> App
  App -->|photo + tags| Notion[(Your Notion<br/>Wardrobe database)]
  App -->|"what should I wear?"<br/>your own key| Claude[Claude API]
  Claude <-->|MCP| Notion
  Claude --> App
  App -.->|cached copy| Cache[(Phone cache)]
```

| Layer | Choice | Why |
|---|---|---|
| Data | A *Wardrobe* database in your own Notion, one page per garment with its photo and tags | Your wardrobe lives in an account you own, syncs across devices, and doubles as a gallery you can browse in Notion |
| Photos | Resized on the phone, then uploaded to the garment's Notion page | Keeps each photo well under Notion's 5 MB free-plan limit, so a whole wardrobe fits |
| Tagging | On-device model on supported phones; Claude on other phones | Free, instant tagging where the phone can do it |
| Outfits | Claude with your own key, connected to Notion through MCP | Claude can search your wardrobe, check what you've worn and look at photos when it needs to |
| Cache | A copy on the phone | Notion's photo links expire after about an hour, so the app keeps its own copy for speed and offline use |
| Hosting | None | Nothing for me to run, and your wardrobe never reaches me |

> Check this matches what you build. Which on-device model will you use, and what is the app built with?
{: .todo }

## 5. Solution design

The main design choices were where each piece of work runs, and where the wardrobe lives.

| Option | Pros | Cons | Decision |
|---|---|---|---|
| A. Everything through a cloud LLM | Simplest to build | Pay for every photo tagged; every photo leaves the phone | Rejected |
| B. Everything on the device | Free to run, private | A small model can't reason across a whole wardrobe | Rejected |
| C. Hybrid, through my own server proxy | Each task goes to the cheapest model that can do it | I'd hold the API key and pay for everyone's outfits | Previous version |
| **D. Hybrid, with your own Notion and your own key** | Cheapest model per task, your wardrobe in an account you own, nothing for me to host | Needs a Notion account and a Claude key | **Chosen** |

How the design meets the non-functional requirements:
- **R-08 (cost):** tagging runs on the phone where it can, so it's free per photo. Outfit requests use your own key, and the app keeps each request small (see [the two reasoning patterns]({{ '/small-print/' | relative_url }}#app-remembers)).
- **R-09 (keys):** no key of mine ships in the app. Your own Claude key is stored in the phone's encrypted storage.

## 6. AI integration

Section 2 shows where AI is and isn't used, step by step. This section covers how: which models, why, and how cost and risk are kept in check.

> **Garment tagging → on-device model, not Claude.**
> Tagging happens for every photo, it's repetitive, and the output is narrow (category, colour, season). Sending each photo to a frontier model would mean paying for reasoning the task doesn't need.
> *TODO: add your real reasons (cost, speed, offline use, photo privacy) and which model you used.*
{: .ai-decision }

> **Outfit suggestions → Claude, connected to your Notion.**
> Putting outfits together for an occasion or the weather needs reasoning across the whole wardrobe, so this is where a frontier model is worth paying for. Claude reads your *Wardrobe* database over MCP, and can look at garment photos when it needs to judge colour or texture.
{: .ai-decision }

> **Token costs.** Before committing, I worked out the cost per request and per month. It came out lower than I'd expected.
> *TODO: show the sum: tokens in and out per request × price × requests per day = £ per month.*
{: .ai-decision }

