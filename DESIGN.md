---
name: Vibrant Memory
colors:
  surface: '#fcf8ff'
  surface-dim: '#dbd8e4'
  surface-bright: '#fcf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f2fe'
  surface-container: '#efecf8'
  surface-container-high: '#e9e6f3'
  surface-container-highest: '#e4e1ed'
  on-surface: '#1b1b23'
  on-surface-variant: '#464554'
  inverse-surface: '#303038'
  inverse-on-surface: '#f2effb'
  outline: '#767586'
  outline-variant: '#c7c4d7'
  surface-tint: '#494bd6'
  primary: '#4648d4'
  on-primary: '#ffffff'
  primary-container: '#6063ee'
  on-primary-container: '#fffbff'
  inverse-primary: '#c0c1ff'
  secondary: '#006b5f'
  on-secondary: '#ffffff'
  secondary-container: '#62fae3'
  on-secondary-container: '#007165'
  tertiary: '#904900'
  on-tertiary: '#ffffff'
  tertiary-container: '#b55d00'
  on-tertiary-container: '#fffbff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e1e0ff'
  primary-fixed-dim: '#c0c1ff'
  on-primary-fixed: '#07006c'
  on-primary-fixed-variant: '#2f2ebe'
  secondary-fixed: '#62fae3'
  secondary-fixed-dim: '#3cddc7'
  on-secondary-fixed: '#00201c'
  on-secondary-fixed-variant: '#005047'
  tertiary-fixed: '#ffdcc5'
  tertiary-fixed-dim: '#ffb783'
  on-tertiary-fixed: '#301400'
  on-tertiary-fixed-variant: '#703700'
  background: '#fcf8ff'
  on-background: '#1b1b23'
  surface-variant: '#e4e1ed'
typography:
  display-lg:
    fontFamily: Quicksand
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Quicksand
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-md:
    fontFamily: Quicksand
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Quicksand
    fontSize: 18px
    fontWeight: '500'
    lineHeight: 28px
  body-md:
    fontFamily: Quicksand
    fontSize: 16px
    fontWeight: '500'
    lineHeight: 24px
  label-caps:
    fontFamily: Quicksand
    fontSize: 14px
    fontWeight: '700'
    lineHeight: 20px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-padding: 24px
  card-gap-desktop: 24px
  card-gap-mobile: 12px
  section-margin: 48px
---

## Brand & Style
The design system is centered on joy, cognitive engagement, and a playful spirit. It targets a broad demographic ranging from children to seniors, necessitating a UI that is high-contrast, legible, and physically intuitive. 

The aesthetic is **Modern Playful**, merging minimalism with high-energy accents. It leverages spacious layouts to reduce cognitive load, allowing the vibrant card colors to act as the primary visual interest. The emotional response should be one of "optimistic focus"—clean enough to concentrate, yet vibrant enough to feel like a premium game.

## Colors
The palette uses a dominant **Bright Indigo** for systemic elements (buttons, navigation, UI headers). The game mechanics utilize a tri-tone accent system:
- **Teal (#2DD4BF):** Used for success states and half of the card pool.
- **Amber (#F59E0B):** Used for warnings or specific card categories.
- **Rose (#F43F5E):** Used for high-energy interactions and secondary card sets.

The background is a crisp, off-white neutral to ensure the vibrant colors pop without causing eye strain during long play sessions.

## Typography
This design system utilizes **Quicksand** exclusively to maintain a soft, approachable character. The rounded terminals of the typeface mirror the large corner radii of the UI components. 

- **Display styles** are reserved for game titles, scores, and "Game Over" screens.
- **Body styles** prioritize legibility with generous line heights.
- **Label styles** use increased tracking (letter spacing) and bold weights to clearly define game metadata like "Timer" or "Moves."

## Layout & Spacing
The layout follows a **Fluid Grid** approach within a max-width container of 1200px. The game board uses a CSS Grid system that dynamically adjusts columns based on the difficulty level (e.g., 4x4, 6x6).

- **Desktop:** 24px gutters between cards to provide breathing room.
- **Mobile:** Gutters shrink to 12px to maximize card surface area.
- **Safe Areas:** A minimum of 24px padding is maintained at the viewport edges to ensure the game remains playable on edge-to-edge mobile screens.

## Elevation & Depth
Depth is communicated through **Ambient Shadows** that are soft, diffused, and slightly tinted with the primary Indigo hue to avoid "dirty" grey shadows.

1.  **Resting State (Cards):** Low elevation (4px blur) to suggest a flat surface.
2.  **Hover State:** Medium elevation (12px blur) with a slight upward translation (-4px) to indicate interactivity.
3.  **Modals/Overlays:** High elevation (32px blur, 10% opacity) to isolate game results from the board.
4.  **Pressed State:** Zero elevation or an inner-shadow effect to simulate the card being pushed into the surface.

## Shapes
The design system uses a **Rounded (2)** philosophy. This high corner radius (0.5rem base) reinforces the friendly, safe nature of the brand.
- **Cards:** Use `rounded-xl` (1.5rem / 24px) to create a "token" or "tile" feel.
- **Buttons:** Use pill-shaped (full radius) for primary actions to distinguish them from the rectangular cards.
- **Selection Indicators:** Use soft, 8px radii for focus states.

## Components

### Memory Cards
The central component of the design system.
- **Back (Hidden):** Features a geometric pattern using the Primary Indigo color. 
- **Front (Revealed):** White surface with a large central icon/illustration in Teal, Amber, or Rose.
- **Matched State:** Card opacity reduces to 60%, and a small "Checkmark" icon appears in the top-right corner. A subtle green glow (Teal) is applied to the border.

### Buttons
- **Primary:** Solid Indigo background with White text. Uses a bounce animation on hover.
- **Secondary:** Outlined Indigo with a 2px border.

### Scoreboard / Stats
Displayed in a persistent header or sidebar. Uses "Surface-container" styling (White background, light shadow) with large, bold typography for the "Current Score."

### Success Modal
Triggered upon game completion. Uses a backdrop blur (Glassmorphism) over the game board, with a centered card displaying the final time and move count. Includes a large, high-energy primary button for "Play Again."