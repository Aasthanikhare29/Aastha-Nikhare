Company OS is a prototype of one tool for running a small company: sales, finance, people, projects, support and stock. I built it in November 2026. It has no server and no login, and every company in it is made up.

I wanted people to click around and really change things, not look at pictures of screens.

## The problem
A prototype that forgets everything when you refresh feels like a toy. But a real backend is weeks of work for something meant to test an idea.

## The answer
- Changes are saved in the browser
- Saved data carries a version number
- It's checked before it's used
- Anything broken falls back to the samples

## Don't trust your own storage
Data in the browser can be old, half written or edited by hand. So it's treated like something a stranger sent.

```ts
const data = JSON.parse(raw);
if (data?.version === 1 && isValid(data.value)) {
  setValue(data.value);
} else {
  setWarning("Stored demo data was invalid; sample data was restored.");
}
```

If the browser won't save at all, the tool still works and tells you that your changes will only last for now.

## Rules worth testing
1. **Stock:** you can't send out more than you have, or half a box.
2. **Approvals:** once something is approved or declined, it can't be decided again.
3. **Access:** if you can edit something you can also see it, and losing one removes the other.
4. **Exports:** a CSV must not turn someone's text into a spreadsheet formula.

These rules live apart from the screens, so they can be tested without opening a browser. They'd also survive a move to a real server.

## Honest labels
The permissions screen is a preview, and it says so. In a prototype it's easy to let people believe more is working than really is. A small label costs nothing and saves an awkward conversation.

## Six departments, one pattern
Sales, finance, people, projects, support and stock are very different. But they share one pattern: a list, a record you can open, a form to change it, notes and a history. Each department then describes what makes it special.

- Sales has stages that a deal moves through
- Finance has invoices that are sent, then paid
- People has leave that someone must approve
- Projects has progress, milestones and tasks
- Support has priorities, and tickets that can reopen
- Inventory has levels, receipts and issues

If you've learned one, you've mostly learned the other five.

## History you can trust
Every change adds a line to a record's history, such as when a deal moved or who approved a request. Changing something to the state it's already in does nothing, so the history isn't full of noise. And a move that makes no sense is refused.

I also wanted finishing something to feel finished. When you mark a project complete, its progress goes to 100% by itself. Nobody should have to say it twice.

## Finding anything
One search covers all six departments. You can open it with a shortcut, move through the results without a mouse. For someone who lives in a tool like this all day, that matters more than how the front page looks.

## Charts that admit what they are
The front page has a chart of revenue and expenses by month, quarter and year. Those numbers are samples and don't come from the records you edit. Reports say so, and keep them apart from the counts that do change when you change something.

## What a real one would need
- Accounts, and permissions the server enforces
- A database that several people can use at once
- A plan for two people changing the same record

None of that is in the prototype. Writing it down is part of the work, so nobody mistakes a good demo for a finished product.

## Lessons
- Saving in the browser is enough to test most ideas
- Check stored data as if you didn't write it
- Label what's pretend

Try the code from [the Company OS project](/projects/company-os).
