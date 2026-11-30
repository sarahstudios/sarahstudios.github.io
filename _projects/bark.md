---
title: "Bark"
tagline: "Impromptu meet-ups with friends: see who's nearby and up for it, right now."
order: 3
status: "Live web app · personal use"
platform: "Web (PWA)"
revised: 2026-11-30
stack: ["React", "Vite", "TypeScript", "Supabase", "Vercel", "Google APIs"]
ai_used: false
thumbnail: /assets/media/bark/thumb.svg
demo:
  gif: /assets/media/bark/demo.gif
  live: ""
  repo: ""
---

* TOC
{:toc}

## 1. Problem

> What's wrong with just using a group chat for spontaneous meet-ups? Who is the user: you, or your friend group?
{: .todo }

## 2. Requirements

| ID | Requirement | Type | Priority |
|---|---|---|---|
| R-01 | See which friends are nearby (Google location APIs) | Functional | *TODO* |
| R-02 | Get a notification when friends are up for meeting | Functional | *TODO* |
| R-03 | *TODO: location privacy: who sees it, and for how long* | Non-functional | Must |
| R-04 | *TODO* | | Won't |

## 3. Architecture

```mermaid
flowchart LR
  F[Friends' browsers] --> V[React app on Vercel]
  V --> G[Google location APIs]
  V --> S[(Supabase)]
  S -. planned .-> E[Edge Function<br/>web push with VAPID keys]
  E -. planned .-> F
```

## 4. Solution design

> Why React, Vite and TypeScript on Vercel with Supabase? Mention real problems you solved, e.g. Vercel's cache serving an old build, or recovering from merge conflicts. Next step: push notifications through Supabase Edge Functions and VAPID keys.
{: .todo }

## 5. AI integration

> *TODO: Is there any AI in Bark? If not, say why. If you're planning some (e.g. suggesting a place that suits everyone), describe it as a future decision with its cost and privacy trade-offs.*
{: .not-ai }
