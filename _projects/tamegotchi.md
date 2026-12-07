---
title: "Ta-me-gotchi"
tagline: "A health and fitness tracker for yourself, inspired by the retro Tamagotchi UI, using an LLM for nutrition information and tailored plans."
order: 4
status: "Personal build · not on a store"
platform: "Android"
revised: 2026-11-30
stack: ["TODO", "LLM API"]
ai_used: true
ai_summary: "An LLM looks up nutrition info and builds personalised health plans"
thumbnail: /assets/media/pet-tracker/thumb.svg
demo:
  video: /assets/media/pet-tracker/demo.mp4
journey:
  moments:
    - moment: "Logging food"
      today: "I count calories and check nutrition in MyFitnessPal, and ask Gemini or Claude about food separately."
      steps:
        - { by: me, step: "I tell the app what I ate, in my own words." }
        - { by: ai, step: "It logs it and answers my food questions.", req: R-01 }
    - moment: "Logging exercise"
      today: "My workouts are split across Hevy, my gym app and Google Fit."
      steps:
        - { by: me, step: "I tell it what exercise I did." }
        - { by: ai, step: "It logs it and answers my fitness questions.", req: R-02 }
    - moment: "Planning the week"
      today: "No single app knows my goal, my plans and my cycle, so I piece it together myself."
      steps:
        - { by: ai, step: "It adjusts my food and exercise around my social plans, hormones and what I've logged so far.", req: R-03 }
        - { by: ai, step: "Its advice stays safe and general, and never strays into medical advice.", req: R-04 }
        - { by: me, step: "I decide what I actually eat and do." }
  keep_human:
    - what: "Anything medical"
      why: "Health reports and anything that needs a diagnosis go to a doctor, not the AI."
    - what: "The final call on food and exercise"
      why: "The AI guides; I decide what fits my day."
---

* TOC
{:toc}

## 1. Problem Statement from Client (aka Myself)

I have multiple apps and sources that I store health and diet data. 
1. Randox full body health reports yearly
2. InBody tests from the machines in the gym
3. My gym app to tell me what classes I did on what day during the week
4. My Google Fit steps tracker
5. MyFitnessPal to count calories and check nutritional values of food
6. Hevy to track my weights workouts
7. Flo to track my hormones during the month
9. Generally asking Gemini and Claude about what to eat, or what to cook, recipes and nutrition of recipes

My general goal for the next 3 months is to lose fat percentage, a bit of weight and maintain my muscle mass. 
I'm flicking between lots of different apps constantly, and I'd really like something that has a holistic view of me, and my goal, and able to guide me to reach my goal with an inevitably changing life.

I'd consider my problem solved if:
- I have one holistic app, which knows my goals, tailors me a routine for exercise and diet, and tracks my daily progress towards both, tailored to me specifically (knowing information from my various sources)
- And... I'm able to reach my goal in 3 months using this app :) 


## 2. Today vs. with Ta-me-gotchi

How juggling lots of health apps changes with one holistic app, and who does each step: the AI, plain app logic or me.

{% include journey.html %}

> Check these match how you use it. Where does the virtual pet come in, e.g. does its mood come from a plain app formula? And is there health data you would not be comfortable giving the AI, such as your Randox reports or cycle data?
{: .todo }

## 3. Requirements

| ID | Requirement | Type | Priority |
|---|---|---|---|
| R-01 | AI that can answer all my food related questions, and logs my food if I tell it what I ate | Functional | MUST |
| R-02 | AI that can answer all my fitness and exercise related questions, and logs my exercises if I tell it what exercise I did | Functional | MUST |
| R-03 | AI can update my food and fitness according to my social plans and hormones, and adjust as needed based on what has been logged so far during the day and week | Non-functional | MUST |
| R-04 | AI must provide safe and useful advice. It must not provide medical advice | | MUST |

## 4. Architecture
## 5. Solution design
## 6. AI integration

Section 2 shows where AI is and isn't used, step by step. This section covers how: which models, why, and how cost and risk are kept in check.

> **Nutrition information and tailored plans → LLM.** *TODO: which model, and how the prompt is set up. Do you ask for structured JSON so the app can update the pet's state?*
{: .ai-decision }

> **Guardrails for health advice.** This is the part interviewers will look at hardest. *TODO: what stops the model giving unsafe advice, like extreme calorie targets or medical claims? Instructions in the system prompt, checks on the output, a disclaimer, hard limits in code?*
{: .ai-decision }

> **Where I deliberately didn't use AI.** *TODO: e.g. the pet's health score is a fixed formula, so it's predictable and testable.*
{: .not-ai }

## 7. Ideas to revisit

### Sync to my own Notion

*Not built yet, an idea to explore.*

Let people keep their food, exercise and plans in **their own Notion workspace**, so they can see and edit them outside the app, without their health data ever sitting on my server.

- **Connecting:** start with "paste a Notion token" in settings, as it's simplest. Later, a "Connect Notion" button using Notion's OAuth. That needs a tiny server step to swap a one-off code for a token, but it would store no health data.
- **Template:** a Notion template with *Food log*, *Workouts* and *Weekly plan* databases that users duplicate on setup.
- **Sync:** phone first, with background sync to Notion. Batch the changes, because Notion's API allows about three requests per second per connection.
- **Privacy:** off by default. Health data stays on the phone unless someone chooses to connect Notion.

> Decide whether this should become a requirement (e.g. R-05 "Optionally sync my logs to my own Notion", priority Could) and a step in "Today vs. with Ta-me-gotchi".
{: .todo }

### A Ta-me-gotchi that runs inside Claude

*Not built yet, an idea to explore.*

Build a companion version of Ta-me-gotchi as a **Claude artifact**: the pet, food and exercise logging, and the weekly plan, all running inside Claude.

- **Their own copy:** artifacts that use connected apps can't be shared on a public link, so I'd publish the code on GitHub and people would ask their own Claude to publish it as their own artifact. If Notion isn't connected yet, the artifact walks them through it, then asks permission before reading or writing.
- **Their own Claude:** AI use counts against their plan, not mine. No API keys, no cost to me.
- **Their own Notion:** they connect their own Notion through Claude's Notion connector, so logs and plans are saved in their workspace. This pairs with the Notion sync idea above.
- **Hosting:** I host nothing and store nothing. Health data stays in each person's own Claude and Notion accounts.
- **Limits:** it's a web version inside Claude, not the Android app, so there's no camera, sensors or home-screen pet. People need a Claude account, and a paid plan to save entries and use connected tools.

> Decide whether to build this as a companion to the Android app, or as a lighter version for people who already use Claude.
{: .todo }

