WeCos is a community site for early founders in India. I worked on it in July 2026: layouts on phones, dark mode, and a new pricing section.

## The problem
On a phone, a startup's page was wider than the screen. A long word or a row that wouldn't shrink was enough to push the whole layout off the edge.

## The fixes
- Let each column shrink below its content
- Break long words
- Give rows a gap, so nothing touches
- Shorten a name before its button moves

## The one line that matters
Items in a flex or grid row refuse to get smaller than what's inside them. That's the default, and it's behind most sideways scrolling I've met.

```css
/* Let the column shrink, then let the words wrap. */
.column { min-width: 0; }
.text   { overflow-wrap: break-word; }
```

The change to that page was 14 lines added and 17 removed.

## Adding dark mode later
Dark mode is easy when colors have names. It's hard when a badge says `purple-100` and `purple-700`, because those are right on white and wrong on black.

So part of the job was replacing fixed colors with named ones: the brand color, the card color, the quiet text color. Once a badge used the brand color at 10% strength, it worked in both themes and I didn't have to think about it again.

## A lighter first screen
While adding the pricing plans I also replaced the main picture on the home page. It went from 1.24 MB to 0.28 MB, about 77% smaller. On a phone connection, that's the picture people wait for.

## Finding what's too wide
Sideways scrolling is annoying to track down, because the thing that's too wide is rarely the thing you're looking at. This gives every element an outline, without changing any sizes, so the culprit sticks out:

```css
* { outline: 1px solid red; }
```

On this page there were a few: a column that wouldn't shrink, a label that wouldn't wrap, and rows where a long name pushed a button off the edge.

It's tempting to put `overflow: hidden` on the page and move on. That hides the scrollbar, and it also cuts off whatever was sticking out. I did use it, but as a last line of defense, after the parts inside could shrink by themselves.

## What dark mode touched
The dark mode change was a big one: 28 files. A lot of that wasn't color. While I was on each page I also fixed what was in the way.

- Made whole cards clickable, not just the small link inside
- Built the blog list and article pages
- Filled out the About, founders and studio pages
- Made one shared section heading for the pages

Doing it in one go kept the pages consistent. It also made the change harder to review. Today I'd split it: named colors first, then dark mode, then the new pages.

## Tabs that look like tabs
I reworked the tabs on the startup pages, so you can tell which one is open and that the others can be pressed. I did the same for the small labels on each startup, and gave the team cards a clearer hover.

None of this is new or clever. Someone who has used a website before should never have to work out how yours works.

## Lessons
- Look for the element that won't shrink before hiding the overflow
- Name colors by their job, not by their shade
- Check the size of the biggest image first

See the pages in [the WeCos project](/projects/wecos).
