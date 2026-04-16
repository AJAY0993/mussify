# Design System Strategy: The Sonic Gallery

## 1. Overview & Creative North Star
**Creative North Star: "The Neon Curator"**
This design system moves away from the "utility-first" look of standard streaming platforms and towards a high-end, editorial experience. We treat every album and artist like a masterpiece in a digital gallery. By utilizing extreme contrast—deep blacks against electric, vibrant accents—we create a sense of depth and late-night sophistication. 

The interface breaks the "template" look through **intentional asymmetry**: playback controls aren't just centered; they are prioritized through scale. We leverage wide tracking, oversized display type, and layered surfaces to ensure the app feels like a premium physical device rather than a generic web page.

## 2. Colors & Tonal Depth
The palette is rooted in absolute darkness (`surface: #0e0e0e`) to allow the vibrant primary and secondary accents to "glow" as if they are light sources.

### The "No-Line" Rule
**Explicit Instruction:** Do not use 1px solid borders to define sections. Boundaries are created through background shifts. 
- Use `surface_container_low` for the main sidebar.
- Use `surface` for the primary content area.
- Use `surface_container_high` for hovering states or temporary panels.
Visual separation must be felt through tonal contrast, not drawn with lines.

### Surface Hierarchy & Nesting
Treat the UI as a series of nested, physical layers. 
- **Base Layer:** `surface` (#0e0e0e)
- **Secondary Logic Layers:** Use `surface_container` (#1a1a1a) for grouped content like playlist cards.
- **Interactive Layers:** Use `surface_container_highest` (#262626) to "lift" an element toward the user.

### The "Glass & Gradient" Rule
To evoke a high-end hardware feel, floating elements (like a minimized "Now Playing" bar) should use **Glassmorphism**:
- **Background:** `surface_variant` (#262626) at 70% opacity.
- **Effect:** 20px backdrop-blur.
- **Signature Texture:** Apply a subtle linear gradient from `primary` (#b1ffce) to `primary_container` (#00ffa3) at a 10% opacity overlay to give buttons a "lithium-ion" glow.

## 3. Typography
We use a dual-typeface system to balance technical precision with editorial flair.

*   **Display & Headlines (Plus Jakarta Sans):** Chosen for its modern, geometric curves. Use `display-lg` for artist names and `headline-md` for section titles. The high x-height ensures readability even at high contrast.
*   **Body & Titles (Manrope):** A workhorse font with a contemporary feel. Used for track listings and metadata. Manrope’s utilitarian nature balances the expressive Plus Jakarta Sans.
*   **The Hierarchy Logic:** 
    *   `display-lg`: The "Hero" (Artist names).
    *   `title-md`: The "Context" (Album titles).
    *   `label-md`: The "Data" (Timestamps, Bitrate info).

## 4. Elevation & Depth
In a dark theme, traditional shadows are often invisible. We use **Tonal Layering** and **Luminescence** instead.

*   **The Layering Principle:** Place a `surface_container_highest` card onto a `surface` background. The delta in lightness creates "lift" without a single drop shadow.
*   **Ambient Shadows:** If an element must float (e.g., a context menu), use a shadow color derived from `on_secondary_container` at 8% opacity with a 40px blur. This creates a "glow" rather than a shadow.
*   **The "Ghost Border" Fallback:** If accessibility requires a container edge, use `outline_variant` at 15% opacity. It should be felt, not seen.
*   **Active States:** Active tracks or selected menu items should never just change color. They should utilize the `primary` (#b1ffce) or `secondary` (#ac89ff) tokens to create a "vibrant active state" that feels energized.

## 5. Components

### Playback Controls (Signature Component)
- **Play/Pause:** The focal point. Use `primary_container` (#00ffa3) with an `on_primary_container` icon. No border. Use a `xl` (1.5rem) roundedness for a soft-rectangle "stadium" shape.
- **Seek Bar:** The track (background) is `surface_variant`. The progress (active) is a gradient from `primary` to `tertiary`. 

### Interaction Chips
- **Selection Chips:** Use `secondary_container` for the background and `on_secondary` for the text. Use `full` (9999px) roundedness.
- **Filter Chips:** Use `none` (0px) roundedness with `title-sm` typography to create a "brutalist" editorial look.

### The "Now Playing" Card
- **Layout:** Forbid dividers. Use 2rem (`xl` scale) of vertical whitespace between the album art and the track title.
- **Visuals:** Use a `lg` (1rem) corner radius. The background should be a subtle mesh gradient using `surface_container` and a hint of `secondary_dim`.

### Input Fields
- **Search:** `surface_container_lowest` background. No border. On focus, transition the background to `surface_container_high` and change the icon color to `primary`.

## 6. Do’s and Don’ts

### Do:
- **Do** use `primary` (#b1ffce) sparingly to highlight the most important action on the screen.
- **Do** use `letter-spacing: -0.02em` on `display-lg` type for a tighter, high-fashion look.
- **Do** lean into `surface_container_lowest` (#000000) for "deep" areas like the very bottom of a scrollable list.

### Don't:
- **Don't** use pure white (#ffffff) for long-form body text; use `on_surface_variant` (#adaaaa) to reduce eye strain.
- **Don't** use standard "Material" blue. Only use the provided `secondary` (#ac89ff) and `tertiary` (#88ebff) for accents.
- **Don't** add borders to cards. If the card isn't visible against the background, your `surface` tokens are incorrectly nested.