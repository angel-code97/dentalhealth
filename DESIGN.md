---
name: DentalHealth Iguala
description: A dental clinic that speaks calmly, like a person, with WhatsApp always a thumb away.
colors:
  plum: "#6e2a73"
  plum-ink: "#5a2260"
  plum-deep: "#3a1640"
  teal: "#1f7f7b"
  teal-deep: "#176460"
  paper: "#fcfafc"
  lilac: "#f5eef6"
  mist: "#e9ddeb"
  ink: "#2e1833"
  muted: "#64506a"
  on-deep: "#dccbe0"
  plum-on-deep: "#e7c6ea"
  teal-on-deep: "#8fd3cf"
  white: "#ffffff"
typography:
  display:
    fontFamily: "Fraunces Variable, Georgia, serif"
    fontSize: "clamp(2.6rem, 1.6rem + 5.2vw, 5rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.025em"
    fontVariation: "'SOFT' 100, 'WONK' 0"
  headline:
    fontFamily: "Fraunces Variable, Georgia, serif"
    fontSize: "clamp(2rem, 1.4rem + 3vw, 3.25rem)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.015em"
    fontVariation: "'SOFT' 100, 'WONK' 0"
  accent:
    fontFamily: "Fraunces Variable, Georgia, serif"
    fontWeight: 600
    fontVariation: "'SOFT' 100, 'WONK' 1"
  numeral:
    fontFamily: "Fraunces Variable, Georgia, serif"
    fontSize: "3rem"
    fontWeight: 600
    lineHeight: 0.9
    fontVariation: "'SOFT' 100, 'WONK' 1"
  title:
    fontFamily: "Fraunces Variable, Georgia, serif"
    fontSize: "1.6rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.015em"
    fontVariation: "'SOFT' 100"
  title-sm:
    fontFamily: "Fraunces Variable, Georgia, serif"
    fontSize: "1.35rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  lead:
    fontFamily: "DM Sans Variable, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "DM Sans Variable, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "DM Sans Variable, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.2
  small:
    fontFamily: "DM Sans Variable, system-ui, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 400
    lineHeight: 1.375
rounded:
  focus: "6px"
  photo: "1.25rem"
  card: "1.5rem"
  pill: "999px"
spacing:
  gutter: "1.25rem"
  gutter-md: "2rem"
  container: "72rem"
  section: "4.5rem"
  section-md: "7rem"
  card-pad: "1.5rem"
  card-pad-md: "2rem"
  stack-sm: "0.75rem"
  stack-md: "1.25rem"
components:
  button-primary:
    backgroundColor: "{colors.plum}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.75rem 1.5rem"
    height: "3.25rem"
  button-primary-hover:
    backgroundColor: "{colors.plum-ink}"
    textColor: "{colors.white}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.plum}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.75rem 1.5rem"
    height: "3.25rem"
  button-light:
    backgroundColor: "{colors.white}"
    textColor: "{colors.plum-deep}"
    rounded: "{rounded.pill}"
    padding: "0.75rem 1.5rem"
    height: "3.25rem"
  button-light-hover:
    backgroundColor: "{colors.lilac}"
  button-sm:
    rounded: "{rounded.pill}"
    padding: "0.5rem 1.05rem"
    height: "2.75rem"
  text-link:
    textColor: "{colors.plum}"
    typography: "{typography.label}"
    height: "2.75rem"
  urgency-bar:
    backgroundColor: "{colors.teal}"
    textColor: "{colors.white}"
    height: "3rem"
    padding: "0.625rem 1.25rem"
  urgency-bar-hover:
    backgroundColor: "{colors.teal-deep}"
  header:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    height: "4.5rem"
  nav-link:
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 0.875rem"
    height: "2.75rem"
  nav-link-hover:
    backgroundColor: "{colors.lilac}"
    textColor: "{colors.plum}"
  photo-frame:
    backgroundColor: "{colors.mist}"
    rounded: "{rounded.photo}"
  feature-card:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-pad}"
  location-tile:
    backgroundColor: "{colors.plum-deep}"
    textColor: "{colors.white}"
    rounded: "{rounded.photo}"
    padding: "1.25rem"
  faq-item:
    textColor: "{colors.plum-deep}"
    height: "4rem"
    padding: "1rem 0"
  whatsapp-fab:
    backgroundColor: "{colors.plum}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    size: "3.75rem"
---

# Design System: DentalHealth Iguala

## Overview

**Creative North Star: "The Calm Front Desk"**

The page behaves like a good receptionist at a small local clinic: it greets you in a soft voice, tells you plainly what happens next, and keeps the way to book (WhatsApp) within one thumb's reach. Everything is warm and quiet. Pale paper and lilac grounds, one confident plum for action, deep aubergine for headings and for the two dark rooms of the page (the team section and the footer), and teal held back for urgency and small wayfinding details.

Density is relaxed and mobile-first. Sections breathe on generous vertical padding, content sits in a single 72rem column, and structure comes from hairlines rather than boxes: lists, FAQs and credential tables are divided by thin plum-tinted rules, while true containers are reserved for photographs, the two featured treatments and the map. Type does the emotional work. Fraunces at 600 with SOFT at maximum gives headings a rounded, friendly serif voice, and each heading carries one italic plum word that reads like a spoken emphasis ("Y se siente.", "sin nervios"). DM Sans keeps everything else plain and legible.

The world explicitly rejects the dental-template look: no glossy 3D teeth, no sparkles, no organic blobs, no gradients, no cold clinical blue. Imagery is real photography of the clinic in softly rounded frames (labeled placeholders until the clinic supplies photos), and icons are single-weight line drawings.

**Key Characteristics:**
- Flat, light, warm surfaces alternating paper (#fcfafc) and lilac (#f5eef6) by section.
- One action color: plum pill buttons with white text; WhatsApp is always the first and filled option.
- Fraunces 600 SOFT headings with exactly one italic plum accent word.
- Hairline rules instead of boxed cards for lists, FAQs and data.
- Softly rounded photo frames (1.25rem) and cards (1.5rem); pills for every button.
- Line icons on a 24px grid at 1.75 stroke.
- Motion is one gentle entrance in the hero plus small state transitions, all on one expo-out curve.

## Colors

A warm, low-contrast plum family on near-white paper, with a single teal voice for urgency and detail. This palette is a client brand commitment and is not negotiable.

### Primary
- **Ciruela Plum** (plum): every filled button, the floating WhatsApp button, text links, the italic accent word in headings, step numerals, outline-button borders (at 55% mix) and the text selection highlight. White text on it passes AA.
- **Pressed Plum** (plum-ink): hover state for plum-filled buttons. Never used at rest.

### Secondary
- **Deep Aubergine** (plum-deep): all heading color on light grounds, FAQ questions, emphasized labels in body copy, and the background of the two dark sections (team, footer) and the hero location tile.

### Tertiary
- **Calm Teal** (teal): the urgency bar background, contact-list icons, the second half of the wordmark ("health"), and the focus ring on light grounds. It never appears on buttons.
- **Deep Teal** (teal-deep): urgency bar hover.

### Neutral
- **Paper** (paper): page background, header background (at 85 to 95% with a light blur), featured card fill on lilac sections.
- **Soft Lilac** (lilac): alternating section background (treatments, contact), nav-link and light-button hover fill.
- **Mist** (mist): photo frame and map fill behind images; the color a missing photo shows.
- **Ink** (ink): default body text.
- **Muted Mauve** (muted): secondary text, leads and descriptions (about 6:1 on paper, 5.5:1 on lilac).
- **On-Deep Lilac** (on-deep): secondary text on plum-deep grounds.
- **Pale Orchid** (plum-on-deep): the italic accent word and specialty line on plum-deep grounds, where plum would not read.
- **Pale Teal** (teal-on-deep): teal details (wordmark, pin and shield icons) on plum-deep grounds.
- **Hairlines**: plum at 10% (header borders), 15% (list and FAQ rules), 25% (FAQ toggle ring); white at 15% on dark grounds. These are alpha mixes of the tokens above, not separate colors.

### Named Rules
**The One Action Color Rule.** Plum is the only fill for a call to action. Teal is reserved for urgency and detail; it never fills a button.

**The Two Dark Rooms Rule.** Plum-deep as a background appears only in the team section, the footer and the hero location tile. Everything else is paper or lilac, alternating by section.

**The No Gradient Rule.** Every surface is a single flat color. No gradients, glows or glossy overlays anywhere.

## Typography

**Display Font:** Fraunces Variable (with Georgia, serif)
**Body Font:** DM Sans Variable (with system-ui, sans-serif)

**Character:** A soft, rounded, slightly old-fashioned serif carrying the warmth and the emphasis, paired with a clean geometric sans that stays out of the way. Fraunces is always set at weight 600 with the SOFT axis at 100; the WONK axis switches on only for italics.

### Hierarchy
- **Display** (600, clamp 2.6rem to 5rem, 1.02): the hero h1 only, centered, tracking -0.025em.
- **Headline** (600, clamp 2rem to 3.25rem, 1.08): every section h2, left-aligned, max about 40rem wide, balanced wrapping.
- **Title** (600, 1.6rem rising to 1.85rem, tight): featured treatment and dentist names; step titles at 1.4rem; sub-list headings and the location tile at 1.3 to 1.35rem.
- **Numeral** (600 italic, 3rem rising to 4.25rem, 0.9): the 1-2-3 step numbers, plum, WONK on.
- **Lead** (400, 1.125rem, 1.6): the paragraph under each section heading, muted, max 38rem.
- **Body** (400, 1.0625rem, 1.6): all running text. Descriptions in lists drop to 0.975rem.
- **Label** (600, 1.0625rem, 1.2): button and text-link labels; 0.95rem in small buttons.
- **Small** (400, 0.9rem): footer legal line and location tile address.

### Named Rules
**The One Italic Word Rule.** Every h1 and h2 carries exactly one italic accent (a word or short phrase) in plum, or in pale orchid on dark grounds. Never two, never none, never on h3.

**The Serif Speaks Rule.** Fraunces is for headings, numerals and the mobile menu items. Body, labels, navigation and buttons are always DM Sans.

## Layout

A single centered column: max width 72rem with 1.25rem side gutters, widening to 2rem from 48rem. Sections stack vertically with 4.5rem block padding on mobile and 7rem from 48rem, alternating paper and lilac backgrounds (paper hero, lilac treatments, paper first visit, plum-deep team, paper FAQ, lilac contact, plum-deep footer).

Section headers are left-aligned and capped near 40rem; only the hero is centered (max 46rem). Grids are simple and collapse to one column on mobile: two columns for featured treatments, three for steps and the services list, an asymmetric 22rem plus fluid split for the FAQ, and roughly 1 to 1.15 for contact and map. The hero collage is two columns on mobile and a three-column, two-row grid from 48rem (large interior photo spanning two rows, facade photo, location tile), with 0.75rem gaps widening to 1rem.

Breakpoints follow Tailwind defaults (40rem, 48rem, 64rem), plus small-phone tweaks at 359px and 379px for the header button. The header is sticky at 4.5rem tall, and anchor scroll leaves 5.5rem of padding beneath it. Touch targets are at least 2.75rem; primary buttons are 3.25rem tall and go full width, stacked, below 40rem.

## Elevation & Depth

The system is flat. Depth comes from tonal layering (paper cards on lilac, plum-deep rooms on light pages) and from hairline rules, not shadows. The one exception is the mobile floating WhatsApp button, which carries a soft aubergine-tinted drop shadow so it reads as floating above content. The sticky header uses a translucent paper fill with a light backdrop blur and a 10% plum bottom hairline.

### Shadow Vocabulary
- **Floating action** (`box-shadow: 0 8px 24px -6px rgb(58 22 64 / 0.45)`): only on the mobile WhatsApp FAB.

### Named Rules
**The Flat Page Rule.** Nothing on the page casts a shadow except the one element that truly floats over it.

## Shapes

Soft and rounded, never sharp, never blobby. Every button, nav pill, icon toggle and the FAB is a full pill or circle (999px). Photographs, the location tile and dentist portraits sit in gently rounded frames (1.25rem); the larger featured treatment cards and the map use 1.5rem. Images are clipped by their frame and cover it.

Photo aspect ratios are fixed by role: 4:3 for the hero interior photo on mobile and for treatment card photos and the map on mobile; 4:5 for dentist portraits (max 20rem wide); the hero facade frame and the desktop collage cells fill their grid rows (minimum 15rem per row). The focus ring rounds to 6px. Borders are hairlines (1px, 1.5px on outline buttons). Icons are 24px-grid line drawings with a 1.75 stroke and round caps and joins, rendered at 18 to 28px.

## Components

### Buttons
Friendly, solid and unmissable: fat pills with an icon leading the label.
- **Shape:** full pill (999px), minimum height 3.25rem, 0.6rem gap between icon and label.
- **Primary:** plum fill, white DM Sans 600 label, 0.75rem by 1.5rem padding. Always the WhatsApp action, always placed first.
- **Outline:** transparent with a 1.5px plum border at 55% strength and plum text; used for the secondary action (call, directions).
- **Light:** white fill with plum-deep text, for use on dark grounds.
- **Small:** 2.75rem tall, 0.5rem by 1.05rem padding, 0.95rem label; used for "Pide tu cita" in the header.
- **Hover / Focus / Active:** primary darkens to plum-ink; outline gets its full plum border and a 6% plum wash; light goes lilac. All transitions run 0.25s on the expo-out curve. Active nudges down 1px. Focus is a 3px teal outline at 3px offset (white on dark sections).

### Text Links
- **Style:** plum DM Sans 600 with a 35% underline that becomes solid on hover, followed by a line arrow that slides 3px right on hover. Minimum height 2.75rem. White on dark grounds.

### Cards / Containers
- **Featured treatment card:** paper on lilac, 1.5rem radius, no border or shadow, 4:3 photo flush at the top, 1.5rem padding (2rem from 48rem), title, muted text and a text link pinned to the bottom.
- **Photo frame:** mist fill, 1.25rem radius, image covers.
- **Location tile:** plum-deep, 1.25rem radius, pale-teal pin icon, Fraunces address, on-deep street line and a white text link.
- **Hairline lists:** the services list, contact details and the dentist credential table use top and bottom hairlines (plum 15% on light, white 15% on dark) instead of boxes.

### Navigation
- **Urgency bar:** full-width teal band above the header, entirely clickable, white text with a bold lead phrase and an arrow that slides 4px on hover; darkens to teal-deep on hover. Shorter copy below 40rem.
- **Header:** sticky, 4.5rem, translucent paper with blur and a hairline. Wordmark on the left ("dental" plum, "health" teal, small tracked "CUIDADO DENTAL" beneath), the small primary button on the right.
- **Desktop nav (64rem and up):** DM Sans 500 ink links in 2.75rem pills that fill lilac and turn plum on hover.
- **Mobile menu:** a round 2.75rem toggle opens a full-width paper panel of Fraunces 600 items at 1.35rem, each 3.5rem tall with a hairline and a faint plum arrow. Closes on Escape or link tap.
- **Footer:** plum-deep room with the light wordmark, white links that underline on hover, and a hairline above the legal line.

### FAQ Accordion
Native details elements separated by hairlines. Each question is plum-deep DM Sans 600 at 1.125 to 1.2rem in a 4rem-minimum row, with a 2.25rem circular plus toggle (25% plum ring) that rotates 45 degrees when open. The answer opens smoothly over 0.4s where the browser supports it and is capped at 38rem.

### First-Visit Steps
Three steps, each led by a large italic plum Fraunces numeral. On mobile the numeral sits in a 3.25rem column beside the text; from 48rem the three steps sit in a row with a hairline between numeral and title.

### Floating WhatsApp Button
Mobile only (below 48rem): a 3.75rem plum circle with a 28px WhatsApp line icon, bottom-right with safe-area offset. It slides in once the hero buttons scroll away and fades out when the FAQ section enters, so it never covers the page's own WhatsApp buttons. Without scroll-timeline support it is simply always visible.

## Do's and Don'ts

### Do:
- **Do** make WhatsApp the first, plum-filled pill button in every action group, with the call or directions as the outline button beside it.
- **Do** set every h1 and h2 in Fraunces 600 with SOFT 100 and exactly one italic accent word in plum (pale orchid on plum-deep).
- **Do** alternate section backgrounds between paper and lilac, and keep plum-deep for the team section, footer and location tile.
- **Do** divide lists, FAQs and data with hairlines (plum at 15%, white at 15% on dark) rather than putting each item in a box.
- **Do** frame photographs at 1.25rem radius on a mist fill, at 4:3 for treatment and interior photos and 4:5 for portraits.
- **Do** use line icons on a 24px grid with a 1.75 stroke and round caps.
- **Do** keep touch targets at least 2.75rem and primary buttons at 3.25rem.
- **Do** use the single expo-out curve (cubic-bezier(0.16, 1, 0.3, 1)) for all motion and respect reduced motion.

### Don't:
- **Don't** use 3D or glossy teeth, sparkles, organic blobs or any gradient. These are explicit brand bans.
- **Don't** use cold clinical blue or a generic SaaS look.
- **Don't** fill a button with teal; teal belongs to the urgency bar and to small details.
- **Don't** add shadows to cards or sections; only the floating WhatsApp button casts one.
- **Don't** put more than one italic accent in a heading, or italicize h3s.
- **Don't** set body copy, buttons or nav labels in Fraunces.
- **Don't** use filled or multi-color icons.
- **Don't** alter the brand palette (#6E2A73, #3A1640, #1F7F7B, #FCFAFC, #F5EEF6) or swap the Fraunces / DM Sans pairing; both are client commitments.
