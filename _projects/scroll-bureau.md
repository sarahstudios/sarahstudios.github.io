---
title: "Scroll Bureau"
tagline: "Turns time spent scrolling into its money equivalent, so you think twice before the next hour disappears."
order: 2
status: "Preparing for Google Play"
platform: "Android"
revised: 2026-12-08
stack: ["Android", "Usage Access (UsageStatsManager)", "Home-screen widget", "No internet permission", "TODO: framework"]
ai_used: false
thumbnail: /assets/media/scroll-bureau/thumb.svg
demo:
  video: /assets/media/scroll-bureau/demo.mp4
  apk: ""
  apk_note: ""
journey:
  moments:
    - moment: "Setting up"
      group: "Getting started"
      today: "My phone's screen-time report shows minutes, which feel free, so I ignore them."
      steps:
        - { by: me, step: "I enter my pay, as an annual salary or an hourly rate, and my currency.", req: R-01 }
        - { by: me, step: "I pick which apps to track and set a daily scroll allowance.", req: R-03 }
        - { by: me, step: "I grant Usage Access myself in Android Settings. The app can't grant it to itself.", req: R-08 }
    - moment: "Glancing at my phone"
      group: "Every day"
      today: "I pick up my phone without thinking, and an hour disappears."
      steps:
        - { by: app, step: "The widget on my home screen shows what today's scrolling has cost so far.", req: R-05 }
        - { by: me, step: "I decide whether it's worth opening Instagram." }
    - moment: "Reaching for Instagram"
      group: "Every day"
      today: "I open Instagram, in the app or in the browser if the app is locked."
      steps:
        - { by: me, step: "I can still open it. Nothing is blocked." }
        - { by: app, step: "The app works out today's cost from my time in the tracked apps and my hourly value.", req: R-02 }
    - moment: "Hitting a limit"
      group: "Every day"
      today: "A timer or lock kicks in, and I extend it or find a way round it."
      steps:
        - { by: app, step: "There's no lock to get round, just a running cost measured against my daily allowance.", req: R-04 }
        - { by: me, step: "I decide to stop, because money feels real in a way minutes don't." }
    - moment: "Looking back on my week"
      group: "Each week"
      today: "Days blur together, and I don't notice how much the scrolling adds up."
      steps:
        - { by: app, step: "The app shows a weekly total of the time I've spent in my tracked apps.", req: R-06 }
        - { by: me, step: "I see how my week added up, and decide whether to change anything." }
  keep_human:
    - what: "The decision to stop"
      why: "Understanding how much time I've spent, in terms of money, is what makes me pause to think whether to continue. The choice is always mine."
    - what: "My usage history"
      why: "The app reads up to a week of screen time from Android's own records, but never saves a copy of its own. Close the app and nothing about my habits has been written down."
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

How the moments behind my doomscrolling change with the app, and who does each step: plain app logic or me. There's no AI in this one, on purpose.

{% include journey.html %}

## 3. Requirements

| ID | Requirement | Type | Priority |
|---|---|---|---|
| R-01 | Enter my pay as an annual salary or an hourly rate, with weeks worked per year optional, and choose my currency | Functional | *TODO* |
| R-02 | See what today's scrolling in my tracked apps has cost me in money | Functional | *TODO* |
| R-03 | Choose which apps to track, from a picker showing real app names and icons | Functional | *TODO* |
| R-04 | Set a daily scroll allowance in minutes | Functional | *TODO* |
| R-05 | A home-screen widget showing today's cost | Functional | *TODO* |
| R-06 | See a weekly total of the time I've spent in my tracked apps | Functional | *TODO* |
| R-07 | A sample-data mode to try the app before granting any access | Functional | *TODO* |
| R-08 | Read screen time only through Android's Usage Access, which I grant myself and can revoke | Non-functional | *TODO* |
| R-09 | Keep no history of its own: read up to a week of screen time from Android's records, use it, then discard it | Non-functional | *TODO* |
| R-10 | No network access at all: the app doesn't declare the internet permission | Non-functional | *TODO* |
| R-11 | Settings survive a new phone, through Android's own backup to my Google account | Non-functional | *TODO* |
| R-12 | A publicly hosted privacy policy for the Play Store listing, served directly with no redirects | Compliance | Must |
| R-13 | Block or lock apps | Functional | Won't |
| R-14 | Accounts, analytics, ads or tracking | Non-functional | Won't |

## 4. Architecture

Everything happens on the phone. There's no server, no account and no network connection.

```mermaid
flowchart LR
  OS[Android usage stats<br/>Usage Access permission] -->|today's time in tracked apps| CALC[Cost calculation<br/>time x hourly value]
  SET[(Settings<br/>private app storage)] -->|pay, currency,<br/>allowance, tracked apps| CALC
  CALC --> UI[App screen]
  CALC --> W[Home-screen widget]
  SET -.->|Android's own backup| G[My Google account]
```

| Permission | What it's for | Notes |
|---|---|---|
| **Usage Access** (`PACKAGE_USAGE_STATS`) | Reading how long I've spent in the apps I track | A special permission I grant myself in Android Settings and can revoke at any time. The app can't grant it to itself. |
| **Installed apps list** | Showing real app names and icons in the app picker | The list is never stored or sent anywhere. |
| **Internet** | Not declared | Without it, the app is technically unable to connect to anything. |

> **Privacy you can check, not just a promise.** Because the app doesn't declare the internet permission, it can't send data anywhere, and anyone can confirm that from its permission list on their own phone. Screen time, up to the last week, is read from Android's own records when the app or widget refreshes, used for the numbers on screen, then discarded, so the app never builds up a history of its own.
{: .decision }

## 5. Solution design

The design choices that shaped it:

- **A nudge, not a wall.** Every block I'd tried had a workaround, so Scroll Bureau doesn't block anything. It shows the cost and leaves the choice to me (see *Design thinking* above).
- **Money, not minutes.** Pay goes in as an annual salary or an hourly rate, so the cost reflects what my own time is worth. *TODO: how a salary becomes an hourly figure, e.g. salary ÷ (weeks worked × hours per week).*
- **An allowance, not a limit.** A daily allowance gives a sense of "enough", without locking me out. *TODO: what happens when I go over it, e.g. the number changes colour?*
- **The widget does the nudging.** Seeing the cost on my home screen, before I even open Instagram, is where the money framing works best.
- **Sample-data mode.** People can see how it works with made-up numbers before deciding to grant Usage Access. It also helps Google Play reviewers check the app.
- **No history of its own, by design.** Android already keeps recent screen time, so the app reads up to a week of it when needed instead of storing its own copy. Less data means less to protect.

**Getting it onto Google Play** was part of the job too: writing the store listing's short and full descriptions, and hosting the privacy policy on GitHub Pages, because Play needs it served directly with no redirects.

## 6. AI integration

Section 2 shows every step is either plain app logic or me.

> **No AI in this app, on purpose.** The core is simple maths: time in my tracked apps multiplied by what my time is worth. Plain code does that instantly, the same way every time, offline and for free. A model would add cost and need my usage data to leave the phone, which the app is deliberately built never to do.
{: .not-ai }
