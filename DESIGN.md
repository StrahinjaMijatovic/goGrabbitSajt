---
name: GoGrabbit
description: Automatic proof that your ads ran, filed every morning, set as a carbonless multi-part form.
colors:
  white-copy: "#fbf8ef"
  white-copy-shaded: "#f2ecdc"
  sheet-paper: "#fffdf6"
  canary-copy: "#f3d33b"
  canary-copy-deep: "#e6c427"
  pink-copy: "#f29bb0"
  pink-copy-deep: "#e98aa2"
  carbon-blue: "#1f3fb8"
  carbon-blue-deep: "#172f8c"
  dropout-red: "#c4302a"
  dropout-red-on-pink: "#761330"
  dropout-red-on-canary: "#8c3a00"
  form-rule: "rgba(196, 48, 42, .55)"
  ink: "#16161a"
  ink-soft: "#2b2a26"
  muted: "#55503f"
  stamp-green: "#1a7a3c"
  void-red: "#b0122f"
  error-red: "#a0102a"
typography:
  display:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(3rem, 6.4vw, 5.75rem)"
    fontWeight: 900
    lineHeight: 0.92
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.2rem, 4.2vw, 3.6rem)"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.6rem"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Archivo Narrow, Arial Narrow, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.12em"
  carbon:
    fontFamily: "Courier Prime, Courier New, monospace"
    fontSize: "0.98rem"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "0em"
  stamp:
    fontFamily: "Archivo Narrow, Arial Narrow, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.14em"
rounded:
  sheet: "2px"
  button: "3px"
  tab: "4px"
  stamp: "4px"
  chip: "999px"
spacing:
  gutter: "clamp(20px, 4vw, 56px)"
  container: "1240px"
  section: "clamp(88px, 11vw, 152px)"
  field-x: "18px"
  field-y: "12px"
components:
  button-primary:
    backgroundColor: "{colors.carbon-blue}"
    textColor: "#ffffff"
    typography: "{typography.body}"
    rounded: "{rounded.button}"
    padding: "0 26px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.carbon-blue-deep}"
  button-primary-small:
    backgroundColor: "{colors.carbon-blue}"
    textColor: "#ffffff"
    rounded: "{rounded.button}"
    padding: "0 16px"
    height: "40px"
  button-ghost:
    backgroundColor: "#ffffff"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "0 10px"
    height: "32px"
  button-ghost-hover:
    backgroundColor: "{colors.ink}"
    textColor: "#ffffff"
  form-field:
    backgroundColor: "{colors.sheet-paper}"
    textColor: "{colors.carbon-blue}"
    typography: "{typography.carbon}"
    padding: "12px 18px 14px"
  field-label:
    textColor: "{colors.dropout-red}"
    typography: "{typography.label}"
  role-chip:
    textColor: "{colors.ink}"
    rounded: "{rounded.chip}"
    padding: "0 14px"
    height: "40px"
  role-chip-selected:
    backgroundColor: "{colors.carbon-blue}"
    textColor: "#ffffff"
  masthead-tab:
    backgroundColor: "{colors.white-copy-shaded}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tab}"
    padding: "11px 16px"
  masthead-tab-current:
    backgroundColor: "{colors.white-copy}"
    textColor: "{colors.carbon-blue}"
  stamp:
    textColor: "{colors.carbon-blue}"
    typography: "{typography.stamp}"
    rounded: "{rounded.stamp}"
    padding: "6px 14px 5px"
---

# Design System: GoGrabbit

## Overview

**Creative North Star: "Affidavit of Performance"**

The site is a carbonless multi-part form set. Every surface is a copy of the same form: the white copy is the ground, and the canary and pink copies take over whole sections at full strength. The form's own furniture (drop-out red rules, numbered field boxes, tiny condensed caps, the form number, perforated tear lines) carries the structure. Anything that has been *filled in* arrives as a blue carbon impression in a typewriter mono. The page reads as paperwork that completed itself.

Density is a working form's: ruled boxes, tight labels, generous section breathing between copies. Depth is paper on paper (a sheet lifted off the desk, a screenshot paperclipped to it, a set of copies fanned under a binding strip), never glass or glow. One continuous carbon-blue custody line runs down the page margin, from the hero signature line to the demo form, and spurs out to each document it vouches for. Motion is clerical: type-on, stamp thunk, sheets tearing apart. Under reduced motion all of it settles at once into its finished state.

The heavy grotesk display echoes the black wordmark of the logo; the rabbit tile sits in the masthead and on the footer's white tile.

**Key Characteristics:**
- Three paper copies (white, canary, pink) as the only grounds; canary is committed at page scale.
- Form ink is drop-out red, re-mixed darker per ground so it always reads.
- Filled-in values are carbon blue in Courier Prime; nothing else uses the mono.
- Rubber stamps, perforations, paperclips and numbered field boxes are the component kit.
- One custody thread in carbon blue ties the page together.

## Colors

A three-copy paper palette printed in two inks: drop-out red for the form, carbon blue for what was filled in.

### Primary
- **Carbon Blue** (`carbon-blue`): the carbon impression. Every filled-in value, the custody thread and its nodes, the primary button, focus rings, ticks, the "creative found" outline, selected states, the scrollbar thumb and the text caret. Its deeper sibling (`carbon-blue-deep`) is the hover state of the button and the carbon on pink and canary grounds, where the base blue loses contrast (4.1:1 on pink).

### Secondary
- **Drop-out Red** (`dropout-red`): the printed form. Field labels, form numbers, header rules under form titles, the signature line and its X, the underline of text links. Body-weight hairlines use the translucent `form-rule` mix of the same red.
- **Drop-out Red on Pink** (`dropout-red-on-pink`) and **Drop-out Red on Canary** (`dropout-red-on-canary`): the same ink re-printed for the colored copies. The base red falls to 2.65:1 on pink; these hold above 5:1 on their own grounds.

### Tertiary
- **Canary Copy** (`canary-copy`): owns the chain-of-custody and delivery sections edge to edge, the canary sheet in the copy set, text selection, and the focused-field wash at 16% alpha. `canary-copy-deep` is its shaded edge.
- **Pink Copy** (`pink-copy`): owns the coverage section edge to edge and the pink sheet. `pink-copy-deep` is its shaded edge.

### Neutral
- **White Copy** (`white-copy`): the page ground, with a faint fractal paper-noise overlay; also the masthead at 92% with a backdrop blur.
- **Shaded White** (`white-copy-shaded`): resting tabs, scrollbar track.
- **Sheet Paper** (`sheet-paper`): a brighter stock for sheets that sit *on* the ground (the affidavit card, the Vault drawer, the demo form, the void sheet).
- **Ink** (`ink`): text, the footer ground, the ghost button's hover fill. **Ink Soft** (`ink-soft`) carries lede and section paragraphs on white; **Muted** (`muted`) carries captions and footnotes.
- **Stamp inks**: `stamp-green` for CAPTURED and RECEIVED, `void-red` for VOID and invalid fields, `error-red` for error text. MISSING uses a deeper red on pink (#9a0d28) and SENT uses carbon blue.

### Named Rules
**The Two Inks Rule.** Red is what was printed; blue is what was filled in. A label, rule or form number is red. A value, a date, a URL, a count or a mark made by GoGrabbit is blue. Never swap them.

**The Re-mixed Ink Rule.** On canary and pink copies, red and blue switch to their per-ground variants (`dropout-red-on-canary`, `dropout-red-on-pink`, `carbon-blue-deep`). The base inks are for white and sheet-paper grounds only.

**The Whole Copy Rule.** Canary and pink are section grounds at full strength, run edge to edge, joined by a perforation. They are not badges or accent stripes. The only washes are functional: the 16% canary on a focused field, the 28% pink on a missing row, and canary text selection.

## Typography

**Display Font:** Archivo (with Helvetica Neue, Arial)
**Label Font:** Archivo Narrow (with Arial Narrow)
**Carbon Font:** Courier Prime (with Courier New)

**Character:** A black-weight grotesk that matches the wordmark speaks for the company; the condensed narrow caps are the form's preprinted text; the typewriter mono is the carbon that came through. All three are self-hosted.

### Hierarchy
- **Display** (900, clamp 3rem to 5.75rem, 0.92): the form title in the hero, second line in carbon blue. The demo heading uses the smaller step (clamp 2.6rem to 4.25rem).
- **Headline** (900, clamp 2.2rem to 3.6rem, 1): section heads. Some sections push the ceiling up to about 4.5rem for the shorter headlines.
- **Title** (900, 1.55 to 1.6rem, 1): ledger entries and sheet titles.
- **Body** (400, 1.0625rem, 1.6): running text, 34 to 36em measure; 1rem below 640px.
- **Label** (600 to 700, 0.7 to 0.82rem, 0.12 to 0.14em, uppercase): field labels, form numbers, column heads, sheet tags. Always in a drop-out red.
- **Carbon** (400 or 700, 0.86 to 1.1rem): filled-in values, inputs, breadcrumbs, URLs, counts. Always carbon blue, with a 0.5px blue text-shadow bleed.
- **Stamp** (700, 1.05 to 3.2rem, 0.14em, uppercase): rubber-stamp words only.

### Named Rules
**The Carbon Only Rule.** Courier Prime is reserved for values that were entered. Headings, buttons and running copy never use it.

**The Preprinted Caps Rule.** Uppercase tracking belongs to Archivo Narrow at label size. Display and body are never set in caps.

## Layout

A 1240px container inside a fluid gutter (clamp 20px to 56px); the hero is wider at 1320px. Sections are separated by a fluid section rhythm (clamp 88px to 152px) and every change of copy color is marked by a 14px perforation row whose holes take the color of the copy above. Content sections are asymmetric two-column grids (text column 0.8 to 0.9fr, document column 1.2 to 1.4fr) with a fluid 40 to 96px gap; documents sit on the right and are allowed a slight rotation.

The custody thread runs in the left margin (14 to 40px in, 8px below 900px) through the full document height, drawn as a dashed 30% track with the solid line revealed to 72% of the viewport as the page scrolls.

Breakpoints: at 1100px the form number drops and the five-entry ledger turns vertical; at 900px the masthead tabs hide and every grid collapses to one column; at 640px field grids go single-column and the coverage table becomes stacked rows.

## Elevation & Depth

Depth is paper stacked on a desk: long, low, warm-brown shadows under sheets, a short hard contact shadow at the edge, and slight rotations. There is no glass and no glow; the only blur is the masthead's backdrop.

### Shadow Vocabulary
- **Sheet lift** (`box-shadow: 0 1px 1px rgba(60, 40, 10, .06), 0 18px 40px -18px rgba(60, 40, 10, .35)`): a sheet resting on the ground (affidavit, demo form, drawer, void sheet, the copy set).
- **Colored-copy lift** (`box-shadow: 0 26px 50px -30px rgba(90, 10, 30, .6)` on pink, `rgba(90, 60, 0, .6)` on canary): the same lift with the shadow tinted to its ground.
- **Clipped print** (`box-shadow: 0 6px 16px -10px rgba(0, 0, 0, .45)`): screenshots and publisher pages paperclipped to a form.
- **Carbon button** (`box-shadow: 0 1px 0 rgba(10, 20, 70, .35), 0 10px 22px -12px rgba(31, 63, 184, .7)`): the primary button's pressed-ink edge and blue cast.

### Named Rules
**The Paper Stack Rule.** Anything that is a document gets a sheet lift and may rotate up to about 1.2 degrees; anything that is a control stays flat. The canary and pink copies peek out from under the hero affidavit, offset and rotated, to show it is a set.

## Shapes

Almost square. Sheets have 2px corners, buttons 3px, tabs 4px on top only, stamps 4px with a 3px double border. Form fields are boxes drawn by 1px red rules shared between neighbors, with numbered 18px square markers. Perforations are rows of round holes (3px radius on a 16px pitch; 2px on a 10px pitch inside a sheet). The one round form is the role chip (999px), and the custody nodes (14px circles, ringed in blue, filled blue once reached).

## Components

### Buttons
- **Shape:** nearly square (3px).
- **Primary:** carbon blue, white 800-weight Archivo, 52px tall, 26px sides, with a short trailing rule that lengthens from 18 to 26px on hover. Sizes: small (40px, no rule) in the masthead, large (58px) on the demo form.
- **Hover / Focus:** deepens to `carbon-blue-deep` and lifts 1px; presses down 1px on active; focus is a 3px ink outline at 3px offset.
- **Ghost:** small white box with a pink-red hairline, inverting to ink on hover. Used for row actions (Retake, Upload).
- **Text link:** bold, with a 2px drop-out red underline at 5px offset that drops to 7px and turns the text blue on hover.

### Chips
- **Role chip:** 40px pill with a red hairline; hover turns the border blue; selected fills carbon blue with white text.

### Cards / Containers
- **Corner Style:** 2px.
- **Background:** sheet paper on white; on colored copies, a paler stock of that copy (#fdeef2 on pink, #fff8d6 on canary).
- **Shadow Strategy:** sheet lift or colored-copy lift (see Elevation & Depth).
- **Border:** 1px form rule; a 2px drop-out red rule under the head strip, which carries the form title in red label caps and a carbon value on the right.
- **Internal Padding:** 14 to 22px.

### Inputs / Fields
- **Style:** a ruled field box with a numbered red label; the input itself is a transparent line with a 1.5px dashed blue underline, typed in carbon-blue Courier Prime at 1.1rem.
- **Focus:** the underline turns solid blue with a 5% blue wash on the input, and the whole field box takes a 16% canary wash.
- **Error:** the underline turns `void-red`, with a 600-weight Archivo message in `error-red` beneath.

### Navigation
- **Masthead:** a sticky form header on 92% white copy with backdrop blur and a red hairline bottom. Logo, then the form number boxed in red caps, then the section tabs, then the small primary button.
- **Tabs:** file-folder tabs (4px top corners, red hairline, no bottom border) hanging onto the header rule. Resting tabs are shaded white; the current tab is white copy, carbon blue, and 3px taller. Hidden below 900px.

### Rubber Stamp (signature)
Archivo Narrow caps in a 3px double border, masked with a grain texture and multiplied onto the paper, rotated -7 to -14 degrees. Words are status verbs: CAPTURED, RECEIVED (green), SENT (carbon blue), VOID (void red, 3.2rem). A mini-stamp (0.74rem, 2px single border, -3 degrees, half-white fill) marks table rows as Captured, Missing or manual. Stamps land with the thunk: from 2x scale and a steeper angle to rest in about 0.4s on a hard accelerating curve, and the sheet beneath jolts 3px.

### Perforation & Copy Set (signature)
A perforated tear line separates every change of copy. In the three-copy set, the white, pink and canary sheets sit stacked under a dark red binding strip, then tear apart into three columns as the set enters view, with the back sheets moving first.

### Custody Thread (signature)
One carbon-blue stroke (2px, round caps) down the left margin, over a dashed 30% track, drawn as the reader scrolls. At each document it vouches for, a dotted spur runs out to a ringed node that fills blue when reached. Hidden from assistive technology.

### Count Boxes (signature)
Counts sit in a row of three mono digit boxes (1.25em by 1.55em, shared borders, near-white fill). On first view each box rolls random digits every 45ms and settles left to right.

### Motion grammar
Type-on reveals values character by character (steps, 32ms per character). The shared ease is `cubic-bezier(.16, 1, .3, 1)` for slips, sheets and reveals; stamps use `cubic-bezier(.55, 0, .85, .35)`. Strike-throughs draw in sequence at 120ms intervals. Under `prefers-reduced-motion` every animation and transition completes instantly and the thread renders fully drawn.

## Do's and Don'ts

### Do:
- **Do** print every label, rule and form number in drop-out red, and every filled-in value in carbon blue Courier Prime.
- **Do** switch to `dropout-red-on-pink`, `dropout-red-on-canary` and `carbon-blue-deep` on the colored copies.
- **Do** run canary and pink as full-bleed section grounds joined by a perforation row.
- **Do** give documents a sheet lift and up to about 1.2 degrees of rotation, and keep controls flat.
- **Do** mark state with a rubber stamp verb (CAPTURED, MISSING, SENT, VOID, RECEIVED), not a colored pill.
- **Do** connect every new proof document to the custody thread with a `data-custody` anchor.
- **Do** let every motion settle instantly under reduced motion.

### Don't:
- **Don't** set headings, buttons or running copy in Courier Prime.
- **Don't** use the base drop-out red or base carbon blue on the pink copy; both fail contrast there.
- **Don't** use canary or pink as badges or thin accent bars, or as decorative pastel tints.
- **Don't** add decorative color gradients, glass panels or glowing shadows; depth is paper on paper. Gradients that draw form furniture (ruled lines, perforation holes, strike-throughs) are part of the kit.
- **Don't** add a second accent hue; red and blue are the only inks, and stamp green is reserved for the stamped verbs CAPTURED and RECEIVED and success status.
