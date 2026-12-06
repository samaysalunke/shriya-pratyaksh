# Product

<!-- impeccable:product-schema 1 -->

Source: the Wedding Site PRD written by Samay on 6 Dec 2026. No separate interview was run; every fact below is taken from that document.

## Platform

web

## Stack

Static HTML, CSS and JavaScript with no build step, hosted on GitHub Pages from the public repo `samaysalunke/shriya-pratyaksh`. The backend is one Google Sheet and its Apps Script web app. Chosen in the PRD.

## Users

- Guests: open one link from WhatsApp on a phone. Many are older relatives. No accounts, no app download, large tap targets. Almost nobody uses desktop.
- The two families: read who is coming, to which function, in the shared Google Sheet.
- Samay (admin): edits the schedule and fixes entries in the same sheet.

## Product Purpose

A wedding website for Shriya Sahni and Pratyaksh Sharma, Delhi, 19 to 24 January 2027. A guest sees every function, replies yes, maybe or no in under a minute, and gets email reminders. The families see counts and headcount per function.

## Operating Context

- The link arrives by WhatsApp and usually opens in WhatsApp's own browser.
- Guests may add the site to their home screen.
- The schedule lives in the sheet's Events tab, the single source for the site and the emails.

## Capabilities and Constraints

- One reply per phone number. The site never returns stored guest data.
- The repo and site are public: no guest data, secrets, home address or phone numbers in either.
- A free Gmail account sends at most 100 emails a day.
- Undecided: times and venues for the haldi, chura and janeu; the groom's side mehendi date; dress codes; a groom's side contact; whether phone numbers may be shown; music for the doors; Hindi copy.

## Brand Commitments

- Royal red and gold, not pastel. Palette: maroon `#3a0911`, card `#55131f`, brass `#e0b25c`, marigold `#f5921e`, bright gold `#f4bb47`, ivory `#f9eedb`.
- Type: Rozha One for names and headings, Mukta for everything else, body 17px.
- Haveli doors intro with brass studs and ring handles inside a gold arch. A marigold garland across the top of every page. "SP" monogram. Hashtag #ShrisTheOneForPratty.
- Spellings follow the printed invite: Mehendi, Barat.
- Every colour and font is a named token in one place, because the bride may change the palette.

## Evidence on Hand

- Schedule, hosts, blessings and contacts from the draft printed invite and the photographer brief, as copied into the PRD.
- Not on hand: the "SP" monogram artwork, couple photos, map links, dress codes, music.

## Product Principles

1. A relative who has never used a wedding site can reply without help.
2. One edit in the sheet changes the site and the emails.
3. The doors are the one big moment. Everything after them stays calm.
4. Say plainly what is not yet known, and never show a guess as a fact.

## Accessibility & Inclusion

Tap targets at least 44px. Body text 17px. The doors intro is skipped when reduced motion is on. Clear of the iPhone notch and home bar.
