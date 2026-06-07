---
name: Clinical Intelligence System
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#434653'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#737784'
  outline-variant: '#c3c6d5'
  surface-tint: '#1d59c1'
  primary: '#003c90'
  on-primary: '#ffffff'
  primary-container: '#0f52ba'
  on-primary-container: '#bcceff'
  inverse-primary: '#b0c6ff'
  secondary: '#006b5f'
  on-secondary: '#ffffff'
  secondary-container: '#62fae3'
  on-secondary-container: '#007165'
  tertiary: '#324257'
  on-tertiary: '#ffffff'
  tertiary-container: '#49596f'
  on-tertiary-container: '#bfd0ea'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d9e2ff'
  primary-fixed-dim: '#b0c6ff'
  on-primary-fixed: '#001945'
  on-primary-fixed-variant: '#00419c'
  secondary-fixed: '#62fae3'
  secondary-fixed-dim: '#3cddc7'
  on-secondary-fixed: '#00201c'
  on-secondary-fixed-variant: '#005047'
  tertiary-fixed: '#d3e4fe'
  tertiary-fixed-dim: '#b7c8e1'
  on-tertiary-fixed: '#0b1c30'
  on-tertiary-fixed-variant: '#38485d'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
  code-snippet:
    fontFamily: Geist
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 80px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
---

## Brand & Style

This design system is engineered for a healthcare AI assistant that balances cutting-edge computational power with the empathetic clarity required in clinical environments. The brand personality is **Precise, Calm, and Human-Centric**.

The design style follows a **Modern Corporate** aesthetic with a lean toward **Minimalism**. It prioritizes extreme legibility and cognitive ease, utilizing generous whitespace to reduce user anxiety. High-tech elements are introduced through subtle glassmorphism and surgical-grade precision in alignment, ensuring the interface feels like a sophisticated tool rather than a generic application. The goal is to evoke a sense of absolute reliability and professional "quietness," allowing critical health data to remain the primary focus.

## Colors

The palette is rooted in "Clinical Blues" and "Medical Teals" to establish an immediate atmosphere of hygiene and expertise.

*   **Primary (Deep Sapphire):** Used for primary actions, navigation states, and brand-critical elements. It provides the "anchor" of trust.
*   **Secondary (Bright Teal):** Reserved for AI-driven insights, success states, and health-positive indicators. This color represents the "intelligence" layer of the UI.
*   **Neutral (Slate & Ice):** A range of cool grays and soft whites. Surfaces use a very slight blue tint (#F8FAFC) to avoid the sterile harshness of pure white while maintaining a laboratory-clean feel.
*   **Semantic Colors:** Red is used sparingly for alerts (#DC2626), and Amber for cautionary data (#D97706), both balanced with high desaturation to remain professional.

## Typography

The typography system relies on **Inter** for all primary communication due to its exceptional x-height and legibility in data-dense environments. **Geist** is introduced for labels, metadata, and technical readouts to provide a "high-tech" monospaced-adjacent feel that differentiates AI-generated values from human-readable prose.

Hierarchies are strictly enforced through weight and color (using Slate 900 for headings and Slate 600 for body text). Line heights are intentionally loose (1.5x for body) to ensure that even complex medical terminology is easily scannable and accessible.

## Layout & Spacing

The layout utilizes a **Fixed Grid** model for desktop to maintain a controlled, professional document-like feel, and a **Fluid Grid** for mobile devices.

*   **Grid:** A 12-column grid system with 24px gutters.
*   **Rhythm:** An 8px linear scale governs all padding and margins. 
*   **White Space:** Generous vertical rhythm is prioritized. Sections within a medical report or assistant chat should be separated by `lg` (48px) spacing to prevent information fatigue.
*   **Responsiveness:** On mobile, margins shrink to 16px. Sidebars collapse into a bottom-anchored navigation bar or a hamburger menu to keep the main interaction area focused on the dialogue or data visualization.

## Elevation & Depth

This design system uses **Tonal Layers** combined with **Ambient Shadows** to create a focused hierarchy without visual clutter.

1.  **Level 0 (Base):** The default background (#F8FAFC).
2.  **Level 1 (Cards/Surface):** Pure white (#FFFFFF) with a very soft, highly diffused shadow (8% opacity, 12px blur, 4px offset).
3.  **Level 2 (Modals/Popovers):** Pure white with a multi-layered shadow (12% opacity) and a subtle 1px stroke in Slate 100 to define edges against the background.
4.  **AI Glass Effect:** For AI suggestion bubbles or floating action bars, use a backdrop-blur (12px) with 80% opacity white and a secondary-color (Teal) inner glow (2px) to signify "active intelligence."

## Shapes

The shape language is **Rounded**, striking a balance between the friendliness of a modern app and the structure of a clinical tool. 

*   **Standard Elements:** Buttons, inputs, and small cards use a 0.5rem (8px) radius.
*   **Large Containers:** Main content areas and large diagnostic cards use 1rem (16px) for a softer, more modern presence.
*   **Chat Bubbles:** AI responses use a distinctive "asymmetric" rounding where the bottom-left corner is sharper to indicate origin, while user bubbles follow the standard 1rem rounding.

## Components

*   **Buttons:** Primary buttons use a solid Sapphire fill with white Inter Medium text. Secondary butStons use a Teal-tinted ghost style (transparent fill, Teal border).
*   **Inputs:** Fields are defined by a 1px Slate 200 border. On focus, the border transitions to Sapphire with a subtle 3px outer glow in 10% Sapphire.
*   **Chips:** Used for medical tags or categories. They feature a light Slate 100 background and Geist SemiBold text in Slate 700, using a pill-shape (full rounding).
*   **Cards:** Medical records or data summaries are housed in Level 1 Elevated cards with a subtle Teal top-border (2px) for AI-verified data.
*   **Status Indicators:** Small, pulsing dots are used next to "Live" AI processing labels. 
*   **Data Visualizations:** Charts should use the Primary, Secondary, and Tertiary colors. Avoid multi-colored rainbows; stick to shades of Blue and Teal to maintain clinical focus.