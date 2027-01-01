---
layout: page
title: "The small print"
eyebrow: "Across all my apps"
tagline: "How I structure my apps: the options I choose between for storing your data and running the AI, why, and how they scale when an app needs to."
permalink: /small-print/
---

These are small apps I build for myself, and anyone curious is welcome to try them. Each one is built from a few architecture options, chosen around two principles:

- **Your private data belongs with you.** Where I can, I leave your data on your phone, or inside an app you probably already have an account for, like Notion. I only host it myself when the app can't do its job otherwise, and then the database keeps each person's data separate.
- **Your AI, your account.** For most of the personal apps, you bring your own AI: your own key, or your own Claude. That keeps my hobby sustainable.

And one more: **simple, but designed to grow.** When an app needs a server, it gets a proper production stack, as Bark already has. How it scales is [at the end of this page](#grow).

## Structure of each app {#apps}

| App | Where your data lives | How the AI runs | Status |
|---|---|---|---|
| {% include project-link.html slug="scroll-bureau" name="Scroll Bureau" %} | [On your phone](#on-phone) | No AI needed | Built |
| {% include project-link.html slug="tamegotchi" name="Ta-me-gotchi" %} | [Your own Notion](#notion) | [Your own Claude](#inside-claude), with a coach skill and a small toolkit I host | Designed. Today's app keeps its data on my phone |
| {% include project-link.html slug="threadbook" name="Threadbook" %} | [Cloud, private to you](#cloud-private) | [Your own Claude key](#byok): automatic tagging, and a [stylist agent](#tools) that suggests and rates outfits | Built. Android app to download |
| {% include project-link.html slug="recipe-cabinet" name="Recipe Cabinet" %} | [Cloud, private until you share](#cloud-private) | Claude, called from the app's server | Designed |
| {% include project-link.html slug="bark" name="Bark" %} | [Cloud, shared](#cloud-shared) | No AI | Web app live. Android in closed testing |

The questions I ask for each app are whether its data is **shared** between people, and whether it needs a **server** to work well. If neither is true, your data stays with you.

## Data option 1: On your phone {#on-phone}

**Best for:** personal apps with nothing to share. **Used by:** Scroll Bureau.

Your data sits in the app's private storage on your phone. Other apps can't read it, and it's removed if you uninstall. There's no server, no account and no hosting bill.

| App | What it stores | What it only reads |
|---|---|---|
| Scroll Bureau | Your settings: pay, currency, daily allowance and the apps you track | Screen time, from Android's own records. It never saves a copy |

Settings are included in Android's own backup, so they can follow you to a new phone.

## Data option 2: Your own Notion {#notion}

**Best for:** apps where your data is mostly text you want to *read back*, such as logs, plans and summaries. **Planned for:** Ta-me-gotchi.

Your data lives in **your own Notion workspace**, through a template I provide. You can browse, edit, export or delete it there at any time, and I never hold it. It's like bringing your own key, but for storage. There are two ways to use it.

### A. Your own Claude, with a skill and a toolkit

1. **Copy the template** into your Notion.
2. **Add the skill** to your Claude. It holds the coach's instructions.
3. **Connect Notion and my toolkit** as connectors in Claude, then chat as normal.

The toolkit is a small MCP server, which is a set of tools Claude can call. It does the sums that need to be right, such as a safe calorie target. It stores nothing and never connects to your Notion.

### B. An app on the same data

A designed app that reads and writes the same Notion databases, with things chat can't offer, like a virtual pet. For Ta-me-gotchi, this is the version I'm building for myself.

> **Why the other apps don't use Notion.** I'd planned to use it for Threadbook and Recipe Cabinet too. Threadbook's first version did, and it showed me the limits: Notion's photo links expire after about an hour, so every photo had to be uploaded and then downloaded again. Notion suits rows of text better than hundreds of photos.
{: .decision }

## Data option 3: Cloud, private to you {#cloud-private}

**Best for:** personal apps that need photos, search or an agent working in the background. **Used by:** Threadbook. **Planned for:** Recipe Cabinet.

You sign in, and your data sits in a database I run on Supabase. Hosting it means I'm responsible for it, so the protections are built into the backend rather than left to the app's screens:

- **Row-level security.** The database checks who's asking on every request, and only returns your own rows.
- **Private photos.** They open only through links that expire.
- **Encrypted keys.** If you add your own Claude key, it's stored encrypted, and your phone can never read it back.

In Recipe Cabinet, a recipe will stay private until you choose to share it.

## Data option 4: Cloud, shared {#cloud-shared}

**Best for:** apps where sharing between people is the point. **Used by:** Bark.

Bark shares plans and availability between friends, so it needs a server and a login. It's already built on a production-grade stack:

| Layer | Choice |
|---|---|
| App | One Expo (React Native) and TypeScript codebase for Android and the web, with iPhone next |
| Hosting | Vercel for the web version, deploying from GitHub, with a global CDN |
| Accounts and data | Supabase: sign-in, a Postgres database, and row-level security so only the people invited can read a plan |
| Live updates | Supabase Realtime, so a new friend appears as soon as they accept |
| Notifications | One Supabase Edge Function, sending to phones through Expo Push and to browsers with web push |
| Maps and places | Google Places and Google Maps, with Apple Maps on iPhone |

It keeps as little as possible, for as short a time as possible. How it scales from here is [at the end of this page](#grow).

## AI: how it runs {#ai}

Running AI costs a little each time it's used. To keep these hobby apps sustainable, you mostly bring the AI yourself, in one of two ways. Just curious? I'm adding a demo recording to each project page, so you can see an app without setting anything up.

### Agent, tool, skill, MCP: what's the difference? {#ai-terms}

These words get mixed up a lot. An **agent** does the thinking, a **skill** tells it how, **tools** let it act, and **MCP** is how it plugs into tools someone else made.

| Term | In plain English | Technically | Where I use it |
|---|---|---|---|
| **Model** | The AI itself. It reads something and answers | One request in, one response out, with nothing remembered in between | Claude Haiku tags each garment in Threadbook |
| **Agent** | An AI that works towards a goal, choosing its own next step | A model in a loop: it asks for a tool, reads the result, and repeats until it can answer | Threadbook's stylist and outfit rater, and Ta-me-gotchi's coach |
| **Tool** | One thing the agent is allowed to do | A function with a name, a description and set inputs. The model asks for it, and my code runs it | Searching the wardrobe, or checking the weather |
| **Skill** | A how-to guide for the AI | Instructions, and any files they need, that Claude loads when the job calls for them | The coach's rules for friends (planned) |
| **MCP server** | A box of tools that any AI app can plug into | A program that offers tools over the Model Context Protocol, an open standard | The health toolkit (planned) |
| **Hosted** | It runs on a server, not on your phone | Deployed to a cloud service and called over the internet | The stylist on Vercel, and the tagging function on Supabase |

**How I choose.** If plain code can do it, I use plain code. If one question gets the answer, I send one request to a model. I only build an agent when the steps depend on what it finds along the way. Tools stay inside the app when only that app needs them, as in Threadbook. They go in an MCP server when someone else's Claude needs them too, as in Ta-me-gotchi.

### Bring your own key {#byok}

**Used by:** Threadbook. You add your own Claude key and pay Anthropic directly for what you use. The key is stored encrypted on the server, because tagging and the stylist agent run there. By default, Anthropic doesn't train on what's sent through a paid API key. Every request's cost is recorded, and the app shows what you've spent this month.

### Inside your own Claude {#inside-claude}

**Planned for:** Ta-me-gotchi. For people who already use Claude. You add a skill and a couple of connectors, and the coach runs inside your own Claude account, on your own plan. Your conversations stay in your own history.

### Which model for which job? {#which-model}

I match each task to the smallest model that can do it well.

| Use a small model, like Claude Haiku, when… | Use a larger Claude model when… |
|---|---|
| The task is small and repeated, like tagging every garment you add | The task needs reasoning across lots of information, like building an outfit from a whole wardrobe |
| A short, fixed answer is enough: a category, a colour, a yes or no | The answer needs judgement and explanation: why an outfit works for the occasion and the weather |

And if plain code can do it, there's no model at all. Adding up a shopping list, counting wears and checking a calorie limit are all sums.

> **Why not a model on the phone?** I tried it in Threadbook. It could pick out colours, but not reliably tag a garment, so Claude had to finish the job anyway. One good step beat two half steps. What did stay on the phone is tidying up photos: Google's ML Kit cuts each garment out of its background, with no language model at all.
{: .ai-decision }

### The app remembers, the AI reasons {#app-remembers}

AI models don't remember anything between requests. So your data always lives in the **app's database or your own Notion**, and the **AI** does the reasoning. There are two ways to connect them.

#### Pattern 1: The app shortlists {#shortlist}

Best for quick, simple requests. The app searches for likely items, sends the AI a short text list, and the AI picks from it. Each request stays small and cheap, but the AI only sees what the app thought to include.

#### Pattern 2: Claude explores, with tools {#tools}

Best for advanced reasoning. Claude gets **tools** to explore your data itself, and decides what it needs to see. This is how Threadbook's stylist agent works. For *"What should I wear to a garden wedding on Saturday?"*:

1. **Claude plans.** It checks the weather for Saturday and the dress code you mentioned.
2. **Claude searches.** It looks through your wardrobe for dresses, light jackets and smart shoes, and checks what you wore to the last wedding.
3. **Claude looks.** For a few strong candidates, it opens the photos, so it can judge colour, texture and how pieces work together.
4. **Claude refines.** If something's missing, like shoes that match the jacket, it searches again. Before answering, it checks each outfit with a tool, and code makes sure every outfit is complete and uses only clothes you own.
5. **Claude suggests** two or three outfits, explains why each works, and notes any gaps, without pushing you to buy.

> **Why tools for the stylist.** A shortlist is only as good as the app's guess about what matters. With tools, Claude can weigh up style, occasion, weather and history together, and it only looks at the clothes it needs, which keeps the cost down as a wardrobe grows. Every step is recorded, so in the app you can open any request and see each tool call, its cost and how long it took.
{: .ai-decision }

### What the AI sees, and when {#what-leaves}

AI models run on their providers' servers, so the details of each request are processed in the cloud. Here's what that looks like for each app that uses AI:

| App | What the AI sees | Where the answer goes |
|---|---|---|
| **Threadbook** | Each new garment photo, to tag it. An outfit photo you ask it to rate, after you've cropped out your face. For a question, the clothes the agent looks up | Threadbook's database, visible only to you |
| **Ta-me-gotchi** (planned) | What you tell it, and the Notion pages it reads to answer, such as this week's food log | Your own Notion |
| **Recipe Cabinet** (planned) | The recipe, page or photo you give it | Your own cabinet |

Every app follows the same habits:

1. **You start it.** The AI runs when you ask it something or add something new, never on its own.
2. **Only what's needed.** Requests carry just the data the task needs.
3. **You check it.** Tags, imported recipes and plans are yours to correct.

## Built to grow: how Bark scales {#grow}

Bark is the app where people share live data, so it's already built the way I'd build a real product. That foundation can keep growing without starting again.{% assign bark = site.projects | where: "slug", "bark" | first %}{% unless bark.coming_soon %} [Bark's own page]({{ '/projects/bark/' | relative_url }}) shows how the parts fit together.{% endunless %}

How it would scale from here, without starting again:

| | Now: built | Growing: thousands | Big: hundreds of thousands |
|---|---|---|---|
| **Finding who's out** | Friends share a place they typed | A geo index in the database, so nearby searches stay fast | Group people into map areas, so each search only checks nearby areas |
| **Live updates** | Supabase Realtime for friend requests | One live channel per friend group | Approximate places only; more "I'm free" check-ins, fewer live updates |
| **Notifications** | Expo Push and web push, sent by a Supabase Edge Function | Queued and batched | A separate notification service, with limits per person |
| **Privacy** | Plans are for invited people only, enforced by row-level security | Old barks deleted automatically after a few hours | A bark shows just the area by default, and the exact place only when someone chooses to share it |
| **Cost** | Free tiers | Paid Supabase plan | Caching and read replicas; watch the cost per active user |

> **Privacy is built in from the start.** Bark never tracks where you are, and friends can't see your location. A plan holds only the place you typed, for the friends you chose. As it grows, a scheduled job would delete old plans automatically, so nothing sensitive builds up.
{: .decision }
