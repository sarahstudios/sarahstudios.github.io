---
layout: page
title: "The small print"
eyebrow: "Across all my apps"
tagline: "Why my apps are small on purpose: your data stays with you, you choose how to run the AI, and here's how I'd build them properly if one ever grew."
permalink: /small-print/
---

These are small apps I build for myself, and anyone curious is welcome to try them. That shapes a few deliberate choices:

- **No big shared database.** I don't want to hold everyone's data, so most apps keep it on your phone.
- **No accounts unless an app needs them.** Only apps that share between people, like Bark, have a login.
- **You choose your AI.** Try the demo, use a free model, or plug in your own key.
- **Simple, but designed to grow.** If an app ever needed to support lots of people, I know how I'd build it properly. That's at the end of this page.

## 1. Your data stays with you

The question I ask for each app is whether its data needs to be **shared** between people or devices. If it doesn't, it stays on the phone.

| App | What it stores | Where it lives | Why |
|---|---|---|---|
| [Ta-me-gotchi]({{ '/projects/tamegotchi/' | relative_url }}) | Food, exercise, health and cycle data | **On your phone only** | Health data is personal. Many people wouldn't be comfortable handing it to someone else's server, and the app doesn't need to share it. |
| [Closet Cat]({{ '/projects/closet-cat/' | relative_url }}) | Clothes, photos, spend and wear history | **On your phone only** | A personal wardrobe has nothing to share, and the photos stay private. |
| [Scroll Bureau]({{ '/projects/scroll-bureau/' | relative_url }}) | Screen time and your hourly value | **On your phone only** | Usage data is personal, and the maths is simple enough to run on the phone. |
| [Recipe Cabinet]({{ '/projects/recipe-cabinet/' | relative_url }}) | Recipes and their versions | **Cloud, each person's data kept separate** | It works across devices, so recipes need to sync. Each account only ever sees its own recipes. |
| [Bark]({{ '/projects/bark/' | relative_url }}) | Friends, invites and live location | **Cloud, shared between friends** | Sharing between people in real time is the whole point, so it needs a server. It keeps as little as possible, for as short a time as possible. |

> **On-phone apps** use a local database with an optional export, so you can back up or move your data yourself. No server, no hosting bill, and your data never reaches me.
{: .decision }

### Or keep it in your own Notion

For apps where you'd like to see and edit your data outside the app, it could sync to **your own Notion workspace** instead of my server. The app reads and writes there, and I never see it. It's like bringing your own key, but for storage.

- **Connect once:** either paste a Notion token into the app's settings, or tap "Connect Notion" and choose which pages to share.
- **A ready-made template:** you duplicate a Notion template with the right databases, so the app knows where to read and write.
- **Phone first:** the app keeps working from its copy on your phone, even offline, and syncs to Notion in the background.
- **Always optional:** data stays on your phone unless you choose to connect Notion.

This is an idea I'm exploring for [Ta-me-gotchi]({{ '/projects/tamegotchi/' | relative_url }}), not built yet.

## 2. You bring the AI

Running AI costs a little each time it's used. To keep these hobby apps sustainable, there are a few ways to use them, including free ones:

```mermaid
flowchart TD
  U[You open the app] --> Q{How do you want to use AI?}
  Q -->|Just looking| D[Demo mode<br/>sample data, recorded answers<br/>no cost]
  Q -->|Recent phone| N[On-device model<br/>e.g. Gemini Nano<br/>free, private]
  Q -->|Have your own key| K[Bring your own key<br/>Claude, Gemini or OpenRouter<br/>you pay, or use a free tier]
  Q -->|It's me| P[My own server key<br/>my login only<br/>monthly spend limit]
  Q -->|Uses Claude already| C[Inside Claude<br/>their own Claude plan<br/>and their own connectors]
```

| Option | Who pays | Good for | Trade-offs |
|---|---|---|---|
| **Demo mode** | Nobody | A quick look | Not your own data; answers are pre-recorded |
| **On-device model** | Nobody | Private, offline, simple tasks | Only on recent phones; a smaller model gives simpler answers |
| **Bring your own key** | You (or a free tier) | Using the full app | You need to create a key; free tiers have limits and may use your data for training |
| **My own key** | Me | Me | Locked to my login, with a spend limit as a safety net |
| **Inside Claude** | The user's own Claude plan | People who already use Claude | A web version inside Claude, not the phone app; needs a Claude account (a paid plan for saving and connected tools) |

### Or run it inside Claude

Claude can host small AI apps as shareable **artifacts**. Someone opens the link with their own Claude account, and any AI use counts against *their* plan, not mine, with no keys to manage. Artifacts can also use connected apps, and each person connects their own, such as their own Notion.

So an app's structure could live inside Claude, with each person bringing their own model, their own storage and their own tools, while I host nothing. This is an idea I'm exploring for [Ta-me-gotchi]({{ '/projects/tamegotchi/' | relative_url }}), not built yet.

> **Your key never leaves your phone.** It's kept in Android's encrypted storage and sent only to the provider you chose, never to me. My own key lives only on my server, never inside an app.
{: .ai-decision }

## 3. If one ever grew: how I'd build it properly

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
