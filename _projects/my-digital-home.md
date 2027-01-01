---
title: "My Digital Home"
tagline: "A digital twin of your home: load your floorplan and photos, then play with it in 3D."
order: 1
status: "Working · invite only"
platform: "Web app, installs on iPhone and Android"
revised: 2026-12-27
build_note: "The whole tool works, on the web and as an app on your phone. Making your own home is invite only for now, but anyone can look round the example: open the live app and type DEMO as the invite code."
stack: ["JavaScript", "three.js", "Claude API", "Vercel", "Vercel Blob", "PWA"]
ai_used: true
ai_summary: "Claude reads floorplans and room photos, draws your own furniture, and works out the real size of things you're thinking of buying"
thumbnail: /assets/media/blog/digital-twin-apartment/living-room-stove.jpg
card:
  featured: true
  film: /assets/media/my-digital-home/lamps.mp4
  still: /assets/media/my-digital-home/lamps.jpg
  living: film  # On the home page the lamps come on once, then stay on
  film_once: /assets/media/my-digital-home/lamps-once.mp4
  film_start: /assets/media/my-digital-home/lamps-off.jpg
  film_end: /assets/media/my-digital-home/lamps-on.jpg
  line: "A digital twin of your home: load your floorplan and photos, then play with it in 3D."
  status: "Invite only"
  colour: "#e2e5f0"
demo:
  wide: true
  made: "Come in with the code DEMO"
  clips:
    - id: tour
      title: "A day in my flat"
      video: /assets/media/my-digital-home/tour.mp4
      poster: /assets/media/my-digital-home/tour-poster.jpg
      caption: "A day in my flat, in one walk: midday with the cat and a record, strawberries on a foggy balcony, then every room as it gets dark. This is the live website on a computer. It works on a phone too. Turn your sound on for the record."
    - id: new-home
      title: "Making a new home from a floorplan"
      moment: "Moving somewhere new"
      video: /assets/media/my-digital-home/new-home.mp4
      poster: /assets/media/my-digital-home/new-home-poster.jpg
      caption: "A floorplan becomes a home I can walk round. I add a garden, furnish every room with one button, put on a record and plant some flowers. Then it rains, and the lamps come on upstairs. Claude's part was done before filming, so you don't see the wait. Making your own home is invite only for now."
  live: "https://my-digital-home-web.vercel.app"
journey:
  moments:
    - moment: "Buying something for the home"
      today: "I hold my phone up to the living room, squint, and hope the rug will match."
      steps:
        - { by: me, step: "I give it a link, a photo or a few words." }
        - { by: ai, step: "It looks up the real size, and draws the item." }
        - { by: app, step: "It stands in my room at its true size, and I can compare it with what's there now.", req: R-01 }
        - { by: me, step: "I decide whether I love it." }
    - moment: "Moving somewhere new"
      today: "I stare at a floorplan and try to imagine where the sofa would go."
      steps:
        - { by: me, step: "I add the floorplan, and the description from the listing." }
        - { by: ai, step: "It reads the walls, doors, windows and sizes." }
        - { by: me, step: "I check the layout and fix anything it got wrong." }
        - { by: app, step: "It builds the home, and I walk in.", req: R-02 }
    - moment: "Making it look like mine"
      today: "Room planners give me a grey box and a catalogue of someone else's furniture."
      steps:
        - { by: me, step: "I add a few photos of each room." }
        - { by: ai, step: "It lists what it sees, where it stands, and what it looks like." }
        - { by: app, step: "It puts everything in place, with backs to the walls and doorways kept clear.", req: R-02 }
    - moment: "Seeing it at another time of day"
      today: "I find out the new lamp is too bright once it's in the living room."
      steps:
        - { by: me, step: "I slide from morning to night, and switch the lamps on." }
        - { by: app, step: "The light changes, inside and out. It can rain, too.", req: R-02 }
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

I wanted a new rug, and I wanted to see if it would match my flat before I bought it. That was the whole problem.

Then I got [just a little carried away]({{ '/trying-new-things/digital-twin-apartment/' | relative_url }}). I went above and beyond, adding one creative idea after another just to see how far I could stretch it. I ended up with a 3D copy of my whole home, and now other people can make their own.

## 2. Today vs. with My Digital Home

How the key moments change, and who does each step: the AI, plain app logic, or me.

{% include journey.html %}

## 3. Requirements

Prioritised with MoSCoW: **M**ust, **S**hould, **C**ould, **W**on't. I had to add a category of my own.

| ID | Requirement | Priority |
|---|---|---|
| R-01 | See whether a new rug goes with my living room before I buy it | Must |
| R-02 | Absolutely everything else:<span class="cell-list" role="list"><span role="listitem">Make your own home from a floorplan</span><span role="listitem">Change the time of day, which changes the colour of the light coming in and the shadows</span><span role="listitem">Change the weather</span><span role="listitem">Switch all the ceiling lights on and off</span><span role="listitem">Switch all the lamps in the house on and off</span><span role="listitem">Light switches that turn the lights on and off</span><span role="listitem">Doors that open, taps that run and kettles that steam</span><span role="listitem">A record player that plays music</span><span role="listitem">A piano that plays music</span><span role="listitem">Add a new item, and describe what it should do when you tap it</span><span role="listitem">Add plants to the balcony or garden</span><span role="listitem">Pets that roam around and take naps on the furniture</span></span> | Purely for joy |

## 4. Architecture

The 3D home runs entirely on your own device. The server has three jobs: checking your invite, keeping your homes, and asking Claude.

{% include architecture.html %}

## 5. Solution design

### From a page to an app

It started as a page inside Claude, which was perfect for playing with the idea. To let other people make and keep their own homes, it needed a proper home of its own.

| Option | Pros | Cons | Decision |
|---|---|---|---|
| A. Claude page | Nothing to build | Visitors can look, but not save or make their own | Where it started |
| B. Invite-only web app | Installs on iPhone and Android, and works on a computer | I look after the sign-in and storage | **Chosen** |
| C. App stores | Easy to find | Two reviews and two sets of fees before I know if anyone wants it | Maybe later |

### Fewer buttons

An early version had a button for everything you could do to a sofa, and it got crowded quickly. Now picking something up shows four: Turn, Edit, Compare and More. Everything else on the screen steps out of the way until you're done.

> **Design decision.** New colours, doors and actions are only a preview until you press Save. Colour pickers are easy to nudge on a phone, so I wanted a safe way to play, with Undo afterwards.
{: .decision }

## 6. AI integration

> **Decision.** Claude does the looking, and code does the building. Claude reads the floorplan and photos and answers in a fixed format. Code then checks every size and position, and draws the home. Anyone can look round the example home with the code DEMO. To make their own, people need an invite, and they add their own Claude key, or I can let them use mine up to a monthly limit.
{: .ai-decision }

> **Where I deliberately didn't use AI.** Arranging the furniture. Claude is good at spotting what's in a photo, and less good at judging exactly where it stands. My first try had some very creative bathrooms. Now simple rules put backs against walls, chairs around tables, and nothing in front of a door.
{: .not-ai }
