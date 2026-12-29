Coffee and Toffee is a simple idea: buy a creator a small coffee or toffee, and leave them a note. I've designed it twice. In May 2026 I built the prototype. In October I redesigned its page on the Timewheel site.

## The prototype
The first version was four screens in React: a creator's profile, their updates, their supporters and an admin page. You pick an amount, write a message and get a burst of confetti. No money moves.

It had dark mode and motion from the start, and all its content sat in one file of sample data. That made it quick to change and easy to show.

## The problem
The product's page on the Timewheel site had grown its own style, with glows, film grain and animated gradient text. The product is playful and a bit silly. The page looked like it was selling something serious.

I used Ko-fi's design language as the starting point, warmed up for coffee.

## The changes
- Flat sticker shapes with a solid 2px outline
- No shadows anywhere on the page
- One caramel color, kept for the main action
- Rounded Baloo 2 headings with DM Sans for reading

## Checking the colors
Warm colors are easy to love and hard to read. Caramel on cream looks lovely and can fail badly. So I listed every pair of text and background on the page, 19 in all, and measured each one. Three needed fixing.

```css
/* Simplified. The button color and the text color are not the same caramel. */
.button { background: var(--caramel); color: var(--espresso); }
.link   { color: var(--caramel-dark); }
```

## The heading that wouldn't grow
My big headline kept coming out small. A rule for the whole site fixed every main heading at 40px and marked it `!important`. Changing that rule could have moved every other page, so I set this page's sizes in its own stylesheet and left the rest alone.

## What the prototype covers
- **Profile:** who the creator is, their badges and how many people support them
- **Updates:** posts from the creator
- **Supporters:** names and the notes they left
- **Admin:** a simple page where the creator writes an update

The amounts are small and friendly. A coffee starts at ₹19 and a toffee at ₹10. Giving the amounts a name is the whole idea: sending someone a toffee feels different from sending them ten rupees.

## Questions that open properly
The new page has a list of questions that open one at a time. The first is open when you arrive, so it's clear they can be opened.

The fiddly part was closing them. Each answer had padding, and a closed answer still took up the height of that padding, so every closed question had a strange gap below it. Moving the padding inside the part that gets clipped let it close all the way to zero.

```html
<div class="clip">        <!-- this animates to 0 -->
  <div class="answer">…</div>  <!-- the padding lives here -->
</div>
```

Each question also tells a screen reader whether it's open.

## What I checked
I measured the finished page in a browser and didn't rely on how it looked to me. The main heading was 68px and the section headings 48px, both fonts had loaded, and nothing scrolled sideways on a wide screen or a phone.

I also made the plus and minus buttons bigger on phones, and gave everything you can reach with a keyboard a visible outline.

## Same idea, different job
It would be easy to say the second design is better. It's more accurate to say they had different jobs. The prototype had to prove the idea was fun to use. The page has to explain it to someone who has never heard of it, in a few seconds.

## Lessons
- A product's page should feel like the product
- Removing effects did more than adding them
- Measure contrast, don't guess it

You can see the prototype in [the project](/projects/coffee-and-toffee).
