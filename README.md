# Who should I email first?

A founder raising $3M at seed for AI infrastructure opens this page and gets five funds to write to, each with its check size, a line from its own website and a letter to finish. The funds that would turn them down are listed too, with the reason.

It covers AI infrastructure, developer tools, enterprise software, fintech, health software, consumer apps, hardware and robotics. The list is 146 early-stage funds that state their check size in public, so plenty of good ones are missing. Most are in the United States. Canada, Europe and Latin America have fewer.

## Use it

**[Open the page](https://moranetz.github.io/who-to-email-first/)**. There is no sign-up, and what you type stays in your browser. It also works offline: download the folder and open `index.html`.

![A $3M seed round for AI infrastructure, with the first funds to email and their check sizes](preview.png)

Mark a fund as sent and the next one takes its place. After a week with no reply, the page writes a short follow-up.

Once five emails have been answered or have waited a week, it also says what the replies mean. Ten emails with no answers can be plain luck: if one in ten funds would answer you, that still happens 35% of the time. One in ten is a round number for the sum, since I have no data on how often these funds reply.

Your sent emails live in one browser. To move them, use "Download the list" there and "Open a saved list" on the other device.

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
| `match.js` | The matching rules and the order |
| `app.js`, `style.css` | The page |

## What it gets wrong

The quotes are word for word. Which fields a fund backs, and whether it could lead, are a reading of its site, so some will be wrong. The page can't see whether a fund is still writing checks this month.

## License

The code is MIT. Quotes belong to the funds that wrote them.
