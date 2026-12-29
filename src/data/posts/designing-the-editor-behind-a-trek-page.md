In October 2026 I redesigned the trek page for Alpha Adventures, which runs treks and trips across India. The new page had a photo slider, tabs, a cost card, highlights and a day-by-day plan with distances and altitude.

It looked finished. But nobody on the team could change a highlight, because there was nowhere to do it.

## The problem
The page showed details that only a developer could add. A trek team doesn't have a developer standing by when a route changes.

## The missing parts
- Highlights and photos
- Age, stay and fitness notes
- Common questions
- Distance, time and altitude for each day

## The bug that ate the data
The editor saved a trek's days by deleting them all and adding them again. It only knew about the title, the text and the picture. So each time someone fixed a typo, the distances and altitudes for every day quietly disappeared.

```js
// Simplified. Every column has to make the trip, or it's gone.
await removeDays(trekId);
await addDays(trekId, days.map((day) => ({
  title: day.title,
  description: day.description,
  distance: day.distance, // these were missing
  altitude: day.altitude,
})));
```

Nothing failed and no error appeared, which is what makes this kind of bug easy to miss.

## Day zero
Some treks have days before day one, to travel or get used to the height. The editor numbered days by their position, so there was no way to write "Day 0" or "Day -1". I gave each day its own number and made sure two days can't share one.

## What the page had to answer
Someone choosing a trek is really asking a few plain questions. The page tries to answer each one.

1. **Can I do it?** Age, fitness and difficulty.
2. **What will I see?** A photo slider and the highlights you shouldn't miss.
3. **What happens each day?** Distance, hours, climb, meals and where you sleep.
4. **What does it cost?** A card that stays close, with the notes one tap away.

A row of links stays at the top as you scroll, so you can jump between the answers. The day-by-day plan can also be downloaded.

## Making the editor forgiving
There's a live preview, so the team can see a trek before anyone else does. Creating a trek and editing one now ask for the same highlights, age, stay and fitness notes, so nothing has to wait for a second step.

Difficulty became optional. If a trek doesn't have one, the page leaves the badge out. A blank is more honest than a guess.

## Stories, too
Trek pages link to stories, and those could only be added by someone who knew the database. I built a small blog editor: a list, a form, drafts, and a link to the trek a story belongs to.

Two choices I'd make again:

- The publish date is set once, so fixing a typo later doesn't move a story to the top
- Deleting hides a story and doesn't erase it, so a wrong click isn't the end

## Keeping samples away from real data
While building, I had filled one trek with sample text so the page had something to show. That text sat in the same file that prepares the real database. If it had run there, it would have written over a real trek.

I moved the samples into a separate file that only runs on a developer's computer, and only fills in blanks.

## The result
The team can now edit a trek's highlights, days, questions, gallery and blog stories themselves. No visitor will ever see that screen, and the page they do see depends on it.

## Lessons
- A page isn't finished until someone can update it
- Delete and re-add is only safe if you carry everything across
- Order and number are different things

See it in [the Alpha Adventures project](/projects/alpha-adventures).
