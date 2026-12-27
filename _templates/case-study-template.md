---
# Copy this file into _projects/ as my-app.md and fill it in.
title: "App name"
tagline: "One sentence: what it does and for whom."
order: 10                      # position on the home page
status: "Personal build · not on a store"
platform: "Android"            # Android / Web / iOS
revised: 2026-11-30
# build_note: "What works today, and what is still planned."   # optional: shown under the tagline
stack: ["React", "Supabase", "Claude API"]
ai_used: true                  # false hides the AI pill and row
ai_summary: "What the model does in one line"
thumbnail: /assets/media/my-app/thumb.png
demo:
  video: /assets/media/my-app/demo.mp4     # or use gif: instead
  # gif: /assets/media/my-app/demo.gif
  poster: /assets/media/my-app/poster.png
  live: ""                                 # URL if it's a web app
  apk: ""                                  # GitHub Releases download URL
  apk_sha256: ""
  apk_note: ""
  repo: ""
  caption: ""

# "Today vs. with the app" section. Each moment is a situation in the user's day.
# by: ai  = the AI does this step
#     app = plain app logic, no AI
#     me  = stays human
journey:
  moments:
    - moment: "A situation, e.g. Getting dressed"
      group: "At home"               # optional: moments with the same group sit under one heading
      today: "What happens now, and what's painful about it."
      steps:
        - { by: me, step: "What I still do myself." }
        - { by: ai, step: "What the AI does for me.", req: R-01 }   # req: the requirement this step delivers
        - { by: app, step: "What the app does with plain code." }
  # human_mark: "🧡"               # optional: the emoji beside each one (✋ if left out)
  keep_human:                       # things you'd never hand to the AI
    - what: "Something I keep for myself"
      why: "Because it's enjoyable, personal, or I wouldn't be comfortable giving it to an AI."

# Section 4's swim lanes: who does what, in order. `do` is plain words, `tech` is the technical version.
architecture:
  lanes:                            # the columns. kind sets the colour: you, app, cloud, ai or other
    - { id: you, kind: you, name: "You", what: "What you do" }
    - { id: app, kind: app, name: "The app", what: "On your phone" }
    - { id: ai, kind: ai, name: "The AI", what: "Claude" }
  flows:
    - title: "Something a person does with the app"
      steps:
        - { lane: you, do: "What I do first." }
        - { lane: app, do: "What the app does next.", tech: "Product or technique" }
        - { lane: ai, do: "What the AI does.", tech: "Claude, tool calls", planned: true }   # planned: not built yet
  terms:                            # what: the plain meaning. here: how this app uses it
    - name: "Agent"
      what: "What it means, for someone who has never heard of it."
      here: "What it does in this app, in technical detail."
---

* TOC
{:toc}

## 1. Problem statement from client (aka. Myself)

What's going wrong today, in my own words.

I would say this is solved if:
- ...

## 2. Today vs. with App name

How the key moments change with the app, and who does each step: the AI, plain app logic, or me.

{% include journey.html %}

## 3. Requirements

| ID | Requirement | Type | Priority |
|---|---|---|---|
| R-01 | | Functional | Must |
| R-02 | | Non-functional | Should |
| R-03 | | | Could |
| R-04 | | | Won't |

## 4. Architecture

{% include architecture.html %}
## 5. Solution design
## 6. AI integration

> **Decision.** What the model does, what the alternative was, and how cost and risk are controlled.
{: .ai-decision }

> **Where I deliberately didn't use AI.** And why plain code was better.
{: .not-ai }

<!-- The demo video/GIF appears automatically at the bottom, from the demo: settings above. -->
