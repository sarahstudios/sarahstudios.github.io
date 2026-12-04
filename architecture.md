---
layout: page
title: "Architecture"
eyebrow: "Across all my apps"
tagline: "Where each app's data lives, who pays for the AI, and how I'd scale things up if lots of people used them."
permalink: /architecture/
---

These apps are built for me, so most of them don't need to handle thousands of people. But I design every one as if it might, then choose the simplest setup that fits. This page explains those choices across all the apps in one place.

## 1. My principles

- **Put data where it belongs.** Personal data stays on the person's phone unless the app genuinely needs to share it.
- **Each person pays for their own AI.** I don't want to pay for other people's usage, and nobody should be locked into one provider.
- **Use the simplest tool that works.** Plain code where it's enough, a small on-device model where it's enough, and a large model only where it earns its place.
- **Design for scale, build for now.** Each app could grow without a rewrite, but I don't build for millions of users on day one.

## 2. Where each app's data lives

The main question for each app is whether its data needs to be **shared** between people or devices. If not, it stays on the phone.

| App | What it stores | Where it lives | Why |
|---|---|---|---|
| [Ta-me-gotchi]({{ '/projects/tamegotchi/' | relative_url }}) | Food, exercise, health and cycle data | **On the phone only** | Health data is personal. Many people wouldn't be comfortable handing it to someone else's server, and the app doesn't need to share it. |
| [Closet Cat]({{ '/projects/closet-cat/' | relative_url }}) | Clothes, photos, spend and wear history | **On the phone only** | It's a personal wardrobe with nothing to share, and the photos stay private. |
| [Scroll Bureau]({{ '/projects/scroll-bureau/' | relative_url }}) | Screen time and my hourly value | **On the phone only** | Usage data is personal, and the maths is simple enough to run on the phone. |
| [Recipe Cabinet]({{ '/projects/recipe-cabinet/' | relative_url }}) | Recipes and their versions | **Cloud, each person's data kept separate** | It works across devices, so recipes need to sync. Each account only ever sees its own recipes. |
| [Bark]({{ '/projects/bark/' | relative_url }}) | Friends, invites and live location | **Cloud, shared between friends** | The whole point is sharing between people in real time, so it needs a server. It holds the least data possible, for the shortest time. |

> **On-phone apps** use a local database (Room / SQLite) with an optional export, so people can back up or move their data themselves. No server, no hosting cost, and nobody's data ever reaches me.
{: .decision }

## 3. Who pays for the AI

Model calls cost money per use. Each app supports up to four ways of running its AI, so I only ever pay for my own use.

```mermaid
flowchart TD
  U[Someone opens the app] --> Q{How do they want to use AI?}
  Q -->|Just looking| D[Demo mode<br/>sample data, recorded answers<br/>no cost]
  Q -->|Recent phone| N[On-device model<br/>e.g. Gemini Nano<br/>free, private]
  Q -->|Has their own key| K[Bring your own key<br/>Claude, Gemini or OpenRouter<br/>they pay, or use a free tier]
  Q -->|It's me| P[My Supabase proxy<br/>my Claude key, my login only<br/>monthly spend limit]
```

| Option | Who pays | Good for | Trade-offs |
|---|---|---|---|
| **Demo mode** | Nobody | Recruiters and quick looks | Not their own data; answers are pre-recorded |
| **On-device model** | Nobody | Private, offline, simple tasks | Only on recent phones; smaller model, simpler answers |
| **Bring your own key** | The user (or a free tier) | Anyone who wants the full app | They need to create a key; free tiers have limits and may use their data for training |
| **My proxy** | Me | Me | Locked to my login, with a spend limit as a safety net |

> **Keys never leave the phone.** A user's own key is stored in Android's encrypted storage and sent only to the provider they chose. It never touches my server. My own Claude key lives only in a Supabase Edge Function, never inside an app.
{: .ai-decision }

## 4. Scaling Bark to lots of people

Bark is the one app that genuinely has to share data between people, so it's the one I'd have to scale. Today it's React, Vite and TypeScript on Vercel, with Supabase behind it and Google's location APIs. Here's how I'd grow it without a rewrite.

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
| **Finding who's nearby** | Simple distance check | Geo index (PostGIS) on location | Group people into map areas, so each query only checks nearby areas |
| **Live updates** | Realtime on one table | One channel per friend group | Share approximate location only; rely less on live updates and more on "I'm free" check-ins |
| **Notifications** | Sent one by one | Queued and batched | Separate notification service, with limits per person |
| **Privacy** | Friends only (row-level security) | Location deleted after a few hours | Coarse location by default; precise only when someone chooses to share it |
| **Cost** | Free tiers | Paid Supabase plan | Read replicas and caching; watch cost per active user |

> **Privacy is designed in from the start.** Bark keeps the least location data, for the shortest time, visible only to the friends someone chose. A scheduled job deletes old locations automatically, so there's nothing sensitive building up over time.
{: .decision }

> Check this matches how Bark works today, and how long you'd want locations kept. If you'd like, add a line on what you'd measure to know it's time to move to the next stage, e.g. number of active users or database load.
{: .todo }
