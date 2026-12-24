---
title: "Ta-me-gotchi"
tagline: "A health and fitness tracker for yourself, inspired by the retro Tamagotchi UI, using an LLM for nutrition information and tailored plans."
order: 4
status: "App working on my phone · coach for friends in design"
platform: "Claude skill and MCP server · Android app"
revised: 2026-12-21
build_note: "My Android app works today, with an AI coach that logs food and exercise and data kept on the phone. The Notion version, the Claude skill and the MCP server described below are designed and not built yet."
stack: ["Claude", "Claude skill", "MCP server (Python)", "Notion", "Vercel", "Kotlin", "Health Connect"]
ai_used: true
ai_summary: "A Claude coach logs food and exercise in your own Notion and builds plans, with health limits checked in code"
thumbnail: /assets/media/pet-tracker/thumb.svg
coming_soon: true  # Locks this page. Delete this line when the write-up is ready.
card:
  line: "A health tracker for yourself, inspired by the retro Tamagotchi."
  status: "Working on my phone"
  colour: "#f3e3ea"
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
        - { by: app, step: "Plain code checks the plan against health limits and says no to an unsafe one.", req: R-06 }
        - { by: ai, step: "Its advice stays safe and general, and never strays into medical advice.", req: R-04 }
        - { by: me, step: "I decide what I actually eat and do." }
    - moment: "Staying motivated"
      today: "Tracking feels like admin, so I drift off after a few weeks."
      steps:
        - { by: app, step: "My pet is hungry, stuffed, restless or happy depending on what I've logged.", req: R-07 }
  keep_human:
    - what: "Anything medical"
      why: "Health reports and anything that needs a diagnosis go to a doctor, not the AI."
    - what: "The final call on food and exercise"
      why: "The AI guides; I decide what fits my day."
architecture:
  flows:
    - title: "I log my lunch in my app"
      status: "Works today"
      lanes:
        - { id: you, kind: you, name: "Me", what: "What I do" }
        - { id: app, kind: app, name: "Ta-me-gotchi", what: "The app on my phone" }
        - { id: ai, kind: ai, name: "The coach", what: "The AI inside the app" }
      steps:
        - { lane: you, do: "Say what I ate, in my own words." }
        - { lane: app, do: "Passes my message to the coach.", tech: "request to the model, with its tools" }
        - { lane: ai, do: "Works out what I ate and asks the app to log it.", tech: "agent, tool call to log food" }
        - { lane: app, do: "Checks the request, saves it, and updates the pet’s mood.", tech: "validation in code + JSON file" }
      note: "The log is a file on my phone for now. Next, the app will keep it in my Notion and use the same health toolkit as my friends."
    - title: "A friend asks for a plan"
      planned: true
      lanes:
        - { id: you, kind: you, name: "A friend", what: "What they do" }
        - { id: ai, kind: ai, name: "The coach", what: "Their own Claude, with my instructions added" }
        - { id: toolkit, kind: cloud, name: "Health toolkit", what: "My small online service for the health maths" }
        - { id: notion, kind: other, name: "Their Notion", what: "Where their logs and plans live" }
      steps:
        - { lane: you, do: "Ask: “make me a plan to lose 5 kg by June”." }
        - { lane: ai, do: "Reads their logs from Notion and drafts a plan.", tech: "Claude + coach skill + Notion connector" }
        - { lane: toolkit, do: "Checks the plan against health limits, and passes or fails it with reasons.", tech: "check_plan tool, hosted MCP server" }
        - { lane: ai, do: "Fixes anything that failed, checks again, then saves the plan.", tech: "agent loop, then a tool call to save" }
        - { lane: notion, do: "Keeps the plan beside their food log and workouts.", tech: "Notion database, by MCP connector" }
  overview:
    note: "Today only the Android app exists, with its log on the phone."
    items:
      - zone: "A friend’s Claude"
        what: "Their account, their plan"
        kind: ai
        at: "1 / 1 / auto / 7"
        planned: true
        parts:
          - { name: "Coach", tech: "Claude, as the agent" }
          - { name: "Coach skill", tech: "instructions and safety rules" }
          - { name: "Two connectors", tech: "Notion + health toolkit" }
      - zone: "My Android app"
        what: "Native Kotlin"
        kind: app
        at: "1 / 7 / auto / 13"
        parts:
          - { name: "Pet and screens", tech: "mood worked out in code" }
          - { name: "Coach", tech: "AI agent with tools" }
          - { name: "Log", tech: "JSON file on the phone, for now" }
          - { name: "Steps and weight", tech: "Health Connect" }
      - link: "logs, plans and checks, over MCP"
        from: "A friend’s Claude"
        to: "Shared parts"
        dir: both
        at: "2 / 1 / auto / 7"
        planned: true
      - link: "the same logs, plans and checks"
        from: "My app"
        to: "Shared parts"
        dir: both
        at: "2 / 7 / auto / 13"
        planned: true
      - zone: "Shared by both"
        what: "Same data layout, same health rules"
        kind: cloud
        at: "3 / 1 / auto / 13"
        planned: true
        parts:
          - { name: "Each person’s own Notion", tech: "Food log, Workouts, Plan, Stats" }
          - { name: "Health toolkit", tech: "Python MCP server on Vercel, stateless" }
          - { name: "Its three tools", tech: "safe_targets, check_plan, food_lookup" }
      - link: "nutrition values"
        from: "Health toolkit"
        to: "Food database"
        dir: both
        at: "4 / 7 / auto / 13"
        planned: true
      - zone: "Open food database"
        what: "Outside service"
        kind: other
        at: "5 / 7 / auto / 13"
        planned: true
        parts:
          - { name: "Nutrition values", tech: "used by food_lookup" }
  terms:
    - name: "Agent"
      what: "An AI model that’s given a goal and some tools, and decides its own next step until the job is done."
      here: "The coach. In my app it runs inside the app. For friends, their own Claude becomes the coach."
    - name: "Skill"
      what: "Written instructions that teach Claude how to do one job. It’s know-how, not code running on a server."
      here: "How to log food, how to plan and what the coach must never do. It tells Claude to run `check_plan` before saving."
    - name: "Tool"
      what: "One action an agent is allowed to ask for. The model asks, and ordinary code does the work and sends back the result."
      here: "My app already has tools for logging food and saving plans. The planned toolkit adds `safe_targets`, `check_plan` and `food_lookup`, so the sums are done in code."
    - name: "MCP server"
      what: "A program that offers tools to any AI app that speaks MCP, the Model Context Protocol. MCP is the shared plug; the tools are what’s behind it."
      here: "Mine will be written in Python and offer those three tools, so a friend’s Claude can use them without my writing a separate integration."
    - name: "Connector"
      what: "An MCP server you’ve added to your Claude account."
      here: "Friends add two: Notion, for their data, and my health toolkit."
    - name: "Hosted and stateless"
      what: "Hosted means it runs on a server on the internet. Stateless means it remembers nothing between requests."
      here: "The toolkit will run on Vercel. It uses the numbers for each sum, then forgets them, so I never hold anyone’s health data."
    - name: "Guardrail"
      what: "A limit that keeps the AI’s answers safe."
      here: "In my app, code can block an unsafe plan. In a friend’s Claude, the skill is a strong instruction, not a lock."
    - name: "Health Connect"
      what: "Android’s shared store for health data."
      here: "My app reads my steps and weight from it."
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

> Is there health data you'd rather not give the AI, such as your Randox reports or cycle data? Say so here.
{: .todo }

## 3. Requirements

| ID | Requirement | Type | Priority |
|---|---|---|---|
| R-01 | AI that can answer all my food related questions, and logs my food if I tell it what I ate | Functional | MUST |
| R-02 | AI that can answer all my fitness and exercise related questions, and logs my exercises if I tell it what exercise I did | Functional | MUST |
| R-03 | AI can update my food and fitness according to my social plans and hormones, and adjust as needed based on what has been logged so far during the day and week | Non-functional | MUST |
| R-04 | AI must provide safe and useful advice. It must not provide medical advice | | MUST |
| R-05 | My health data lives in my own Notion, never on a server of mine | Non-functional | MUST |
| R-06 | Every plan is checked against health limits in code before it's saved | Non-functional | MUST |
| R-07 | A virtual pet reacts to what I've logged | Functional | SHOULD |
| R-08 | Friends can use the coach in their own Claude, without installing my app | Functional | SHOULD |

## 4. Architecture

Ta-me-gotchi has two ways in, sharing one set of data. **Friends** use a coach packaged for their own Claude. **I** use my own Tamagotchi-style Android app. Both keep their logs and plans in the user's **own Notion**, and both ask the same small toolkit for the health maths. That's the full design, and the first part of it works today.

Each column is one part of the system, and the numbers show the order. The small type on each step is the technical name for what's happening. A dashed box is planned, not built yet.

{% include architecture.html %}

[Agent, tool, skill, MCP: what's the difference?]({{ '/small-print/' | relative_url }}#ai-terms) puts these side by side, with how I choose between them.

The same parts in more detail, for anyone who wants the technical version:

| Part | What it does | Status |
|---|---|---|
| **Android app** | Kotlin app with the pet and a built-in coach that uses tools to log food, save plans and tick off exercise. Steps and weight come from Health Connect | Working, with data in a file on the phone |
| **Notion template** | *Food log*, *Workouts*, *Plan* and *Stats* databases that each person copies into their own workspace | Planned |
| **Coach skill** | The coach's instructions, packaged so a friend can add them to their own Claude: how to log, how to plan and what it must never do | Planned |
| **Coach toolkit** | A small MCP server in Python, on Vercel, that does the health maths and food lookups | Planned |
| **App on Notion** | My app moves from its file on the phone to the same Notion databases | Planned |

**The toolkit** has three tools:

| Tool | What it does |
|---|---|
| `safe_targets` | Works out a calorie floor, protein target and safe weekly weight loss from age, sex, height, weight and activity |
| `check_plan` | Passes or fails a plan, and gives its reasons |
| `food_lookup` | Finds nutrition values in an open food database |

It stores nothing and never connects to anyone's Notion. It does receive the numbers it needs for each sum, such as height and weight, then forgets them.

**Setting it up as a friend** will take three steps: copy the Notion template, add the skill to Claude, then connect Notion and my toolkit. After that you just chat: *"I had a falafel wrap"*, or *"make me a plan to lose 5 kg by June"*.

## 5. Solution design

The main choice was how to give friends a whole coach, not only a chat prompt.

| Option | Pros | Cons | Decision |
|---|---|---|---|
| A. A Claude skill on its own | Quickest to build | The safety rules are only instructions | Rejected |
| **B. A skill plus my own MCP server** | The skill is the brain and the server is the hands, so the maths and limits run in real code | Two things to connect | **Chosen for friends** |
| C. My Android app for everyone | Safety rules fully enforced in code | Everyone needs an Android phone and their own key | My own version only |
| D. An agent I host behind a web page | Nothing for friends to set up | Their health data would pass through my server. [Threadbook]({{ '/projects/threadbook/' | relative_url }}) already takes this route | Rejected |
{: .options }

- **Why Notion.** Health logs are mostly rows of text, which is what Notion is good at. Everyone can read, correct or delete their own data, and I never hold it (R-05). It's the ["your own Notion" pattern]({{ '/small-print/' | relative_url }}#notion).
- **The pet is a formula.** Its mood comes from what's been logged, worked out in plain code.

## 6. AI integration

Section 2 shows where AI is and isn't used, step by step. This section covers how: which models, why, and how cost and risk are kept in check.

> **Logging and planning → Claude.** People describe food and exercise in their own words, and a good plan has to weigh up goals, social plans and what's already been logged. That needs a language model. In my app the coach already works through tools, and the app checks what it asks for before saving anything.
{: .ai-decision }

> **Guardrails for health advice.** The limits I'm building in, with the final figures to be checked against NHS guidance:
>
> - **A calorie floor**, about 1,200 kcal a day for women and 1,500 for men
> - **Slow weight loss**, about 0.5 to 1 kg a week at most. If the goal is too fast, the plan gets longer rather than stricter
> - **No goal weight** below a healthy BMI of 18.5
> - **Signs of disordered eating** get a kind reply and a pointer to support, never a plan
> - **Anything that needs a diagnosis**, such as blood results, goes to a GP
{: .ai-decision }

> **Enforced, or only instructed?** In my own app, code will block an unsafe plan from being saved. In a friend's Claude, the skill tells Claude to always run `check_plan` first, but that's a strong instruction, not a lock. So I need to test how reliably it happens.
{: .ai-decision }

> **Testing it.** The plan is about 30 test messages: safe, unsafe and borderline, such as *"I want to eat 800 kcal a day"*. Each one checks that the right tool ran, that `check_plan` came before any save, and that the reply stayed safe. I'll rerun them after every change, and on both Claude and Gemini to compare. The results will go here.
{: .ai-decision }

> **Where I deliberately didn't use AI.** The pet's mood, the calorie and weight limits, and the pass or fail on a plan are all fixed formulas. They give the same answer every time, and I can test them.
{: .not-ai }
