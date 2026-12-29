Meeticulous helps independent professionals take bookings and payments. It has a page for each kind of work: tutors, physiotherapists, yoga teachers, architects, photographers and more. There are 36 of them, and in December 2026 I redesigned them all.

I'd done a smaller version of this in September, when I built [four profession pages](/projects/profession-pages) for Book A Sloth.

## The problem
Thirty-six pages from one template all look the same. A pediatrician and a sports turf owner get the same page with a word swapped. But 36 pages designed from nothing can't be looked after by anyone.

## The rule
- Every page has the same sections in the same order
- Prices and fees come from one shared place
- Colors, pictures and mood belong to the profession

## Same bones, different clothes
Each page keeps one order: opening, services, steps, integrations, impact, quotes, with and without, pricing, about, guides and questions. If you've read one, you can find your way around another.

What changes is a layer on top, a skin with its own colors and drawings.

```jsx
// Simplified.
<ProfessionPage skin={tutorSkin} content={tutor} />
<ProfessionPage skin={architectSkin} content={architect} />
```

## When a sweep goes wrong
In November I found two pages for doctors that looked wrong. An earlier change across the whole site had turned their main color maroon, but their text, backgrounds and accents were still blue. Each half was fine. Together they made no sense.

A change made everywhere at once has to be looked at everywhere too, even on the pages you think you know.

## Simpler than before
The redesign removed more than it added. Whole sections went, and across all the files there were about 700 fewer lines at the end. Six pages still had prices typed in by hand, so I switched them to the shared ones.

I opened every page at laptop and phone width before calling it done.

## What a skin can change
A skin isn't only a color. Each one can set the background, the drawings and the small details that say "this is for you".

- An accountant's page is navy and gold
- A sports turf looks like a stadium at night
- A doctor's page stays calm, blue and plain

What a skin can't change is just as important: the order of the sections, the prices and the facts. That's what stops 36 pages from turning into 36 websites.

## A card for every profession
After the pages, I went back to the page that lists them. Twenty-six professions had a picture card. The other ten, such as physiotherapists, spas and life coaches, were a line of small text links underneath.

If you're a vet and everyone else has a picture, that line tells you something. So I made ten new pictures in the same style as the rest. Every one is a small original scene, 9 to 16 KB each, with no stock photos.

I also added seven professions to the menu and drew an icon for each.

## Fitting in with everyone else
While I was working on this, the rest of the team kept changing the same pages. Prices moved. Wording about fees was corrected.

When the two versions met, I needed a simple rule: facts come from the team's version, and looks come from mine. Seven of my pages had drawings on their old price cards that would have covered the new text, so those drawings went.

I kept the work as 52 small changes, not one enormous one. If a single page turns out wrong, it can be fixed or undone without touching the other 35.

## Lessons
- Decide what must be the same before you play with what's different
- Never type a price twice
- Look at all of them, not a sample

See more in [the Meeticulous project](/projects/meeticulous).
