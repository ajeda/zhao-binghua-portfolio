---
name: Personal Portfolio
description: A movable contact sheet for graphic design and photography work.
colors:
  mineral-ground: "#e9ebea"
  paper: "#f7f8f6"
  ink: "#17201f"
  secondary-ink: "#59615e"
  divider: "#c9cfcb"
  signal-orange: "#e94e2f"
  deep-orange: "#b93019"
  cobalt: "#244e86"
  contact-ink: "#191512"
  contact-note: "#281712"
typography:
  display:
    fontFamily: "DM Sans, PingFang SC, Microsoft YaHei, Arial, sans-serif"
    fontSize: "clamp(48px, 4.7vw, 68px)"
    fontWeight: 600
    lineHeight: 1.09
    letterSpacing: "-.075em"
  body:
    fontFamily: "DM Sans, PingFang SC, Microsoft YaHei, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.65
rounded:
  pill: "30px"
  circle: "50%"
spacing:
  shell-wide: "56px"
  shell-medium: "26px"
  shell-small: "18px"
components:
  contact-band:
    backgroundColor: "{colors.signal-orange}"
    textColor: "{colors.contact-ink}"
  filter-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
---

# Design System: Personal Portfolio

## Overview

**Creative North Star: "The Movable Contact Sheet"**

The portfolio treats each project as a visual study that can be examined, sorted, and opened. The interface borrows the crop marks, registration details, and layered proofs of a design work surface, while keeping the work itself larger than its controls. Small amounts of English production notation act as labels, not as claims about the owner's experience.

The surface is cool, direct, and tactile: mineral gray fields, ink typography, and one signal-orange accent. Locally stored project pages and individually extracted photographs from Zhao Binghua's supplied portfolio PDF provide the actual imagery. Project details and personal contact information remain editable.

**Key Characteristics:**
- A draggable, layered poster crop from the supplied portfolio introduces the work.
- Crops, grids, and overlapping planes express the making process.
- Strong black typography and a single orange action color keep navigation quiet.

## Colors

The palette pairs cool mineral neutrals with ink and signal orange; cobalt appears only inside visual studies.

### Primary
- **Signal Orange** (`#e94e2f`): The hero emphasis, progress indicator, studio mark, and hiring surface.

### Secondary
- **Cobalt** (`#244e86`): A supporting plane inside artwork; do not extend it into navigation or general controls.

### Neutral
- **Mineral Ground** (`#e9ebea`): Main page background.
- **Paper** (`#f7f8f6`): High-contrast foregrounds and selected control text.
- **Ink** (`#17201f`): Primary copy, dark visual studies, and selected filters.
- **Secondary Ink** (`#59615e`): Supporting copy on the mineral background.
- **Divider** (`#c9cfcb`): Structural rules and quiet control outlines.
- **Contact Ink** (`#191512`): High-contrast text on the orange contact surface.
- **Contact Note** (`#281712`): Supporting contact text on the orange surface.

### Named Rules
**The One Accent Rule.** Keep orange as the only interface accent. Color inside portfolio pages belongs to the artwork, not the site chrome.

## Typography

**Display Font:** DM Sans (with PingFang SC, Microsoft YaHei, and Arial fallbacks)  
**Body Font:** DM Sans (with PingFang SC, Microsoft YaHei, and Arial fallbacks)  
**Label/Mono Font:** No separate mono face; use compact sans-serif labels.

**Character:** Bold, closely tracked headlines carry the opening. The body stays readable and neutral; small tracked labels borrow the precision of production notes.

### Hierarchy
- **Display** (600, `clamp(48px, 4.7vw, 68px)`, 1.09): Main page headline; mobile uses `clamp(42px, 12vw, 72px)`.
- **Headline** (600, `clamp(36px, 5.2vw, 66px)`, 1.14): Section titles.
- **Title** (600, 15px, 1.4): Project names.
- **Body** (400, 15px, 1.65): Introductory and supporting copy.
- **Label** (400, 9–12px, tracked): Category, status, and image provenance.

## Layout

The main content uses a centered shell capped at 1320px, with 56px desktop side gutters, 26px at medium widths, and 18px on narrow screens. The opening pairs a headline with the interactive specimen; at narrow widths it stacks the copy above the artwork. Projects form a three-column gallery, reducing to two columns below 900px and remaining two columns on mobile. Image ratios vary by position to avoid a uniform catalogue rhythm.

Large vertical intervals distinguish the work, interlude, about section, and contact close. The navigation and controls remain compact; the project imagery receives the largest surfaces.

## Elevation & Depth

Most surfaces are flat. Depth belongs to the 3D poster artwork, which uses three offset planes and a soft directional shadow; project imagery and the contact region stay in the page plane. The project dialog uses a broad, low-contrast shadow to separate its protected detail view from the page.

## Shapes

The site uses square image edges, thin rules, crop corners, and geometric cuts. Circular geometry is reserved for the brand bars' tools, filter pills, and the poster's orbital study. Avoid rounded project cards and ornamental glass effects.

## Components

### Buttons
- **Shape:** Hire action and navigation are square; gallery filters are pill-shaped (`30px`); 3D controls are circular.
- **Primary:** Orange contact field with dark text; the action opens an email addressed to the contact listed in the supplied portfolio.
- **Hover / Focus:** Color shifts on controls; keyboard focus uses a visible orange outline. Never rely on color alone for selected filters.
- **Secondary:** Text links use small directional arrows; 3D controls use outlined circles.

### Chips
- **Style:** Transparent, quiet labels in the filter row.
- **State:** Selected filters become ink-filled with paper text and expose `aria-pressed`.

### Cards / Containers
- **Corner Style:** Square; project cards have no enclosing panel.
- **Background:** Locally hosted project pages and single-photo images extracted from the supplied portfolio PDF, gathered into one photography collection.
- **Shadow Strategy:** None on gallery items; depth remains within the artwork.
- **Border:** Crop marks are part of the visual treatment; do not frame each card.
- **Internal Padding:** Project title and category sit below the image, aligned to its leading edge.

## Do's and Don'ts

- Keep each multi-page case in original PDF order; show every photograph individually inside one photography collection.
- Keep project filters, details, 3D controls, and contact behavior available to keyboard users.
- Preserve the reduced-motion mode and show a useful local fallback if an exported image fails to load.
- Do not add invented clients, outcomes, awards, biography, or contact details; use only information visible in the supplied PDF.
- Do not replace portfolio imagery with gradients or generic icon tiles.
- Keep the page in simplified Chinese; use brief English only for visual-study labels.
