
# 🍕 Pizza AR Placement App — UI/UX Design System Documentation

## 1. Design Philosophy

The interface follows a warm premium editorial restaurant-style aesthetic emphasizing:

- elegance
- trust
- clarity
- spatial realism
- minimal cognitive load

Design tone:

Premium • Warm • Editorial • Human-centered • Minimal interactive friction

---

## 2. Color System

### Primary Palette

| Role | Color | HEX |
|------|------|-----|
Primary Background | Cream Beige | #F5EFE6 |
Primary Accent | Deep Maroon | #7A1E1E |
CTA Accent | Warm Red | #C44536 |
Text Primary | Dark Brown | #2C1A12 |
Text Secondary | Muted Brown | #6B4F4F |

### Supporting Palette

| Role | Color | HEX |
|------|------|-----|
Divider | Soft Beige | #E6DED4 |
Hover CTA | Darker Red | #9F3326 |
Card Background | Off-White | #FAF7F2 |
Overlay | Semi Transparent Brown | rgba(44,26,18,0.5) |

### AR Interaction Color Logic

| Element | Color |
|--------|------|
Placement indicator | Warm Red |
Anchor confirmation | Deep Maroon |
Neutral UI panels | Cream |
Inactive state | Soft Beige |

---

## 3. Typography System

### Heading Font

Recommended:

Playfair Display  
or  
Cormorant Garamond

| Element | Size |
|--------|------|
Hero Title | 64px |
Section Title | 42px |
Subheading | 28px |

### Body Font

Recommended:

Inter  
or  
Poppins

| Element | Size |
|--------|------|
Body text | 16px |
Buttons | 14px |
Labels | 13px |

---

## 4. Layout Grid System

Desktop:

- 12-column layout
- Max width: 1200px
- Gutter: 24px
- Margin: 64px

Mobile:

- 4-column layout
- 16px gutter
- 20px margin

---

## 5. Spacing System

| Token | Value |
|------|------|
XS | 8px |
S | 16px |
M | 24px |
L | 40px |
XL | 64px |

---

## 6. Button System

### Primary Button

Usage examples:

- Reserve Placement
- Start AR View
- Place Pizza

| Property | Value |
|---------|------|
Background | Warm Red |
Text | White |
Radius | 28px |
Padding | 12px 24px |

Hover:

Darken by 8%

### Secondary Button

| Property | Value |
|---------|------|
Border | Maroon |
Text | Maroon |
Background | Transparent |

Usage:

- Reset Placement
- Change Model
- Rotate Object

---

## 7. Card Components

Used for:

- model selector
- AR instructions
- interaction hints

Style:

- background: off-white
- radius: 16px
- shadow: subtle elevation
- padding: 24px

---

## 8. Navigation System

Structure:

Logo • Menu • Start AR button • Help icon

Layout:

Left: Logo  
Center: Navigation  
Right: CTA

Navigation tone:

Minimal and distraction-free

---

## 9. AR Interaction UI Layer

Recommended overlay elements:

| Element | Purpose |
|--------|---------|
Placement indicator dot | surface detection |
Rotate slider | object adjustment |
Scale slider | resizing |
Reset button | reposition |

Placement:

Bottom floating toolbar

Example:

[ Reset ] [ Rotate ] [ Scale ]

---

## 10. Visual Hierarchy Model

Hierarchy structure:

Hero message  
↓  
Primary CTA  
↓  
AR activation  
↓  
Model placement  
↓  
Adjustment controls

Users should always understand the next action clearly.

---

## 11. Iconography Style

Recommended:

Outline icons • Thin stroke weight • Minimal fill

Examples:

- camera icon
- rotate icon
- scale icon
- reset icon
- placement icon

Suggested libraries:

Lucide  
Feather Icons  
Heroicons

---

## 12. Motion Design Guidelines

| Interaction | Duration |
|------------|---------|
Button hover | 150ms |
Panel open | 220ms |
Model placement | 300ms |

Purpose:

Maintain premium interaction feel without slowing workflow

---

## 13. Accessibility Strategy

| Feature | Rule |
|--------|------|
Contrast ratio | ≥ 4.5 |
Touch target | ≥ 44px |
Font minimum | 16px |
Color independence | avoid color-only indicators |

---

## 14. Responsive Behavior

| Device | Width |
|-------|------|
Mobile | <768px |
Tablet | 768–1024px |
Desktop | 1024px+ |

Priority:

Mobile-first AR experience


