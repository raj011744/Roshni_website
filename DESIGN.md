# Design System — Art Planet

Derived from the shipped site.

## Brand

Art Planet by Roshani Sahu — independent creative studio; Official Creative Partner of InBidz (partner, not owner).

## Palette

| Token | Hex | Role |
| --- | --- | --- |
| Ivory | `#F8F5EF` | Page ground |
| Navy | `#17234B` | Primary text surfaces, hero, footer |
| Royal | `#3155B7` | Links, secondary accent |
| Magenta | `#B52A75` | Primary CTA, active nav |
| Blush | `#EEDDDC` | Soft section fills |
| Charcoal | `#242424` | Body text |
| Gold | `#C4A035` | Logo-aligned accent (sparing) |

## Typography

- Display: Libre Baskerville (headings, quotes)
- Body: Karla
- Measure: ~68ch for long prose

## Layout

Editorial asymmetric grids; full-bleed heroes; masonry columns for gallery; alternating service rows (image + copy). No card grids as page structure. Rounded-full CTAs only for actions.

## Motion

Hero entrance fade/rise (Framer Motion). Gallery hover scale + caption reveal. Prefer transform/opacity.

## Contact

All conversion paths open WhatsApp via `ARTIST_WHATSAPP_NUMBER` in `src/lib/config.ts`.
