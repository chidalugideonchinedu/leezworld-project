# Search Overlay - Visual Layout & Features

## Layout Structure

```
┌─────────────────────────────────────────────────────────────────┐
│  SEARCH OVERLAY (Full Page)                                  ✕  │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  🔍  [Search products...]                                │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                   │
│  Popular Searches                                                 │
│  [Sofa] [Bed Frame] [Dining Table] [Office Chair] [Decor]      │
│                                                                   │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐             │
│  │              │ │              │ │              │             │
│  │   Product    │ │   Product    │ │   Product    │             │
│  │   Image      │ │   Image      │ │   Image      │             │
│  │              │ │              │ │              │             │
│  ├──────────────┤ ├──────────────┤ ├──────────────┤             │
│  │ Living Room  │ │ Bedroom      │ │ Dining       │             │
│  │ Velvet Sofa  │ │ Royal Bed    │ │ Marble Table │             │
│  │ ₦1,200,000   │ │ ₦850,000     │ │ ₦2,100,000   │             │
│  └──────────────┘ └──────────────┘ └──────────────┘             │
│                                                                   │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐             │
│  │ [more items] │ │ [more items] │ │ [more items] │             │
│  └──────────────┘ └──────────────┘ └──────────────┘             │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

## Design Features

### Color Scheme
- **Background**: Semi-transparent white with blur effect
- **Input Border**: Your primary orange (#f36f21)
- **Text**: Dark gray (#1a1a1a)
- **Hover Effect**: Orange highlighting with lift animation

### Typography
- **Font**: Inter (same as your site)
- **Search Input**: 1.1rem, Regular weight
- **Category Labels**: Small caps, orange color, uppercase
- **Product Names**: 1rem, Semi-bold
- **Prices**: 1.1rem, Bold, orange

### Interactions

**Search Input**
- Focuses when overlay opens (auto-focus)
- Real-time search as user types
- Placeholder text guides user

**Suggestion Tags**
- Clickable to search by category
- Scale up and change color on hover
- Shows popular/trending categories

**Result Cards**
- Grid layout, responsive (4 columns → 2 columns → 1 column)
- Hover effect: Lifts up with shadow
- Click to navigate to product

**Close Methods**
1. Click the X button (top right)
2. Press ESC key
3. Click outside the content area
4. Smooth fadeout animation

### Responsive Behavior

**Desktop (1200px+)**
- 4 columns of products
- Large search input
- Full suggestions grid

**Tablet (768px - 1200px)**
- 3 columns of products
- Standard search input
- Compact suggestions

**Mobile (< 768px)**
- 2 columns of products
- Full-width search input with padding
- Stacked suggestions
- Large touch-friendly close button

## Color Palette Used

```
Primary Orange (Your Brand):  #f36f21
Text Dark:                    #1a1a1a
Text Light/White:             #ffffff
Background Light:             #f9f9f9
Suggested/Neutral:            #f0f0f0
Muted/Gray:                   #999999
```

## Animation Timings

- Overlay fade in/out: 0.3s ease
- Close button hover: 0.2s ease
- Card hover: 0.3s ease
- Result cards lift: -8px with shadow transition

## Accessibility Features

✓ Keyboard navigation (ESC to close)
✓ Focus management (auto-focus on open)
✓ Semantic HTML structure
✓ ARIA labels for screen readers
✓ High contrast colors
✓ Clear visual feedback on interactions

## Performance Optimizations

✓ Uses CSS transitions (GPU accelerated)
✓ Backdrop blur uses CSS filter
✓ Z-index layering: 5000 for overlay, 10 for close btn
✓ Lazy loading compatible
✓ Mobile-optimized touch targets (50px minimum)

## Browser Support

| Browser | Support | Notes |
|---------|---------|-------|
| Chrome  | ✓       | Full support |
| Firefox | ✓       | Full support |
| Safari  | ✓       | Full support (iOS 15+) |
| Edge    | ✓       | Full support |
| IE 11   | ⚠️      | Partial (no backdrop-filter) |

## CSS Variables Dependency

The overlay relies on these CSS variables from your style.css:
```css
--primary-orange: #f36f21
--text-dark: #1a1a1a
--text-light: #ffffff
--bg-light: #f9f9f9
--font-main: 'Inter', sans-serif
```

If you're missing these variables, the overlay will still work with fallback colors.

## Z-Index Scale

```
Search Overlay Content: Z-index 5000
Search Close Button:    Z-index 10 (relative to content)
Previous Navbar:        Z-index 100
Previous Cart Sidebar:  Z-index 4000
```

This ensures the search overlay appears above everything on the page.
