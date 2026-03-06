# Search Overlay Implementation Guide

## Overview
This search bar creates a full-page overlay that appears when clicked, allowing users to search through your products while maintaining your site's design aesthetic.

## Features
✓ Full-page overlay with blur background
✓ Real-time search as user types
✓ Popular search suggestions
✓ Responsive design (mobile & desktop)
✓ Matches your site's orange color scheme
✓ Smooth animations and transitions
✓ Escape key to close
✓ Click outside to close

## Integration Steps

### Step 1: Add HTML to Your Pages
Add the search overlay HTML to the end of your `<body>` tag (before closing `</body>`), in files where you want the search:
- index.html
- blog.html
- blog-post-*.html
- product.html
- Any other pages

Copy the content from `search-overlay-code.html`

### Step 2: Add CSS to Your Stylesheet
Add the CSS from `search-overlay-styles.css` to your `style.css` file.

You can either:
- Copy paste the content at the end of style.css
- Or link it as a separate stylesheet: `<link rel="stylesheet" href="search-overlay-styles.css">`

### Step 3: Add JavaScript to Your Script File
Add the JavaScript from `search-overlay-script.js` to your `script.js` file.

## How It Works

### Default Trigger
The search overlay automatically activates when clicking the search icon in your navbar. Make sure your search icon has the class `search-icon`.

### Manual Trigger
You can also open it programmatically:
```javascript
openSearchOverlay();        // Opens the search overlay
closeSearchOverlay();       // Closes the search overlay
performSearchOverlay();     // Performs search with current input
searchByTag(element);       // Search by clicking a suggestion tag
```

### Product Data
The script will automatically find products from:
1. A global `products` array (if you have one in script.js)
2. DOM elements with class `.product-card` or `.post-card`
3. Sample data (fallback)

### Customization Options

**Change Popular Search Tags:**
Edit the suggestion tags in the HTML section within the search overlay markup.

**Adjust Grid Columns:**
In the CSS, modify `.search-results-grid` grid-template-columns value:
```css
grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); /* default */
grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); /* larger items */
grid-template-columns: repeat(4, 1fr);                        /* fixed 4 columns */
```

**Change Colors:**
The overlay uses your CSS variables, but you can customize:
```css
--primary-orange: #f36f21;      /* Already used */
--text-dark: #1a1a1a;
--text-light: #ffffff;
```

**Modify Placeholder Text:**
In the HTML, change the input placeholder:
```html
placeholder="Search products by name, category, material..."
```

## Files Created

1. **search-overlay-code.html** - HTML markup (add to your pages)
2. **search-overlay-styles.css** - CSS styling (add to style.css)
3. **search-overlay-script.js** - JavaScript functionality (add to script.js)
4. **search-overlay-integration-guide.md** - This file

## Browser Compatibility
- Chrome/Edge: ✓
- Firefox: ✓
- Safari: ✓
- Mobile browsers: ✓

## Keyboard Shortcuts
- ESC: Close the search overlay
- Enter: Confirm search (already searches as you type)
- Arrow Keys: Navigate between results (optional enhancement)

## Mobile Optimization
The search overlay is fully responsive and includes special styling for:
- Touch-friendly buttons
- Adjusted grid layout on small screens
- Mobile-optimized input field
- Better spacing for mobile users

## Troubleshooting

**Search overlay doesn't open:**
- Make sure the HTML is added to your page
- Check that searchIcon element exists
- Verify JavaScript is loaded after HTML

**Results not showing:**
- Check that your products have the correct data structure
- Verify product names and categories match search terms
- Check browser console for errors

**Styling issues:**
- Make sure CSS is loaded after style.css
- Check for CSS specificity conflicts
- Clear browser cache

## Example Product Data Structure
The search expects products in this format:
```javascript
{
  id: 1,
  name: "Product Name",
  price: 1000000,
  cat: "category" or "bedroom",
  img: "image-url.jpg",
  category: "Category Name",
  material: "Wood", // Optional
  color: "Black"    // Optional
}
```

## Advanced: Custom Search Function
To modify search logic, edit the `getAllProducts()` function in `search-overlay-script.js`.

## Advanced: Product Click Handling
To navigate to product details, modify the `goToProduct()` function:
```javascript
function goToProduct(productId) {
  window.location.href = `product.html?id=${productId}`;
}
```

---

Need help? Check that all three files are properly integrated and CSS variables are available.
