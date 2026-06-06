---
name: Sawad Portfolio
description: Industrial portfolio for Senior SDET Siddhant Jhaveri
colors:
  primary: "oklch(0.65 0.2 35)"
  neutral-bg: "oklch(0 0 0)"
  neutral-surface: "oklch(0.085 0.005 30)"
  neutral-muted: "oklch(0.12 0.008 30)"
  neutral-text: "oklch(1 0 0)"
  neutral-text-muted: "oklch(0.5 0.01 30)"
  secondary: "oklch(0.9 0.28 120)"
  destructive: "oklch(0.55 0.25 30)"
typography:
  display:
    fontFamily: "Satoshi, system-ui, sans-serif"
    fontWeight: 900
  body:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontWeight: 400
  label:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontWeight: 600
rounded:
  sm: "calc(0.75rem * 0.6)"
  md: "calc(0.75rem * 0.8)"
  lg: "0.75rem"
  xl: "calc(0.75rem * 1.4)"
  full: "9999px"
spacing:
  xs: "0.25rem"
  sm: "0.5rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2rem"
  section: "4rem"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.neutral-text}"
    rounded: "9999px"
    padding: "0.625rem 1.5rem"
  button-secondary:
    backgroundColor: "{colors.secondary}"
    textColor: "oklch(0 0 0)"
    rounded: "9999px"
    padding: "0.625rem 1.5rem"
  card-default:
    backgroundColor: "{colors.neutral-surface}"
    textColor: "{colors.neutral-text}"
    rounded: "{rounded.xl}"
  input-default:
    backgroundColor: "oklch(1 1 1 / 0.05)"
    textColor: "{colors.neutral-text}"
    rounded: "{rounded.lg}"
---

# Design System: Sawad Portfolio

## 1. Overview

**Creative North Star: "The Instrument Panel"**

A cockpit or industrial control panel at night: true-black canvas, backlit signal colors that mean something, precision-engineered spacing, and every control exactly where you expect it. Nothing decorative. Every visual element carries information or affords action — the same ethos an SDET brings to test infrastructure.

This system explicitly rejects: glassmorphism, gradient text, SaaS template tropes (hero metrics, eyebrow kickers, numbered section markers), side-stripe borders, card grids that repeat identically, and any motion without purpose. The portfolio IS the proof: its quality demonstrates the owner's engineering rigor before a single line of a resume is read.

**Key Characteristics:**
- High contrast: true black (`oklch(0 0 0)`) with white text, lit by orange and lime accents
- Machined precision: sharp spacing rhythm, intentional motion, no decorative elements
- Signal colors: orange = primary action / highlight, lime = secondary / complementary accent, red = destructive / alert
- Dark-ambient: the interface recedes; content and accent colors advance
- Reduced motion as a first-class system, not an afterthought

## 2. Colors

Two accent colors on a void-black field. Orange is the voice, lime is the counterpoint, red is the exception.

### Primary
- **Signal Orange** (`oklch(0.65 0.2 35)` / approx `#F46C38`): Primary actions, active navigation indicator, focus rings, stat values, hover states. Used sparingly so it retains signal value — roughly 5-10% of any screen.

### Secondary
- **High-Vis Lime** (`oklch(0.9 0.28 120)` / approx `#C5FF41`): Secondary accent, alternative CTAs, badge backgrounds when text needs black-on-lime for contrast. Complements orange without competing.

### Tertiary
- **Alert Red** (`oklch(0.55 0.25 30)` / approx `#FF2600`): Destructive actions, form validation errors, delete operations only. Never decorative.

### Neutral
- **Void Black** (`oklch(0 0 0)` / `#000000`): Page background, the foundational canvas.
- **Graphite Surface** (`oklch(0.085 0.005 30)` / near-black): Card and container backgrounds. Imperceptibly warm-tinted for depth against true black.
- **Deep Muted** (`oklch(0.12 0.008 30)`): Hover surfaces, muted container backgrounds, sidebar accent.
- **White** (`oklch(1 0 0)`): Body text, headings, primary-foreground text.
- **Steel Gray** (`oklch(0.5 0.01 30)`): Muted/secondary text, metadata, placeholder text. Maintains 4.5:1 contrast against Void Black.
- **Border Dim** (`oklch(0.7 0.01 30 / 0.2)`): Subtle borders and separators. Low opacity keeps them present without competing.

### Named Rules
**The Signal-Color Rule.** Only one accent color dominates per context. Orange and lime never appear in equal measure on the same surface. When orange is primary, lime is a badge or counterpoint; never 50/50.

**The Orange-Is-For-Rare-Use Rule.** Signal Orange covers ≤10% of any viewport. Its rarity is the point — when it appears, the eye knows something matters.

## 3. Typography

**Display Font:** Satoshi (with system-ui, sans-serif fallback)
**Body Font:** Poppins (with system-ui, sans-serif fallback)

**Character:** Satoshi brings a sharp, geometric, slightly compressed industrial feel to headings — it reads as engineered and deliberate. Poppins handles body copy with generous openness, creating breathing room against the tight display face. The pairing is contrast via geometry: Satoshi is compact and angular, Poppins is round and airy.

### Hierarchy
- **Display** (ExtraBold 800 / clamp(3rem, 6vw, 4.5rem) / 1.1): Hero headlines. All-caps for maximum impact. Used on the home page title stack and section headers. Tracking: -0.02em.
- **Title** (Bold 700 / 1.25rem / 1.3): Card titles, project names, section headings within components.
- **Body** (Normal 400 / clamp(0.875rem, 1.5vw, 1rem) / 1.6): Paragraphs, descriptions, running text. Max line length: 65ch.
- **Label** (Medium 500 / 0.75rem, 0.875rem / 1.3): Stat labels, metadata (dates, read times), input labels, button text. Smaller for precision.
- **Caption** (Normal 400 / 0.75rem / 1.4): Footer text, secondary metadata. Lowest in hierarchy.

### Named Rules
**The All-Caps Display Rule.** Display headings are set in uppercase with -0.02em tracking. This is the only place uppercase is used. No all-caps in body copy, labels, or buttons.

## 4. Elevation

The system uses **tonal layering**, not shadows. Depth is conveyed through lightness steps against the true-black background: Void Black (background) → Graphite Surface (cards) → Deep Muted (hover). No drop shadows on any surface; the layered light-to-dark creates all the hierarchy needed.

Hover states lift via a lightness change to `oklch(0.12 0.008 30)` plus a subtle ring-opacity increase, not through shadow or translateY. The one exception is clickable elements like buttons and cards: they may translateY(-2px) on hover as a motion cue, but no shadow is added.

### Named Rules
**The No-Shadow Rule.** No `box-shadow` on any surface, including cards, modals, and navigation. Depth is tonal via background lightness, not simulated via shadow. This keeps the interface feeling machined and precise, not soft or floating.

## 5. Components

### Buttons
- **Shape:** Fully rounded (`border-radius: 9999px`).
- **Primary:** Signal Orange background, white text, 0.625rem 1.5rem padding. Hover: 2px translateY(-2px), background darkens (hover:bg `oklch(0.58 0.2 35)`). Disabled: 50% opacity.
- **Secondary / Ghost:** Ghost buttons are transparent with white/10 border on dark surfaces, text unchanged. Hover adds the Deep Muted background. No shadow in any state.
- **Icon buttons:** Same radius, `size-10` dimensions, ghost treatment. Hover adds Deep Muted bg.

### Cards / Containers
- **Corner Style:** Generous but not extreme — `rounded-xl` (16.8px).
- **Background:** Graphite Surface (`oklch(0.085 0.005 30)`) with a `1px` border at `Border Dim` opacity. Hover lifts to Deep Muted background and increases border opacity.
- **No shadow.** Depth is purely tonal.
- **Internal padding:** `1rem` (p-4) for compact rows, `1.5rem` (p-6) for feature cards.

### Inputs / Fields
- **Style:** Transparent background (`bg-white/5`) with `1px` Border Dim border, rounded-lg (12px).
- **Focus:** Border shifts to Signal Orange, plus a 3px ring at `ring-primary/50`.
- **Placeholder:** Steel Gray (`oklch(0.5 0.01 30)`) — meets 4.5:1 contrast against the input background.
- **Error:** Border shifts to Alert Red via the error state; error text appears below in Alert Red at 0.75rem.
- **Textarea:** Same treatment, with 100px minimum height and vertical resize.

### Navigation
- **Desktop:** Fixed right-side vertical rail, rounded-2xl, white/10 border, black/60 background with `backdrop-blur-lg`. Icons at 16px, label at 10px below. Active state: Signal Orange icon/text with a white/5 background pill. Hover: text transitions from gray-400 to white.
- **Mobile:** Hamburger trigger top-right opens a Sheet (right-side drawer). Black/90 background, white/10 border. Menu items use the same active/hover color logic as desktop.
- **LayoutId animation:** Active indicator uses `layoutId="activeNav"` for a smooth spring transition between items.

### Separator
- Horizontal rule at `border-white/10` (`oklch(0.7 0.01 30 / 0.2)`), full width. Animated entrance via scaleX from origin-left on scroll into view.

### Section Headers
- Two-line stacked format: top line in white (foreground), bottom line in Steel Gray (muted-foreground). Both at the same size (3xl-4xl), ExtraBold, uppercase. Creates a distinctive signature rhythm for the portfolio.

### Stats Row (Hero)
- Number in Signal Orange (3xl-4xl, Bold), label in Steel Gray (xs, normal). Side-by-side layout with 2-3 stat pairs. Never more than 3.

### Cursor Follower
- Small 8px Signal Orange dot, `mix-blend-difference`, spring physics. Only activates on `pointer: fine` devices. Entirely disabled on reduced motion.

### Scroll Progress Bar
- 2px Signal Orange bar at the very top of the viewport, `z-[100]`. Spring physics driven by scroll progress.

## 6. Do's and Don'ts

### Do:
- **Do** use Signal Orange sparingly (≤10% of any viewport) so it retains its signal meaning.
- **Do** use the stacked two-line section header pattern (white / muted) for section identity.
- **Do** use tonal layering (Void Black → Graphite Surface → Deep Muted) instead of shadows.
- **Do** use `prefers-reduced-motion` as a first-class system path — every animated component has a static fallback.
- **Do** keep body text at ≥4.5:1 contrast against its background.
- **Do** use Satoshi for display / headings and Poppins for body copy — the geometric versus humanist contrast is intentional.
- **Do** cap body text line length at 65ch for readability.

### Don't:
- **Don't** use gradient text (`background-clip: text` with a gradient).
- **Don't** use glassmorphism as decoration — no blurred glass cards or frosted backgrounds.
- **Don't** use `box-shadow` on any surface — depth is tonal, not simulated.
- **Don't** use side-stripe borders (`border-left` > 1px as accent).
- **Don't** use the hero-metric template pattern (big number / small label on every section).
- **Don't** put tiny uppercase tracked eyebrows above every section ("ABOUT" / "PROCESS" / "PRICING").
- **Don't** use numbered section markers (01 / 02 / 03) as default scaffolding.
- **Don't** exceed 6rem (~96px) on hero/display headings.
- **Don't** use all-caps in body copy, labels, or buttons — only display headings.
- **Don't** use `repeating-linear-gradient` stripe backgrounds.
- **Don't** animate layout properties — stick to transform and opacity.
- **Don't** use `border-radius: 24px+` on cards or sections — cards top out at rounded-xl (16.8px).
