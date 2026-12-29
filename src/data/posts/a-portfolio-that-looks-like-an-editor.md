You're reading this inside it. The first version of my portfolio went up in July 2026, and it looked like a lot of other portfolios. In December I started again with one question: what does it look like when someone who designs also builds?

## The idea
A code editor that someone with a good eye for color has moved into. The menu is a list of files. There's a path at the top and a status bar at the bottom. It's violet, lavender and gold, not gray.

## The rules
- Things should work, not just look like they work
- Gold marks one thing at a time
- Corners stay nearly square
- Every color has a name

## The little characters
Small characters live on these pages. They blink, look at your pointer and react when you touch them. Early on their eyes stopped following you after the first reaction, because each reaction drew them again from nothing and the part that watches your pointer was still holding the old eyes.

Keeping the same drawing in place fixed it. A test now makes sure it stays fixed.

## Changing the theme
Press the switch and the page is rewritten line by line, like selected text, behind a gold cursor. Press it again halfway and it goes back.

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

If your device asks for less motion, the colors simply change.

## Things that keep it tidy
1. **A color check:** it fails if anyone uses a color without a name.
2. **Tests:** for saving, forms, links and the characters.
3. **Automatic runs:** both of those, and a full build, on every change.
4. **Written guidelines:** so I remember why I decided something.

## Built to be played with
I didn't want a page that only talks about what I can do. So the parts you'd expect to be pictures mostly work.

- Change a value in the code on the home page and the preview changes
- Drag the letters in the footer
- Press a key on the skills keyboard to see where I've used it
- Poke the characters, and they react

The rule in my notes is short: does it belong in this workspace, and does it do something? If the answer to both is no, it goes.

## Pages that arrange themselves
Every post here is written as plain text with headings and lists. The page then decides how to show each part. Two short sections sit side by side. A short numbered list becomes a winding path. Everything else stays easy to read.

The numbers under the title, like how many lessons a post has, are counted from the post itself. I can't forget to update them, and I can't exaggerate them either.

The drawings are code too. They use the same named colors as everything else, so they change with the theme and stay sharp at any size.

## Never an empty page
There's an admin area behind the site, with its own server and database. Servers go down.

If the site can't reach it, it shows the copy that ships with the code. You might see last week's version of a project. You won't see an empty page and a spinner.

## Two themes, checked twice
Gold looks wonderful on near-black, and disappears on white. So there are two golds: a bright one to fill buttons, and a darker one for text in the light theme. I wrote down the lowest contrast for each color on each background, and I check both themes before I call anything done.

## Lessons
- One strong idea makes a hundred small decisions
- Playful things need tests too
- Let people turn the fun off

The full story is in [the project](/projects/portfolio).
