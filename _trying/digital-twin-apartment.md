---
layout: post
title: "I wanted a new rug, so I built a digital twin of my apartment"
seo_title: "I built a 3D digital twin of my apartment with Claude"
seo_description: "I wanted to see if a new rug would match my flat, so I asked Claude to model my whole home in 3D. The lamps, taps and doors all work, and there are cats."
share_image: /assets/media/blog/digital-twin-apartment/link-preview.jpg
share_image_alt: "A 3D model of a living room at night, with the stove and a corner lamp lit and a cat asleep on the sofa"
eyebrow: "Curiouser and curiouser, 25 December 2026"
tagline: "I wanted to see if a new rug would match my flat. I got a little carried away."
feature: "Claude 3D Builds"
summary: "I wanted to see if a new rug would match my flat. I got a little carried away, and now my whole home is in 3D."
date: 2026-12-25
updated: 2026-12-27
thumbnail: /assets/media/blog/digital-twin-apartment/living-room-stove.jpg
media: /assets/media/blog/digital-twin-apartment/
---

<aside class="post-update" aria-labelledby="its-finished">
<div>
<p class="post-update-when">Update, 27 December 2026</p>
<p class="post-update-title" id="its-finished">It’s finished, and it has its own website!</p>
<p>Come in and look round my flat. Type <strong>DEMO</strong> as the invite code.</p>
</div>
<p class="post-update-links"><a class="btn" href="https://my-digital-home-web.vercel.app">Visit My Digital Home</a> <a href="{{ '/projects/my-digital-home/' | relative_url }}">Read how I made it</a></p>
</aside>

<div class="post-opening">
<div markdown="1">

Dearest Reader,

It started with a rug. It’s getting a bit worn, and I wanted to see if rugs I saw online would match my flat before I bought one.

I got just a little carried away, and well... I’ve essentially made a digital twin of my whole home.

You can walk through it, switch on the lamps, run the taps and open the doors. You can pick up items and move around furniture. You can even add a pet, and it will roam around and take naps on the sofa.

Here’s how it came together, and all the places I’d still like to take it.

{% include post-video.html src="full-tour.mp4" sound=true poster="opening-poster.jpg" w="1280" h="720" alt="A tour of the 3D flat. The lamps come on one by one, seen from above. Then a walk through every room from morning to night: doors open, the shower and kitchen tap run, a cat gets petted, the TV comes on, the sun sets over the balcony, a lounge chair is moved around, and the lamps are switched on" caption="The full tour: every room, from morning to night." %}

</div>
<aside class="post-callout" aria-labelledby="try-it-yourself">
<a class="post-callout-play" href="https://my-digital-home-web.vercel.app" tabindex="-1" aria-hidden="true"><img src="{{ 'try-it-card.jpg' | prepend: page.media | relative_url }}" alt="" width="853" height="640"><span><svg viewBox="0 0 24 24" width="28" height="28"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span></a>
<p class="post-callout-title" id="try-it-yourself">Please try it yourself</p>
<p>Type <strong>DEMO</strong> as the invite code. Then tap things to use them, and press and hold to move them. Your changes stay on your own device, so enjoy rearranging my furniture.</p>
<p><a class="btn" href="https://my-digital-home-web.vercel.app">Play with my flat</a></p>
</aside>
</div>

<section markdown="1">

## How it came together

<div class="post-step">
<div markdown="1">

### 1. Take some photos

I took photos of each room, dug out a floorplan and went round with a tape measure. From those, Claude modelled the entire flat, with the furniture and everything in it, and made it all interactive.

It also came back with questions, because some of my measurements didn’t agree with each other. Oops.

</div>
<div class="post-photos">
{% include post-image.html src="flat-at-night.jpg" w="1400" h="875" alt="The whole 3D flat from above at night, with every room furnished and the lamps on" caption="Every room, from above." %}
</div>
</div>

<div class="post-step">
<div markdown="1">

### 2. Add things purely for the delight of it

Did I need any of this to choose a rug? Absolutely not. Did I add it anyway? Of course I did.

- **Lighting.** The ceiling lights and the lamps have separate sliders, because they give a room a completely different mood. The daylight moves round the rooms from morning to night.
- **Weather.** Tell it your city and it checks the weather there. If it’s raining outside, it rains on the windows.
- **Water.** The taps run, the shower steams, and yes, the toilet flushes.
- **Doors.** They all open, even the fridge.

I like it best at night, by lamplight. Wander down the hallway, run the kitchen tap, then step out onto the balcony and look back at the warm glow inside.

</div>
<div class="post-photos">
{% include post-image.html class="post-figure-wide" src="lamps-off-and-on.jpg" w="1400" h="435" alt="A bedroom at night, before and after two bedside lamps are switched on" caption="Bedside lamps, off and on." %}
{% include post-image.html class="post-figure-half" src="hallway.jpg" w="1400" h="875" alt="Looking down the hallway at night, with a ginger cat walking past" caption="Down the hallway." %}
{% include post-image.html class="post-figure-half" src="balcony-door.jpg" w="1400" h="875" alt="The balcony door swinging open at dusk, with two cats beside it" caption="Out to the balcony." %}
{% include post-image.html class="post-figure-half" src="kitchen-tap.jpg" w="1400" h="875" alt="The kitchen tap running, with rain on the window" caption="The kitchen tap." %}
{% include post-image.html class="post-figure-half" src="shower.jpg" w="1400" h="875" alt="The shower running beside a glowing bathroom mirror" caption="The shower." %}
</div>
</div>

<div class="post-step">
<div markdown="1">

### 3. Polish it, then polish it some more

Then came the little touches. When you first open the flat, night falls and the lamps come on one by one. Furniture lifts when you pick it up, and lands with a small bounce.

And then, the cats. Add a photo of your own cat or dog and it copies their colours. They trot over when you walk in, nap wherever they please, and can’t resist a cardboard box. So, very realistic.

</div>
<div class="post-photos">
{% include post-image.html class="post-figure-wide" src="cat-by-the-stove.jpg" w="1400" h="875" alt="A cat dozing in front of the stove" caption="Dozing by the stove." %}
{% include post-image.html class="post-figure-half" src="cats-in-the-rain.jpg" w="1400" h="875" alt="Two cats by the balcony door on a rainy night" caption="Watching the rain." %}
{% include post-image.html class="post-figure-half" src="living-room-stove.jpg" w="1400" h="875" alt="The living room at night with the stove lit and a cat asleep on the sofa" caption="Asleep on the sofa." %}
</div>
</div>

<div class="post-step">
<div markdown="1">

### 4. Oh yes, the rug

Remember the rug? I can now paste the link to one I’ve spotted online, and see it on my own floor. Claude works out the size, shape and colour, puts it in the same spot as my old one, and I flick between the two. The four I’m trying out here are actual rugs you can buy from H&M: a [checked cotton one](https://www2.hm.com/en_gb/productpage.1342565001.html), [Alba in brown](https://www2.hm.com/en_gb/productpage.1382181002.html), [Granada in striped wool](https://www2.hm.com/en_gb/productpage.1388279001.html) and [Rodos, the shaggy one](https://www2.hm.com/en_gb/productpage.1290323001.html).

Because it’s in my flat, in my light and next to my own things, I get a much better feel for it than I would from a shop photo.

When I move things around, it shows the gaps on each side in centimetres. If a chair would stop a door from opening, it tells me.

</div>
<div class="post-photos">
{% include post-image.html class="post-figure-wide" src="rugs-at-night.jpg" w="1400" h="1522" alt="My living room at night with five rugs: the one I have, a checked cotton one, a brown one, a striped wool one and a shaggy one with arches" caption="My own rug at the top, and four from H&M that I’m thinking about." %}
{% include post-image.html class="post-figure-wide" src="moving-the-chair.jpg" w="1400" h="875" alt="A lounge chair being moved, with the gap on each side shown in centimetres" caption="Moving a chair, with the gaps measured." %}
</div>
</div>

</section>

<section markdown="1">

## What’s next

<div class="post-columns">
<div markdown="1">

### Make your own (it’s done!)

When I first wrote this, I wanted to turn it into something anyone could use to make a digital twin of the place they live in. Now I have! You add your floorplan, then photos of each room, and it builds your home for you to play with.

Making your own is invite only for now, while I try it out with a few people. You can read [how it all works]({{ '/projects/my-digital-home/' | relative_url }}) on the project page.

### Moving house, minus the guesswork

If you rent, imagine bringing all your furniture along to a viewing. You’d import everything you own, add the listing with its layout and photos, and it would arrange your things in the new place for you. You’d know the sofa fits before you’ve signed anything.

And if you’re starting with an empty home and no furniture at all, it could suggest how to furnish it, with real pieces you can buy, so you can plan the whole space before you spend a penny. (One day there may be affiliate links, to fund my Claude habit.)

### Planning the balcony

I’d like it to help me plan what to plant and when, and show me how it would fit and look. I’ve made a start: you can already put food plants on the balcony at their full-grown size, with the months to sow and pick them.

</div>
<div markdown="1">

### Looking after the whole household

This is the big one. The flat could highlight whatever needs looking at, and you could switch between different lenses:

- **Money.** The internet router lights up when the contract is ending and it’s time to switch. The car lights up when the insurance is due.
- **Chores.** The bins light up on bin day and recycling day. The car lights up when it needs a wash.

You could see what your home needs at a glance, and get to things before they become a problem.

I think it would help most when people live together, as a couple or in a shared house. Everyone can see what needs doing, so it doesn’t descend into arguments, or one person doing it all.

### Putting it on the wall

It could even become an interactive poster, or live on a TV screen. Yes, that would be a TV showing my flat, with a tiny TV in it.

Would you make one of your own home? If so, tell me which room you’d start with. I’d love to hear from you!

Sarah

</div>
</div>

</section>
