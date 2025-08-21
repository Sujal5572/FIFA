# FIFA World Cup Data Extraction Flowchart - Design Specification

## Overview
This document provides a comprehensive design specification for the FIFA World Cup Data Extraction Flowchart application, enabling accurate recreation in Figma or other design tools.

## Design System

### Colors
```
Primary Colors:
- Background: #ffffff (Light) / oklch(0.145 0 0) (Dark)
- Foreground: oklch(0.145 0 0) (Light) / oklch(0.985 0 0) (Dark)
- Primary: #030213 (Light) / oklch(0.985 0 0) (Dark)

Status Colors:
- Success/Completed: #22c55e (Green-600)
- Active/In Progress: #3b82f6 (Blue-600)
- Error: #ef4444 (Red-600)
- Pending: #6b7280 (Gray-500)

Background Variants:
- Completed State: #f0fdf4 (Green-50) with #bbf7d0 border (Green-200)
- Active State: #eff6ff (Blue-50) with #bfdbfe border (Blue-200)
- Error State: #fef2f2 (Red-50) with #fecaca border (Red-200)
- Pending State: #f9fafb (Gray-50) with #e5e7eb border (Gray-200)
```

### Typography
```
Base font-size: 14px

Hierarchy:
- h1: 24px, Medium weight (500)
- h2: 20px, Medium weight (500)
- h3: 18px, Medium weight (500)
- h4: 16px, Medium weight (500)
- Body: 16px, Normal weight (400)
- Small text: 14px, Normal weight (400)
- Extra small: 12px, Normal weight (400)
```

### Spacing
```
Padding/Margins:
- xs: 4px
- sm: 8px
- md: 12px
- lg: 16px
- xl: 24px
- 2xl: 32px

Container max-width: 1152px (6xl)
```

### Border Radius
```
- Small: 6px (calc(10px - 4px))
- Medium: 8px (calc(10px - 2px))
- Large: 10px (default radius)
- XL: 14px (calc(10px + 4px))
- Full: 9999px (circular)
```

## Layout Structure

### Main Container
```
- Container: Max-width 1152px, centered
- Padding: 24px
- Background: Gray-50 (#f9fafb)
- Responsive: Full width on mobile, max-width on desktop
```

### Grid Layout
```
Desktop (lg and up):
- 2-column grid
- Gap: 24px
- Left column: Process steps
- Right column: Data display and API panel

Mobile:
- Single column
- Full width stacking
```

## Component Specifications

### 1. Header Card
```
Dimensions: Full width
Background: White
Border: 1px solid #e5e7eb
Border-radius: 10px
Padding: 24px
Shadow: Subtle shadow

Content:
- Title: "FIFA World Cup Data Extraction Flowchart" (h1)
- Button row with 16px gap:
  - Start Process button (Primary)
  - Reset button (Outline)
  - Progress bar with percentage
```

### 2. Flowchart Step Card
```
Dimensions: Full width
Background: Dynamic based on status
Border: 1px solid (color varies by status)
Border-radius: 10px
Padding: 16px
Shadow: None

Layout:
- Flexbox horizontal
- Gap: 12px
- Items aligned to start

Left section:
- Step number badge (32px circle)
- Status icon (16px)

Right section:
- Title (h3, varies by shape)
- Description (14px, muted)
- Input/Output labels (12px)
```

### 3. Shape Variations
```
Rectangle: Standard rounded corners (10px)
Oval: Fully rounded (border-radius: 9999px)
Diamond: 45-degree rotation, aspect-ratio: 1:1
```

### 4. Progress Bar
```
Height: 8px
Background: #e5e7eb
Fill: #3b82f6
Border-radius: 4px
Animation: Smooth transition
```

### 5. Data Table
```
Background: White
Border: 1px solid #e5e7eb
Border-radius: 10px

Headers:
- Background: #f9fafb
- Font-weight: Medium (500)
- Padding: 12px

Cells:
- Padding: 12px
- Border-bottom: 1px solid #f3f4f6
- Winner column: Font-weight Medium (500)
```

### 6. API Request Panel
```
Background: White
Border: 1px solid #e5e7eb
Border-radius: 10px
Padding: 24px header, 16px content

Tabs:
- 2-column grid
- Active tab: Background #f3f4f6
- Disabled tab: Opacity 50%

Code blocks:
- Background: #f9fafb
- Border: 1px solid #e5e7eb
- Font: Monospace, 12px
- Padding: 8px
- Max-height with scroll: 80px (headers), 128px (body)
```

## Interactive States

### Buttons
```
Primary Button:
- Default: #030213 background, white text
- Hover: Slight opacity change
- Disabled: Gray background, reduced opacity

Outline Button:
- Default: Transparent background, #030213 border
- Hover: Light gray background
- Disabled: Gray border and text
```

### Card States
```
Pending: Gray-50 background, gray-200 border
Active: Blue-50 background, blue-200 border, subtle pulse
Completed: Green-50 background, green-200 border
Error: Red-50 background, red-200 border
```

## Animations
```
Step transitions: 1.5 second delay between steps
Progress bar: Smooth width transition
Loading spinner: Continuous rotation
Status icons: Instant appearance
Card state changes: 200ms ease transition
```

## Responsive Breakpoints
```
Mobile: < 1024px (single column)
Desktop: ≥ 1024px (two columns)
```

## Icons Used
```
- Play: Lucide React (16px)
- RotateCcw: Lucide React (16px)
- CheckCircle: Lucide React (16px, green-600)
- Clock: Lucide React (16px, blue-600)
- AlertCircle: Lucide React (16px, red-600)
- Send: Lucide React (16px)
```

## Data Structure
```
FIFA World Cup Finals (First 10):
1. 1930 - Uruguay def. Argentina (4–2)
2. 1934 - Italy def. Czechoslovakia (2–1)
3. 1938 - Italy def. Hungary (4–2)
4. 1950 - Uruguay def. Brazil (2–1)
5. 1954 - West Germany def. Hungary (3–2)
6. 1958 - Brazil def. Sweden (5–2)
7. 1962 - Brazil def. Czechoslovakia (3–1)
8. 1966 - England def. West Germany (4–2)
9. 1970 - Brazil def. Italy (4–1)
10. 1974 - West Germany def. Netherlands (2–1)
```

## Figma Recreation Notes
```
1. Create component library with card variations
2. Use auto-layout for flexible spacing
3. Create component variants for different step states
4. Use constraints for responsive behavior
5. Create symbol library for icons and buttons
6. Use color styles for consistent theming
7. Create text styles for typography hierarchy
```