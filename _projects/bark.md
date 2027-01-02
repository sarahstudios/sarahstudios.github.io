---
title: "Bark"
tagline: "Impromptu meet-ups with friends: see who's out and up for it, right now."
order: 4
status: "Web app live · Android app in closed testing"
platform: "Android · Web · iPhone next"
revised: 2027-01-02
build_note: "Bark is now one app, built once for Android and the web. The web version is live, and the Android app is in closed testing on Google Play. The same code is ready to try on iPhone next."
stack: ["Expo", "React Native", "TypeScript", "Supabase", "Vercel", "Google Places", "Google Maps", "Expo Push", "Web Push"]
ai_used: false
thumbnail: /assets/media/bark/cover.png
card:
  line: "See which friends are out and up for it, right now."
  status: "Web app live · Android in testing"
  colour: "#dfe0f3"
  screen: /assets/media/bark/whos-out.png  # An app screen, shown in a phone on the home page
  living: friends  # The dogs turn up one by one
  screen_empty: /assets/media/bark/whos-out-empty.png  # The same screen before anyone arrives
demo:
  live: ""
  repo: ""
journey:
  moments:
    - moment: "An hour to kill"
      today: "I have an hour before an event or a train, and spend it in a coffee shop alone."
      steps:
        - { by: me, step: "I send a bark to see if anyone is around to join me." }
        - { by: app, step: "The friends I pick get a notification, and my dog appears on their home screen until time's up.", req: R-02 }
        - { by: me, who: "My friends", step: "They decide whether to come." }
    - moment: "Free after work"
      today: "I have no plans, and don't know if any friends have something on that I could join."
      steps:
        - { by: app, step: "Bark shows me which friends are out, and what I'm invited to this evening.", req: R-01 }
        - { by: me, step: "I pick one and tap \"On my way\" or \"I'm in\" to drop in." }
    - moment: "Inviting different groups"
      today: "I message people one by one, or start an awkward new group chat for people who don't know each other."
      steps:
        - { by: me, step: "I send one bark to any mix of packs and friends." }
        - { by: app, step: "Bark shows who's coming, all in one place.", req: R-05 }
  keep_human:
    - what: "Choosing who to meet"
      why: "Friendships aren't something to optimise. The app shows who's out; I decide who to see."
    - what: "Saying where to meet"
      why: "Friends never see my location. They see the place I type for a bark, and only if I pick them."
architecture:
  lanes:
    - { id: you, kind: you, name: "You and friends", what: "What people do" }
    - { id: app, kind: app, name: "Bark", what: "The app, on a phone or in a browser" }
    - { id: cloud, kind: cloud, name: "Behind the scenes", what: "Bark’s online database and rules" }
    - { id: other, kind: other, name: "Outside services", what: "Google, Apple and Expo" }
  flows:
    - title: "Barking now: I’m free"
      steps:
        - { lane: you, do: "Say what you’re up to, where, and for how long. Pick who to tell." }
        - { lane: app, do: "Saves the bark and its guest list.", tech: "Supabase client, signed-in request" }
        - { lane: cloud, do: "Lets only the people you picked see it, and works out who wants a notification.", tech: "row-level security + Edge Function" }
        - { lane: other, do: "Deliver it to each friend’s phone or browser.", tech: "Expo Push via Firebase or Apple, web push" }
        - { lane: app, do: "Your dog appears on their home screen until time’s up." }
        - { lane: you, do: "Friends tap “On my way”, or leave it." }
    - title: "Barking for later: a plan across friend groups"
      steps:
        - { lane: you, do: "Pick a day, a time and a place, then tick any mix of packs and friends." }
        - { lane: app, do: "Saves one plan, however many groups it goes to." }
        - { lane: cloud, do: "Turns packs and friends into one guest list, with nobody told twice.", tech: "Edge Function + Postgres" }
        - { lane: app, do: "Adds the plan to each friend’s timeline." }
        - { lane: you, do: "Friends say “I’m in” or “Sorry, next time”." }
        - { lane: app, do: "Shows who’s going in one place, and reminds you 30 minutes before.", tech: "reminder scheduled on the phone itself" }
      note: "Reminders come from the phone, not a server, so they aren’t available in the web version."
    - title: "Finding a place to meet"
      steps:
        - { lane: you, do: "Start typing the name of a place." }
        - { lane: app, do: "Sends the search.", tech: "session token groups the typing" }
        - { lane: other, do: "Finds matching places.", tech: "Google Places API" }
        - { lane: you, do: "Pick one, or keep exactly what you typed." }
        - { lane: app, do: "Saves the place. A map opens only if someone taps Map.", tech: "Google Maps, or Apple Maps on iPhone" }
      note: "Today the app asks Google directly. Next, searches will go through Bark’s own server, to keep the Google key there and limit the cost."
  overview:
    items:
      - zone: "Bark app"
        what: "One codebase for every device"
        kind: app
        at: "1 / 1 / auto / 13"
        parts:
          - { name: "Screens and logic", tech: "Expo, React Native, TypeScript" }
          - { name: "Android", tech: "built with EAS, in closed testing" }
          - { name: "Web", tech: "live, hosted on Vercel" }
          - { name: "iPhone", tech: "same code, not tried yet", planned: true }
          - { name: "Reminders", tech: "scheduled on the phone" }
          - { name: "Home-screen widget", tech: "Expo Widgets" }
      - link: "sign-in, plans, friends"
        from: "Bark app"
        to: "Supabase"
        dir: both
        at: "2 / 1 / auto / 8"
      - link: "place search, maps"
        from: "Bark app"
        to: "Google"
        dir: both
        at: "2 / 8 / auto / 13"
      - zone: "Supabase"
        what: "The backend"
        kind: cloud
        at: "3 / 1 / auto / 8"
        parts:
          - { name: "Accounts", tech: "sign-in, password reset" }
          - { name: "Database", tech: "Postgres + row-level security" }
          - { name: "Push function", tech: "Edge Function" }
          - { name: "Delete my account", tech: "Edge Function" }
          - { name: "Live updates", tech: "Supabase Realtime" }
          - { name: "Places proxy", tech: "Edge Function", planned: true }
      - zone: "Google"
        what: "Outside service"
        kind: other
        at: "3 / 8 / auto / 13"
        parts:
          - { name: "Place search", tech: "Places API, billed by use" }
          - { name: "Maps", tech: "Google Maps on Android and web" }
      - link: "notifications"
        from: "Supabase"
        to: "Push services"
        dir: down
        at: "4 / 1 / auto / 8"
      - zone: "Push services"
        what: "Outside services"
        kind: other
        at: "5 / 1 / auto / 13"
        parts:
          - { name: "Phones", tech: "Expo Push, via Firebase and Apple" }
          - { name: "Browsers", tech: "web push" }
  terms:
    - name: "Expo and React Native"
      what: "A way to write an app once and run it on Android, iPhone and the web."
      here: "Every screen is shared. Only a few pieces differ, such as how the web version draws maps and receives notifications."
    - name: "API"
      what: "The agreed way one piece of software asks another for something."
      here: "Bark uses other companies’ APIs for places, maps and notifications instead of building its own."
    - name: "Edge Function"
      what: "A small piece of code that runs on a server only when it’s needed."
      here: "One sends every notification, and another deletes an account and everything attached to it."
    - name: "Row-level security"
      what: "Rules inside the database that decide which rows each person can see."
      here: "Only the people you invited can read a bark, whichever app or screen is asking."
    - name: "Push notification"
      what: "A message a server sends to a phone or browser, even when the app is closed."
      here: "Expo passes them to Firebase for Android and Apple for iPhone. Browsers have their own system, web push."
    - name: "Realtime"
      what: "The server tells the app about a change, instead of the app asking again and again."
      here: "When someone accepts your friend request, they appear straight away."
    - name: "Proxy"
      what: "A go-between that makes a request on the app’s behalf."
      here: "Planned for place search, to hold the Google key and the spending limits in one place."
---

* TOC
{:toc}

## 1. Problem

Last year, I was visiting a client's office in Holborn over multiple weeks for a new project kick off. During lunchtimes, I ate solo in the nearby wasabi. It was only much later during a catch up with a university friend (that I really don't see enough, and would love to see more) that I find out his office was right next to my clients. I lamented over the missed opportunity to catch up with my friend, when I was lunching alone anyway!

I'd love a way for more impromptu meetups, especially in larger cities like London. There are certainly moments where I have had an hour to kill before I catch a train or attend an event, had a solo lunch whilst in the office, had a free evening after work. That is an opportunity to have a quick catch up, if others happened to be free or nearby.

Arranging meetups also requires quite a bit of effort right now. I have to message individual people (unless there is a whatsapp group chat), but not all my friends are in the same friendship group. I don't want to put them all in a new whatsapp group chat, where they'd get spammed by people they don't know, and have their numbers shared with them too. I'd love to be able to send the same invite to different groups of friends, and then see all the responses of who is attending/ not attending. 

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
| R-01 | See which of my friends are out and up for meeting right now, however far away they are | Functional | Must |
| R-02 | Get a notification when friends are up for meeting | Functional | Must |
| R-03 | Only the friends I choose can see the place I'm suggesting, and it expires | Non-functional | Must |
| R-04 | AI that suggests who to meet | Functional | Won't |
| R-05 | Send one invite to friends across different groups and see who is coming in one place | Functional | Must |
| R-06 | If Google is down or over its quota, I can still type a place by hand | Non-functional | Should |
| R-07 | Know what each meet-up costs in map and place lookups, and get an alert before it gets expensive | Non-functional | Should |
| R-08 | My own location only changes the colours of the sky, and nobody else can see it | Non-functional | Should |

## 4. Architecture

Bark is the one app here where people share live plans with each other, so it runs on a shared backend. The app itself is a single **Expo** codebase, which runs on Android and the web today, with iPhone next.

A dashed outline means planned, not finished yet.

{% include architecture.html %}

The same parts in more detail, for anyone who wants the technical version:

| Part | Today | Next |
|---|---|---|
| App | One Expo codebase. Web app live, Android in closed testing on Google Play | Try it on iPhone |
| Place search | Google Places, called from the app. You can type a place by hand instead | Called through a Supabase function, so the key, limits and retries live in one place |
| Maps | A map for each plan, opened with a tap. Google Maps on Android and web, Apple Maps on iPhone | No change |
| Notifications | One Supabase function sends to phones through Expo Push, and to browsers with web push | No change |
| Reminders and widget | Built into the phone app | More testing on real phones |
| Privacy | Row-level security, so only invited people can read a bark, and only you can read your own saved location | A full review of those rules, and old plans deleted automatically |
| Running it | Vercel publishes the web app from GitHub, and Expo's build service makes the Android app | Error monitoring, and tests that run on every change |

## 5. Solution design

Bark has one way to say "let's meet": send a **bark**. It can be for **now**, when I'm out or will be within the hour, or for **later**, when I'm making a plan. Everything else in the app supports that.

### What it looks like

These screens use made-up friends.

<div class="app-screens">
{% include post-image.html src="/assets/media/bark/whos-out.png" w="958" h="1535" alt="Bark home screen at night. Three pixel dogs sit in a row, with Sam's speech bubble saying Coffee by the river, and an On my way button" caption="<strong>Who's out.</strong> Each dog is a friend who is out, or about to be. The sky follows the sun where I am, from a location only I can see." %}
{% include post-image.html src="/assets/media/bark/bark-now.png" w="958" h="1535" alt="The Bark form on its Now tab, with a speech bubble, sliders for when and how long, then where and who" caption="<strong>Bark now.</strong> A few taps to say I'm free, where and for how long." %}
{% include post-image.html src="/assets/media/bark/bark-later.png" w="958" h="1535" alt="The Bark form on its Later tab, drawn as a calendar page showing Saturday 2 January at 19:00" caption="<strong>Bark for later.</strong> The same button, with a calendar page to pick the day." %}
{% include post-image.html src="/assets/media/bark/who.png" w="958" h="1535" alt="A list headed Who's invited, with one pack and several friends ticked" caption="<strong>One guest list.</strong> Any mix of packs and single friends." %}
{% include post-image.html src="/assets/media/bark/plans.png" w="958" h="1535" alt="A timeline of upcoming plans, with an I'm in button beside Bowling" caption="<strong>Plans.</strong> Everything coming up, on one timeline." %}
{% include post-image.html src="/assets/media/bark/youre-in.png" w="958" h="1535" alt="A bowling plan showing two people going and a You're in stamp" caption="<strong>Who's going.</strong> One place for every answer, from every group." %}
</div>

### From "nearby" to "out now"

I first planned to show which friends were nearby, using live location. I built a distance setting, then took it out: it could hide a bark from a friend who would happily have travelled for it. Now everyone I pick sees my bark and the place I typed, and they judge the distance themselves.

> **Design decision.** Friends can't see your location, and Bark never reads it from your phone. A bark shares a place you typed, with people you picked, for as long as you said. You can also type in where you are, but only you can see that. Bark uses it for one thing: matching the app's background to your sunrise, day, sunset or night. That covers the lunch near a client's office without anyone being tracked (R-01, R-03, R-08).
{: .decision }

### One bark, not two

Barks for right now used to have their own name and their own button. Friends found that confusing, so I merged them. Now there's one Bark button, and I choose Now or Later.

### One app instead of three

| Option | Pros | Cons | Decision |
|---|---|---|---|
| A. Web app | Quickest way to get Bark to friends, with nothing to install | No home-screen widget, and iPhones only allow notifications once it's added to the home screen | Where it started |
| B. Kotlin Multiplatform | Feels at home on Android | A second app to maintain beside the web one, and the iPhone side was still to do | Built for Android, now replaced |
| C. Expo | Android, iPhone and web from the same code, with iPhone builds made in the cloud | Some features, like notifications, need a full build to test | **Chosen** |

The backend stayed the same throughout. All three versions used the same accounts and plans, so friends could move across without starting again.

### Low effort, on purpose

- **Little to fill in.** A bark needs a place and someone to tell. The message is optional, and if you only have one pack, it's already picked.
- **Less on screen.** Friends who are out take the middle of the screen, and plans wait behind a single line.
- **Two looks.** Now is a speech bubble from your dog. Later is a calendar page. You can tell which one you're sending without reading.
- **Plans go live by themselves.** An hour before a plan starts, it joins the friends who are out on the home screen, to catch anyone who's free after all.

### Leaning on other companies' services

- **Failing gracefully (R-06).** A map service being down shouldn't stop two friends getting coffee. If place search fails, you can still use whatever you typed.
- **Spending on purpose (R-07).** Place search uses Google's *session tokens*, which group the typing and the final pick into one session for billing, and a map only loads when someone opens it. Cost tracking and a budget alert are still to come.
- **One sender for every device.** The app says "tell people about this bark", and one function works out who was invited, who has muted whom and which devices they use. Who gets told always comes from the database, so nobody can use it to send made-up notifications.

### Problems I solved along the way

- **Web notifications that never arrived.** Everything looked fine in the app. The server's logs showed it couldn't read its own signing key, because the key was saved in a shorter format than the code expected.
- **Replacing an app without losing its testers.** The Expo app keeps the Kotlin app's ID and signing key, so Google Play treats it as an update. It also removes the old app's notification registration, or every message would arrive twice.
- **Deleting an account properly.** The function removes plans, packs, friendships and devices first, and the login last. If something fails halfway, you can still sign in and try again.

## 6. Polish and delight

Bark does its job without any of this. But it's an app for seeing friends, so I wanted it to feel like fun before anyone has even left the house.

### A little world that's alive

- **A moon that rises.** Bark used to open on one logo, then swap to another. Now a moon floats while the app loads, then climbs into the sky as the hills and dogs come up. In the daytime it turns into the sun on the way.
- **A sky that keeps time.** The home screen changes from day to sunset to night with the real sun. Something passes by when you open it, too: a cloud in the day, a shooting star at night.
- **Dogs with feelings.** Tap one and it hops. Say you're on your way and it jumps twice, with a heart. In the last few minutes of a bark it curls up and falls asleep, and wakes up if you say you're coming.

<div class="app-screens">
{% include post-image.html src="/assets/media/bark/moonrise.png" w="958" h="1535" alt="Bark opening at night: a large moon climbs the sky while two dogs pop up from behind the hill" caption="<strong>Moonrise.</strong> The moon climbs into place as Bark opens." %}
{% include post-image.html src="/assets/media/bark/sunset.png" w="958" h="1535" alt="Bark home screen at sunset, with a plum and red sky, a low orange sun and a pink cloud" caption="<strong>Golden hour.</strong> The same screen as the sun goes down." %}
{% include post-image.html src="/assets/media/bark/sleepy.png" w="958" h="1535" alt="Bark home screen at night. Sam has 4 minutes left, and two of the three dogs are lying down asleep" caption="<strong>Nearly home time.</strong> Sleepy dogs mean a bark is almost over." %}
</div>

### Small moments that say "it worked"

- **Sending a bark for now.** A big moon comes up and your dog howls at it until the bark has really been sent. The animation is also the loading screen.
- **Sending one for later.** The calendar page shrinks and drops into your plans, so you see where it went.
- **Saying yes.** A paw print stamps the button.
- **Making a friend.** Your two pets trot up and touch noses.
- **A short buzz, never a bark.** Nobody wants their phone barking in a meeting! You can turn the buzz off too.

<div class="app-screens">
{% include post-image.html src="/assets/media/bark/howling.png" w="958" h="1535" alt="A grey pixel dog leans back and howls in front of a huge full moon" caption="<strong>Off it goes.</strong> My dog howls while the bark is being sent." %}
{% include post-image.html src="/assets/media/bark/on-your-way.png" w="958" h="1535" alt="Bark home screen in daylight. A dog jumps with a heart beside it, and a paw print is stamped on the On your way button" caption="<strong>On my way.</strong> One tap gets a paw print, and a very happy dog." %}
{% include post-image.html src="/assets/media/bark/plans-pull.png" w="958" h="1535" alt="The Plans timeline pulled halfway up over the home screen, with the dogs still showing above it" caption="<strong>Plans, pulled up.</strong> Swipe up from anywhere, or tap the line." %}
</div>

### Making it easier to use

- **Swipe up for plans.** Plans used to open only with a tap. Swiping up felt more natural, so now both work.
- **The same speech bubble.** Open a bark and the message sits above the dog, just like on the home screen.
- **Sliders and a calendar page.** For now, I slide to when and how long. For later, I pick a day on a page that looks like a calendar.
- **Your QR code is behind your pet.** Your pet keeps your friend code on its back. One tap and it turns around, ready for a friend to scan.
- **One set of colours.** I took out the colour themes. The sky already changes the mood, and it's one less thing to choose.
- **Calm when you need it.** Most animations play once and then stay still. If your phone is set to reduce motion, Bark skips them.

### For the cat people

Bark is clearly a dog app. That felt a little unfair, so there's a secret **cat mode**: your dog becomes a cat, barks become meows and packs become litters. It was never a requirement, but cat lovers have friends to meet too.

It's hidden somewhere in the app, and I'm not saying where. See if you can find it!

<div class="app-screens app-screens-two">
{% include post-image.html src="/assets/media/bark/meow.png" w="958" h="1535" alt="The home screen in cat mode, titled Meow, with a cat marked You beside two dogs" caption="<strong>Cat mode.</strong> My cat, out with the dogs. Friends keep the pet they chose." %}
</div>

## 7. AI integration

> **No AI in Bark.** The app answers two questions: who's out now, and what's coming up. Both are database lookups. The only part a model could add is suggesting who to meet, and that's the part I want to keep for myself. Leaving it out also means nobody's plans or places are ever sent to an AI provider.
{: .not-ai }
