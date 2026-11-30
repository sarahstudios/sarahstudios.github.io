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


## 2. Requirements

| ID | Requirement | Type | Priority |
|---|---|---|---|
| R-01 | AI that can answer all my food related questions, and logs my food if I tell it what I ate | Functional | MUST |
| R-02 | AI that can answer all my fitness and exercise related questions, and logs my exercises if I tell it what exercise I did | Functional | MUST |
| R-03 | AI can update my food and fitness according to my social plans and hormones, and adjust as needed based on what has been logged so far during the day and week | Non-functional | MUST |
| R-04 | AI must provide safe and useful advice. It must not provide medical advice | | MUST |

## 3. Architecture
## 4. Solution design
## 5. AI integration

> **Nutrition information and tailored plans → LLM.** *TODO: which model, and how the prompt is set up. Do you ask for structured JSON so the app can update the pet's state?*
{: .ai-decision }

> **Guardrails for health advice.** This is the part interviewers will look at hardest. *TODO: what stops the model giving unsafe advice, like extreme calorie targets or medical claims? Instructions in the system prompt, checks on the output, a disclaimer, hard limits in code?*
{: .ai-decision }

> **Where I deliberately didn't use AI.** *TODO: e.g. the pet's health score is a fixed formula, so it's predictable and testable.*
{: .not-ai }
