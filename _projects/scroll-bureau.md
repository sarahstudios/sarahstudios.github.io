---
title: "Scroll Bureau"
tagline: "Turns time spent scrolling into its money equivalent, so you think twice before the next hour disappears."
order: 2
status: "Preparing for Google Play"
platform: "Android"
revised: 2026-11-30
stack: ["TODO: framework", "Google Play", "GitHub Pages (privacy policy)"]
ai_used: false
thumbnail: /assets/media/scroll-bureau/thumb.svg
demo:
  video: /assets/media/scroll-bureau/demo.mp4
  apk: ""
  apk_note: ""
journey:
  moments:
    - moment: "Reaching for Instagram"
      today: "I open Instagram, in the app or in the browser if the app is locked."
      future:
        - { by: me, step: "I can still open it. Nothing is blocked." }
        - { by: app, step: "The app shows what today's scrolling has cost me in money.", req: R-02 }
    - moment: "Hitting a limit"
      today: "A timer or lock kicks in, and I extend it or find a way round it."
      future:
        - { by: app, step: "There's no limit to get round, just a running cost that keeps adding up.", req: R-02 }
        - { by: me, step: "I decide to stop, because money feels real in a way minutes don't." }
    - moment: "Seeing my screen time"
      today: "My phone tells me how many minutes I've spent, and I scroll straight past it."
      future:
        - { by: me, step: "I set my own hourly value.", req: R-01 }
        - { by: app, step: "My scrolling time is turned into money using that value.", req: R-02 }
  keep_human:
    - what: "The decision to stop"
      why: "That's the whole point. The app shows the cost; it never blocks me or decides for me."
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

### Design thinking

Everything I'd tried so far was a **block**: the phone in another room, the app timer, the browser limit. And every block had a workaround, so I found it. Making scrolling harder doesn't work for me, because I just put the effort into getting round it.

So rather than stopping me, the app should make me **want** to stop. It's a nudge, not a wall.

The nudge is money. Time is money and money is time: an hour spent scrolling is an hour of wages I'll never get back. Screen-time reports already tell me "2h 14m", and I scroll straight past it. Minutes feel free. **£40** doesn't.

It's the same trick as a gym membership. Paying for it is what gets you through the door, because nobody likes wasting money. Scroll Bureau shows me what my scrolling has cost so I feel that same pinch, and there's no setting to switch off or workaround to find, because it isn't stopping me from doing anything.

## 2. Today vs. with Scroll Bureau

How the moments behind my doomscrolling change with the app, and who does each step: plain app logic or me. There is no AI in this one, on purpose.

{% include journey.html %}

> Check these match how you use it. Is there anything else you would keep for yourself, e.g. your scrolling data never leaving your phone?
{: .todo }

## 3. Requirements

| ID | Requirement | Type | Priority |
|---|---|---|---|
| R-01 | Set my own hourly value | Functional | *TODO* |
| R-02 | See what today's scrolling has "cost" me | Functional | *TODO* |
| R-03 | Publicly hosted privacy policy for the Play Store listing, served directly with no redirects | Compliance | Must |
| R-04 | *TODO: what usage data is read, and where it's stored* | Non-functional | |
| R-05 | *TODO* | | Won't |

## 4. Architecture

> Which Android API gives you scroll or usage time, and what permission does it need? A short permissions table reassures people for an app that reads usage data.
{: .todo }

## 5. Solution design

> Key design choices: how usage is measured, how the money figure is calculated and shown, and the go-to-market work (Play Store descriptions and the privacy policy hosted on GitHub Pages).
{: .todo }

## 6. AI integration

Section 2 shows every step is either plain app logic or me. This section covers why there's no AI.

> **No AI in this app, on purpose.** *TODO: say why, e.g. the core is simple maths on usage data. That's predictable, private, works offline and costs nothing to run. A model would add cost and send personal usage data off the phone for no benefit.*
{: .not-ai }
