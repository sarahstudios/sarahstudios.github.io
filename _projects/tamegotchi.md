---
title: "Ta-me-gotchi"
tagline: "A health and fitness tracker for yourself, inspired by the retro Tamagotchi UI, using an LLM for nutrition information and tailored plans."
order: 4
status: "Personal build · not on a store"
platform: "Notion + Claude · app or Claude artifact"
revised: 2026-11-30
stack: ["Notion", "Claude", "MCP", "TODO: app framework"]
ai_used: true
ai_summary: "Claude, connected to your own Notion via MCP, logs food and exercise and builds personalised plans"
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
| R-05 | My health data lives in my own Notion, never on someone else's server | Non-functional | MUST |

## 4. Architecture

Ta-me-gotchi has no database of its own. Your logs and plans live in **your own Notion**, and **Claude** reads and writes them over MCP. I'm still experimenting with the interface on top. This follows the "your own Notion" pattern in [the small print]({{ '/small-print/' | relative_url }}#notion).

```mermaid
flowchart LR
  You[You] --> UI{Interface}
  UI -->|A. chat| Claude
  UI -->|B. Ta-me-gotchi app| Claude
  UI -->|C. Claude artifact| Claude
  Claude[Claude<br/>your plan or your key] <-->|MCP| Notion[(Your Notion<br/>Food log · Workouts · Weekly plan)]
```

| Layer | Choice | Why |
|---|---|---|
| Data | A Notion template with *Food log*, *Workouts* and *Weekly plan* databases, duplicated into your own workspace | Health data stays in an account you own. You can browse, edit or delete it, and it syncs across your devices |
| AI | Claude, connected to Notion through MCP | Claude logs, looks things up and plans directly in your Notion, with no server of mine in between |
| Interface | **A.** Chat with your own AI<br>**B.** a Ta-me-gotchi app<br>**C.** a Claude artifact 🧪 | A is simplest. B and C add the Tamagotchi-style pet, which reacts as you log |
| Hosting | None | Nothing for me to run, and no health data ever reaches me |

**The interface options**

- **A. Chat:** you tell your AI what you ate or did, such as *"I ran 5k this morning"*, and it replies and logs it in your Notion.
- **B. App:** you sign in to Notion once and add your own Claude key. The app sends requests to Claude with Notion's MCP server attached, so the pet, reminders and home-screen widget sit on top of the same data.
- **C. Claude artifact 🧪:** the same interface runs inside Claude on the web or the Claude phone app, using your Notion connector and your Claude plan. Artifacts that use connected apps can't be shared on a public link, so I'd publish the code on GitHub for you to publish as your own copy. If Notion isn't connected yet, it walks you through it, then asks permission before reading or writing.

> Decide which interface to build first. One option is prototyping as an artifact (C), then building the app (B) once the design settles. Both share the same template and prompts.
{: .todo }

## 5. Solution design
## 6. AI integration

Section 2 shows where AI is and isn't used, step by step. This section covers how: which models, why, and how cost and risk are kept in check.

> **Nutrition information and tailored plans → LLM.** *TODO: which model, and how the prompt is set up. Do you ask for structured JSON so the app can update the pet's state?*
{: .ai-decision }

> **Guardrails for health advice.** This is the part interviewers will look at hardest. *TODO: what stops the model giving unsafe advice, like extreme calorie targets or medical claims? Instructions in the system prompt, checks on the output, a disclaimer, hard limits in code?*
{: .ai-decision }

> **Where I deliberately didn't use AI.** *TODO: e.g. the pet's health score is a fixed formula, so it's predictable and testable.*
{: .not-ai }
