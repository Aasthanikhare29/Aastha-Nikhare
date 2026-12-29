Edulocus helps students and their families choose careers, colleges and countries. Its site has 20 page types, from career discovery to testimonials. I redesigned and built all of it in August 2026.

With that many pages, the hard part isn't designing a page. It's making the twentieth one look like it belongs with the first.

## The order I worked in
1. **Values:** colors, spacing, corners, shadows and timing, all named in one place.
2. **Pieces:** a page header, section heading, service cards, process steps, question list and closing section.
3. **Pages:** mostly the same pieces in a different order, with different words.
4. **Phones:** every piece checked small, so every page using it was too.

## Naming the values
Everything starts as a named value. Deep teal for the brand, and orange for the thing to press.

```css
:root {
  --brand: #073f41;
  --accent: #ff6a1a;
  --sp-4: 24px;
  --r: 16px;
  --t: 280ms;
}
```

If the corners feel too round, that's one number to change and not a search through every page.

## Twelve components
The whole site runs on 12 shared components. The page header, service cards and process timeline do most of the work. The two forms, for contact and for booking, are separate, because they ask for different things and fail in different ways.

## A change I took back
I first pointed the booking links across the site, in six files, to an outside booking page. I undid it the same day. Now only the contact page sends people there, and the rest of the site keeps its own booking page.

## Organized around the visitor
The obvious way to arrange a site like this is by department: what we offer, who we are, contact us. But a student doesn't think in departments. They think "I don't know what to study", or "I want to go abroad".

So the main pages follow the decision someone is making.

1. **Discover:** find out what suits you, with career guides.
2. **Plan:** pick a college and a course, with college guides.
3. **Go abroad:** compare countries and what each one asks for.
4. **Talk:** book a consultant once you know your question.

Parents read these pages too. So there are guides, downloads and a page about who the service helps.

## Spacing is a decision too
People notice colors and fonts. They feel spacing without being able to say why. I set up nine steps, from 8px to 96px.

A fixed set sounds limiting. In practice it ends the small arguments with yourself about whether a gap should be 28 or 30. You pick the step that's closest and move on, and the pages line up with each other.

## Motion that knows when to stop
Sections ease in as you scroll, and there are three named speeds: fast, normal and slow. Because every movement picks from the same three, the site has one rhythm.

If someone's device asks for less motion, the page skips it. I also made sure you can get through the menu, questions and forms with a keyboard, and always see where you are.

## If I did it again
All the styles live in one file of about 2,400 lines. It's well ordered, and it's still 2,400 lines. For a site this size I'd now keep each component's styles next to the component, and leave only the named values in the shared file.

## Lessons
- Decide the values before the pages
- Share a component when the job is the same, not when it looks similar
- Undoing a change quickly is a good outcome

The result is in [the Edulocus project](/projects/edulocus).
