---
layout: page
title: "The small print"
eyebrow: "Across all my apps"
tagline: "How I structure my apps: the options I choose between for storing your data and running the AI, why, and how they scale when an app needs to."
permalink: /small-print/
---

These are small apps I build for myself, and anyone curious is welcome to try them. Each one is built from a few architecture options, chosen around three principles:

- **Your private data belongs with you.** If an app doesn't need to connect you with other users, I'd rather you held your own data: on your phone, or inside apps you probably already have an account for, like Notion. A hobby app has no reason to keep your wardrobe, workouts or habits on my server.
- **Your AI, your choice.** You choose how the AI runs: with your own key, or inside your own Claude. That keeps my hobby sustainable, and lets you pick the AI you trust.
- **Your history stays yours.** When you bring your own AI, what you share with it sits in your own account and history, alongside the rest of your AI use.

And one more: **simple, but designed to grow.** When an app needs to share data between people, it gets a proper production stack, as Bark already has. How it scales is [at the end of this page](#grow).

## Structure of each app {#apps}

| App | Where your data lives | How the AI runs |
|---|---|---|
| [Ta-me-gotchi]({{ '/projects/tamegotchi/' | relative_url }}) | [Your own Notion 🧪](#notion) | Claude, connected to your Notion via MCP, through [an app or a Claude artifact 🧪](#notion) |
| [Closet Cat]({{ '/projects/closet-cat/' | relative_url }}) | [Your own Notion 🧪](#notion) | [On-device model](#on-device) for tagging, on supported phones · Claude, connected to your Notion via MCP, for [outfit suggestions](#app-remembers) |
| [Scroll Bureau]({{ '/projects/scroll-bureau/' | relative_url }}) | [On your phone](#on-phone) | No AI needed |
| [Recipe Cabinet]({{ '/projects/recipe-cabinet/' | relative_url }}) | [Your own Notion 🧪](#notion) | Claude, connected to your Notion via MCP, restyles recipes into printable cards, through [an app or a Claude artifact 🧪](#notion) |
| [Bark]({{ '/projects/bark/' | relative_url }}) | [Cloud, shared](#cloud-shared) | No AI |

🧪 = experimental: options I'm exploring rather than shipping.

The question I ask for each app is whether its data needs to be **shared** between people. If it doesn't, it stays with you: on your phone, or in your own Notion, which also syncs it across your devices.

## Data option 1: On your phone {#on-phone}

**Best for:** personal apps with nothing to share. **Used by:** Scroll Bureau.

Your data sits in the app's private storage on your phone. Android keeps this folder private to the app, so other apps can't read it, and it's removed if you uninstall.

```
/data/data/<app-package>/
├── databases/app.db   ← SQLite: the app's records
├── files/media/       ← photos and other files
└── cache/             ← temporary files, cleared by Android
```

- **Records live in SQLite**, the relational database built into every Android and iOS phone. It has tables, queries and joins, all held in a single file. No server, no hosting bill.
- **Photos live as files next to it.** Each image is saved in `files/media/` with a unique ID as its name, and the database holds a short relative path to it. Keeping images out of the database keeps it fast and lean.
- **Keys live in secure storage.** If you bring your own AI key, it's kept in the Android Keystore, the phone's encrypted credential store.
- **You hold the backup.** An optional export lets you back up or move your data yourself.

| App | What it stores | Why on the phone |
|---|---|---|
| Scroll Bureau | Screen time and your hourly value | Usage data is personal, and the maths is simple enough to run on the phone |

## Data option 2: Your own Notion 🧪 {#notion}

**Best for:** apps where you want to *read back* your data, such as daily summaries, write-ups, journals and logs. **Planned for:** Ta-me-gotchi, Recipe Cabinet, Closet Cat.

Your data lives in **your own Notion workspace**, through a template I provide for each app. It's a place you already trust, already log into and can browse yourself, and I never see it. It's like bringing your own key, but for storage. There are three ways to connect it, each with a different level of polish.

### A. Template + your AI

1. Duplicate the app's template into your Notion.
2. Connect Notion to your AI through MCP (the Notion connector in Claude).
3. Chat as normal. Your AI reads and writes the template directly.

Nothing to install, and everything stays in your Notion and your own AI history. The interface is chat plus Notion.

### B. The app as a friendly interface

A designed app on top of the same template. You sign in to Notion once in the app, and add your own Claude key. The app then sends requests to Claude with Notion's MCP server attached, so Claude reads and writes your Notion over MCP, just as it does in chat.

This is the most polished experience, built for daily use, with room for things a web page can't do, like a home-screen pet and reminders.

### C. A Claude artifact you own 🧪 {#notion-artifact}

The app's interface runs *inside Claude*, on the web or in the Claude phone app. It reads and writes your Notion through your own connector, and asks Claude for summaries.

1. **Copy the artifact code** from my GitHub.
2. **Ask your Claude to publish it** as your own artifact.
3. **Open it and follow the prompts.** If Notion isn't connected yet, the artifact walks you through it, then asks your permission before reading or writing.

One interface on any device, with nothing to install and nothing hosted by me. It's your own copy because artifacts that use connected apps can't be shared on a public link, so each person runs their own. Artifacts open inside the Claude app rather than installing as a phone app.

### Example: Ta-me-gotchi

Meals and workouts are logged as rows in *Food log* and *Workouts* databases, and the AI writes the week's summary and plan to a *Weekly plan* database. With option A, you just tell your AI what you ate or did, such as *"I ran 5k this morning"*, and it replies and logs it for you. Options B and C add a Tamagotchi-style interface on top of the same Notion data: your pet reacts as you log, making tracking feel more like play than admin.

### Example: Recipe Cabinet

Each recipe is a page in a *Recipes* database, and Notion's page history keeps every version as you tweak it. Ask your AI *"Add my latest cookie recipe"* and it files it for you; ask for a style, like cosy cottage, and Claude restyles it into a printable card, keeping every quantity, temperature and timing exactly as you wrote it. Options B and C wrap the same data in a recipe-card interface for browsing and printing.

### Example: Closet Cat

Each garment is a page in a *Wardrobe* database, with its photo, tags, price and wear count, so Notion's gallery view becomes a browsable wardrobe. The app resizes each photo before uploading, keeping it well under Notion's 5 MB free-plan limit per file. It also keeps a cached copy on your phone, because Notion's photo links expire after about an hour. Closet Cat needs the camera, so it uses option B, the app.

> **Your workspace, your rules.** Your data sits in your own Notion, so you can browse, edit, export or delete it there at any time. I'm still experimenting with which interface works best, B or C, and both share the same template and prompts.
{: .decision }

## Data option 3: Cloud, shared {#cloud-shared}

**Best for:** apps where sharing between people is the point. **Used by:** Bark.

Bark shares live availability between friends in real time, so it needs a server and a login. It's already built on a production-grade stack:

| Layer | Choice |
|---|---|
| App | React, Vite and TypeScript, installable on your phone as a PWA |
| Hosting | Vercel, deploying from GitHub, with a global CDN |
| Accounts and data | Supabase: sign-in, a Postgres database, and row-level security so friends only see what they're allowed to |
| Live updates | Supabase Realtime, so friend requests appear instantly |
| Notifications | Web push from a Supabase Edge Function, using VAPID keys |
| Location | Google's location APIs |

It keeps as little as possible, for as short a time as possible. How it scales from here is [at the end of this page](#grow).

## AI: you choose how it runs {#ai}

Running AI costs a little each time it's used. To keep these hobby apps sustainable, you bring the main AI yourself, in one of two ways. On supported phones, a small model on the phone helps out with simple tasks for free. Just curious? Each project page has a demo recording, so there's nothing to set up.

```mermaid
flowchart TD
  U[You open the app] --> Q{How do you want to use AI?}
  Q -->|Have your own key| K[Bring your own key<br/>Claude, Gemini or OpenRouter<br/>you pay, or use a free tier]
  Q -->|Uses Claude already| C[Inside Claude<br/>your own Claude plan<br/>and your own connectors]
  K -.-> N[Plus, on supported phones:<br/>on-device model for small tasks<br/>e.g. Gemini Nano, free]
```

### Bring your own key {#byok}

You add your own key for Claude, Gemini or OpenRouter, and you pay (or use a free tier). The app talks directly to the provider you chose, so your requests go straight from your phone to them. Free tiers have limits and may use your data for training. With a paid Claude key, Anthropic's API terms apply, and by default it doesn't train on API inputs or outputs.

### Inside Claude 🧪 {#inside-claude}

For people who already use Claude. The app runs as an artifact in your own Claude account, so the AI runs on your Claude plan and your conversations stay in your own history. If it uses connected apps like Notion, it uses yours. See [option C above](#notion-artifact) for how you'd set up your own copy.

### Plus: an on-device model {#on-device}

A model on the phone can't handle everything, so it's never the only AI. It's always paired with a more powerful model like Claude, and takes the small, repeated tasks off its hands. Those tasks are free, private and work offline, because nothing leaves the device. This is only available if your phone can run local AI models:

| Model | What it does | Example phones |
|---|---|---|
| **Gemini Nano**, built into Android (through AICore and ML Kit's GenAI APIs) | Prompted much like Claude, with text or an image | Google Pixel 9 and Pixel 10 ranges, Samsung Galaxy Z Fold7, OnePlus 13 and 15, OPPO Find X8 and X9, Honor Magic 7 Pro |
| **Gemma**, Google's small open model, shipped inside the app | More open-ended tasks, but a larger download | Recent high-end phones with plenty of memory |

Google keeps an up-to-date list of phones that support Gemini Nano.

**Closet Cat's free tagger** uses this when it's available: it tags each new garment's type, colour and season on the phone. On other phones, tagging goes to Claude with your own key instead.

### On-device or Claude? {#which-model}

I match each task to the smallest model that can do it well.

| Use the on-device model when… | Use Claude when… |
|---|---|
| The task is small and repeated, like tagging every garment you add | The task needs reasoning across lots of information, like building an outfit from your whole wardrobe |
| A short, fixed answer is enough: a category, a colour, a yes or no | The answer needs judgement and explanation: why an outfit works for the occasion and the weather |
| It should be instant, free and work offline | Quality matters more than speed, and a few pence per request is worth it |
| The data is sensitive and needn't leave the phone | The task benefits from tools, like searching, checking history and looking at photos |

| Example | On-device | Claude |
|---|---|---|
| Closet Cat: tag a new garment's type, colour and season | ✓ (on supported phones) | Fallback on other phones |
| Closet Cat: *"What should I wear to a garden wedding?"* | | ✓ |
| Ta-me-gotchi: plan the week around my goals, social plans and cycle | | ✓ |

### The app remembers, the AI reasons {#app-remembers}

AI models don't remember anything between requests, whether they run on your phone or in the cloud. So your data always lives in the **app or your own Notion**, and the **AI** does the reasoning. There are two ways to connect them, depending on how much reasoning a task needs. Closet Cat's outfit suggestions are a good example of both.

#### Pattern 1: The app shortlists {#shortlist}

Best for quick, simple requests, and for smaller on-device models.

1. **The app searches** your *Wardrobe* database in Notion for likely pieces, such as winter tops and bottoms you haven't worn this week.
2. **It sends a short text list** of those items to the AI, not your photos.
3. **The AI picks** a combination and replies with the item IDs.
4. **The app shows** you the matching photos.

Each request stays small, so it's cheaper, faster and shares less of your data.

#### Pattern 2: Claude explores, with tools {#tools}

Best for advanced reasoning. Instead of the app guessing what's relevant, Claude gets **tools** to explore your wardrobe itself, and decides what it needs to see. For *"What should I wear to a garden wedding on Saturday?"*:

1. **Claude plans.** It checks the weather for Saturday and the dress code you mentioned.
2. **Claude searches.** It calls `search_wardrobe` for dresses, light jackets and smart shoes, and `get_wear_history` so it doesn't repeat what you wore to the last wedding.
3. **Claude looks.** For a few strong candidates, it calls `view_item` to see the actual photos, so it can judge colour, texture and how pieces work together.
4. **Claude refines.** If something's missing, like shoes that match the jacket, it searches again.
5. **Claude suggests** two or three outfits, explains why each works, and notes any gaps, without pushing you to buy.

Claude carries out these searches in your own Notion over MCP, reading only the garments and photos it asks for.

> **Why offer both.** The shortlist keeps simple requests cheap and works with small on-device models. Tools let Claude reason about style, occasion, weather and your history together, and look closer only where it matters. Either way, your wardrobe stays in your own Notion, and only what's needed is shared.
{: .ai-decision }

### What the AI sees, and when {#what-leaves}

Apart from the on-device model, AI models run on their providers' servers. So whenever you ask the AI for help, the details of that request are processed in the cloud. Here's what that looks like for each kind of app:

| Where your data lives | What the AI sees | Where the answer goes |
|---|---|---|
| **On your phone** | Only what the request needs, such as a few garment descriptions or one photo | Back into the app's database on your phone |
| **Your own Notion** (Ta-me-gotchi, Recipe Cabinet, Closet Cat) | The Notion pages it reads to answer, such as this week's food log or a few garments | Written back into your Notion |
| **Inside Claude** (artifacts) | The same as above, through your own Claude account | Your Notion, and your own Claude history |

Every app follows the same habits:

1. **You start it.** The AI only runs when you ask it to.
2. **Only what's needed.** Requests carry just the data the task needs, and photos are resized with their location and device details removed.
3. **A direct line.** Your phone or Claude talks straight to your AI provider over a secure connection, with nothing in between.

> **Your key is yours alone.** If you bring your own key, you enter it in the app's settings and it's stored on your device, where only the app can use it to connect to the provider you chose. It stays private to you, from the moment you add it.
{: .ai-decision }

## Built to grow: how Bark scales {#grow}

Bark is the app that has to share data between people, so it's already built the way I'd build a real product: Vercel, Supabase and a PWA. That foundation can keep growing without starting again:

How Bark is built today:

```mermaid
flowchart LR
  P[Phones and browsers<br/>installable PWA] --> V[Vercel CDN<br/>React + Vite app]
  P --> SB[Supabase<br/>sign-in, database,<br/>row-level security]
  P --> G[Google location APIs<br/>who's nearby]
  SB --> RT[Supabase Realtime<br/>friend requests, live]
  SB --> EF[Supabase Edge Function<br/>web push with VAPID]
  EF --> P
```

How it would scale from here, without starting again:

| | Now: built | Growing: thousands | Big: hundreds of thousands |
|---|---|---|---|
| **Finding who's nearby** | Google location APIs | A geo index in the database, so nearby searches stay fast | Group people into map areas, so each search only checks nearby areas |
| **Live updates** | Supabase Realtime for friend requests | One live channel per friend group | Approximate location only; more "I'm free" check-ins, fewer live updates |
| **Notifications** | Web push (VAPID) sent by a Supabase Edge Function | Queued and batched | A separate notification service, with limits per person |
| **Privacy** | Friends only, enforced by row-level security | Old locations deleted automatically after a few hours | Approximate location by default; precise only when someone chooses to share it |
| **Cost** | Free tiers | Paid Supabase plan | Caching and read replicas; watch the cost per active user |

> **Privacy is built in from the start.** Bark keeps the least location data, for the shortest time, visible only to the friends someone chose. As it grows, a scheduled job would delete old locations automatically, so nothing sensitive builds up.
{: .decision }

The same thinking would apply to the other apps. If Closet Cat or Ta-me-gotchi went public, I'd add:
- optional accounts, with encrypted backup so data stays private even on a server
- a shared AI service with a usage limit per person, and a way to pay for more
- the same your-data-stays-with-you design, so nobody *has* to hand over their data

> Decide how long you'd want locations kept. You could also add what you'd measure to know it's time for the next stage, e.g. number of active users or database load.
{: .todo }
