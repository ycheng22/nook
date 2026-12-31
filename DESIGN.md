# Design

The look of Nook. Read this before changing a page, and reuse what is here before adding anything new.
The values live in the `@theme` block of `frontend/src/styles.css`.

## Colors

| Name | Value | Use |
|---|---|---|
| `canvas` | `#fafafa` | Page background |
| white | `#ffffff` | Cards, forms, menu |
| `well` | `#f4f5f6` | Behind images, row hover |
| `ink` | `#000000` | Text, main button |
| `soft` | `#5c5e63` | Secondary text |
| `line` | `#e4e5e7` | Borders and the two side lines |
| `brand` | `#1f6bff` | Bars, liked hearts, the star on the Ask card, focus outline |
| `brand-pale` | `#d5e4ff` | Unpin button, message strip, example question hover |
| `brand-deep` | `#0b4fd6` | Link and button hover |
| `error` | `#c4320a` | Form errors |

Blue marks what a visitor can act on or has acted on. Don't use it as decoration.

## Type

- Headings: Montserrat (`font-head`), bold, with tight letter spacing. The homepage headline is extra bold.
- Everything else: Geist (`font-sans`), 16 px. Project text is 18 px, at most 66 characters wide.

## Building blocks

| Class | What it is |
|---|---|
| `panel` | White box with a border and a soft shadow |
| `btn` | Grey button. Add `btn-dark` for the main action of a form |
| `action` | Icon with a number, for likes and comments |
| `badge` | Small label on a picture, such as Pinned |
| `strip` | Message across the page that needs an answer, such as waiting comments |
| `text-link` | Underlined link that stands alone |
| `answer-link` | Blue link at the end of an answer on the Ask card |
| `field` | Text input |
| `menu-item` | Item in the top menu. `menu-item-raised` marks the part you are looking at |

## Rules

- Pages are at most 1152 px wide. Check every change at 360 px too: nothing may scroll sideways.
- Buttons and links that stand alone are at least 44 px high.
- Everything works with the keyboard, and the blue focus outline stays visible.
- Never show a state with color alone. A liked heart is also filled.
- Cover images are 960 x 580 px.
