In October 2026 I added a careers section to the Timewheel site. The first version had one job. A second role came two weeks later, and that's when you find out whether the design works.

## The problem
One job shows up in a lot of places: the list, its own page, the questions, the application form, the sitemap and the data search engines read. Typing it into each of them means the next role is a morning of copying, and one of them will be wrong.

## One source
Every role lives in a single file. Each place reads from it.

```ts
export type Job = {
  slug: string;
  title: string;
  location: string;
  responsibilities: string[];
  faqs: { q: string; a: string }[];
};
```

When a third role arrived, the change touched one file. The list, page, form and sitemap followed.

## Accepting a CV
A form that takes files from strangers needs more care than one that takes text. The name of a file proves nothing, because anyone can rename one.

1. **Size:** nothing over 5 MB.
2. **Name and type:** only images, PDFs and Word files.
3. **First bytes:** the start of the file has to match what it claims to be.
4. **Storage:** saved somewhere private, and opened through a link that expires.
5. **Email:** also sent to the team as an attachment.

The last step matters most to the person applying. If the storage or the database is down, their CV still arrives.

## A slider for before and after
The same month I added a before and after slider to the case studies. You drag a line across two screenshots. It says more than a paragraph about "a modern refresh", and it only works if the after is really better.

## Different jobs, same shape
A sales role and an internship don't need the same page. An internship has a stipend, a set length and rules about who can apply.

So a role has the parts every job needs, plus a few optional ones: extra lists, eligibility, terms, and its own wording for the form. If a role doesn't use them, the page leaves them out. That's how the second and third roles fitted without a second design.

The same file also describes each job in a way search engines understand, with its title, place, type and the date it was posted. Job sites can read that and show the role properly.

## What applying feels like
- You attach a CV as a picture, a PDF or a Word file
- If it's too big or the wrong kind, you're told before you send
- Common questions are answered on the same page
- The form knows which job you came from

## Adding it without breaking anything
Other forms on the site already sent messages to the same place, as plain text. The careers form needed to send a file too. I taught that one place to accept both, so the existing forms didn't change at all.

The database needed two new columns for the CV. Code and database rarely update at the same moment, so if the columns aren't there yet, the application is saved without them and the CV still goes out by email. Nobody's application should depend on the order we press buttons in.

## Lessons
- Build for the second one, not the first
- Check what a file is, not what it's called
- Decide what still has to work when something is down

More in [the Timewheel project](/projects/timewheel).
