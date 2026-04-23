# Design System Strategy: Kinetic Precision

## 1. Overview & Creative North Star
**Creative North Star: "The Kinetic Gallery"**

This design system rejects the cluttered, "spreadsheet-heavy" legacy of fitness management software. Instead, we adopt a "Kinetic Gallery" approach: treating data as art and the user interface as a high-performance engine. We move beyond the "standard template" by utilizing intentional asymmetry—placing high-energy metrics against vast expanses of white space—to create a sense of focused power.

The system is built on the tension between **Deep Charcoal (`#2f2e2f`)** and an **Electric Primary Green (`#006b15`)**. By stripping away traditional UI chrome (lines, boxes, and heavy headers), we reduce cognitive load and allow the athlete's performance data to breathe. The experience should feel like a premium, quiet weight room at 5:00 AM: professional, ready, and hyper-focused.

## 2. Colors & Surface Philosophy
We define space through tonal transitions rather than structural lines.

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders for sectioning or containment. Boundaries are defined strictly through background color shifts. 
- Use `surface` (`#f9f6f7`) for the global canvas.
- Use `surface-container-low` (`#f3f0f1`) to define secondary content zones.
- Use `surface-container-highest` (`#dfdcde`) for interactive elements that need to pop against the background.

### Surface Hierarchy & Nesting
Think of the UI as a physical stack of premium materials.
- **Base Layer:** `surface` (The foundation).
- **Secondary Layer:** `surface-container` (For grouping related data).
- **Interactive Layer:** `surface-container-lowest` (Pure white `#ffffff`) for cards or inputs to create a "lifted" feel without using a shadow.

### The "Glass & Gradient" Rule
To inject "soul" into the minimalist aesthetic:
- **Floating Elements:** Use `surface-container-lowest` with an 80% opacity and a `24px` backdrop blur for navigation rails or floating action menus.
- **Energy Gradients:** For primary CTAs or high-performance "Success" states, transition from `primary` (`#006b15`) to `primary-container` (`#00fc40`) at a 135-degree angle. This mimics the movement of light across performance gear.

## 3. Typography
The system uses a dual-font strategy to balance editorial sophistication with functional clarity.

- **The Voice (Manrope):** Used for `display` and `headline` scales. Manrope’s geometric but open structure feels high-tech and "high-performance." Use `display-lg` (3.5rem) for hero metrics (e.g., "Total Revenue" or "Active Members") to make data feel monumental.
- **The Engine (Inter):** Used for `title`, `body`, and `label` scales. Inter is the workhorse. Its high x-height ensures readability in fast-paced gym environments.
- **Intentional Contrast:** Pair a `headline-lg` in `on-surface` (`#2f2e2f`) with a `label-md` in `primary` (`#006b15`) to create a clear focal point for actions.

## 4. Elevation & Depth
We achieve hierarchy through **Tonal Layering**, not shadows.

- **The Layering Principle:** To "lift" a card, do not reach for a drop shadow. Instead, place a `surface-container-lowest` (`#ffffff`) card onto a `surface-container-low` (`#f3f0f1`) background. The subtle 3% shift in luminance provides all the separation needed for a clean, professional look.
- **Ambient Shadows:** Only use shadows for "Temporary" elements (Modals, Tooltips). Use a diffuse blur (32px), 4% opacity, using a tint of `on-surface` (`#2f2e2f`) to ensure the shadow feels like a natural lighting effect.
- **The "Ghost Border" Fallback:** For accessibility in high-glare environments (gym floors), use a `1px` stroke of `outline-variant` (`#afacad`) at **15% opacity**. It should be felt, not seen.

## 5. Components

### Buttons
- **Primary:** Gradient from `primary` to `primary-dim`. No border. Text color: `on-primary` (`#d1ffc6`).
- **Secondary:** `secondary-container` background with `on-secondary-container` text.
- **Tertiary:** No background. Bold `label-md` text in `primary`.

### Cards & Lists
- **The Divider Ban:** Lists must never use horizontal lines. Separate list items using `12px` of vertical whitespace and a background hover state of `surface-container-high`.
- **Member Cards:** Use `surface-container-lowest` with a `lg` (0.5rem) corner radius. Place the member's status (Active/Inactive) in a `tertiary-container` chip for high-contrast visibility.

### Input Fields
- **State-Driven:** Inputs should use `surface-container-highest` as a base. Upon focus, the background shifts to `surface-container-lowest` with a `2px` "Ghost Border" of `primary`.
- **Labels:** Always use `label-md` in `on-surface-variant` positioned 8px above the input—never placeholder text alone.

### Interactive "Metric" Chips
- Use for quick-view stats (e.g., "Gym Capacity: 85%"). Background: `tertiary-container` (`#0eeafd`); Text: `on-tertiary-container` (`#005159`).

## 6. Do's and Don'ts

### Do
- **Do** prioritize white space. If a screen feels "busy," increase the padding between sections rather than adding a border.
- **Do** use `primary` sparingly. It is an "Electric Accent"; if it covers more than 10% of the screen, its impact is lost.
- **Do** use `inverse_surface` (`#0e0e0f`) for dark-mode-style "Power Moments," such as a high-performance dashboard view.

### Don't
- **Don't** use pure black `#000000`. Use `on-surface` (`#2f2e2f`) to maintain a premium, charcoal-toned depth.
- **Don't** use standard "Success" greens. Our `primary` is our success color; using another green creates visual "vibration."
- **Don't** use `sm` (0.125rem) corner radii for large containers. Reserve `sm` for checkboxes; use `lg` (0.5rem) or `xl` (0.75rem) for cards to soften the brutalism of the charcoal palette.