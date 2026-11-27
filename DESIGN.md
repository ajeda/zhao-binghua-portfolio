---
name: Personal Portfolio
description: A monochrome movable contact sheet for graphic design and photography work.
colors:
  mineral-ground: "#e9e9e9"
  paper: "#f7f7f7"
  ink: "#171717"
  secondary-ink: "#5e5e5e"
  divider: "#c9c9c9"
  graphite: "#454545"
  dark-graphite: "#111111"
  mid-gray: "#777777"
  contact-ink: "#f7f7f7"
  contact-note: "#c3c3c3"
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
    backgroundColor: "{colors.ink}"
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

The interface is strictly monochrome: layered whites, mineral grays, and black typography create a restrained, editorial frame for the work. Original artwork keeps its source colors; all navigation, controls, typography, and supporting surfaces stay black, white, or gray.

**Key Characteristics:**
- A draggable, layered poster crop from the supplied portfolio introduces the work.
- Crops, grids, and overlapping planes express the making process.
- Strong black typography, precise grayscale contrast, and restrained spacing keep navigation quiet.

## Colors

The interface palette uses only achromatic grays from black to white. Saturated color appears only in the owner's original portfolio artwork.

### Primary
- **Graphite** (`#454545`): Quiet emphasis for selected details and interactive cues.

### Neutral
- **Mineral Ground** (`#e9e9e9`): Main page background.
- **Paper** (`#f7f7f7`): High-contrast foregrounds and selected control text.
- **Ink** (`#171717`): Primary copy, dark visual studies, and selected filters.
- **Secondary Ink** (`#5e5e5e`): Supporting copy on the mineral background.
- **Divider** (`#c9c9c9`): Structural rules and quiet control outlines.
- **Mid Gray** (`#777777`): A supporting plane in the monochrome 3D study.
- **Contact Ink** (`#f7f7f7`): High-contrast text on the black contact surface.
- **Contact Note** (`#c3c3c3`): Supporting contact text on the black surface.

### Named Rules
**The Artwork-Only Color Rule.** All site chrome is grayscale. Preserve original color within portfolio images and artwork without applying grayscale filters.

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
- **Primary:** Black contact field with white text; the action opens an email addressed to the contact listed in the supplied portfolio.
- **Hover / Focus:** Grayscale contrast shifts on controls; keyboard focus uses a visible black outline. Never rely on color alone for selected filters.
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
