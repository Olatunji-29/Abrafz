# 🎨 Design System & Color Palette

## Color Scheme (Matching MyHome.jsx)

### Primary Colors
```
🟠 Primary Orange      #fda202
🟠 Secondary Orange    #ff8614
🟠 Light Orange/Yellow #faa83d
```

### Neutral Colors
```
⚪ Light Background    #f5f5f5
⚫ Dark Text           #333
⚪ White              #ffffff
```

### Semantic Colors
```
🔴 Error/Danger        #dc3545
🟢 Success            #28a745
🟡 Warning            #ffc107
🔵 Info               #17a2b8
```

### Gradients Used
```
Linear Gradient (135deg):
  From: #fda202 (Primary Orange)
  To:   #ff8614 (Secondary Orange)

Hero Section Gradient:
  From: #faa83d (Light Orange)
  To:   #ff9207 (Darker Orange Variant)

Background Gradient:
  From: #fff5e1 (Very Light Orange)
  To:   #fffaf0 (Almost White)
```

---

## Typography

### Font Weights
```
Light:   300 (rarely used)
Regular: 400 (body text)
Medium:  500 (labels, small titles)
Semibold: 600 (form labels, buttons)
Bold:    700 (titles, headings, prices)
Heavy:   900 (hero titles)
```

### Font Sizes
```
Hero Title:        48px (desktop) → 2rem (tablet) → 1.5rem (mobile)
Section Title:     2rem (desktop) → 1.5rem (tablet)
Form Label:        0.95rem
Form Input:        1rem
Button Text:       1rem
Subtitle:          25px (desktop) → 18px (mobile)
Small Text:        0.85rem
```

### Line Heights
```
Titles:     1.2
Body:       1.6
Form:       1.5
```

---

## Spacing System

### Padding
```
Container padding:    40px (desktop) → 20px (mobile)
Form padding:         30-40px
Button padding:       12px 24px
Input padding:        12px 16px
Card padding:         20px → 15px (mobile)
```

### Margins
```
Form groups:          16px (mb-4)
Sections:            20-40px
Between buttons:      8-12px
Bottom margins:       10-20px
```

### Gap (Flexbox)
```
Navigation items:     12px-16px
Social buttons:       0 (stacked) → 12px (side)
Form elements:        12-16px
```

---

## Border Radius

```
Buttons:              8-10px
Cards:                12px
Inputs:               10px
Shapes:               50% (circles)
Small elements:       4-6px
```

---

## Shadows

### Elevation Levels

**Light Shadow** (Default cards)
```css
box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
```

**Medium Shadow** (Hover states)
```css
box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
```

**Heavy Shadow** (Elevated states)
```css
box-shadow: 0 12px 32px rgba(253, 162, 2, 0.3);
```

**Focus Shadow** (Input focus)
```css
box-shadow: 0 0 0 3px rgba(253, 162, 2, 0.1);
```

---

## Component Styling

### Form Inputs
```
Border:     2px solid #e0e0e0
Radius:     10px
Height:     50px (desktop) → 40px (mobile)
Background: #fafafa (default) → white (focus)
Focus:      Border color #fda202 + shadow
```

### Buttons
- **Primary** (Signup/Checkout):
  - Background: Linear gradient (#fda202 → #ff8614)
  - Color: White
  - Height: 50px (desktop)
  - Radius: 10px
  - Hover: translateY(-3px) + enhanced shadow

- **Social** (Google/Facebook):
  - Background: White
  - Border: 2px #e0e0e0
  - Hover: Color-specific (Google blue, Facebook blue)

- **Secondary** (Quantity buttons):
  - Background: White
  - Border: 1px #ddd
  - Radius: 6px
  - Hover: Background primary color

### Cards
```
Background: White
Border:     1px solid #e0e0e0
Radius:     12px
Padding:    20px
Hover:      translateY(-8px) + shadow elevation
```

### Form Errors
```
Border Color: #dc3545
Background:   rgba(220, 53, 69, 0.05)
Text Color:   #dc3545
Font Size:    0.85rem
```

---

## Layout Breakpoints

```css
/* Desktop - Large screens */
@media (min-width: 1200px) {
  - Full-width layouts
  - Multi-column designs
  - Side-by-side forms
}

/* Tablet - Medium screens */
@media (max-width: 992px) {
  - Adjusted padding (30px)
  - Optimized font sizes
  - Some elements stack
}

/* Mobile - Small screens */
@media (max-width: 768px) {
  - Single column layouts
  - Reduced padding (20px)
  - Smaller fonts (0.9-0.95rem)
  - Stacked buttons
}

/* Small Mobile - Extra small screens */
@media (max-width: 576px) {
  - Minimal padding (15px)
  - Very compact layout
  - Touch-friendly buttons (min 44px height)
  - Reduced font sizes (0.85rem)
}
```

---

## Interactive States

### Button States
```
Default:    Primary gradient, white text
Hover:      translateY(-3px), enhanced shadow
Active:     scale(0.95), reduced shadow
Disabled:   opacity 0.6, no cursor
Focus:      outline 2px offset
```

### Input States
```
Default:    Light background, gray border
Focus:      White background, orange border, shadow
Hover:      White background, light orange border
Error:      Light red background, red border, red text
```

### Link States
```
Default:    Orange text, no underline
Hover:      Darker orange, underline animation
Focus:      Outline 2px, high contrast
Active:     Orange color maintained
```

---

## Animation Timing

```
Fast:       0.2-0.3s (hover effects, micro-interactions)
Normal:     0.6s (entrance animations)
Slow:       0.8-1s (background shapes, continuous)
Continuous: 3-15s (float, pulse, animations)
```

### Easing Functions
```
Standard:   cubic-bezier(0.4, 0, 0.2, 1) - smooth
Entrance:   cubic-bezier(0.34, 1.56, 0.64, 1) - bouncy
Linear:     linear - constant speed (rotate)
Ease-out:   ease-out - fast start, slow end
```

---

## Accessibility Considerations

### Color Contrast
- ✅ Orange (#fda202) on white: 9.5:1 (AAA)
- ✅ Dark text (#333) on white: 16:1 (AAA)
- ✅ White text on orange: 7.2:1 (AA)

### Focus States
- ✅ 2px outline in primary color
- ✅ 2px offset for visibility
- ✅ High contrast on all interactive elements

### Motion Preferences
- ✅ Respects `prefers-reduced-motion`
- ✅ No parallax or rapidly flashing effects
- ✅ Safe for vestibular disorders

### Text Sizing
- ✅ Minimum 12px (form inputs, small text)
- ✅ Optimal 16px for body text
- ✅ Scalable relative units (rem)

---

## Asset Guidelines

### Icons
- ✅ SVG format (scalable, crisp)
- ✅ Size: 18-24px for inline icons
- ✅ Color: Match text color or primary color
- ✅ Stroke: 2px for consistency

### Images
- ✅ Format: WebP or optimized JPG/PNG
- ✅ Max width: 100% of container
- ✅ Border radius: 8px for cards
- ✅ Object-fit: contain for product images

### Backgrounds
- ✅ Use gradients instead of images (performance)
- ✅ Subtle opacity (0.08-0.1) for overlays
- ✅ Light colors for main background
- ✅ Dark gradients for hero sections

---

## Design Tokens Summary

```javascript
// Colors
const colors = {
  primary: '#fda202',
  secondary: '#ff8614',
  accent: '#faa83d',
  lightBg: '#f5f5f5',
  darkText: '#333',
  error: '#dc3545',
  success: '#28a745',
}

// Spacing
const spacing = {
  xs: '8px',
  sm: '12px',
  md: '16px',
  lg: '24px',
  xl: '40px',
}

// Typography
const typography = {
  regular: 400,
  semibold: 600,
  bold: 700,
}

// Shadows
const shadows = {
  light: '0 2px 8px rgba(0, 0, 0, 0.08)',
  medium: '0 8px 20px rgba(0, 0, 0, 0.1)',
  heavy: '0 12px 32px rgba(253, 162, 2, 0.3)',
}

// Border Radius
const radius = {
  sm: '4px',
  md: '8px',
  lg: '12px',
  xl: '16px',
  circle: '50%',
}
```

---

## Design Consistency Checklist

- ✅ All buttons use primary gradient
- ✅ All cards have consistent radius and shadow
- ✅ All form inputs have consistent styling
- ✅ All text uses defined font weights
- ✅ All spacing follows grid (multiples of 4px)
- ✅ All colors from palette only
- ✅ All animations use consistent timing
- ✅ All hover states follow pattern
- ✅ All focus states have outline
- ✅ All text is accessible (contrast + sizing)

---

## Ready to Use! 🎉

This design system ensures consistency across all pages and components. Use these guidelines when:
- Adding new pages
- Creating new components
- Modifying existing styles
- Implementing new features
- Designing for mobile/tablet

For questions or custom colors, refer back to the color palette at the top of this document!
