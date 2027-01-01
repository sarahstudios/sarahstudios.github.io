---
title: "Threadbook"
tagline: "My virtual wardrobe, kept like a book: better outfits from what I own, less fashion waste, and more conscious spending on clothes."
order: 3
status: "Version 2 · Android app to download, not on a store"
platform: "Android"
revised: 2026-12-24
stack: ["Expo", "React Native", "TypeScript", "Supabase", "pgvector", "Claude API", "Vercel", "Google ML Kit", "EAS Build"]
ai_used: true
ai_summary: "Claude tags each garment in the background, and a stylist agent with tools suggests and rates outfits from what you own. Every request is traced and costed."
thumbnail: /assets/media/threadbook/thumb.svg
card:
  line: "My virtual wardrobe: better outfits from what I own."
  status: "Version 2 · Android"
  colour: "#f4e6dc"
  screen: /assets/media/threadbook/home-card.jpg  # An app screen, shown in a phone on the home page
  living: outfit  # The outfit fills in, one piece at a time
demo:
  # One entry per clip. "moment" adds a Watch button to the journey card of that name.
  clips:
    - id: closet
      title: "Adding to my closet"
      moment: "Knowing what I own"
      video: /assets/media/threadbook/add-garment.mp4
      poster: /assets/media/threadbook/add-garment-poster.jpg
      caption: "I add a photo of a jacket and crop it. Claude names and tags it, and I check the tags. Then I review two pieces I added earlier, fill in their brand and price, and browse my closet by category. Slow parts are sped up, and my other photos are blurred."
    - id: outfit
      title: "Picking an outfit"
      moment: "Picking an outfit"
      video: /assets/media/threadbook/outfit-suggestion.mp4
      poster: /assets/media/threadbook/outfit-suggestion-poster.jpg
      caption: "I say it's Christmas dinner with family. The stylist suggests three outfits from my wardrobe, with a tip for each and what the request cost. The wait is sped up."
    - id: rating
      title: "Checking the outfit"
      moment: "Checking the outfit"
      video: /assets/media/threadbook/outfit-rating.mp4
      poster: /assets/media/threadbook/outfit-rating-poster.jpg
      caption: "I add a mirror photo and crop my face out. Claude scores the outfit, suggests changes, and I add its ideas to my wishlist. I save the pieces to my closet, and my diary shows the ratings by day, week and month. Slow parts are sped up, and my face and other photos are blurred."
    - id: label
      title: "Checking the label"
      moment: "Checking the label"
      video: /assets/media/threadbook/care-label.mp4
      poster: /assets/media/threadbook/care-label-poster.jpg
      caption: "I pick a photo of a jumper's care label and add its price. The app says whether the fabric is worth it, how it will feel and wear, and how to look after it. The wait is sped up, and my other photos are blurred."
  apk: "https://github.com/sarahstudios/sarahstudios.github.io/releases/download/threadbook-v2.0/threadbook-v2.0.apk"
  apk_sha256: "8de905574795cef8ea0a07d0b4e3f2852b6018d380b2b23f9219686bf865034e"
  apk_note: "Version 2.0 for Android 7.0 and later. Allow installs from your browser when your phone asks. You add your own Claude API key once. It's stored encrypted on the server and never sent back to the phone, so no API key ships in the APK."
journey:
  moments:
    - moment: "Knowing what I own"
      group: "At home"
      today: "I don't really know what's in my wardrobe."
      steps:
        - { by: me, step: "I photograph each item and crop it.", req: R-01 }
        - { by: app, step: "The phone cuts the garment out of its background and straightens it, so the closet looks like a catalogue." }
        - { by: ai, step: "Claude tags it in the background: type, colours, pattern, fabric, season, formality and more.", req: R-01 }
        - { by: me, step: "I check the tags and correct anything that's off." }
    - moment: "Picking an outfit"
      group: "At home"
      today: "I find it hard to put good outfit combinations together."
      steps:
        - { by: me, step: "I say what the day holds: \"office, then dinner out\"." }
        - { by: ai, step: "The stylist agent checks the weather, searches my wardrobe and suggests outfits from what I own.", req: R-02 }
        - { by: me, step: "I like or dislike its suggestions.", req: R-07 }
        - { by: ai, step: "It reads my likes, dislikes and how I describe my style, so the next suggestions fit me better.", req: R-07 }
    - moment: "Checking the outfit"
      group: "At home"
      today: "I can't tell if my outfit works, or it feels like something's missing."
      steps:
        - { by: me, step: "I photograph the outfit and crop my face out before anything is sent.", req: R-11 }
        - { by: ai, step: "Claude scores it out of 10, point by point, says plainly what works and what doesn't, and finds pieces I own that would improve it.", req: R-04 }
        - { by: app, step: "It's saved to my outfit diary for that day." }
        - { by: me, step: "I decide what to change." }
    - moment: "Tempted in a shop"
      group: "Out shopping"
      today: "I buy something I like, then find it doesn't go with anything I own."
      steps:
        - { by: me, step: "I snap the item, and its price tag." }
        - { by: ai, step: "The shopping assistant scores it out of 10 against my wardrobe: outfits it makes, near-duplicates I own, value for money.", req: R-03 }
        - { by: me, step: "I ask follow-up questions, then decide whether to buy it." }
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
        - { by: app, step: "The app tracks spend, wears per item, cost per wear and the money sitting in unworn clothes.", req: R-05 }
    - moment: "Clearing out"
      group: "Over time"
      today: "I don't know which clothes I hardly ever wear."
      steps:
        - { by: app, step: "The app shows which clothes I wear least.", req: R-05 }
        - { by: me, step: "I decide what to give away, sell or let go." }
    - moment: "Filling the gaps"
      group: "Over time"
      today: "My outfits feel like they're lacking something, but I don't know what."
      steps:
        - { by: ai, step: "Claude looks across my wardrobe and suggests the few pieces that would tie the most outfits together.", req: R-06 }
        - { by: me, step: "I put the ones I like on my wishlist, and decide later whether to buy them." }
  keep_human:
    - what: "The final say on what I wear"
      why: "Style is personal. The AI suggests and rates; I decide."
    - what: "Shopping itself"
      why: "Browsing and finding something I love is part of the fun. The app only checks an item when I ask."
    - what: "What to give away or throw out"
      why: "The app shows what I wear least, but deciding what goes is mine."
    - what: "Correcting the tags"
      why: "Claude fills in the details, but I review each piece, because the wardrobe is only as useful as its tags."
    - what: "My face"
      why: "Every photo goes through a cropper before it's uploaded, so the AI only ever sees the clothes."
architecture:
  lanes:
    - { id: you, kind: you, name: "You", what: "What you do" }
    - { id: app, kind: app, name: "The app", what: "On your phone" }
    - { id: cloud, kind: cloud, name: "Behind the scenes", what: "Online services that store your wardrobe and run the stylist" }
    - { id: ai, kind: ai, name: "The AI", what: "Claude, which looks and suggests" }
  flows:
    - title: "Adding a garment"
      steps:
        - { lane: you, do: "Photograph a garment and crop the picture." }
        - { lane: app, do: "Lifts the garment off its background and straightens it.", tech: "ML Kit segmentation, on-device" }
        - { lane: cloud, do: "Stores the photo. Its arrival starts the tagging.", tech: "Supabase Storage, event-triggered function" }
        - { lane: ai, do: "Looks at the photo and fills in the tags, such as type, colours and season.", tech: "Claude Haiku, vision + structured output" }
        - { lane: cloud, do: "Saves the tags in your wardrobe.", tech: "Postgres row + pgvector embedding" }
        - { lane: app, do: "Shows the tagged garment, ready for you to check.", tech: "live database update" }
    - title: "Asking what to wear"
      steps:
        - { lane: you, do: "Ask for an outfit: “office, then dinner out”." }
        - { lane: app, do: "Sends your question to the stylist.", tech: "signed-in request to a hosted agent" }
        - { lane: cloud, do: "Starts the stylist and gives it tools to look things up.", tech: "agent on Vercel, SDK tool runner" }
        - { lane: ai, do: "Decides what it needs to know, such as the weather or your smart shoes.", tech: "Claude Sonnet, tool calls" }
        - { lane: cloud, do: "Looks it up in the forecast and your wardrobe.", tech: "tool results: weather, wardrobe search" }
        - { lane: ai, do: "Puts outfits together from clothes you own.", tech: "Claude Sonnet, final answer" }
        - { lane: cloud, do: "Checks each outfit is complete and real, and records what the request cost.", tech: "validation in code + stored trace" }
        - { lane: app, do: "Shows you the outfits to like or dislike." }
      note: "Steps 4 and 5 repeat until the stylist has seen enough to answer."
  overview:
    items:
      - zone: "Your phone"
        what: "Threadbook app"
        kind: app
        at: "1 / 1 / auto / 13"
        parts:
          - { name: "App screens", tech: "Expo, React Native, TypeScript" }
          - { name: "Photo clean-up", tech: "Google ML Kit, on-device" }
          - { name: "Photo cache", tech: "copies kept for fast browsing" }
      - link: "sign-in, photos, live updates"
        from: "Phone"
        to: "Supabase"
        dir: both
        at: "2 / 1 / auto / 6"
      - link: "outfit questions and answers"
        from: "Phone"
        to: "Vercel"
        dir: both
        at: "2 / 8 / auto / 13"
      - zone: "Supabase"
        what: "Data and background work"
        kind: cloud
        at: "3 / 1 / auto / 6"
        parts:
          - { name: "Accounts", tech: "sign-in + row-level security" }
          - { name: "Photo store", tech: "private bucket, expiring links" }
          - { name: "Wardrobe", tech: "Postgres + pgvector" }
          - { name: "Claude key", tech: "encrypted in Vault" }
          - { name: "Tagging", tech: "Edge Function, runs when a photo arrives" }
          - { name: "Find it online", tech: "Edge Function, looks up an item" }
          - { name: "Traces", tech: "steps, tokens, cost, time" }
      - link: "look-ups, traces"
        from: "Vercel"
        to: "Supabase"
        dir: both
        across: true
        at: "3 / 6 / auto / 8"
      - zone: "Vercel"
        what: "The hosted stylist and AI checks"
        kind: cloud
        at: "3 / 8 / auto / 13"
        parts:
          - { name: "Sign-in check", tech: "verifies the token, then reads your key" }
          - { name: "Two agents", tech: "stylist + outfit rater, SDK tool runner" }
          - { name: "Their tools", tech: "weather, wardrobe, photos, history" }
          - { name: "Outfit checks", tech: "plain code" }
          - { name: "Single requests", tech: "shopping, care labels, gaps" }
      - link: "photo in, tags out"
        from: "Supabase"
        to: "Anthropic"
        dir: both
        at: "4 / 1 / auto / 6"
      - link: "agent loop, single requests"
        from: "Vercel"
        to: "Anthropic"
        dir: both
        at: "4 / 8 / auto / 10"
      - link: "forecast"
        from: "Vercel"
        to: "Weather service"
        dir: both
        at: "4 / 11 / auto / 13"
      - zone: "Anthropic"
        what: "Claude API, on your own key"
        kind: ai
        at: "5 / 1 / auto / 11"
        parts:
          - { name: "Claude Haiku", tech: "tagging, care labels" }
          - { name: "Claude Sonnet", tech: "outfits, ratings, shopping" }
      - zone: "Weather"
        what: "Outside service"
        kind: other
        at: "5 / 11 / auto / 13"
        parts:
          - { name: "Forecast", tech: "by date" }
  terms:
    - name: "Agent"
      what: "An AI model that’s given a goal and some tools, and decides its own next step until the job is done."
      here: "There are two: the stylist, and the one that rates outfits. Both run in a loop through Anthropic’s SDK tool runner. Tagging, shopping checks, care labels and gap checks aren’t agents: each is one request with one answer."
    - name: "Tool"
      what: "One action an agent is allowed to ask for. The model asks, and ordinary code does the work and sends back the result."
      here: "Checking the weather, searching the wardrobe, opening photos and reading wear history. They’re built into the server’s own code, so it doesn’t need MCP."
    - name: "Hosted"
      what: "Running on a server on the internet, rather than on your phone."
      here: "The agents and single requests run on Vercel, and the data and tagging on Supabase. The phone sends proof that you’re signed in, and the server fetches your Claude key itself."
    - name: "Structured output"
      what: "Making the AI fill in a fixed form instead of replying in free text, so code can use the answer."
      here: "Haiku returns nearly 30 set fields for each garment."
    - name: "Embedding"
      what: "A list of numbers that captures what something is like, so a computer can find similar things."
      here: "Made from each garment’s tags by gte-small, a small open model, and searched with pgvector in Postgres."
    - name: "Row-level security"
      what: "Rules inside the database that decide which rows each person can see."
      here: "Every request is limited to your own wardrobe, even if a screen has a bug."
    - name: "Prompt caching"
      what: "Reusing the part of a request the AI has already read, at a lower price."
      here: "About 60% of the stylist’s input comes from the cache, at a tenth of the price."
    - name: "Trace"
      what: "A step-by-step record of what an AI request did."
      here: "Each model turn and tool call is stored with its tokens, cost and time."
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
| R-13 | AI answers are checked against a fixed test set whenever I change a prompt or model | Non-functional | Could |
| R-14 | Every AI request is traced: each step, tool call, token count, cost and time | Non-functional | Should |

## 4. Architecture

Your phone handles the camera, the screens and tidying up photos. The rest happens online: one service stores your wardrobe, another runs an AI stylist that can look through it. Your phone never talks to the AI directly.

{% include architecture.html %}

[Agent, tool, skill, MCP: what's the difference?]({{ '/small-print/' | relative_url }}#ai-terms) puts these side by side, with how I choose between them.

The same parts in more detail, for anyone who wants the technical version:

| Layer | Choice | Why | Status |
|---|---|---|---|
| App | Expo and React Native, built in the cloud with EAS | One TypeScript codebase, and a real installable app without Android Studio | Built |
| Accounts | Supabase sign-in, with row-level security | The database itself makes sure you only see your own clothes (R-12) | Built |
| Photos | A private Supabase storage bucket, with a copy cached on the phone | Photos open only through links that expire, and browsing stays fast | Built |
| Photo cut-outs | Google's ML Kit, on the phone | Lifts each garment off its background and straightens it, free and private | Built |
| Wardrobe | Postgres, with pgvector for searching by similarity | Garments, outfits and wear counts belong in a proper database | Built |
| Tagging | A Supabase function that runs when a photo arrives | You can photograph a pile of clothes without waiting for each one (R-01) | Built |
| Your Claude key | Encrypted in Supabase Vault | The phone can save a key but never read it back (R-09) | Built |
| Stylist agent | Anthropic's SDK tool runner, on Vercel | Outfit ideas and ratings (R-02, R-04) | Built |
| Single requests | One Claude call each, no agent | Shopping checks, care labels and wardrobe gaps (R-03, R-06, R-10) | Built |
| Tracing | A record of every step of every request, viewable in the app | To see what the agent did, what it cost and how long it took (R-14) | Built |
| Test sets | A fixed set of test questions, run on each change | To show whether a change made the answers better (R-13) | Later |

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

### Problems I solved along the way

- **Garments that tag themselves.** Saving a garment writes it as "tagging" first, so it appears at once. The photo arriving starts the tagging function, and the app listens for changes and fills the closet in as tags arrive. If tagging fails, the piece is flagged for review instead of silently missing details.
- **Correcting the AI.** Claude fills in nearly 30 fields. A small dot marks pieces I haven't reviewed yet, and my first save marks a piece "Reviewed".
- **Rules in code, not just in the prompt.** The stylist is told what makes a complete outfit, but code checks every outfit it returns too. One with a made-up garment, or with no shoes, never reaches the phone.
- **A tidy closet without the cloud.** Photos are cut out of their background on the phone, and straightened if they lie a little crooked. Claude still tags from the original photo, so colours stay true, and a switch shows the original if a cut-out goes wrong.
- **Privacy.** Every photo goes through the app's own cropper before upload, so faces can be cropped out (R-11).

### How it meets the non-functional requirements

- **R-08 (cost):** each person uses their own Claude key, and each task goes to the cheapest model that does it well (below). Every AI button shows an estimate before and the real cost after, and the settings page shows this month's spend by feature.
- **R-09 (keys):** your key is encrypted on the server, used only to run your own requests, and never sent back to the phone.
- **R-12 (privacy):** the rule that you only see your own wardrobe lives in the database, so a bug in a screen can't get round it.
- **R-14 (tracing):** each request stores every turn (model, tokens, how much came from the cache, cost, time) and every tool call (what it asked, what came back, how long it took). The app shows them as a timeline.

## 6. AI integration

Section 2 shows where AI is and isn't used, step by step. This section covers how: which models, why, and what it costs. The figures are averages from my own first 55 requests (18 to 23 December 2026), read from the app's run log. Some features have only a handful of runs so far, so treat their figures as rough.

> **Garment tagging → Claude Haiku, in the background.**
> Tagging happens for every photo, it's repetitive, and the answer is narrow. So it goes to a small model with a fixed answer format, and you check the result. It takes about 4 seconds and costs **$0.0006 a garment** (20 so far). At Sonnet's prices the same job would cost about 20 times as much. The same step turns the tags into an *embedding*, a list of numbers that lets the app find similar clothes, using a small open model (gte-small) that runs inside Supabase.
{: .ai-decision }

> **Outfit ideas and ratings → a Claude Sonnet agent with tools.**
> For *"what should I wear to a garden wedding on Saturday?"*, the agent checks the weather, searches the wardrobe, looks at a few photos, and sees what I wore last time. Sending my whole wardrobe with every question would cost more, and get worse as the wardrobe grows. An outfit ideas request averages **$0.019 in about 9 seconds**, and a rating **$0.022 in about 12 seconds**. Around 60% of their input comes from the prompt cache, at a tenth of the price. How this works is in [the small print]({{ '/small-print/' | relative_url }}#tools).
{: .ai-decision }

> **Not everything needs an agent.** A shopping check, a care label or a wardrobe gaps check needs one look, not a search, so each is a single request to Claude. A shopping check costs about $0.016, a gaps check about $0.015, and a care label, read by Haiku, under $0.001. The fuller materials check in the demo clip, which also weighs up whether the fabric is worth its price, goes to Sonnet instead, and that one cost about £0.01.
{: .ai-decision }

> **Token costs.** The first 55 requests cost **$0.77** in total. A busy month might be: tag 30 new garments, rate 30 outfits, ask for outfit ideas 20 times, check 8 things in shops and run 2 gap checks. That's about 30 × $0.0006 + 30 × $0.022 + 20 × $0.019 + 8 × $0.016 + 2 × $0.015 ≈ **$1.25 a month, roughly £1**, on your own key.
{: .ai-decision }

> **Checking it's any good.** For now, the traces show me what each request did, and I review every tag. Test sets for tagging and outfits are next on the list (R-13), to show whether Haiku is accurate enough, or whether some tags need a bigger model.
{: .ai-decision }

> **Where I deliberately didn't use AI.** Spend, wears per item and unworn clothes are sums, so the database does them. They're instant, free and always add up. Photo cut-outs use Google's ML Kit on the phone, with no language model.
{: .not-ai }

## 7. How I'd deploy this for a customer

The customer would be a clothing resale or rental business, or a personal-styling service, offering "know your wardrobe" to its members.
- **What I'd change:**
  - Sign-in through their existing accounts.
  - Their own Claude key on the server, with a monthly limit per member, instead of each person bringing a key.
  - Their stock added to the agent's search tool, so it suggests what to buy or rent to complete an outfit.
  - A proper email service for sign-in and password resets.
- **What I'd measure:**
  - Tag corrections per garment, which shows tagging quality.
  - Liked versus disliked suggestions.
  - Cost and time per request, from the traces.
  - Whether members wear more of what they own, from cost per wear over time.
- **What I'd add first:** an evaluation set built from reviewed garments, run on each change, so a prompt or model change can't quietly make tagging worse.
