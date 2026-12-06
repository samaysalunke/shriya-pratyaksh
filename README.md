# Shriya & Pratyaksh

The wedding website for Shriya Sahni and Pratyaksh Sharma, Delhi, 19 to 24 January 2027.

Live at https://samaysalunke.github.io/shriya-pratyaksh/

This repo is public. Do not put guest data, phone numbers, home addresses or passwords in it.

## What is here

| File | What it is |
|---|---|
| `index.html` | The whole site: doors intro, Home, Functions, RSVP. No build step. |
| `sw.js`, `manifest.webmanifest` | Home-screen install and opening with no connection. |
| `fonts/` | Rozha One and Mukta (both SIL Open Font License, from Google Fonts), served from the site itself. |
| `icons/` | Drawn for this site: the "SP" monogram in Rozha One on the maroon ground, rendered to PNG in Chrome. To be replaced by the invite designer's monogram when it arrives. |
| `apps-script/Code.gs` | The backend. It is pasted into the Google Sheet, not run from here. |

## Changing things

- **Colours and fonts:** the `:root` block at the top of the stylesheet in `index.html`.
- **Names, hashtag, contacts, countdown, web app address:** the `CONFIG` block at the top of the script in `index.html`.
- **Schedule:** the Events tab of the Google Sheet, once the backend is connected. Until then, `CONFIG.events`.
- After any change to `index.html`, raise `VERSION` in `sw.js` (`sp-v1` to `sp-v2`) so phones pick up the new copy.

### Adding photos

Put the pictures in the `photos` folder and list them in the `photos` line of the `CONFIG` block in `index.html`, for example `{ src: 'photos/one.jpg', alt: 'Shriya and Pratyaksh' }`. The first one shows large in an arch on Home and the rest sit in a row to swipe through. With the list empty, no photo section shows. The repo is public, so only add pictures the couple is happy for anyone to see. Bump `VERSION` in `sw.js` afterwards.

## Connecting the Google Sheet (steps 2 to 6 of the PRD)

Until this is done the site runs as a preview: it says so on the RSVP page and replies stay on the guest's phone.

Do this signed in as the couple's Gmail account, so the reminder emails come from it.

1. Create a new Google Sheet. Name it anything.
2. Extensions > Apps Script. Delete the sample code, paste in all of `apps-script/Code.gs`, and save.
3. In the editor choose the function `setup` and press Run. Approve the permissions. This creates the five tabs (Events, Replies, Replies log, Email log, Summary), fills in the schedule and starts the evening timer.
4. Deploy > New deployment > Web app. Execute as: **Me**. Who has access: **Anyone**. Deploy, then copy the web app address. It ends in `/exec`.
5. Paste that address into `RSVP_ENDPOINT` in `index.html`, raise `VERSION` in `sw.js`, commit and push.
6. Share the sheet with the named Google accounts from both families. Never share it by public link.

When you change `Code.gs` later: Deploy > Manage deployments > edit > Version: New version. The address stays the same.

### What the sheet does

- **Events** is the single source for the site and the emails. Dates are typed as `2027-01-19`. Side is `all`, `bride` or `groom`. Tentative is `TRUE` or `FALSE`.
- **Replies** has one row per phone number. A new reply with the same number replaces the row.
- **Replies log** keeps every submission and is never overwritten.
- **Summary** is formulas only: yes, maybe and no counts, and headcount per function by side.
- The **Wedding** menu in the sheet sends a change notice, sends test emails, and runs the evening reminders by hand.

### Email limits

A free Gmail account sends to 100 recipients a day. The script keeps to 90, sends one email per guest per evening, and skips a confirmation email if sending it would leave too few for that night's reminders. If more than about 90 guests ask for reminders, use a paid Workspace account or a WhatsApp broadcast instead.

## Checking by hand

These cannot be tested from a computer:

- Open the link from WhatsApp on an iPhone and an Android phone.
- Send a reply, then send it again from a second phone with the same number. The Replies tab should show one row.
- Add to Home Screen, turn on flight mode, and open it.
- Wedding > Send me a test of every email.

To see the doors again, use the link at the bottom of Home or add `?doors=1` to the address.
