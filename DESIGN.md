# Design Brief

## Direction
Premium Academic Confidence — A refined, trust-driven educational platform targeting aspiring JEE students with modern visual sophistication.

## Tone
Professional and aspirational without coldness. Deep indigo conveys intellectual rigor; emerald green introduces approachability and growth energy.

## Differentiation
Intentional zone hierarchy with visible surface separation creates structural clarity. Bold section headings paired with refined body type establish confidence and readability.

## Color Palette

| Token      | OKLCH          | Role                           |
|------------|----------------|--------------------------------|
| background | 0.99 0.005 265 | Off-white, cool undertone      |
| foreground | 0.15 0.01 265  | Deep ink, professional         |
| primary    | 0.4 0.18 265   | Deep indigo — trust, intellect |
| accent     | 0.55 0.16 145  | Emerald green — growth, energy |
| muted      | 0.94 0.01 265  | Subtle grey for section breaks  |

## Typography

- Display: Space Grotesk — modern, geometric, conveys methodical excellence
- Body: DM Sans — clean, highly readable, trusted for content delivery
- Scale: hero `text-5xl md:text-7xl font-bold tracking-tight`, h2 `text-3xl md:text-5xl font-bold tracking-tight`, label `text-sm font-semibold tracking-widest uppercase`, body `text-base`

## Elevation & Depth

Subtle shadows reinforce hierarchy. Primary shadow: `box-shadow: 0 2px 8px rgba(64,63,200,0.08)` for cards; elevated `0 8px 24px rgba(64,63,200,0.12)` for lifted surfaces.

## Structural Zones

| Zone    | Background        | Border                | Notes                           |
|---------|-------------------|----------------------|---------------------------------|
| Header  | bg-card           | border-b              | Elevated, distinct frame        |
| Hero    | bg-background     | —                     | Full-width with accent gradient |
| Content | alternating       | —                     | bg-background / bg-muted/20     |
| CTA     | bg-primary/10     | —                     | Subtle containment zones        |
| Footer  | bg-muted/50       | border-t              | Grounded, reduced visual weight |

## Spacing & Rhythm

Spacious section gaps (gap-12 md:gap-16) with balanced micro-spacing. Alternating content backgrounds create visual rhythm and reduce cognitive load.

## Component Patterns

- Buttons: bg-primary, text-primary-foreground, hover:opacity-90, rounded-lg
- Cards: bg-card, border border-border, shadow-subtle, rounded-lg
- Badges: bg-accent/10, text-accent, inline-block

## Motion

- Entrance: Subtle fade-in on scroll, 0.3s ease-out
- Hover: All interactive elements use transition-smooth (0.3s cubic-bezier)
- Decorative: Minimal — focus on confidence over performative motion

## Constraints

- No gradients on background (use layer separation instead)
- Accent color used sparingly for CTAs and achievement highlights
- All shadows inherit indigo tint — no neutral black shadows
- Typography scale enforces hierarchy through size and weight only

## Signature Detail

Emerald accent serves as visual breadcrumb for achievement pathways (results, CTA buttons, stat highlights) — a subtle but consistent signal of growth and success without overstatement.
