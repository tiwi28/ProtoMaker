# RoboSpark Brand Kit

## Brand Overview
RoboSpark is a robotics STEM kit subscription service for kids ages 8-14. The brand combines playful innovation with parent-trustworthy professionalism.

---

## 1. Logo System

### Primary Logo
The RoboSpark logo features a stylized circuit-node "R" icon with the wordmark.

**Logo Variants:**
- **Primary**: Full color on light backgrounds
- **Monochrome**: Single color for limited printing
- **Inverted**: White version for dark backgrounds

### Logo Usage Rules
- Minimum clear space: 1x icon height on all sides
- Minimum size: 32px height for digital, 0.5" for print
- Never stretch, distort, or recolor outside approved variants
- Never place on busy backgrounds without sufficient contrast

---

## 2. Color Palette

### Primary Colors

| Name | HEX | Usage |
|------|-----|-------|
| Deep Navy | `#1B1D3D` | Primary background, headers, footer |
| Sunset Yellow | `#F6B93B` | Primary CTA, accents, highlights |
| White | `#FFFFFF` | Text on dark, card backgrounds |

### Secondary Colors (Circuit Accents)

| Name | HEX | Usage |
|------|-----|-------|
| Circuit Blue | `#4FACFE` | Decorative lines, info states |
| Circuit Green | `#00E5A8` | Success, progress indicators |
| Circuit Pink | `#FF6FA3` | Highlights, featured items |

### Neutral Colors

| Name | HEX | Usage |
|------|-----|-------|
| Soft Lavender | `#B8C0FF` | Secondary text on dark |
| Light Navy | `#2A2E5F` | Secondary backgrounds, cards |
| Gray 100 | `#F4F6FF` | Light backgrounds, dashboard |
| Gray 200 | `#E2E5F5` | Borders, dividers |
| Gray 300 | `#9AA3C0` | Muted text, placeholders |

### Color Usage Patterns
- **Backgrounds**: Deep Navy (80%+), Light Navy (accents)
- **CTAs**: Sunset Yellow (primary), Circuit Green (secondary)
- **Text**: White (primary), Soft Lavender (secondary)
- **Decorative**: Circuit Blue/Green/Pink as thin lines/blocks only

---

## 3. Typography

### Font Families

**Headings: Nunito**
- Weights: 700-900
- Style: Rounded, friendly, modern
- Use: All headings, display text

**Body: Inter**
- Weights: 400-500
- Style: Clean, highly readable
- Use: Body text, paragraphs, UI labels

**Accent: Space Grotesk**
- Weights: 500-600
- Style: Geometric, technical
- Use: Labels, badges, nav links, uppercase text

### Type Scale

| Element | Size | Weight | Line Height | Letter Spacing |
|---------|------|--------|-------------|----------------|
| H1 | clamp(44px, 5vw, 72px) | 900 | 1.05 | -0.02em |
| H2 | clamp(34px, 3.6vw, 52px) | 800 | 1.1 | -0.01em |
| H3 | clamp(24px, 2.4vw, 32px) | 700 | 1.2 | 0 |
| H4 | 20px | 700 | 1.3 | 0 |
| Body Large | 18px | 400 | 1.6 | 0 |
| Body | 16px | 400 | 1.6 | 0 |
| Small | 14px | 400 | 1.5 | 0 |
| Caption | 12px | 500 | 1.4 | 0.02em |
| Label | 12px | 600 | 1.4 | 0.14em |

### Typography Rules
- Headlines: Sentence case, never all caps
- Labels/Tags: Uppercase with 0.14em letter-spacing
- Body: Max 75 characters per line for readability
- Line length: 45-75 characters optimal

---

## 4. UI Tokens

### Border Radius
- **Small**: 8px (buttons, inputs, badges)
- **Medium**: 18px (small cards, modals)
- **Large**: 28px (large cards, containers)
- **Full**: 9999px (pills, avatars)

### Shadows
- **Card**: `0 18px 40px rgba(0, 0, 0, 0.28)`
- **Button**: `0 4px 14px rgba(246, 185, 59, 0.35)` (yellow)
- **Dropdown**: `0 10px 40px rgba(0, 0, 0, 0.35)`
- **Focus**: `0 0 0 3px rgba(246, 185, 59, 0.4)`

### Spacing Scale
- **xs**: 4px
- **sm**: 8px
- **md**: 16px
- **lg**: 24px
- **xl**: 32px
- **2xl**: 48px
- **3xl**: 64px
- **4xl**: 96px

### Grid
- **Container Max Width**: 1280px
- **Gutter**: 24px (desktop), 16px (mobile)
- **Columns**: 12 (desktop), 4 (mobile)

---

## 5. Component Styles

### Buttons

**Primary Button**
- Background: Sunset Yellow (`#F6B93B`)
- Text: Deep Navy (`#1B1D3D`)
- Padding: 14px 28px
- Border Radius: 8px
- Font: Space Grotesk, 14px, 600, uppercase
- Letter Spacing: 0.08em
- Hover: translateY(-2px), scale(1.02)
- Active: translateY(0), scale(0.98)

**Secondary Button**
- Background: transparent
- Border: 2px solid White
- Text: White
- Same dimensions as primary
- Hover: Background White/10

**Ghost Button**
- Background: transparent
- Text: Soft Lavender
- Hover: Text White

### Cards

**Large Card**
- Background: White
- Border Radius: 28px
- Border: 3px solid (accent color)
- Shadow: Card shadow
- Padding: 0 (image) + 32px (content)

**Small Card**
- Background: Light Navy
- Border Radius: 18px
- Border: 2px solid (accent color)
- Padding: 24px

### Inputs

**Text Input**
- Background: Light Navy
- Border: 2px solid transparent
- Border Radius: 8px
- Padding: 14px 16px
- Text: White
- Placeholder: Gray 300
- Focus Border: Sunset Yellow

### Badges

**Status Badge**
- Padding: 6px 12px
- Border Radius: 9999px
- Font: Space Grotesk, 11px, 600, uppercase
- Letter Spacing: 0.1em

---

## 6. Iconography

### Style
- Line icons, 2px stroke
- Rounded caps and joins
- Monochrome or single accent color
- Consistent 24x24px viewbox

### Usage
- Use icons to enhance, not replace, text labels
- Maintain consistent sizing within contexts
- Ensure 44x44px touch targets on mobile

### Icon Library
- Lucide React (recommended)
- Custom icons for brand-specific elements

---

## 7. Imagery

### Photo Treatment
- Slightly desaturated
- Cool navy shadows
- Warm highlights
- Crisp edges and detail
- Subtle vignette (CSS)

### Illustration Style
- Flat, friendly geometric shapes
- Circuit-inspired line details
- Navy + yellow + green accent palette
- Clean lines, minimal shading

### Image Usage
- Hero: Child engaging with kit
- Product: Clean product photography
- Lifestyle: Natural, candid moments
- Dashboard: Clean UI mockups

---

## 8. Voice & Tone

### Brand Voice
- **Encouraging**: Celebrate curiosity and effort
- **Clear**: No jargon, parent-friendly explanations
- **Authentic**: Real outcomes, not overpromising
- **Playful**: Fun without being childish

### Writing Guidelines
- Use active voice
- Keep sentences under 20 words
- Address parents directly ("you")
- Show, don't tell (specific outcomes)

### Example Copy
- ✅ "Build real robots. One kit at a time."
- ✅ "Your child will learn to code by making things move."
- ❌ "Revolutionary STEM education platform"
- ❌ "Unlock your child's potential"

---

## 9. Do's and Don'ts

### Do
- Use plenty of whitespace
- Maintain consistent spacing
- Use accent colors sparingly
- Ensure sufficient contrast (WCAG AA)
- Keep layouts clean and organized

### Don't
- Use more than one accent color per card
- Place text on busy backgrounds
- Stretch or distort the logo
- Use competing CTA colors
- Overload with decorative elements

---

## 10. Social Media Templates

### Post Layouts

**Product Feature**
- Kit photo centered
- Title: Nunito Bold, 32px
- Caption: Inter, 16px
- CTA button at bottom

**Testimonial**
- Quote text large (Nunito, 28px)
- Parent name smaller (Inter, 14px)
- Subtle circuit pattern background

**Announcement**
- Bold headline
- Single accent color
- Minimal text, strong visual

### Dimensions
- Instagram Square: 1080x1080px
- Instagram Story: 1080x1920px
- Twitter: 1200x675px
- Facebook: 1200x630px
