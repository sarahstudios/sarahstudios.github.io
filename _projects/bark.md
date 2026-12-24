---
title: "Bark"
tagline: "Impromptu meet-ups with friends: see who's nearby and up for it, right now."
order: 3
status: "Web app live · Android and iPhone app in progress"
platform: "Android and iPhone (Kotlin Multiplatform) · Web (PWA)"
revised: 2026-12-21
build_note: "The web app is live, and the Android and iPhone version is in progress. Moving the Google calls to the server, monitoring and expiring locations are designed and come next."
stack: ["Kotlin Multiplatform", "React", "TypeScript", "Supabase", "Vercel", "Google Places", "Google Maps", "Apple MapKit", "Firebase"]
ai_used: false
thumbnail: /assets/media/bark/thumb.svg
coming_soon: true  # Locks this page. Delete this line when the write-up is ready.
card:
  line: "See which friends are nearby and up for it, right now."
  status: "Web app live"
  colour: "#e8ecdf"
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
architecture:
  lanes:
    - { id: you, kind: you, name: "You and friends", what: "What people do" }
    - { id: app, kind: app, name: "Bark", what: "The app, on a phone or in a browser" }
    - { id: cloud, kind: cloud, name: "Behind the scenes", what: "Bark’s online database and rules" }
    - { id: other, kind: other, name: "Google and Apple", what: "Services Bark borrows" }
  flows:
    - title: "Letting friends know you’re free"
      steps:
        - { lane: you, do: "Say you’re up for meeting." }
        - { lane: app, do: "Sends that to Bark’s database.", tech: "Supabase client, signed-in request" }
        - { lane: cloud, do: "Makes sure only your friends can see it, and sends out a notification.", tech: "row-level security + Edge Function" }
        - { lane: other, do: "Deliver it to each friend’s phone or browser.", tech: "Firebase, Apple push, web push" }
        - { lane: you, do: "Friends see it and decide whether to come." }
    - title: "Finding a place to meet"
      steps:
        - { lane: you, do: "Start typing the name of a place." }
        - { lane: app, do: "Sends the search.", tech: "session token groups the typing" }
        - { lane: cloud, do: "Passes it on, keeps Bark’s Google key private and limits the cost.", tech: "Edge Function as an API proxy", planned: true }
        - { lane: other, do: "Finds matching places.", tech: "Google Places API" }
        - { lane: app, do: "Shows the place on a map.", tech: "Google Maps or Apple MapKit" }
      note: "Today the app asks Google directly. Step 3 is the part I’m adding."
  overview:
    note: "Until the Places proxy is built, the apps call Google Places directly."
    items:
      - zone: "Phone app"
        what: "Android and iPhone, in progress"
        kind: app
        at: "1 / 1 / auto / 7"
        parts:
          - { name: "Shared code", tech: "Kotlin Multiplatform" }
          - { name: "Maps", tech: "Google Maps, Apple MapKit" }
      - zone: "Web app"
        what: "Live, hosted on Vercel"
        kind: app
        at: "1 / 7 / auto / 13"
        parts:
          - { name: "Website", tech: "React + TypeScript, PWA" }
          - { name: "Maps", tech: "Google Maps" }
      - link: "sign-in, friends’ data, live updates"
        from: "Both apps"
        to: "Supabase"
        dir: both
        at: "2 / 1 / auto / 13"
      - zone: "Supabase"
        what: "The shared backend"
        kind: cloud
        at: "3 / 1 / auto / 13"
        parts:
          - { name: "Accounts", tech: "sign-in" }
          - { name: "Database", tech: "Postgres + row-level security" }
          - { name: "Live updates", tech: "Supabase Realtime" }
          - { name: "Push function", tech: "Edge Function" }
          - { name: "Places proxy", tech: "Edge Function", planned: true }
          - { name: "Monitoring", tech: "errors and alerts", planned: true }
      - link: "place search"
        from: "Supabase"
        to: "Google Places"
        dir: both
        at: "4 / 1 / auto / 7"
        planned: true
      - link: "notifications"
        from: "Supabase"
        to: "Push services"
        dir: down
        at: "4 / 7 / auto / 13"
      - zone: "Google Places"
        what: "Outside service"
        kind: other
        at: "5 / 1 / auto / 7"
        parts:
          - { name: "Place search", tech: "billed by use" }
      - zone: "Push services"
        what: "Outside services"
        kind: other
        at: "5 / 7 / auto / 13"
        parts:
          - { name: "Android", tech: "Firebase" }
          - { name: "iPhone", tech: "Apple push" }
          - { name: "Browsers", tech: "web push" }
  terms:
    - name: "API"
      what: "The agreed way one piece of software asks another for something."
      here: "Bark uses other companies’ APIs for places, maps and notifications instead of building its own."
    - name: "Proxy"
      what: "A go-between that makes a request on the app’s behalf."
      here: "It will hold the Google key, the limits and the retries in one place, so none of them sit in the app."
    - name: "Edge Function"
      what: "A small piece of code that runs on a server only when it’s needed."
      here: "One on Supabase sends every notification today. The Places proxy will be another."
    - name: "Row-level security"
      what: "Rules inside the database that decide which rows each person can see."
      here: "Only your friends can see that you’re free, whichever app or screen is asking."
    - name: "Push notification"
      what: "A message a server sends to a phone or browser, even when the app is closed."
      here: "Each platform has its own delivery service: Firebase for Android, Apple’s for iPhone and web push for browsers."
    - name: "Realtime"
      what: "The server tells the app about a change, instead of the app asking again and again."
      here: "Supabase Realtime makes friend requests appear straight away."
    - name: "Kotlin Multiplatform"
      what: "A way to write an app once and use most of it on both Android and iPhone."
      here: "The logic is shared, while each phone keeps its own maps and notifications."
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

## 3. Requirements

| ID | Requirement | Type | Priority |
|---|---|---|---|
| R-01 | See which friends are nearby (Google location APIs) | Functional | Must |
| R-02 | Get a notification when friends are up for meeting | Functional | Must |
| R-03 | Only the friends I choose can see my location. It's approximate, and it expires | Non-functional | Must |
| R-04 | AI that suggests who to meet | Functional | Won't |
| R-05 | Send one invite to friends across different groups and see who is coming in one place | Functional | Must |
| R-06 | If Google is down or over its quota, I can still type a place by hand | Non-functional | Should |
| R-07 | Know what each meet-up costs in map and place lookups, and get an alert before it gets expensive | Non-functional | Should |

## 4. Architecture

Bark is the one app here where people share live data with each other, so it runs on a shared backend. The main version is becoming a single **Kotlin Multiplatform** codebase for Android and iPhone. The web app stays as the version anyone can open from a link. Both use the same Supabase backend.

Here's what happens when you use it. Read each one by following the numbers. The small type on each step is the technical name for what's happening. A dashed box is planned, not built yet.

{% include architecture.html %}

The same parts in more detail, for anyone who wants the technical version:

| Part | Today | Next |
|---|---|---|
| Apps | Web app live. Kotlin Multiplatform app in progress for Android and iPhone | Kotlin app becomes the main version |
| Place search | Google Places, called from the app | Called through a Supabase function, so the key, limits and retries live in one place |
| Maps | Google Maps on Android and web, Apple MapKit on iPhone | No change |
| Notifications | One Supabase function sends to Firebase, Apple and web push | No change |
| Live updates | Supabase Realtime for friend requests | No change |
| Location privacy | Row-level security, so only friends can see your data | A full review of those rules, approximate locations, and locations that expire |
| Running it | Vercel deploys the web app from GitHub | Error monitoring, automated tests and automated app builds |

## 5. Solution design

Bark depends on other companies' services more than any of my other apps, so most of the design is about using them well.

- **One interface, many providers.** The app asks for "a map" or "send a notification" without knowing who provides it. Google or Apple draws the map, and Firebase, Apple or web push delivers the message. Swapping or adding a provider changes one piece, not the whole app.

| | Android | iPhone | Browser |
|---|---|---|---|
| **Maps come from** | Google Maps | Apple MapKit | Google Maps |
| **Notifications come from** | Firebase | Apple push | Web push |

- **Spending on purpose (R-07).** Place search already uses Google's *session tokens*, which group the typing and the final pick into one session for billing. Next, the proxy will ask only for the details Bark shows, because Google charges by the type of detail requested. It will save only Google's place IDs, since [Google's terms](https://developers.google.com/maps/documentation/places/web-service/policies) restrict storing other place details. A budget alert covers the rest.
- **Failing gracefully (R-06).** A map service being down shouldn't stop two friends getting coffee. If place search fails, you'll be able to type the place yourself.
- **Privacy by design (R-03).** Location is the most sensitive thing any of my apps handles. The aim is to keep the least detail, for the shortest time, and show it only to friends you chose. How this grows with more users is in [the small print]({{ '/small-print/' | relative_url }}#grow).
- **From web to native.** The web app came first because it was the quickest way to get Bark in front of friends. Kotlin Multiplatform lets Android and iPhone share one codebase, while each phone still uses its own maps and notifications.

> Add the real problems you solved while building it, such as Vercel's cache serving an old build, and getting web push working with VAPID keys.
{: .todo }

## 6. AI integration

> **No AI in Bark.** The app answers two questions: who's nearby, and who's free. Both are database lookups. The only part a model could add is suggesting who to meet, and that's the part I want to keep for myself. Leaving it out also means nobody's location is ever sent to an AI provider.
{: .not-ai }
