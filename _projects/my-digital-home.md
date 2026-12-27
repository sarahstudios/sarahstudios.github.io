---
title: "My Digital Home"
tagline: "A digital twin of your home: load your floorplan and photos, then play with it in 3D."
order: 6
status: "Working · invite only"
platform: "Web app, installs on iPhone and Android"
revised: 2026-12-26
build_note: "The whole tool works, on the web and as an app on your phone. It's invite only while I try it out with a few people."
stack: ["JavaScript", "three.js", "Claude API", "Vercel", "Vercel Blob", "PWA"]
ai_used: true
ai_summary: "Claude reads floorplans and room photos, draws your own furniture, and works out the real size of things you're thinking of buying"
thumbnail: /assets/media/blog/digital-twin-apartment/living-room-stove.jpg
card:
  line: "A digital twin of your home: load your floorplan and photos, then play with it in 3D."
  status: "Invite only"
  colour: "#e2e5f0"
demo:
  video: /assets/media/blog/digital-twin-apartment/full-tour.mp4
  poster: /assets/media/blog/digital-twin-apartment/opening-poster.jpg
  made: "A tour of the example home"
  caption: "A tour of the example home, from morning to night. It's my own flat, and it's where the whole idea started."
  live: "https://my-digital-home-web.vercel.app"
journey:
  moments:
    - moment: "Buying something for the home"
      today: "I hold my phone up to the living room, squint, and hope the rug will match."
      steps:
        - { by: me, step: "I give it a link, a photo or a few words." }
        - { by: ai, step: "It looks up the real size, and draws the item.", req: R-05 }
        - { by: app, step: "It stands in my room at its true size, and I can compare it with what's there now.", req: R-06 }
        - { by: me, step: "I decide whether I love it." }
    - moment: "Moving somewhere new"
      today: "I stare at a floorplan and try to imagine where the sofa would go."
      steps:
        - { by: me, step: "I add the floorplan, and the description from the listing." }
        - { by: ai, step: "It reads the walls, doors, windows and sizes.", req: R-01 }
        - { by: me, step: "I check the layout and fix anything it got wrong.", req: R-02 }
        - { by: app, step: "It builds the home, and I walk in.", req: R-03 }
    - moment: "Making it look like mine"
      today: "Room planners give me a grey box and a catalogue of someone else's furniture."
      steps:
        - { by: me, step: "I add a few photos of each room." }
        - { by: ai, step: "It lists what it sees, where it stands, and what it looks like.", req: R-04 }
        - { by: app, step: "It puts everything in place, with backs to the walls and doorways kept clear.", req: R-04 }
    - moment: "Seeing it at another time of day"
      today: "I find out the new lamp is too bright once it's in the living room."
      steps:
        - { by: me, step: "I slide from morning to night, and switch the lamps on." }
        - { by: app, step: "The light changes, inside and out. It can rain, too.", req: R-07 }
  keep_human:
    - what: "Choosing what goes in my home"
      why: "Pottering about and rearranging things is the fun part. There's a button that furnishes a room for you, but I'd rather do it myself."
    - what: "The final say on the layout"
      why: "Claude misreads a floorplan now and then. I know my home, so I check it before anything is built."
architecture:
  lanes:
    - { id: you, kind: you, name: "You", what: "What you do" }
    - { id: app, kind: app, name: "My Digital Home", what: "In your browser, or as an app" }
    - { id: cloud, kind: cloud, name: "Behind the scenes", what: "The website's own server" }
    - { id: ai, kind: ai, name: "The AI", what: "Claude, which reads and draws" }
  flows:
    - title: "Turning a floorplan into a home"
      steps:
        - { lane: you, do: "Add a floorplan, a description, or both." }
        - { lane: app, do: "Makes the picture small enough to send.", tech: "resized in the browser" }
        - { lane: cloud, do: "Checks your invite, then writes the question for Claude.", tech: "Vercel function, signed cookie" }
        - { lane: ai, do: "Reads the rooms, doors, windows and sizes.", tech: "Claude, vision, JSON answer" }
        - { lane: app, do: "Lines the walls up, and shows you the layout to check.", tech: "plain geometry code" }
        - { lane: you, do: "Fix anything that's wrong, then walk in." }
    - title: "Filling a room from photos"
      steps:
        - { lane: you, do: "Add photos of one room." }
        - { lane: ai, do: "Lists the furniture, where it stands and how it looks.", tech: "Claude, vision, with a plan of the room" }
        - { lane: app, do: "Arranges it so nothing overlaps or blocks a door.", tech: "placement rules in code" }
        - { lane: ai, do: "Takes a closer look at your most recognisable things, and draws them.", tech: "up to 8 per room, from simple solids" }
        - { lane: cloud, do: "Saves the home to your invite.", tech: "private Vercel Blob storage" }
    - title: "Trying something before you buy it"
      steps:
        - { lane: you, do: "Paste a shop link, or add a photo." }
        - { lane: ai, do: "Finds the product and its real size.", tech: "Claude with web search" }
        - { lane: app, do: "Stands it in your room, next to what's there now.", tech: "three.js" }
        - { lane: you, do: "Swap between them, and keep the one you like." }
  terms:
    - name: "Digital twin"
      what: "A digital copy of a real thing that behaves like it."
      here: "A 3D model of a home at its real size, where the doors open, the taps run and the lamps switch on."
    - name: "Progressive web app (PWA)"
      what: "A website you can install on your phone, with its own icon, without going through an app store."
      here: "The same website runs on iPhone, Android and a computer, and opens without a connection."
    - name: "Structured answer"
      what: "Asking the AI to fill in a fixed form instead of replying in free text, so code can use it."
      here: "Every answer is checked in code. Anything that isn't a known shape, colour or sensible size is dropped before it reaches the 3D model."
---

* TOC
{:toc}

## 1. Problem statement from client (aka. Myself)

I wanted a new rug. I wanted to see if it would match my flat before I bought it, and I got [just a little carried away]({{ '/trying-new-things/digital-twin-apartment/' | relative_url }}). I ended up with a 3D copy of my whole home, where I can switch on the lamps, run the taps, and try out furniture I haven't bought.

I had so much fun with it that I wanted other people to be able to make their own.

I would say this is solved if:
- Someone can go from a floorplan to walking around their own home, without me helping
- They open it and it looks like *their* home, not a show home
- They can try something at its real size before they spend money on it

## 2. Today vs. with My Digital Home

How the key moments change, and who does each step: the AI, plain app logic, or me.

{% include journey.html %}

## 3. Requirements

Prioritised with MoSCoW: **M**ust, **S**hould, **C**ould, **W**on't (this time).

| ID | Requirement | Type | Priority |
|---|---|---|---|
| R-01 | Make a home from a floorplan, a written description, or both, including extra floors, gardens and outbuildings | Functional | Must |
| R-02 | Check and correct the layout before it's built: move walls, add doors and windows, name and merge rooms | Functional | Must |
| R-03 | Walk around the home on a phone, and use the lamps, taps and doors by tapping them | Functional | Must |
| R-04 | Fill a room from photos, so it's recognisably the person's own | Functional | Must |
| R-05 | Add an item from a link, a photo or a few words, at its real size | Functional | Must |
| R-06 | Move, resize and recolour things, and compare a few options in the same spot | Functional | Must |
| R-07 | See the home at any time of day, in different weather | Functional | Should |
| R-08 | New colours, doors and actions are tried first, and only kept when you press Save | Functional | Should |
| R-09 | Each person has their own invite, and can only open their own homes | Non-functional | Must |
| R-10 | AI costs stay predictable: people use their own Claude key, or mine up to a monthly limit | Non-functional | Must |
| R-11 | Photos are used to build the home, and aren't kept on the site afterwards | Non-functional | Must |
| R-12 | It installs on both iPhone and Android | Non-functional | Should |
| R-13 | Pets that roam around and nap on the sofa | Functional | Must, obviously |
| R-14 | Shared chores, bills and home maintenance | Functional | Won't |

## 4. Architecture

The 3D home runs entirely on your own device. The server has three jobs: checking your invite, keeping your homes, and asking Claude.

{% include architecture.html %}

## 5. Solution design

### From a page to an app

It started as a page inside Claude, which was perfect for playing with the idea. To let other people make and keep their own homes, it needed a proper home of its own.

| Option | Pros | Cons | Decision |
|---|---|---|---|
| A. Share the Claude page | Nothing to build | Visitors can look, but not save or make their own | Where it started |
| B. An invite-only website that installs like an app | One version for iPhone, Android and computers | I look after the sign-in and storage | **Chosen** |
| C. Apps in the two stores | Easy to find | Two reviews and two sets of fees before I know if anyone wants it | Maybe later |

### Fewer buttons

An early version had a button for everything you could do to a sofa, and it got crowded quickly. Now picking something up shows four: Turn, Edit, Compare and More. Everything else on the screen steps out of the way until you're done.

> **Design decision.** New colours, doors and actions are only a preview until you press Save. Colour pickers are easy to nudge on a phone, so I wanted a safe way to play, with Undo afterwards.
{: .decision }

## 6. AI integration

> **Decision.** Claude does the looking, and code does the building. Claude reads the floorplan and photos and answers in a fixed format. Code then checks every size and position, and draws the home. Anyone invited can look round the example home. To make their own, they add their own Claude key, or I can let them use mine up to a monthly limit.
{: .ai-decision }

> **Where I deliberately didn't use AI.** Arranging the furniture. Claude is good at spotting what's in a photo, and less good at judging exactly where it stands. My first try had some very creative bathrooms. Now simple rules put backs against walls, chairs around tables, and nothing in front of a door.
{: .not-ai }
