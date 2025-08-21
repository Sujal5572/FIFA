# Figma Components Inventory

## Component Library Structure

### 1. Cards
```
Base Card:
- Master component with white background
- 10px border radius
- 1px border (#e5e7eb)
- 16px padding (adjustable)

Card Variants:
├── Default (gray-50 background)
├── Active (blue-50 background, blue-200 border)
├── Completed (green-50 background, green-200 border)
├── Error (red-50 background, red-200 border)
└── Header Card (white background, 24px padding)
```

### 2. Buttons
```
Primary Button:
- Base: 36px height, #030213 background
- States: Default, Hover, Disabled
- Variants: Small (32px), Medium (36px), Large (40px)

Secondary Button:
- Base: 36px height, transparent background, #030213 border
- States: Default, Hover, Disabled
- Same size variants as Primary
```

### 3. Badges
```
Number Badge:
- 32px circle
- Border: 1px solid #e5e7eb
- Center-aligned text
- Variants: 1-10 (for step numbers)

Status Badge:
- Auto-width
- 6px padding horizontal, 2px vertical
- Variants: Secondary, Success (200 OK), Outline
```

### 4. Icons
```
Status Icons (16px):
├── CheckCircle (green-600)
├── Clock (blue-600)
├── AlertCircle (red-600)
└── Send (current color)

Action Icons (16px):
├── Play
├── RotateCcw
└── Send
```

### 5. Progress Components
```
Progress Bar:
- Container: Full width, 8px height, gray-200 background
- Fill: Dynamic width, 8px height, blue-600 background
- Border radius: 4px

Progress Text:
- Small text (14px)
- Format: "Progress: 45%"
```

### 6. Table Components
```
Table Container:
- White background
- 10px border radius
- 1px border (#e5e7eb)

Table Header:
- Gray-50 background
- Medium weight text (500)
- 12px padding

Table Cell:
- 12px padding
- Bottom border: 1px solid #f3f4f6
- Variants: Regular, Bold (for winner column)
```

### 7. Form Elements
```
Tab Container:
- 2-column grid
- Gap: 0

Tab Button:
- Auto-fit width
- 8px padding
- States: Active (gray-100), Inactive, Disabled
- Border radius: 6px 6px 0 0
```

### 8. Code Display
```
Code Block:
- Gray-50 background (#f9fafb)
- 1px border (#e5e7eb)
- 6px border radius
- 8px padding
- Monospace font, 12px
- Max-height with scrollbar
```

## Layout Templates

### 1. Main Dashboard
```
Container:
- Max-width: 1152px
- Padding: 24px
- Background: Gray-50

Grid (Desktop):
- 2 columns
- Gap: 24px
- Left: 1fr, Right: 1fr

Grid (Mobile):
- 1 column
- Full width stacking
```

### 2. Step Flow Layout
```
Vertical Stack:
- Gap: 12px
- Full width
- Auto-layout: Vertical
- Align: Left
```

### 3. Header Layout
```
Horizontal Layout:
- Auto-layout: Horizontal
- Gap: 16px
- Align: Center
- Distribute: Space between

Progress Section:
- Flex: 1
- Min-width: 200px
```

## Design Tokens for Figma

### Color Tokens
```
Primary:
├── primary-900: #030213
├── primary-foreground: #ffffff
└── primary-background: #f8fafc

Status Colors:
├── success-600: #22c55e
├── success-50: #f0fdf4
├── success-200: #bbf7d0
├── info-600: #3b82f6
├── info-50: #eff6ff
├── info-200: #bfdbfe
├── error-600: #ef4444
├── error-50: #fef2f2
├── error-200: #fecaca
├── neutral-500: #6b7280
├── neutral-50: #f9fafb
└── neutral-200: #e5e7eb
```

### Typography Tokens
```
Headings:
├── h1: 24px/36px, Weight 500
├── h2: 20px/30px, Weight 500
├── h3: 18px/28px, Weight 500
└── h4: 16px/24px, Weight 500

Body:
├── body-lg: 16px/24px, Weight 400
├── body-sm: 14px/20px, Weight 400
└── body-xs: 12px/16px, Weight 400

Interactive:
├── button: 16px/24px, Weight 500
└── label: 16px/24px, Weight 500
```

### Spacing Tokens
```
Space Scale:
├── xs: 4px
├── sm: 8px
├── md: 12px
├── lg: 16px
├── xl: 24px
├── 2xl: 32px
├── 3xl: 48px
└── 4xl: 64px
```

### Border Radius Tokens
```
Radius Scale:
├── sm: 6px
├── md: 8px
├── lg: 10px
├── xl: 14px
└── full: 9999px
```

## Animation Specifications

### Timing Functions
```
Ease: cubic-bezier(0.4, 0, 0.2, 1)
Ease-in: cubic-bezier(0.4, 0, 1, 1)
Ease-out: cubic-bezier(0, 0, 0.2, 1)
```

### Duration Scale
```
Fast: 150ms
Normal: 200ms
Slow: 300ms
Slower: 500ms
Process Step: 1500ms
```

### Motion Patterns
```
Progress Bar Fill:
- Property: width
- Duration: 200ms
- Easing: ease-out

Card State Change:
- Property: background-color, border-color
- Duration: 200ms
- Easing: ease

Loading Spinner:
- Property: transform (rotate)
- Duration: 1000ms
- Easing: linear
- Iteration: infinite
```

## Figma Setup Instructions

1. **Create Color Styles**
   - Import all color tokens as Figma color styles
   - Organize by category (Primary, Status, Neutral)

2. **Create Text Styles**
   - Set up typography hierarchy
   - Include line-height and font-weight

3. **Build Component Library**
   - Start with base components (Card, Button, Badge)
   - Create variants for different states
   - Use auto-layout for flexible components

4. **Set Up Layout Grids**
   - Desktop: 2-column grid, 24px gutter
   - Mobile: Single column, 16px margins

5. **Create Page Templates**
   - Dashboard layout
   - Component documentation
   - Responsive breakpoints

This inventory provides everything needed to recreate the application design accurately in Figma.