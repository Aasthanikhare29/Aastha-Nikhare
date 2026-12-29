AdEtc Studios makes films and ads in Ahmedabad. I started on its website in August 2026 and was still adding pages in December. Most of my projects are a sprint. This one taught me what happens after launch.

## The timeline
1. **August:** first version, blog, contact form and project pages.
2. **October:** pages for television and digital commercials, a new showreel and better phone layouts.
3. **November:** a page for corporate video.
4. **December:** a page for documentaries.

## Videos don't belong with code
My first version kept the project videos next to the code. They're far too heavy to live there, so I moved them out and pointed the pages at links instead. Later the project tiles switched to YouTube pictures, so those tiles stay light until someone presses play.

## A build that broke for a silly reason
The site wouldn't build on a machine without the database settings, even though only the contact form needs the database. The connection was being made as soon as the file loaded.

```js
let supabase = null;
if (url && key) {
  supabase = createClient(url, key);
}
// The contact form checks for null and explains itself.
```

Now the site builds either way. If the form can't connect, it says it's unavailable and asks you to try later.

## Service pages that get found
Each service page follows the same outline: an overview, what the studio does, the process, common questions and a way to get in touch. Behind it, each one also has its own title, description, sitemap entry and structured data that tells search engines what the page is about.

With the outline settled, a new page is mostly a question of what to say.

## An article page worth reading on
The blog started as a plain list of posts. I gave each article a proper page: a readable column of text, a side area with related posts, a box about the author, and questions that open one at a time.

At first the side area showed the most recent posts, and there was a second list of related posts at the bottom. Two lists were one too many. I kept the related ones, moved them to the side and removed the rest.

## Logos that don't need arranging
The studio's partners were shown in fixed rows of logos. I swapped the rows for a strip that moves slowly across the page. A new logo joins the end, and there's nothing to balance. The same strip is used on the home, about and team pages, so it's updated once.

## Made for a thumb
In October I went through the site on a phone.

- The video player opens full screen
- Core services get solid cards with clear icons
- Arrows over quotes are hidden, because you can swipe
- Service cards sit in an even grid

The video change mattered most. A film studio's work deserves more than a small box in the middle of a phone.

## Taking things out
There was a video playing behind a heading that said the studio is trusted by brands and agencies. The words and the film were competing. I took the video out, centered the heading and gave it room.

The site has plenty of the studio's films, where people can watch them properly. It didn't need one behind the text.

## Lessons
- Keep large media away from the code
- Only the feature that needs a service should fail without it
- A good outline is worth more than a template

See the pages in [the AdEtc project](/projects/adetc-studios).
