---
name: LocoSpot
colors:
  surface: '#F8F8F8'
  surface-dim: '#B9B9B9'
  surface-bright: '#F8F8F8'
  surface-container-lowest: '#F8F8F8'
  surface-container-low: '#F4FCFF'
  surface-container: '#F8F8F8'
  surface-container-high: '#F8F8F8'
  surface-container-highest: '#F4FCFF'
  on-surface: '#141414'
  on-surface-variant: '#515151'
  inverse-surface: '#141414'
  inverse-on-surface: '#F8F8F8'
  outline: '#979797'
  outline-variant: '#B9B9B9'
  surface-tint: '#44B0E2'
  primary: '#44B0E2'
  on-primary: '#112C39'
  primary-container: '#F4FCFF'
  on-primary-container: '#112C39'
  inverse-primary: '#112C39'
  secondary: '#7359A6'
  on-secondary: '#FFFFFF'
  secondary-container: '#7359A6'
  on-secondary-container: '#FFFFFF'
  tertiary: '#19B2A8'
  on-tertiary: '#062D2A'
  tertiary-container: '#D1F0EE'
  on-tertiary-container: '#062D2A'
  error: '#E76863'
  on-error: '#FFFFFF'
  error-container: '#FFE8E6'
  on-error-container: '#402320'
  primary-fixed: '#F4FCFF'
  primary-fixed-dim: '#69C0E8'
  on-primary-fixed: '#112C39'
  on-primary-fixed-variant: '#3384A9'
  secondary-fixed: '#7359A6'
  secondary-fixed-dim: '#7359A6'
  on-secondary-fixed: '#FFFFFF'
  on-secondary-fixed-variant: '#FFFFFF'
  tertiary-fixed: '#D1F0EE'
  tertiary-fixed-dim: '#47C1B9'
  on-tertiary-fixed: '#062D2A'
  on-tertiary-fixed-variant: '#0D5954'
  background: '#F4FCFF'
  on-background: '#141414'
  surface-variant: '#F4FCFF'
typography:
  display-lg:
    fontFamily: Rubik
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: '0'
  headline-md:
    fontFamily: Noto Sans HK
    fontSize: 22px
    fontWeight: '500'
    lineHeight: 30px
    letterSpacing: '0'
  body-base:
    fontFamily: Noto Sans HK
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: '0'
  body-bold:
    fontFamily: Noto Sans HK
    fontSize: 16px
    fontWeight: '700'
    lineHeight: 24px
    letterSpacing: '0'
  label-caps:
    fontFamily: Noto Sans HK
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: '0'
  stat-lg:
    fontFamily: Rubik
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: '0'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.5rem
  lg: 0.75rem
  xl: 1rem
  full: 9999px
spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  gutter: 16px
  margin-mobile: 16px
  margin-desktop: 24px
---

# Design System: LocoSpot

**Project ID:** 16941638573092750889

Colors come from the locoBike Team Library (`color/Blue/500` and the Harbour Go brand swatch). Fills below were sampled from the colour board. Where a swatch's printed hex disagreed with the fill, the fill wins. The library file also loads Noto Sans HK and Rubik.

## 1. Visual Theme & Atmosphere

LocoSpot is a daylight operations tool for opening a bike-parking spot. The office is a cockpit: a map on top, five department columns underneath, red used only when a task is in 預警. The field screen is a single column used outdoors, with one primary action pinned to the bottom. Proposal pages are three plain A4 sheets.

The canvas is **Blue Surface**, a barely-blue white, so the screen already belongs to LocoBike before any button appears. **Loco Blue** (`color/Blue/500`) is the only chrome accent. **Harbour Go** is a separate brand color, used for that brand's pin, frame, and plate, never for a LocoBike button. Interface copy is Traditional Chinese.

## 2. Color Palette & Roles

### Primary Foundation

- **Blue Surface** (#F4FCFF) — Page background. Library swatch `Blue Surface`.
- **Surface White** (#F8F8F8) — Cards, file rows, proposal sheets. Library `Surface` and `White` are this same value.
- **Charcoal Ink** (#141414) — Primary text. Library `Grey/800`, confirmed on the board.

### Accent & Interactive

- **Loco Blue** (#44B0E2) — `color/Blue/500`. Primary buttons, selected filters, focus rings, the LocoBike map pin, and the LocoBike photo frame. This is the Locobike brand color.
- **Deep Harbour Ink** (#112C39) — `Blue/800`. Text on a Loco Blue button. White on #44B0E2 does not clear contrast, so the label sits in this ink.
- **Button Blue** (#3384A9) — `Blue/600`. Pressed primary button.
- **Sky Line** (#69C0E8) — `Blue/400`. Hover wash behind a selected filter.
- **Harbour Go** (#7359A6) — Library brand swatch `Harbour Go`. Harbour Go map pin, photo frame, and the plate that reads 「Harbour Go」. White text on this purple.
- **Shared pin** — One pin split vertically. Loco Blue on the left, Harbour Go on the right.

`Blue/700` fill is #225871. The text printed on that swatch still says #112C39. Use the fill.

### Typography & Text Hierarchy

- **Charcoal Ink** (#141414) — Titles, spot names, task titles. `Grey/800`.
- **Steel Grey** (#515151) — Metadata, helpers, due dates. `Grey/500`, library label.
- **Hairline Grey** (#979797) — Borders between board columns and file rows. `Grey/300`, library label.
- **Mist Grey** (#B9B9B9) — Disabled text and placeholders. `Grey/100` and `Grey/200` share this label.

### Functional States

- **Alert Red** (#E76863) — 預警 border and the words 受阻. Library swatch `Red`. 2px border, card fill stays Surface White.
- **Rose** (#FF8D81) — `RoseOrange/500`, sampled. Soft error wash, not a second alert.
- **Rose Ink** (#402320) — `RoseOrange/800`, sampled. Text on the rose wash.
- **Teal** (#19B2A8) — `Teal/500` fill. A supporting water color in the library. It is not the Harbour Go brand.

### Library ramps

Sampled fills:

| Token | Fill |
| --- | --- |
| Blue/800 | #112C39 |
| Blue/700 | #225871 |
| Blue/600 | #3384A9 |
| Blue/500 | #44B0E2 |
| Blue/400 | #69C0E8 |
| Teal/800 | #062D2A |
| Teal/700 | #0D5954 |
| Teal/600 | #13857E |
| Teal/500 | #19B2A8 |
| Teal/400 | #47C1B9 |
| VNBlue/800 | #002437 |
| VNBlue/700 | #00496D |
| VNBlue/600 | #006DA3 |
| VNBlue/500 | #0091DA |
| VNBlue/400 | #33A7E1 |
| VNBlue/300 | #66BDE9 |
| RoseOrange/800 | #402320 |
| RoseOrange/700 | #804741 |
| RoseOrange/600 | #BF6A61 |
| RoseOrange/500 | #FF8D81 |
| RoseOrange/400 | #FFA49A |
| RoseOrange/300 | #FFBBB3 |
| Harbour Go | #7359A6 |
| Science Pet | #A04010 |
| Blue Surface | #F4FCFF |
| Surface, White | #F8F8F8 |

`Teal/700` down through `Teal/400` are labeled #062D2A on the swatch. Those labels are stale. `Blue/700` is labeled #112C39 and fills as #225871.

Named in the library, outside the grid that was sampled: `Green` #73CF55, `Orange` #E16036, `Yellow` #E76863, `Red` #E76863, `Grey/400` #747474, `Grey/600` #3D3D3D, `Grey/700` #292929, `Teal/100` #D1F0EE, `RoseOrange/100` #FFE8E6. `Blue/300` #8FD0EE, `Blue/200` #B4DFF3, and `Blue/100` #DAEFF9 are the printed labels. The lower rows were covered by Figma's own banner, so those three blues were not re-sampled.

VNBlue, Science Pet, Green, Orange, and Yellow are in the library for other Loco products. LocoSpot screens do not use them as chrome.

## 3. Typography Rules

The library file loads **Noto Sans HK** and **Rubik**. Chinese UI is Noto Sans HK at normal tracking. Rubik is for the capacity figure, spot codes, coordinates, money, and due dates. There is no separate mono family in the library.

### Hierarchy & Weights

- **Capacity figure:** Rubik 700, 40px. One number, label 「容量」 above it in Noto Sans HK 500, 12px, Steel Grey.
- **Screen title:** Noto Sans HK 500, 22px, Charcoal Ink.
- **Board card title:** Noto Sans HK 500, 14px. Spot code in Rubik 700, 14px.
- **Body:** Noto Sans HK 400, 16px, line height 24px. Proposal prose stays within 32 characters a line.
- **Meta:** Noto Sans HK 400, 12px, Steel Grey.

### Spacing Principles

Chinese tracking stays at 0. Do not tighten Chinese sentences. Vertical rhythm steps by 4px. A field control is 44px tall. An office control is 36px tall.

## 4. Component Stylings

### Buttons

- **Shape:** 8px radius (`0.5rem`). One primary button in each screen region.
- **Primary:** Loco Blue fill, Deep Harbour Ink label, 44px tall on the field shell. Pressed state uses Button Blue. No outer glow.
- **Secondary:** Surface White fill, 1px Hairline Grey border, Charcoal Ink label.
- **Harbour Go plate:** Harbour Go fill, white 「Harbour Go」 label. This plate sits on the survey photo. It is not a button.

### Cards & the handoff board

- **Task card:** Surface White, 1px Hairline Grey, 8px radius, no drop shadow. Status is the words 待辦, 進行中, 受阻, 已完成.
- **預警:** 2px Alert Red border. The border is the only looping motion, opacity 1 to 0.55 over 2.4s. The fill stays white.
- **File panel:** Rows split by a hairline. Label in Steel Grey, value in Charcoal Ink, figures in Rubik.

### Navigation

- **Office, wide:** No account chip on the demo set. Wordmark 「LocoSpot」.
- **Office, narrow:** Two segments, 「地圖」 and 「交接」. The selected segment is Loco Blue with Deep Harbour Ink text.
- **Field:** Single column. 「登出」 appears only on the full-system set.

### Inputs & Forms

Label above the field. Focus ring is 2px Loco Blue. Error text below the field in Alert Red. No floating labels. The signature canvas is Surface White, Hairline Grey, 160px tall, with a Charcoal Ink 2px stroke and the hint 「喺呢度簽署」.

### Brand frames and map

- **LocoBike frame:** 2px Loco Blue, plate 「LocoBike」 in Deep Harbour Ink on a Loco Blue ground.
- **Harbour Go frame:** 2px Harbour Go, plate 「Harbour Go」 in white.
- **共享區:** The two frames sit side by side. They do not change 容量.
- **Pins:** 16px. Loco Blue, Harbour Go, or the split shared pin. OpenStreetMap tiles stay their own colors. Attribution is Steel Grey.
- **QR:** Charcoal Ink on Surface White, path in Rubik.

## 5. Layout Principles

### Grid & Structure

Office content stops at 1440px. The wide office splits vertically: map 46% on top, handoff board below. Five columns, in order: Sourcing, IT, Ops, Patrol, 海濱巡邏大使. Field content stops at 480px. Proposal pages are three A4 sheets with a 24px gap and no app chrome inside the page.

### Whitespace Strategy

4px base unit. 16px page inset on the phone, 24px on the desktop. Board columns touch, separated by the hairline, because this is a cockpit rather than a gallery.

### Alignment & Visual Balance

Titles and forms are left aligned. The login and the partner signing page are one column, max 420px, not a campaign hero. The five department columns stay equal on a wide screen.

### Responsive Behavior & Touch

Below 768px the office becomes the two tabs. Every control is at least 44px on the phone. Nothing scrolls sideways except the five columns when the viewport is under 1100px.

## 6. Design System Notes for Stitch Generation

Apply this file as the project design system. Do not repeat hex values inside a screen prompt.

### Language to Use

Traditional Chinese for every label, button, and sentence. Spot names, amounts, and people come from `docs/full-system-spec.md`. Describe the UI as an operations console: map, board, file, field form, A4 proposal.

### Color References

Call the primary **Loco Blue** (#44B0E2), the button label **Deep Harbour Ink** (#112C39), the second brand **Harbour Go** (#7359A6), the page **Blue Surface** (#F4FCFF), the paper **Surface White** (#F8F8F8), and the alert **Alert Red** (#E76863).

### Component Prompts

- A primary button labeled 「確認合約」, Loco Blue with Deep Harbour Ink text, 8px corners.
- A task card for `LS-2404` with a 2px Alert Red border and the reason 「站牌尺寸未覆實」.
- A survey photo with a Harbour Go frame and a white 「Harbour Go」 plate. The capacity under the photo stays a Rubik figure.

### Incremental Iteration

Demo screens have no sign-in, signature, vision count, geofence write, IoT pairing, WhatsApp, site fee, or ride coupon. Those belong to the full-system screens only. Do not draw rider checkout, a wallet, a trust score, or a fine. Do not recolor OpenStreetMap.
