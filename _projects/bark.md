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
journey:
  moments:
    - moment: "An hour to kill"
      today: "I eat lunch alone near a client's office, not knowing a friend works next door."
      steps:
        - { by: app, step: "I can see which friends are nearby.", req: R-01 }
        - { by: me, step: "I choose whether to say hi." }
    - moment: "Free and up for it"
      today: "Nobody knows I'm free, so the moment passes."
      steps:
        - { by: app, step: "Friends get a notification that I'm up for meeting.", req: R-02 }
        - { by: me, step: "They decide whether to come." }
    - moment: "Inviting different groups"
      today: "I message people one by one, or start an awkward new group chat for people who don't know each other."
      steps:
        - { by: app, step: "I send one invite across friend groups and see who's coming in one place.", req: R-05 }
  keep_human:
    - what: "Choosing who to meet"
      why: "Friendships aren't something to optimise. The app shows who's around; I decide who to see."
    - what: "Sharing my location"
      why: "I decide when my location is shared, and with whom."
---

* TOC
{:toc}

## 1. Problem

Last year, I was visiting a client's office in Holborn over multiple weeks for a new project kick off. During lunchtimes, I ate solo in the nearby wasabi. It was only much later during a catch up with a university friend (that I really don't see enough, and would love to see more) that I find out his office was right next to my clients. I lamented over the missed opportunity to catch up with my friend, when I was lunching alone anyway!

I'd love a way for more impromptu meetups, especially in larger cities like London. There are certainly moments where I have had an hour to kill before I catch a train or attend an event, had a solo lunch whilst in the office, had a free evening after work. That is an opportunity to have a quick catch up, if others happened to be free or nearby.

Arranging meetups also requires quite a bit of effort right now. I have to message individual people (unless there is a whatsapp group chat), but not all my friends are in the same friendship group, and I don't want to create a new whatsapp group chat to combine together people who don't know each other just for a small get together. I'd love to be able to send the same invite to different groups of friends, and then see all the responses of who is attending/ not attending. 

I'd consider my problem solved if:
- I meet up with friends during my free moments, when previously I would have been alone
- I manage to see friends more frequently in a more spontaneous way
- It is easier for me to send invites and see who is coming to events where it spans multiple friendship groups who may not know each other

## 2. Today vs. with Bark

How those missed-meetup moments change with the app, and who does each step: plain app logic or me.

{% include journey.html %}

> Check these match how Bark works, and the Kept human cards. R-05 (one invite across friend groups) is new: it comes from your problem statement but was missing from the requirements, so set its priority.
{: .todo }

## 3. Requirements

| ID | Requirement | Type | Priority |
|---|---|---|---|
| R-01 | See which friends are nearby (Google location APIs) | Functional | *TODO* |
| R-02 | Get a notification when friends are up for meeting | Functional | *TODO* |
| R-03 | *TODO: location privacy: who sees it, and for how long* | Non-functional | Must |
| R-04 | *TODO* | | Won't |
| R-05 | Send one invite to friends across different groups and see who is coming in one place | Functional | *TODO* |

## 4. Architecture

```mermaid
flowchart LR
  F[Friends' browsers] --> V[React app on Vercel]
  V --> G[Google location APIs]
  V --> S[(Supabase<br/>sign-in, database,<br/>row-level security)]
  S --> RT[Realtime<br/>friend requests]
  RT --> F
  S --> E[Edge Function<br/>web push with VAPID keys]
  E --> F
```

## 5. Solution design

> Why React, Vite and TypeScript on Vercel with Supabase? Mention real problems you solved, e.g. Vercel's cache serving an old build, or recovering from merge conflicts. You could also mention building push notifications with a Supabase Edge Function and VAPID keys.
{: .todo }

## 6. AI integration

Section 2 shows every step is either plain app logic or me. This section covers why there's no AI.

> *TODO: Is there any AI in Bark? If not, say why. If you're planning some (e.g. suggesting a place that suits everyone), describe it as a future decision with its cost and privacy trade-offs.*
{: .not-ai }
