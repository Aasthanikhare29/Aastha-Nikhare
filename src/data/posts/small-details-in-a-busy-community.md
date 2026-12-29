In December 2026 I worked on the Meeticulous community, where hosts post and members reply. No single change was large. Together they made it feel like a different place.

## The locked post
Some posts are for members only. The old card said little more than "locked", which gives you no reason to join and no idea what it costs.

The new one shows a blurred peek with the reading time, the number of photos, the replies, the member count and the price.

The peek is never the real post. A blur is only a coat of paint, and anyone can remove it with browser tools. So the text and photos aren't sent at all, and what's under the blur is a stand-in picture. If you do clear it, you'll find a joke.

## Replies you can follow
- Each reply hangs on a line from the comment it answers
- Any branch folds away
- You write your answer right where the comment is
- Escape closes the box and keeps your draft

## Losing someone's words
The reply box closes as soon as you send, so it feels quick. But sometimes sending fails. If the box owned your words, they'd vanish with it.

So the comment keeps the draft, not the box. When something goes wrong, the box comes back with everything you wrote.

## Photos that wouldn't load
Some hosts sign in with Google, and some of their photos showed up as broken images. Google turns down some requests that say which site they came from. One attribute stops the browser from saying so.

```jsx
<img src={photo} alt="" referrerPolicy="no-referrer" onError={showInitials} />
```

If a photo still fails, you see the person's initials and not a broken picture.

## Search that seemed broken
On the page for finding a service, searching worked, but the results changed below the edge of the screen. It looked like nothing had happened. Now the page scrolls to the results. That's the whole fix.

## Buttons with one job
Like, reply, share and save are now one set of icons: an outline when idle, a change when you point at one, and a solid shape once you've pressed it. There's a short effect on press, and it's gone if your device asks for less motion.

Every button is at least 44px to touch. That's bigger than it looks, because the extra room is invisible. You notice it only when it's missing and you keep hitting the one next to it.

Save used to appear only in the feed. Now it's on the post as well, which is where you usually decide you want to keep something.

## Telling people why not
Some spaces are for hosts only. The page could offer you a reply box even when your reply was going to be refused.

- If you can't reply, you're told when you press the button, not after you've written
- Logged-out visitors are asked if they're already a member
- Members-only replies say so, and don't pretend there are none

That last one was a small lie in the old version. It said "18 replies" at the top and "No replies yet" underneath.

## Finding a post again
I also added a search to the community. It looks through titles, posts and the names of hosts.

What it leaves out matters more. It doesn't search by a guest's name, and it doesn't show members-only posts. Search is an easy way to leak something by accident, because it's built to find everything. Deciding what it should never find came first.

## Prices that look like prices
Some fixes take a minute and still count. `₹1499` became `₹1,499`. "11 MENTORSHIP" became "1:1 MENTORSHIP". And free courses stopped saying "Pay once, rewatch any time".

Each one is tiny. But they're the kind of thing that makes people wonder what else nobody checked.

## Lessons
- Never hide something with looks alone
- Protect what people typed before anything else
- If people can't see it happen, it didn't happen

See more in [the Meeticulous project](/projects/meeticulous).
