---
layout: page
title: "The small print"
eyebrow: "Across all my apps"
tagline: "How I structure my apps: the options I choose between for storing your data and running the AI, why, and how I'd build them properly if one ever grew."
permalink: /small-print/
---

These are small apps I build for myself, and anyone curious is welcome to try them. Each one is built from a few architecture options, chosen around three principles:

- **Your private data belongs with you.** If an app doesn't need to connect you with other users, I'd rather you held your own data: on your phone, or inside apps you probably already have an account for, like Notion. A hobby app has no reason to keep your wardrobe, workouts or habits on my server.
- **Your AI, your choice.** You choose how the AI runs, from a free demo to your own key. That keeps my hobby sustainable, and lets you pick the AI you trust.
- **Your history stays yours.** When you bring your own AI, what you share with it sits in your own account and history, alongside the rest of your AI use.

And one more: **simple, but designed to grow.** If an app ever needed to support lots of people, I know how I'd build it properly. That's [at the end of this page](#grow).

## Jump to an app {#apps}

| App | Where your data lives | How the AI runs |
|---|---|---|
| [Ta-me-gotchi]({{ '/projects/tamegotchi/' | relative_url }}) | [On your phone](#on-phone) · [your own Notion 🧪](#notion) | [Bring your own key](#byok) · [inside Claude 🧪](#inside-claude) |
| [Closet Cat]({{ '/projects/closet-cat/' | relative_url }}) | [On your phone](#on-phone) | [On-device model](#on-device) for tagging · Claude through [my server](#my-key) for outfits |
| [Scroll Bureau]({{ '/projects/scroll-bureau/' | relative_url }}) | [On your phone](#on-phone) | No AI, on purpose |
| [Recipe Cabinet]({{ '/projects/recipe-cabinet/' | relative_url }}) | [Cloud, kept separate](#cloud-separate) | An LLM restyles recipes |
| [Bark]({{ '/projects/bark/' | relative_url }}) | [Cloud, shared](#cloud-shared) | No AI |

🧪 = experimental: options I'm exploring rather than shipping.

The question I ask for each app is whether its data needs to be **shared** between people or devices. If it doesn't, it stays with you.

## Data option 1: On your phone {#on-phone}

**Best for:** personal apps with nothing to share. **Used by:** Ta-me-gotchi, Closet Cat, Scroll Bureau.

Your data sits in the app's private storage on your phone. Android keeps this folder private to the app, so other apps can't read it, and it's removed if you uninstall.

```
/data/data/<app-package>/
├── databases/app.db   ← SQLite: the app's records
├── files/media/       ← photos and other files
└── cache/             ← temporary files, cleared by Android
```

- **Records live in SQLite**, the relational database built into every Android and iOS phone. It has tables, queries and joins, all held in a single file. No server, no hosting bill.
- **Photos live as files next to it.** Each image is saved in `files/media/` with a unique ID as its name, and the database holds a short relative path to it. Keeping images out of the database keeps it fast and lean. Closet Cat, for example, copies each new clothing photo out of the camera's temporary cache into its own folder.
- **Keys live in secure storage.** If you bring your own AI key, it's kept in the Android Keystore, the phone's encrypted credential store.
- **You hold the backup.** An optional export lets you back up or move your data yourself.

| App | What it stores | Why on the phone |
|---|---|---|
| Ta-me-gotchi | Food, exercise, health and cycle data | Health data is personal, and the app doesn't need to share it |
| Closet Cat | Clothes, photos, spend and wear history | A personal wardrobe has nothing to share, and the photos stay private |
| Scroll Bureau | Screen time and your hourly value | Usage data is personal, and the maths is simple enough to run on the phone |

## Data option 2: Your own Notion 🧪 {#notion}

**Best for:** apps where you want to *read back* your data, such as daily summaries, write-ups, journals and logs. **Exploring for:** Ta-me-gotchi.

Your data lives in **your own Notion workspace**, through a template I provide for each app. It's a place you already trust, already log into and can browse yourself, and I never see it. It's like bringing your own key, but for storage. There are three ways to connect it, each with a different level of polish.

### A. Template + your AI

1. Duplicate the app's template into your Notion.
2. Connect Notion to your AI through MCP (the Notion connector in Claude).
3. Chat as normal. Your AI reads and writes the template directly.

Nothing to install, and everything stays in your Notion and your own AI history. The interface is chat plus Notion.

### B. The app as a friendly interface

A designed app on top of the same template. It calls the Notion API with your Notion login, and the AI with your own key. It works phone first: the app keeps its own copy, works offline, and syncs to Notion in the background.

This is the most polished experience, built for daily use. A native phone app talks to Notion directly. A web version would need a small relay, because Notion's API isn't built to be called from a browser.

### C. A Claude artifact you own 🧪 {#notion-artifact}

The app's interface runs *inside Claude*, on the web or in the Claude phone app. It reads and writes your Notion through your own connector, and asks Claude for summaries.

1. **Copy the artifact code** from my GitHub.
2. **Ask your Claude to publish it** as your own artifact.
3. **Open it and follow the prompts.** If Notion isn't connected yet, the artifact walks you through it, then asks your permission before reading or writing.

One interface on any device, with nothing to install and nothing hosted by me. It's your own copy because artifacts that use connected apps can't be shared on a public link, so each person runs their own. Artifacts open inside the Claude app rather than installing as a phone app.

### Example: Ta-me-gotchi

Meals and workouts are logged as rows in *Food log* and *Workouts* databases, and the AI writes the week's summary and plan to a *Weekly plan* database. With option A you'd say *"Log today's 5k and update my pet"*. With B or C you'd tap a button, and your pet's mood would update from the same Notion data.

> **Always optional.** Data stays on your phone unless you choose to connect Notion.
{: .decision }

## Data option 3: Cloud, kept separate {#cloud-separate}

**Best for:** apps you use across devices. **Used by:** Recipe Cabinet.

Recipe Cabinet works across devices, so recipes need to sync through a cloud database. Each account only ever sees its own recipes.

## Data option 4: Cloud, shared {#cloud-shared}

**Best for:** apps where sharing between people is the point. **Used by:** Bark.

Bark shares live availability between friends in real time, so it needs a server and a login. It keeps as little as possible, for as short a time as possible. How I'd grow it is [at the end of this page](#grow).

## AI: you choose how it runs {#ai}

Running AI costs a little each time it's used. To keep these hobby apps sustainable, there are a few ways to use them, including free ones:

```mermaid
flowchart TD
  U[You open the app] --> Q{How do you want to use AI?}
  Q -->|Just looking| D[Demo mode<br/>sample data, recorded answers<br/>no cost]
  Q -->|Recent phone| N[On-device model<br/>e.g. Gemini Nano<br/>free, private]
  Q -->|Have your own key| K[Bring your own key<br/>Claude, Gemini or OpenRouter<br/>you pay, or use a free tier]
  Q -->|It's me| P[My own server key<br/>my login only<br/>monthly spend limit]
  Q -->|Uses Claude already| C[Inside Claude<br/>your own Claude plan<br/>and your own connectors]
```

### Demo mode {#demo}

Sample data and pre-recorded answers, for a quick look. Nobody pays, and nothing is sent anywhere.

### On-device model {#on-device}

A small model runs on the phone itself. It's free, private and works offline, so nothing leaves the device. It needs a recent phone, and a smaller model handles narrower tasks. Closet Cat uses one to tag each garment's type, colour and season.

### Bring your own key {#byok}

You add your own key for Claude, Gemini or OpenRouter, and you pay (or use a free tier). The app sends requests straight from your phone to the provider you chose, never through me. Free tiers have limits and may use your data for training. With a paid Claude key, Anthropic's API terms apply, and by default it doesn't train on API inputs or outputs.

### My own key {#my-key}

For me. My key lives only on my server, behind my login, with a monthly spend limit and a rate limit as a safety net. It never ships inside an app. Closet Cat's outfit suggestions work this way for me.

### Inside Claude 🧪 {#inside-claude}

For people who already use Claude. The app runs as an artifact in your own Claude account, so the AI runs on your Claude plan and your conversations stay in your own history. If it uses connected apps like Notion, it uses yours. See [option C above](#notion-artifact) for how you'd set up your own copy.

### What leaves your phone, and when {#what-leaves}

Storing data on your phone doesn't mean all AI happens there. Apart from the on-device model, AI providers run their models on their own servers, so anything you ask the AI is processed in the cloud. I keep that as small and deliberate as possible:

| Stays on your phone | Shared with your AI provider when you ask |
|---|---|
| The app's database | Only what the task needs, e.g. one photo or one day's log |
| Your photos and files | A short prompt describing the task |
| Your API key, in secure storage | Nothing else |

1. **You decide.** AI features run when you tap them.
2. **Lean and private.** Photos are resized, and their location and device details are removed before sending.
3. **Direct.** Requests go straight from your phone to the provider over HTTPS.
4. **Saved at home.** The answer is stored back on your phone.

> **Your key never leaves your phone except to reach your provider.** It's kept in Android's encrypted storage and sent only to the provider you chose, never to me.
{: .ai-decision }

## If one ever grew: how I'd build it properly {#grow}

Small is right for now. But if one of these apps needed to support lots of people, I'd build it differently. Bark is the clearest example, because it's the one that has to share data between people.

Today Bark is React, Vite and TypeScript on Vercel, with Supabase behind it and Google's location APIs. Here's how I'd grow it without starting again:

```mermaid
flowchart LR
  P[Phones and browsers] --> V[Vercel CDN<br/>static React app]
  P <--> RT[Supabase Realtime<br/>who's nearby, live]
  P --> EF[Edge Functions<br/>invites, rate limits]
  EF --> DB[(Postgres + PostGIS<br/>row-level security)]
  RT --- DB
  EF --> PUSH[Web push<br/>VAPID]
  CRON[Scheduled job] -->|deletes old locations| DB
```

| | Now: friends | Growing: thousands | Big: hundreds of thousands |
|---|---|---|---|
| **Finding who's nearby** | Simple distance check | Geo index (PostGIS) on location | Group people into map areas, so each search only checks nearby areas |
| **Live updates** | Realtime on one table | One channel per friend group | Approximate location only; more "I'm free" check-ins, fewer live updates |
| **Notifications** | Sent one by one | Queued and batched | A separate notification service, with limits per person |
| **Privacy** | Friends only (row-level security) | Locations deleted after a few hours | Approximate location by default; precise only when someone chooses to share it |
| **Cost** | Free tiers | Paid Supabase plan | Caching and read replicas; watch the cost per active user |

> **Privacy is built in from the start.** Bark keeps the least location data, for the shortest time, visible only to the friends someone chose. A scheduled job deletes old locations automatically, so nothing sensitive builds up.
{: .decision }

The same thinking would apply to the other apps. If Closet Cat or Ta-me-gotchi went public, I'd add:
- optional accounts, with encrypted backup so data stays private even on a server
- a shared AI service with a usage limit per person, and a way to pay for more
- the same on-phone-first design, so nobody *has* to hand over their data

> Check the Bark section matches how it works today, and how long you'd want locations kept. You could also add what you'd measure to know it's time for the next stage, e.g. number of active users or database load.
{: .todo }
