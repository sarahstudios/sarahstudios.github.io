---
title: "Scroll Bureau"
tagline: "Turns time spent scrolling into its money equivalent, so you think twice before the next hour disappears."
order: 2
status: "Preparing for Google Play"
platform: "Android"
revised: 2026-11-30
stack: ["TODO: framework", "Google Play", "GitHub Pages (privacy policy)"]
ai_used: false
thumbnail: /assets/media/scroll-bureau/thumb.png
demo:
  video: /assets/media/scroll-bureau/demo.mp4
  apk: ""
  apk_note: ""
---

* TOC
{:toc}

## 1. Problem Statement from Client (aka Myself)

I really struggle with doomscrolling on Instagram. I have tried various methods to kick the habit:
1. I place my phone outside my bedroom so I don't scroll late at night/ when I wake up during the night/ first thing when I wake up. Unfortunately it doesn't stop me from scrolling during the day
2. I tried to use the google pixel digital wellness, where it locks me out the app after a certain amount of time. I soon got used to extending the time limit even though the route to do it was long. I then started using the browser to access instagram
3. I set a time limit of chrome on instagram to cut access to the page after 30 minutes. Sometimes this browser restriction doesn't work and I end up browsing for a long time

I seem to be able to bypass restrictions, so I need another option to try and stop me. 
I really want to stop wasting my time. I don't have that many hours to myself outside of work, and I feel like I'm throwing all my spare time away in an extremely unhealthy way!

**1b. Design idea thought process**
Time is money and money is time. An hour spent scrolling is an hour of wages thrown away. Screen-time reports show minutes, and people ignore them. Putting a price on that time is meant to make people stop and think before opening the feed again.

In the same way that a gym membership guilt trips people to go to the gym because it pulls them by the purse strings - this app will show the price of the doomscrolling to guilt trip myself into reducing my doomscrolling time.

## 2. Requirements

| ID | Requirement | Type | Priority |
|---|---|---|---|
| R-01 | Set my own hourly value | Functional | *TODO* |
| R-02 | See what today's scrolling has "cost" me | Functional | *TODO* |
| R-03 | Publicly hosted privacy policy for the Play Store listing, served directly with no redirects | Compliance | Must |
| R-04 | *TODO: what usage data is read, and where it's stored* | Non-functional | |
| R-05 | *TODO* | | Won't |

## 3. Architecture

> Which Android API gives you scroll or usage time, and what permission does it need? A short permissions table reassures people for an app that reads usage data.
{: .todo }

## 4. Solution design

> Key design choices: how usage is measured, how the money figure is calculated and shown, and the go-to-market work (Play Store descriptions and the privacy policy hosted on GitHub Pages).
{: .todo }

## 5. AI integration

> **No AI in this app, on purpose.** *TODO: say why, e.g. the core is simple maths on usage data. That's predictable, private, works offline and costs nothing to run. A model would add cost and send personal usage data off the phone for no benefit.*
{: .not-ai }
