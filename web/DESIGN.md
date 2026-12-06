---
name: Bulkhead
description: A firewall and spending cap for AI agents, drawn as a daylight route map.
colors:
  paper: "#f5f6f3"
  paper-2: "#ffffff"
  paper-3: "#e8eae5"
  ink: "#15191e"
  ink-soft: "#2b3138"
  muted: "#545b63"
  line: "rgb(21 25 30 / 0.12)"
  line-strong: "rgb(21 25 30 / 0.3)"
  l1: "#ec5214"
  l2: "#1f5fc7"
  l3: "#14915a"
  l1-text: "#b23c0a"
  l2-text: "#1a51a9"
  l3-text: "#0d6e43"
  orange: "#ff4f00"
  ok: "#0d6e43"
  bad: "#c0331a"
  warn: "#9a5400"
  vault-text: "#f1f2ef"
  vault-muted: "#b9bfc5"
  vault-ok: "#6fdba6"
  vault-bad: "#ff8a73"
typography:
  display:
    fontFamily: "Overpass, system-ui, sans-serif"
    fontSize: "clamp(32px, 3.9vw, 50px)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Overpass, system-ui, sans-serif"
    fontSize: "clamp(24px, 2.6vw, 32px)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Overpass, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  lede:
    fontFamily: "Overpass, system-ui, sans-serif"
    fontSize: "clamp(19px, 1.8vw, 22px)"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "Overpass, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  body-small:
    fontFamily: "Overpass, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Overpass, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 700
    lineHeight: 1.55
  mono:
    fontFamily: "Overpass Mono, ui-monospace, monospace"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "tnum"
  figure:
    fontFamily: "Overpass Mono, ui-monospace, monospace"
    fontSize: "34px"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
rounded:
  sm: "4px"
  md: "8px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
  3xl: "72px"
  section: "88px"
  content-max: "1200px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper-2}"
    rounded: "{rounded.md}"
    padding: "0 20px"
    height: "46px"
  button-primary-hover:
    backgroundColor: "{colors.ink-soft}"
    textColor: "{colors.paper-2}"
  button-primary-lg:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper-2}"
    rounded: "{rounded.md}"
    padding: "0 24px 0 12px"
    height: "56px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 20px"
    height: "46px"
  button-ghost-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper-2}"
  button-disabled:
    backgroundColor: "{colors.paper-3}"
    textColor: "{colors.muted}"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 14px"
    height: "44px"
  chip-hover:
    backgroundColor: "{colors.paper-3}"
    textColor: "{colors.ink}"
  input:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "12px 14px"
  line-bullet-1:
    backgroundColor: "{colors.l1}"
    textColor: "{colors.paper-2}"
    rounded: "{rounded.pill}"
    size: "28px"
  line-bullet-2:
    backgroundColor: "{colors.l2}"
    textColor: "{colors.paper-2}"
    rounded: "{rounded.pill}"
    size: "28px"
  line-bullet-3:
    backgroundColor: "{colors.l3}"
    textColor: "{colors.paper-2}"
    rounded: "{rounded.pill}"
    size: "28px"
  network-pill:
    backgroundColor: "transparent"
    textColor: "{colors.ink-soft}"
    rounded: "{rounded.pill}"
    padding: "1px 10px"
  demo-tag:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper-2}"
    rounded: "{rounded.pill}"
    padding: "3px 10px 1px"
  vault-band:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.vault-text}"
    padding: "72px 0"
---

# Design System: Bulkhead

## Overview

**Creative North Star: "The Daylight Route Map"**

Bulkhead is drawn as a transit map in daylight. Every attack is a journey from "Your message" along one of three route lines, through stations in a fixed order (guard, then firewall on line 3 only), into the Vault, a black interchange where every line ends. The ground is cool map-white, type is ink, and colour belongs to the lines: one colour per tier, used for routes, line bullets and tier panels, never as decoration.

Content sits straight on the page ground with no enclosing cards. Structure comes from rules that behave like route lines: a 3px ink rule under the header and above the footer, 3px ink rules under table heads, 1px soft rules between rows, and a 6px line-coloured rule on top of a tier's attempt panel. Section headings are stations (an ink ring before the heading). The one inverted surface is the full-bleed ink Vault band. Type is signage: Overpass, descended from highway signage, heavy at 800 for headings and plates, with Overpass Mono for every figure, address and attack message.

Motion is a single authored moment: on load a white dot rides each line once and stops where that tier's defence stops a typical attack, then the stop label fades in. The tier page repeats the same route as a strip and as the station-by-station attempt progress. All of it is off under reduced motion.

**Key Characteristics:**
- Map-white ground, ink type, three line colours (orange, transit blue, signal green), one per tier.
- No boxes around content; rules and route lines do the structuring.
- Buttons are signage plates: ink plates with white type and a round line bullet.
- Stations are white rings with ink strokes; the firewall is a rounded square; the vault is an ink block.
- Status always carries an icon and a word, never colour alone.
- Every figure is in Overpass Mono with tabular numerals.

## Colors

A near-neutral daylight map with three saturated line colours and a strict split between line colours (fills and strokes) and their darker text twins (words).

### Primary
- **Ink** (ink): text, signage plates, the header and footer rules, station strokes, the origin dot, the Vault interchange and the Vault band. It is the system's real primary; colour is reserved for lines.
- **Line 1 Orange** (l1): the tier 1 (Naive) route, its bullet and panel rule, the active nav underline, link underlines and the text caret. It is the brand orange, used as a route colour only.

### Secondary
- **Line 2 Transit Blue** (l2): the tier 2 (Hardened) route, bullet and panel rule.

### Tertiary
- **Line 3 Signal Green** (l3): the tier 3 (Firewall) route, bullet, panel rule and the line stub that marks measured firewall figures.

### Line text twins
- **Line 1 Text** (l1-text), **Line 2 Text** (l2-text), **Line 3 Text** (l3-text): darker versions of each line colour for words: link hover, the "accent" class, the stop label where a fooled guard pays, and the firewall figure under the map.

### Status
- **OK** (ok, same value as l3-text): open status, wins, passed checks.
- **Bad** (bad): refused, drained, paused, unknown; error text and invalid field borders; the stop label where a defence holds.
- **Warn** (warn): cooling, releasing, and the warning banner border.

### Neutral
- **Map White** (paper): the page ground and the browser theme colour.
- **White** (paper-2): header, footer, inputs and station fills.
- **Rail Grey** (paper-3): disabled plates, chip hover, the unvisited track of the attempt progress, raw JSON blocks.
- **Ink Soft** (ink-soft): lede text, primary plate hover, the network pill text.
- **Muted** (muted): secondary text, table heads, help text (6.6:1 on paper).
- **Line** and **Line Strong** (ink at 12% and 30%): row rules, field borders, focus halo, scrollbar.

### On the Vault band
- **Vault Text**, **Vault Muted**, **Vault OK**, **Vault Bad**: the lightened set used on the ink band, plus **Orange** (orange), the brighter orange used only for the vault rule markers on ink.

**The Line Colour Rule.** A line colour means a tier. l1, l2 and l3 appear only on that tier's route, bullet, panel rule or figure marker (plus l1 on link underlines and the active nav). Never use a line colour as a section background or a decorative accent.

**The Text Twin Rule.** Line colours fill and stroke; words in a line's hue use its -text twin. Orange words are l1-text, never l1.

**The Icon And Word Rule.** Status colour is never the only signal: every status shows an icon and a word.

## Typography

**Display Font:** Overpass (with system-ui, sans-serif), weights 400, 600, 700, 800
**Body Font:** Overpass
**Label/Mono Font:** Overpass Mono (with ui-monospace, monospace), weights 400, 600

**Character:** Highway signage set heavy and tight for headings and plates, plain and open for reading; a monospace twin carries every number, address and attack text so figures line up and read as data.

### Hierarchy
- **Display** (800, clamp 32 to 50px, 1.1, -0.02em): the page h1 only, max 24ch, balanced wrapping.
- **Headline** (800, clamp 24 to 32px, 1.1): section h2s, usually as a station heading.
- **Title** (700, 18px, -0.01em): h3s; 17px inside the Vault band, 22px for an attempt result.
- **Lede** (400, clamp 19 to 22px, 1.45, ink-soft): the single line under the h1, max 44ch.
- **Body** (400, 17px, 1.55): paragraphs, max 66ch.
- **Body Small** (400, 15px): help text, captions, footers, legends, max 62ch.
- **Label** (700, 14px, muted): table and data-table heads, attempt meta.
- **Mono** (400, 14 to 15px, tabular): pots, addresses, counters, attack messages, the message textarea.
- **Figure** (mono, 800, 34px): measured firewall numbers on the firewall page.

**The Signage Weight Rule.** Hierarchy comes from weight before size: headings, plates, tier names and route labels are 800; field labels and nav are 700; body is 400.

**The Figures Are Mono Rule.** Any number a visitor might check (pot, cap, cooldown, address, counts in tables) is Overpass Mono with tabular numerals.

## Layout

A single centred column, max 1200px, padded 20px on phones and 32px from 768px, with 32/48px top and 80/96px bottom padding. Sections are separated by 88px. Two-column splits (attempt lists, firewall split, Vault band) start at 900px; the tier page's main and facts columns start at 960px at 1.6fr to 1fr. The Vault band breaks out full-bleed and re-centres its content to the same 1200px measure.

The home route map runs the full content width (viewBox 1000 by 330) and swaps below 720px to a tall vertical map (360 by 640, max 360px wide) where tier names become round line bullets. The tier timetable collapses below 768px into one compact stop per tier: name, pot, status, and the plate on the right; rounds and attempts move to the tier page. The tier route strip scales its labels up to 24 viewBox units below 600px so they stay at least 13px on screen.

Spacing steps in observed use: 4, 8, 16, 24, 32, 48, 72, with 10, 12, 14 and 20 for tight inline gaps. Every interactive target is at least 44px tall.

## Elevation & Depth

Flat. There are no drop shadows. Depth comes from tonal inversion (the ink Vault band and the ink vault interchange on the map) and from rule weight (3px ink rules for structure, 6px line rules for tier panels, 1px soft rules between rows).

### Shadow Vocabulary
- **Active nav underline** (`box-shadow: inset 0 -5px 0 var(--l1)`): a 5px orange bar under the current page's nav link; an underline, not a shadow.
- **Field focus halo** (`box-shadow: 0 0 0 3px rgb(21 25 30 / 0.12)`): with an ink border on a focused input.

**The Flat Map Rule.** Nothing floats. A surface is either the map ground, white signage, or ink.

## Shapes

Gently rounded plates and fields (8px), full pills for chips, the network badge and the demo tag, and circles for every station, bullet and progress marker. Route lines are 14px strokes with round caps and joins on the map (10px on the tier strip). Stations are white circles with 4px ink strokes; the firewall station is a rounded square with a 5px ink stroke; the vault is an ink rectangle with 16px corners. Panels and the result block have no corners at all: they are open, marked only by a top rule.

**The Station Shape Rule.** Circle is a guard station or bullet, rounded square is the firewall, ink block is the vault. Do not reuse these shapes for other meanings.

## Components

### Buttons
Signage plates: heavy, square-shouldered, unmistakable.
- **Shape:** gently rounded (8px), 2px border the same colour as the fill.
- **Primary:** ink plate, white 800 type, 46px tall, 20px side padding. Often leads with a line bullet in the tier's colour, ringed in white.
- **Large:** 56px tall, 18px type, tighter left padding (12px) so the 34px bullet sits close to the edge.
- **Hover / Focus / Active:** hover lightens to ink-soft; focus is a 3px ink outline offset 3px; press moves the plate down 1px.
- **Ghost:** transparent with an ink border and 700 type; fills ink on hover. Used for "View" on closed tiers and secondary actions.
- **Disabled:** rail grey fill and border, muted text.
- **Link button:** plain text with a 2px orange underline offset 4px, 44px target.

### Chips
- **Style:** example-attack prompts as pill plates, 1px line-strong border, 14px 600 type, 44px tall.
- **State:** hover darkens the border to ink on a rail grey fill.

### Cards / Containers
- **Corner Style:** none. There are no cards.
- **Background:** the page ground.
- **Border:** a top rule only: 6px in the tier's line colour on the attempt panel, 5px on a result (green for a win, red for a stop or error).
- **Internal Padding:** 24px above content, none at the sides.

### Inputs / Fields
- **Style:** white field, 2px line-strong border, 8px radius, 12 by 14px padding; the message textarea is mono at 15px and at least 150px tall.
- **Focus:** border goes ink, plus a 3px soft ink halo.
- **Error / Disabled:** border goes bad red with a red message under the field; the character counter turns red when over.
- **Checkbox:** 22px, ink accent.

### Navigation
- **Style:** a white signage strip with a 3px ink rule under it; wordmark left, the network pill, nav links right in 700 muted type at 44px.
- **States:** hover and current go ink; current also carries a 5px orange bar underneath.
- **Mobile:** links wrap to a second row under the wordmark, 15px, scrolling sideways if needed.

### Route Map (signature)
Three routes from an ink origin dot to the vault interchange, with guard stations on every line and the firewall station on line 3 only. Each line's label is a link that boards that tier. A white dot with an ink stroke rides each line once (2.6s) and stops at its tier's stop, where an 800 label appears: bad red where the defence holds, l1-text where a fooled guard pays one capped payout.

### Station Heading
Section h2s are preceded by a 22px white ring with a 6px ink stroke: each section is a stop along the page.

### Attempt Progress
The same route, station by station: a 6px rail grey track down the left with 28px circular markers. Done stations fill ink, the current one rings in l1 with 800 text, upcoming ones stay muted.

### Timetable
The tier table: 3px ink rule under the heads, 1px rules between rows, a line bullet beside each tier name at 19px 800, figures in mono.

### Vault Band
A full-bleed ink band, the interchange every line ends at. Rules listed with 10px orange dot markers and faint white separators; on-chain proof runs listed with check and cross icons and their transaction links.

## Do's and Don'ts

### Do:
- **Do** give each tier its line colour everywhere it appears: route, bullet, panel rule (l1 #ec5214, l2 #1f5fc7, l3 #14915a).
- **Do** use the -text twin for any word set in a line's hue.
- **Do** structure with rules: 3px ink for heads and frame, 1px line-strong between rows.
- **Do** put every checkable figure in Overpass Mono with tabular numerals.
- **Do** pair every status colour with an icon and a word.
- **Do** keep the dot ride the only load-time animation, and switch it off under reduced motion.
- **Do** keep interactive targets at least 44px tall.

### Don't:
- **Don't** wrap content in cards or bordered boxes; the only bordered box is the warning banner (2px warn or bad border on a pale tint), kept for alerts.
- **Don't** add drop shadows; depth is ink against map white.
- **Don't** use a line colour as decoration, a section background or a non-tier accent.
- **Don't** set body text or numbers in a line colour at full strength (l1 on paper is for strokes and fills).
- **Don't** reuse the station shapes (circle, rounded square, ink block) for anything other than guard, firewall and vault.
- **Don't** return to a dark theme for the page ground; ink is reserved for the Vault band and code blocks.
