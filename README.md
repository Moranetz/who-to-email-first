# Who should I email first?

<img src="docs/ten-sent.jpg" width="440" alt="A red mailbox with its door open. The side says 10 SENT, 0 BACK, and a yellow chick has built a nest inside.">

You enter what you're raising, and it picks five funds from 146 that publish their check size. Lists often disagree on that number. In December 2026, [Mercury's list](https://mercury.com/investor-database/andrew-mcloughlin) gave $750K to $2M for a partner at Uncork Capital, while [the fund's own site](https://uncorkcapital.com/approach) said about $3M to $5M. Each of the five comes with a line copied from its own website and a letter to finish. The funds that look wrong for you are listed too, with the reason, because a week spent waiting on them is a week lost.

Suppose one fund in ten would answer you. Send ten emails and there's still a 35% chance nobody does. A founder who rewrites the whole pitch after that may be fixing something that wasn't broken. So this page keeps count, and it won't tell you what the replies mean until five emails are at least a week old. Quick answers arrive before silence can be counted, so a rate worked out sooner looks better than it is.

The one-in-ten figure is a round number for the sum, since I have no data on how often these funds reply. The labels are my reading of each site. Each fund shows the latest investment or new fund found for it, with a date and a link. For four of the 146, no recent new investment turned up, and the page says to ask. Those four go after the others that fit you. The dates don't move anything else, because a search can miss a deal.

It covers AI infrastructure, developer tools, enterprise software, fintech, health software, consumer apps, hardware and robotics. Plenty of good funds are missing, because many don't state a check size. Most of these are in the United States. Canada, Europe and Latin America have fewer.

## Use it

**[Open the page](https://moranetz.github.io/who-to-email-first/)**. There is no sign-up, and what you type stays in your browser. It also works offline: download the folder and open `index.html`.

![A $3M seed round for AI infrastructure, with the first funds to email and their check sizes](preview.png)

Mark a fund as sent and the next one takes its place. After a week with no reply, the page writes a short follow-up. You can add emails you sent to funds that aren't on the list, so the count covers your whole raise. Some funds give no way to write to them. For those, the page writes a note asking someone for an introduction.

Your emails and letter live in one browser. To move them, use "Save everything" there and "Open a saved list" on the other device. "Download the list" gives you a spreadsheet, without your letter in it.

## Fix a fund

If an entry is wrong, [open an issue](../../issues/new/choose) with a link to the page that says otherwise. Funds can correct their own entry or ask to be removed the same way.

To change it yourself, edit `funds.js` and run both checks:

```
node test.js      # the rules, the data, and how well each field is covered
node recheck.js   # opens every fund's site and reports any quote, label or pitch link that has changed
```

| File | What it does |
|---|---|
| `funds.js` | The funds. Each has a line copied from its own website |
| `evidence.js` | The words on each site behind the labels: stage, fields, leading and location |
| `seen.js` | When each fund was last seen investing, with the source |
| `match.js` | The matching rules and the order |
| `app.js`, `style.css` | The page |

## What it gets wrong

The quotes are word for word. Which fields a fund backs, and whether it could lead, are a reading of its site, so some will be wrong. The last-seen dates go stale fastest. They come from fund sites, news and SEC filings, and `recheck.js` doesn't check them.

## Before you're raising

[How nine software companies sell](https://github.com/Moranetz/gtm-teardowns) is for working out who might buy. [Before you charge anyone](https://github.com/Moranetz/poseprompter-stripe-teardown) checks your payment code for mistakes I made in mine.

## License

The code is MIT. Quotes belong to the funds that wrote them.
