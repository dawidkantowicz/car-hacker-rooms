# Car Hacker rooms

Free, beginner-friendly rooms about car cybersecurity. Everything runs in your browser: no account, no hardware, nothing to install.

![A drawn car with its computers and networks showing](preview.png)

**Open the site:** https://dawidkantowicz.github.io/car-hacker-rooms/

It's made for people who know a little about computers and nothing about cars. When the rooms start to feel easy, move on to [Phantom Fob on TryHackMe](https://tryhackme.com/room/phantomfob) or [Block Harbor's Proving Grounds](https://learn.blockharbor.io/proving-grounds).

## What's inside

The ten rooms are one path, in the same order for everyone. After that you pick a direction.

| Part | What you get | State |
|---|---|---|
| Room 1, What's inside a modern car | A car you can look into, and messages you can follow through it | Playable, first draft |
| Room 6, Find the turn signal | A simulated dashboard and terminal. You fake a message, then turn on signed messages and watch the same trick fail | Playable, first draft |
| Rooms 2 to 5 and 7 to 10 | The idea in short, what to watch and read in order, and a checklist | Study pages |
| Three directions: pentester, engineer, compliance | A small task from each, so you can try all three before you pick one. Then a reading order, something to build, and interview questions | Study pages |
| Library and glossary | Picked videos, guides, tools and standards, and the field's vocabulary in plain words | Growing |

For the same work in a real Linux terminal, see my [Virtual CAN Hacking Lab](https://github.com/dawidkantowicz/virtual-can-hacking-lab).

## What's simplified

- The simulated car has only a handful of messages. Real cars have far more, and every manufacturer wires them differently.
- The signature in room 6 is a toy that shows the idea. The real version, called SecOC, uses proper cryptography.
- A real dashboard wouldn't explain why it rejected your message.

## The rules

Practise only on simulators, open test boards or hardware you own. Testing anyone else's car, key, app or server needs their written permission. Never try anything on a public road.

## How it's built

Plain HTML, CSS and JavaScript. There's no server, no build step and no tracking. Your progress stays in your own browser, and a security policy at the top of `index.html` tells the browser to run only this site's files and to send nothing in the background.

| File | What it's for |
|---|---|
| `content.js` | The library, study pages, try-out tasks, glossary and interview questions. Most text fixes happen here |
| `index.html` | The pages, the text of rooms 1 and 6, and the styles |
| `app.js` | The simulated car, the terminal, the library and your progress |
| `fonts.css` | The fonts, stored here so that nobody's browser has to ask Google for them |
| `.github/` | A weekly check of every library link. It opens an issue when one breaks |

To run it on your own computer, download the folder and open `index.html`.

## How it's made

I'm learning automotive security and building this along the way. The first drafts were written with the help of Claude, Anthropic's AI. A room changes from "first draft" to "reviewed" once I've worked through it and rewritten it myself.

Found a mistake or got stuck? Please open an issue and say where you stopped and what you expected. For a security problem, see [SECURITY.md](SECURITY.md).

## Licence

© 2026 Dawid Kantowicz. Please ask before reusing the texts or code. The fonts are under the SIL Open Font License, see `fonts-license.txt`.
