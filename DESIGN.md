---
name: Shriya & Pratyaksh
description: A haveli gateway printed in lacquer red and foil gold, with three calm pages behind it.
colors:
  maroon: "#3a0911"
  maroon-deep: "#2a060c"
  card: "#55131f"
  lacquer: "#8e1422"
  lacquer-deep: "#7a101c"
  brass: "#e0b25c"
  brass-dark: "#8a6222"
  brass-mid: "#b98a35"
  brass-light: "#f4d98a"
  gold: "#f4bb47"
  marigold: "#f5921e"
  rose: "#d8324a"
  rose-deep: "#c21f3a"
  glow: "#fff3cf"
  leaf: "#4f7a2a"
  ivory: "#f9eedb"
  ivory-dim: "#e3c8ab"
  alert: "#ffc2ad"
  hairline: "color-mix(in srgb, #e0b25c 38%, transparent)"
typography:
  display:
    fontFamily: "'Rozha One', 'Times New Roman', serif"
    fontSize: "clamp(3.1rem, 16.5vw, 5.4rem)"
    fontWeight: 400
    lineHeight: 0.98
  headline:
    fontFamily: "'Rozha One', 'Times New Roman', serif"
    fontSize: "2.2rem"
    fontWeight: 400
    lineHeight: 1.1
  day:
    fontFamily: "'Rozha One', 'Times New Roman', serif"
    fontSize: "clamp(1.6rem, 7.4vw, 1.9rem)"
    fontWeight: 400
    lineHeight: 1.1
  title-lead:
    fontFamily: "'Rozha One', 'Times New Roman', serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.1
  section:
    fontFamily: "'Rozha One', 'Times New Roman', serif"
    fontSize: "1.45rem"
    fontWeight: 400
    lineHeight: 1.1
  title:
    fontFamily: "'Rozha One', 'Times New Roman', serif"
    fontSize: "1.3rem"
    fontWeight: 400
    lineHeight: 1.1
  lead:
    fontFamily: "'Mukta', system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "1.3rem"
    fontWeight: 500
    lineHeight: 1.5
  body:
    fontFamily: "'Mukta', system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "'Mukta', system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "0.95rem"
    fontWeight: 500
    lineHeight: 1.5
  action:
    fontFamily: "'Mukta', system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "1.12rem"
    fontWeight: 700
    lineHeight: 1.2
rounded:
  sm: "6px"
  md: "10px"
  pill: "999px"
spacing:
  tight: "8px"
  pair: "12px"
  gutter: "20px"
  field: "22px"
  section: "26px"
  day: "34px"
  break: "44px"
  bar: "64px"
  column: "560px"
components:
  button-primary:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.maroon}"
    typography: "{typography.action}"
    rounded: "{rounded.md}"
    padding: "12px 20px"
    height: "56px"
    width: "100%"
  button-primary-hover:
    backgroundColor: "color-mix(in srgb, #f4bb47 86%, white)"
  button-primary-disabled:
    backgroundColor: "color-mix(in srgb, #f4bb47 62%, #3a0911)"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.ivory}"
    typography: "{typography.action}"
    rounded: "{rounded.md}"
    padding: "12px 20px"
    height: "56px"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.ivory}"
    rounded: "{rounded.pill}"
    padding: "0 18px"
    height: "44px"
  chip-selected:
    backgroundColor: "{colors.brass}"
    textColor: "{colors.maroon}"
  input:
    backgroundColor: "{colors.maroon-deep}"
    textColor: "{colors.ivory}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "12px 14px"
    height: "54px"
  segment:
    backgroundColor: "{colors.maroon-deep}"
    textColor: "{colors.ivory}"
    rounded: "{rounded.md}"
    padding: "10px 12px"
    height: "60px"
  segment-selected:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.maroon}"
  checkbox:
    backgroundColor: "{colors.maroon-deep}"
    rounded: "{rounded.sm}"
    size: "26px"
  checkbox-checked:
    backgroundColor: "{colors.gold}"
  card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ivory}"
    rounded: "{rounded.md}"
    padding: "20px"
  nav-bar:
    backgroundColor: "{colors.maroon-deep}"
    textColor: "{colors.ivory-dim}"
    height: "64px"
  nav-item-active:
    textColor: "{colors.gold}"
---

# Design System: Shriya & Pratyaksh

## Overview

**Creative North Star: "The Printed Gateway"**

The site is a wedding invitation card that happens to open. A Delhi haveli gateway is drawn the way a printer would lay it on card stock: solid lacquer red, foil-gold line, flat fills. The doors, the marigold toran, the spandrel rosettes, the monogram medallion and the lotus divider all share that one register. Nothing is rendered as metal or wood. There are no metal gradients, no sheen, no bevels and no lamp washes in the drawings, and the system grows by drawing more in the same hand, never by adding depth to what is there.

The doors intro is the one authored moment: the ring handles knock, the leaves swing in, light shows behind them, the view passes through the arch and petals fall once. Behind it are three calm pages (Home, Functions, RSVP) on a deep maroon ground with a faint jaali lattice, a toran strip across the top and a fixed bottom bar. Those pages are plain on purpose. Type is large, targets are large, and unknown facts are marked as unknown.

The palette is royal red and gold, dark throughout. It is not pastel, and it has no grey: every line, divider and outline is brass.

**Key Characteristics:**
- One drawing register: flat fills in lacquer and maroon, foil-gold line at a constant thin weight.
- One gradient in the whole system, the light behind the opened doors.
- One authored motion sequence (the doors); everything else is a 150ms state change.
- Two type voices: Rozha One for names, headings and numerals; Mukta for the rest, body at 17px.
- Single 560px column, phone first, with every control at least 44px tall.
- Brass hairlines instead of grey rules; dashed brass for anything not yet confirmed.

## Colors

A dark red field carrying three golds, with ivory text and a small set of flower colours that belong to the garland and the petals.

### Primary
- **Bright Gold** (`gold`, #f4bb47): the reply colour. It fills the primary button, the chosen Yes/Maybe/No segment, a ticked box and the active tab's marker. As text it marks text links and the active tab, and nothing else. Dates, headings, the countdown and the hashtag are ivory.
- **Lacquer Red** (`lacquer`, #8e1422): the face of the doors. **Lacquer Deep** (`lacquer-deep`, #7a101c) is the hinge stile and the recessed panels on the same doors. Neither is used on the pages.

### Secondary
- **Foil Brass** (`brass`, #e0b25c): the line colour. Arch moulding, door bands, pilasters, rosettes, the monogram rings and letters, the lotus, row labels, outlines of quiet buttons, steppers and checkboxes, and the fill of a selected filter chip.
- **Brass Dark** (`brass-dark`, #8a6222): the drawn line on top of a gold fill (edges of bands, studs, the medallion), and the scrollbar thumb.
- **Brass Mid** (`brass-mid`, #b98a35): the flat second gold on the lower edge of each door band. A printed two-tone, not a shade.
- **Brass Light** (`brass-light`, #f4d98a): studs, ring handles and the meeting edge of the doors.

### Tertiary
- **Marigold** (`marigold`, #f5921e): the garland, half the petals, and the error mark and thick error border on a field.
- **Rose** (`rose`, #d8324a) and **Rose Deep** (`rose-deep`, #c21f3a): petals only.
- **Mango Leaf** (`leaf`, #4f7a2a): the toran's leaves only.
- **Lamp Glow** (`glow`, #fff3cf): the centre of the light behind the doors only.

### Neutral
- **Night Maroon** (`maroon`, #3a0911): the page ground, and the text colour on any gold or brass fill.
- **Maroon Deep** (`maroon-deep`, #2a060c): wells. Text fields, unselected segments, the stepper readout, the bottom bar, the dark behind the doors.
- **Card Maroon** (`card`, #55131f): raised surfaces. Function cards, the contact card, the reply summary, the gateway wall.
- **Ivory** (`ivory`, #f9eedb): primary text.
- **Ivory Dim** (`ivory-dim`, #e3c8ab): secondary text, hints, placeholders, inactive tabs.
- **Blush Alert** (`alert`, #ffc2ad): error text and the form-level error outline.
- **Hairline** (`hairline`, brass at 38%): dividers inside cards, the bottom bar's top edge, the lotus rules, the unselected chip outline.

### Named Rules
**The Brass, Never Grey Rule.** Every line, divider, outline and icon stroke is brass or the brass hairline. There is no grey anywhere in the system, and the scrollbar is brass too.

**The Gold Is The Reply Rule.** A bright gold fill means an action to take or a choice already made: the primary button, the picked segment, the ticked box, the active tab marker. Filters use a brass fill instead, so gold fill stays tied to replying. Gold never colours information: a date, a heading, a number or the hashtag is ivory, so the RSVP button is the one gold thing in a view.

**The Dashed Unknown Rule.** A fact that is not confirmed is shown in Ivory Dim with a 1px dashed brass underline ("Time to be announced", "Date soon", "tentative", "To come"), wherever it appears: a function row, the glance list, a day heading or the RSVP tick list. A preview-only notice sits in a 1px dashed brass box. Solid means known. Never show a guess in the solid style.

## Typography

**Display Font:** Rozha One (with Times New Roman, serif)
**Body Font:** Mukta (with system-ui, -apple-system, Segoe UI, sans-serif)

**Character:** Rozha One is a high-contrast Devanagari-rooted display face with one weight; it carries the names the way a printed invite does. Mukta is an open, even humanist sans that stays readable at 17px for older relatives. The root is set to 17px (106.25%), so 1rem is 17px everywhere.

### Hierarchy
- **Display** (400, clamp(3.1rem, 16.5vw, 5.4rem), 0.98): the couple's names on Home, one name per line with a half-size brass ampersand between. The intro uses a smaller one-line version (clamp(1.7rem, 8.4vw, 2.6rem), 1.1).
- **Headline** (400, 2.2rem, 1.1): the page title on Functions and RSVP. The confirmation title runs at 2.6rem in gold.
- **Day** (400, clamp(1.6rem, 7.4vw, 1.9rem), 1.1, lining figures): the day heading on Functions, weekday first ("Tuesday 19 January"), in ivory on the ground above that day's cards.
- **Section** (400, 1.45rem, 1.1): the one section-heading size on Home: the two family names and "Who to call", all ivory.
- **Title** (400, 1.3rem, 1.1): a function's name inside a card. The wedding's own card uses 1.5rem. The stepper readout is 1.7rem.
- **Lead** (Mukta 500, 1.3rem, ivory): the dates-and-city line on Home, the loudest thing after the names.
- **Body** (400, 1rem / 17px, 1.5): everything else. Page ledes cap at 34ch. Medium (500) marks emphasis inside a sentence, a function's time and venue, and the figures in the countdown line. Bold (700) at 1.12rem sets the hashtag.
- **Label** (500, 0.95rem, brass): "For everyone", row labels in the summary and contact cards. Hints and notes use the same size at 400 in Ivory Dim. Form labels are body size at 700.
- **Action** (700, 1.12rem, 1.2): button and segment text.

### Named Rules
**The Two Voices Rule.** Rozha One sets names, headings and numerals and nothing else; it has one weight, so never fake a bold or an italic. Mukta sets every sentence, label and control. No uppercase transforms and no letter-spacing appear anywhere; labels are sentence case at natural tracking.

**The Seventeen Rule.** Body copy and text typed into fields is 17px. The smallest text in the system is 0.94rem (16px), on the tab labels.

## Layout

One centred column, 560px at most, with a 20px gutter. The site is designed for a phone held in one hand; a wide screen shows the same column with the lattice ground either side. The single breakpoint is 700px, where the toran strip grows from a 96 by 72px tile to 112 by 84px.

Every page opens with the toran strip, then the page, then a fixed bottom bar (64px plus the home-bar inset) holding three equal tabs. Page content is padded at the bottom to clear the bar. Safe-area insets are honoured top and bottom.

Home is centre-aligned, like the face of an invitation, and ordered by what a guest needs: monogram, invitation line, names, the dates and city, one sentence saying when and where the wedding itself is, two stacked full-width buttons, then the countdown as one quiet line. Sections below are separated by the lotus divider: families, who to call, the install tip, the hashtag. On screens 700px tall or less the monogram and names shrink so the RSVP button stays above the bottom bar.

Functions opens with the side filter, then a glance list of every function (one line each, tap to jump), then the day groups. Within a day, the wedding comes first, then functions for everyone, then side functions. The page ends with an RSVP button. RSVP opens with the answer (Yes, Maybe, No) directly under the title, then name and phone, then the questions that only apply to yes and maybe, then email and the note; once an answer is chosen the Send button stays pinned above the bottom bar. Functions and RSVP are left-aligned working pages. Cards inside Home (the contact card, the install tip) switch back to left alignment.

Rhythm is a short set of steps: 8px between sibling controls, 12px between paired buttons, 20px inside cards, 22px between form fields, 26px between blocks, 34px between day groups and after the glance list, and 44px above a lotus divider. Gaps inside a group are tight and gaps between groups are generous, so groups read as groups. Tap targets are 44px at minimum (chips, text links, checkbox rows), 54px for fields and stepper buttons, 56px for buttons, 60px for the reply segments.

The intro is its own layout: the gateway wall fills the upper part of the screen on Card Maroon with a 9px brass sill, the gate keeps a fixed 260:380 proportion and sits on that sill, and the names, dates and the one button sit below on the page ground within thumb reach.

## Elevation & Depth

Two different answers, one for drawings and one for interface surfaces.

Drawings are flat. The doors, arch, toran, rosettes, medallion, monogram and lotus are solid fills and thin lines with no shadow, gradient, highlight or blur. Where the doors need a second tone (band lower edge, recessed panels, hinge stile) it is a second flat colour.

Interface surfaces are lifted by tone first: Maroon Deep for wells, Night Maroon for the ground, Card Maroon for raised cards. On top of that, cards, buttons and the bottom bar carry one soft, tight, black ambient shadow each, so they read as paper resting on the ground. Shadows are always black, always negative-spread, and never coloured.

Depth appears as motion only inside the doors intro: the leaves rotate in perspective and darken as they swing, and the gate scales up as the view passes through.

### Shadow Vocabulary
- **Button rest** (`box-shadow: 0 8px 22px -8px rgb(0 0 0 / .75)`): the primary button.
- **Button pressed** (`box-shadow: 0 3px 10px -6px rgb(0 0 0 / .75)`): with a 1px drop and 0.99 scale on press.
- **Card** (`box-shadow: 0 1px 0 rgb(255 255 255 / .05) inset, 0 14px 26px -18px rgb(0 0 0 / .8)`): function cards, contact card, reply summary.
- **Bottom bar** (`box-shadow: 0 -12px 24px -14px rgb(0 0 0 / .8)`): separates the fixed bar from scrolling content.
- **Gateway sill** (`box-shadow: 0 2px 0 var(--brass-dark), 0 16px 28px -8px rgb(0 0 0 / .6)`): under the intro wall's brass sill.
- **Quiet outline** (`box-shadow: inset 0 0 0 1.5px var(--brass)`): the quiet button's border, drawn as an inset ring.

### Named Rules
**The Flat Print Rule.** Anything drawn is solid lacquer and maroon with foil-gold line and flat fills. No metal gradients, sheen, bevels or lamp washes. New ornament is added by drawing more in this register, never by adding depth to an existing drawing.

**The One Gradient Rule.** The only gradient in the system is the radial light behind the opened doors (Lamp Glow to Bright Gold to Marigold to Lacquer to Maroon Deep). It is hidden until the doors open.

**The One Moment Rule.** The doors are the single authored sequence: knock (0.46s, twice), swing (1.7s, 84 degrees), light (0.9s), pass through (1.25s, scale 4.2), petals once (about 5 seconds). It plays on a first visit, is skipped when reduced motion is on, and can be replayed from Home. The pages behind it get 150ms colour and press transitions and nothing else.

## Shapes

Interface shapes are soft rectangles at one radius: 10px on buttons, fields, segments, cards, steppers and notices. Filter chips are full pills (999px). Checkboxes are 26px squares at 6px. The focus ring is a 3px solid gold outline offset by 3px.

Borders are 1.5px where they define a control (brass at 55% on fields and segments, solid brass on steppers and checkboxes, hairline on chips), 1px for hairline dividers, and 2.5px marigold on a field in error.

The drawn vocabulary is the world's own geometry: a cusped (multifoil) arch, diamonds and four-petal motifs inside door panels, round studs along bands, ring handles, scalloped medallion edges, eight-petal rosettes, a five-petal lotus, round marigold heads with dashed petal rings, and pointed mango leaves. Drawn line weight is constant and thin (about 0.7 to 0.8 units on the 110-unit door leaf; 1.3px on the 46px lotus). Dashed rings stand in for beading and petals.

Interface icons are 24px outline icons with round caps and joins at 1.5 to 1.6px stroke, inline SVG, coloured by the text colour or brass. The ground carries a 56px jaali tile (diamonds and circles) in brass at 7% opacity.

## Components

Controls are large, plain and quiet; the drawing does the decorating so the controls do not have to.

### Buttons
- **Shape:** soft rectangle (10px), full width, at least 56px tall, 12px by 20px padding.
- **Primary:** Bright Gold fill, Night Maroon text in the Action style, button-rest shadow. One per view: "Open the doors", "RSVP", "Send my RSVP".
- **Hover / Focus / Press:** hover lightens the fill (gold mixed 86% with white) on hover-capable devices only; press drops 1px, scales to 0.99 and tightens the shadow over 150ms; focus shows the 3px gold ring. Disabled mixes the gold 62% toward maroon and shows a small maroon spinner while sending.
- **Quiet:** transparent, ivory text, 1.5px inset brass ring, no shadow; hover and press wash it with brass at 12%. Used for the second action ("See all the functions", "Update my reply").
- **Text link:** gold, medium weight, 1px underline offset 3px, in a 44px-tall hit area ("Open in Maps", "Add to calendar"). A dimmer underlined variant in Ivory Dim is used for "See the doors again".

### Chips
- **Style:** pill, 44px tall, 18px side padding, hairline outline, ivory medium text on the ground.
- **State:** the selected chip fills with Foil Brass and switches to bold Night Maroon text. Used only as the side filter on Functions.

### Cards / Containers
- **Corner Style:** 10px.
- **Background:** Card Maroon on the Night Maroon ground.
- **Shadow Strategy:** the Card shadow from Elevation & Depth.
- **Border:** none outside; rows inside are split by 1px hairlines.
- **Internal Padding:** 20px per row. A day's functions share one card, one row each: title, a brass "who it is for" line, a description in Ivory Dim, then icon-led facts (time, place, dress) in medium ivory and text links. "Add to calendar" appears only when a function has a date and a time.
- **The wedding card:** the wedding sits in its own card at the top of its day, marked by a 1.5px inset brass ring (the quiet-button outline), a 1.5rem title, a 64px emblem and facts at 1.12rem.
- **Outlined notices:** the install tip uses a 1px hairline box with no fill; the preview notice uses a 1px dashed brass box; the form-level error uses a 1.5px Blush Alert box.

### Inputs / Fields
- **Style:** Maroon Deep well, 1.5px brass border at 55%, 10px radius, at least 54px tall, 17px ivory text, bold ivory label above, hint below in Ivory Dim.
- **Focus:** border turns Bright Gold with a 3px gold outline offset 1px. The caret is gold.
- **Error:** the border becomes 2.5px Marigold, and a bold Blush Alert message with a marigold outline icon appears directly under the field.
- **Segmented choice:** radio options as equal tiles (60px, or 48px for the smaller set), Maroon Deep with the same border; the picked tile fills Bright Gold with Night Maroon text and scales to 0.97 on press.
- **Stepper:** two 54px brass-outlined square buttons with gold plus and minus icons either side of a Maroon Deep readout set in Rozha One.
- **Checkbox:** 26px Maroon Deep square with a brass border; ticked, it fills Bright Gold with a maroon tick. Rows are at least 44px and can carry a second line in Ivory Dim.

### Navigation
- **Style:** a fixed bottom bar on Maroon Deep with a hairline top edge and the Bottom bar shadow; three equal tabs, each a 24px outline icon above a medium 0.94rem label in Ivory Dim.
- **Active:** label and icon turn Bright Gold and bold, with a 3px gold marker hanging from the top edge across the middle 44% of the tab.
- **Mobile treatment:** this is the only navigation at every width; it stays inside the 560px column on wide screens.

### Toran strip
A repeating marigold garland with mango leaves and hanging drops, 72px tall (84px from 700px), across the top of every page and above the gateway. Flat fills only; dashed rings suggest petals.

### Lotus divider
A 46 by 28px five-petal lotus in 1.3px brass outline, centred between two hairlines that run to the column edges. It separates sections on Home and, larger, heads the reply confirmation.

### Marigold strings
Three strings of marigold heads on a thin brass line hang either side of the monogram on Home, longest at the page edge, each ending in a small brass bell. They sit behind the toran strip, scale with the screen (17vw, 66px at most) and stop above the names. Flat fills only, coloured by the tokens.

### Function emblems
Each function row carries a 52px medallion at its top right (64px on the wedding card): a Maroon Deep disc with a brass ring and a dashed bead ring, holding one small drawing in 1.5 brass line with a few flat fills (rings, a henna hand, a haldi bowl, the chura bangles, a kalash, a varmala, the sacred fire). The drawing is picked from the function's id and name; anything unmatched gets the lotus. Emblems are decoration and are hidden from screen readers.

### Diya row
Five small diyas (brass bowl, marigold flame with a gold core) close the Home page above "See the doors again".

### Monogram
A 92px roundel: a brass outer ring, a dashed brass bead ring, a Card Maroon disc split by a faint centre line, with "S" and "P" in Rozha One, Foil Brass, either side of it. It shrinks to 60px on short screens. The same medallion is split across the two door leaves so it parts when they open.

### Day header
One ivory Rozha One line above that day's cards, weekday first: "Tuesday 19 January". Functions with no date sit under "Date soon" in the dashed unknown style.

### Glance list
At the top of Functions, under the side filter: one 44px row per function between brass hairlines, on the ground with no card. Three columns: short date in Ivory Dim (shown once per day), name in medium ivory, start time in Ivory Dim at the right. The wedding's row is bold with ivory date and time. Unknown times read "To come" in the dashed style. Tapping a row scrolls to that function.

### Send dock
On RSVP, once Yes, Maybe or No is chosen, the Send button sits in a Night Maroon strip with a hairline top edge, pinned just above the bottom bar. It returns to normal flow on screens 520px tall or less, where the keyboard is up.

### The doors
Two lacquer leaves inside a cusped brass arch with pilasters and corner rosettes, on a Card Maroon wall with a 9px brass sill. Each leaf has a fan-carved arch head, four studded bands, six recessed panels, a kick plate, a ring handle and half the medallion. It appears only in the intro.

## Do's and Don'ts

### Do:
- **Do** draw new ornament as flat fills with thin foil-gold line, in the same hand as the doors, toran, rosettes and lotus.
- **Do** change colours and fonts only through the named tokens; the palette may be swapped, so nothing should bypass them.
- **Do** keep one Bright Gold filled button per view, with the second action as a quiet brass-outlined button.
- **Do** keep body and field text at 17px and every tap target at 44px or taller.
- **Do** use the brass hairline for dividers and brass for outlines and icon strokes.
- **Do** mark anything unconfirmed with the dashed brass underline or the dashed brass box.
- **Do** keep page-level motion to 150ms colour and press transitions, and honour reduced motion.
- **Do** keep the toran strip at the top of every page and the three-tab bar at the bottom.

### Don't:
- **Don't** add metal gradients, sheen, bevels, lamp washes, glows or drop shadows to any drawing.
- **Don't** introduce a second gradient; the light behind the opened doors is the only one.
- **Don't** add another authored animation; the doors are the one big moment and everything after them stays calm.
- **Don't** use grey for lines, borders, text or surfaces.
- **Don't** go pastel; the palette is royal red and gold on dark maroon.
- **Don't** set sentences or controls in Rozha One, or fake a bold or italic of it.
- **Don't** add uppercase or letter-spaced labels.
- **Don't** fill a filter or decoration with Bright Gold; gold fill is for the reply actions and chosen answers.
- **Don't** show a guessed time, venue or contact in the solid, confirmed style.
