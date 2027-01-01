---
title: "Scroll Bureau"
tagline: "Turns time spent scrolling into its money equivalent, so you think twice before the next hour disappears."
order: 2
status: "In closed testing on Google Play"
platform: "Android"
revised: 2026-12-21
stack: ["Kotlin", "Jetpack Compose", "Glance widget", "WorkManager", "DataStore", "Usage Access (UsageStatsManager)"]
ai_used: false
thumbnail: /assets/media/scroll-bureau/thumb.svg
card:
  status: "In closed testing on Google Play"
  colour: "#e3eeee"
  screen: /assets/media/scroll-bureau/home-card.jpg  # An app screen, shown in a phone on the home page
  living: count  # The total counts up to the one in the screenshot
  total: 140.46
demo:
  video: /assets/media/scroll-bureau/demo.mp4
  poster: /assets/media/scroll-bureau/poster.jpg
  apk: "https://github.com/sarahstudios/sarahstudios.github.io/releases/download/scroll-bureau-v1.0/scroll-bureau-v1.0.apk"
  apk_sha256: "c9cbe1b0c42f892b428852de1e9747254a5ae2febaf5e5b845f5e92be6b85002"
  apk_note: "Version 1.0 for Android 8.0 and later, signed by Google Play. Allow installs from your browser when your phone asks."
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
        - { by: app, step: "There's no lock to get round. If I go over my daily allowance, the bar turns red and shows how much time and money I've gone over by.", req: R-04 }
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
architecture:
  lanes:
    - { id: you, kind: you, name: "You", what: "What you do and see" }
    - { id: app, kind: app, name: "Scroll Bureau", what: "The app" }
    - { id: android, kind: other, name: "Android", what: "Your phone’s own system" }
  flows:
    - title: "From minutes to money, all on your phone"
      steps:
        - { lane: you, do: "Enter your pay, pick the apps to track, and give permission to read your screen time." }
        - { lane: app, do: "Saves your settings in its own private storage.", tech: "DataStore, app-private storage" }
        - { lane: android, do: "Counts the time you spend in each app, as it already does for every phone.", tech: "UsageStatsManager" }
        - { lane: app, do: "Reads today’s minutes and multiplies them by what your time is worth.", tech: "Kotlin, on-device calculation" }
        - { lane: you, do: "See what today’s scrolling cost, in the app or on your home screen.", tech: "Jetpack Compose + Glance widget" }
      note: "If you use Android’s own backup, it can keep a copy of your settings in your Google account. Scroll Bureau itself sends nothing."
  overview:
    items:
      - zone: "Android"
        what: "Your phone’s own system"
        kind: other
        at: "1 / 1 / auto / 5"
        parts:
          - { name: "Screen-time records", tech: "UsageStatsManager" }
          - { name: "Permission", tech: "Usage Access" }
      - link: "time in tracked apps"
        from: "Android"
        to: "Scroll Bureau"
        dir: right
        across: true
        at: "1 / 5 / auto / 7"
      - zone: "Scroll Bureau"
        what: "The app, in native Kotlin"
        kind: app
        at: "1 / 7 / auto / 13"
        parts:
          - { name: "App screens", tech: "Jetpack Compose" }
          - { name: "Home-screen widget", tech: "Glance" }
          - { name: "Cost calculation", tech: "minutes × hourly value" }
          - { name: "Background work", tech: "WorkManager" }
          - { name: "Settings", tech: "DataStore, app-private" }
      - link: "settings, only through Android’s own backup"
        from: "Scroll Bureau"
        to: "Google account"
        dir: down
        at: "2 / 7 / auto / 13"
      - zone: "Your Google account"
        what: "Outside the phone"
        kind: cloud
        at: "3 / 7 / auto / 13"
        parts:
          - { name: "Backup", tech: "settings only, never screen time" }
  terms:
    - name: "On-device"
      what: "Everything runs on the phone, with nothing sent to a server."
      here: "There’s no backend, no account and no network connection to secure."
    - name: "Usage Access"
      what: "The Android permission that lets an app read your screen time. Only you can switch it on, and you can switch it off at any time."
      here: "A special permission, `PACKAGE_USAGE_STATS`, granted in Android Settings rather than in a pop-up."
    - name: "System API"
      what: "A part of Android that apps can ask for information."
      here: "`UsageStatsManager` already keeps recent screen time, so the app reads it and never stores a copy."
    - name: "Native app"
      what: "An app built with the phone system’s own tools, rather than a website in a wrapper."
      here: "Kotlin, with Jetpack Compose for screens, Glance for the widget and WorkManager for background work."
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
| R-01 | User can enter their pay as an annual salary or an hourly rate, with weeks worked per year optional, and choose their currency | Functional | Must |
| R-02 | User can see what today's scrolling in their tracked apps has cost them in money | Functional | Must |
| R-03 | User can choose which apps to track, from a picker showing real app names and icons | Functional | Must |
| R-04 | User can set a daily scroll allowance in minutes | Functional | Should |
| R-05 | User can see today's cost on a home-screen widget | Functional | Should |
| R-06 | User can see a weekly total of the time they've spent in their tracked apps | Functional | Could |
| R-07 | User can try the app in a sample-data mode before granting any access | Functional | Must |
| R-08 | Screen time is read only through Android's Usage Access, which the user grants themselves and can revoke | Non-functional | Must |
| R-09 | A publicly hosted privacy policy for the Play Store listing, served directly with no redirects | Compliance | Must |
| R-10 | Accounts, analytics, ads or tracking | Non-functional | Won't |

## 4. Architecture

Everything happens on the phone. There's no server, no account and no network connection.

{% include architecture.html %}

| Permission | What it's for | Notes |
|---|---|---|
| **Usage Access** (`PACKAGE_USAGE_STATS`) | Reading how long the user has spent in the apps they track | A special permission users grant themselves in Android Settings and can revoke at any time. The app can't grant it to itself. |
| **Installed apps list** | Showing real app names and icons in the app picker | The list is never stored or sent anywhere. |

The whole app is native Kotlin, built with Claude Code on the tools Android already provides:

| Job | Android tool |
|---|---|
| Reading screen time | `UsageStatsManager` |
| App screens | Jetpack Compose |
| Home-screen widget | Glance |
| Background work | WorkManager |
| Saving settings | DataStore |


## 5. Solution design

The design choices that shaped it:

- **A nudge, not a wall.** Every block I'd tried had a workaround, so Scroll Bureau doesn't block anything. It shows the cost and leaves the choice to me (see *Design thinking* above).
- **Money, not minutes.** Pay goes in as an annual salary or an hourly rate, so the cost reflects what the user's own time is worth. Everything is worked out per minute of scrolling:
  - **Hourly rate entered:** cost per minute = hourly rate ÷ 60
  - **Annual salary entered:** hourly rate = salary ÷ (40 hours × weeks worked per year), then ÷ 60 for the cost per minute. It assumes a 40-hour week, and 52 weeks if the user doesn't say.
  - For example, £50,000 a year over 52 weeks is about £24 an hour, or **40p a minute**, so an hour on Instagram "costs" about £24.
- **An allowance, not a limit.** A daily allowance gives a sense of "enough", without locking anyone out. If the user goes over it, the daily scroll allowance bar turns red, and the app shows how much time and money they've gone over by.
- **The widget does the nudging.** Seeing the cost on my home screen, before I even open Instagram, is where the money framing works best.
- **Sample-data mode.** People can see how it works with made-up numbers before deciding to grant Usage Access. It also helps Google Play reviewers check the app.
- **No history of its own, by design.** Android already keeps recent screen time, so the app reads up to a week of it when needed instead of storing its own copy. Less data means less to protect.

**Getting it onto Google Play** was part of the job too: writing the store listing's short and full descriptions, and hosting the privacy policy on GitHub Pages, because Play needs it served directly with no redirects.

**What's next** is a design and usability pass. The hardest moment in the app is granting Usage Access, because it means leaving for Android Settings and coming back. I'll watch a few testers set it up from scratch and fix the places they get stuck. I'll also check it with a screen reader, larger text and stronger contrast.

## 6. AI integration

> **No AI in this one.** The app only needs to read a number, multiply it by another number and show the answer. Plain code does that instantly, for free and without a network connection, so a model would add cost and privacy questions and nothing else. AI helped me *build* it: I directed Claude Code, and it wrote the Kotlin.
{: .not-ai }
