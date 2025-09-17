# AI Coding Agent Instructions for zableserver.net

## Project Overview
This is a minimalist landing page featuring a collapsible side panel navigation system. The project emphasizes clean, modern design with clear separation of concerns across HTML, CSS, and JavaScript.

## Architecture & Components

### Layout Structure
- Root layout in `index.html` with two main components:
  - `.side-nav`: Collapsible navigation panel
  - `.main-content`: Content area with swappable panels

### Key Design Patterns
1. **CSS Variables**
   - Core theme values defined in `:root` in `styles.css`
   - Example: `--nav-width`, `--nav-bg`, `--transition-speed`
   - Update these for consistent theming changes

2. **Panel System**
   - Each panel defined in HTML with matching navigation item
   - Panels activated via data attributes: `data-panel="panelId"`
   - See `index.html` for panel structure example

3. **Navigation State**
   - Active states managed via `.active` class
   - Panel visibility controlled by JavaScript event listeners
   - State changes handled in `main.js`

## Project Conventions

### CSS Organization
- BEM-like naming: `block__element--modifier`
- CSS custom properties for theming
- Transitions use `var(--transition-speed)` for consistency

### JavaScript Patterns
- Event handling centralized in `DOMContentLoaded`
- Panel switching uses data attributes for mapping
- Class toggling for state management

### HTML Structure
- Semantic HTML with `nav`, `main`, and SVG icons
- Panels use consistent structure:
```html
<div class="panel" id="panelId">
    <h1>Title</h1>
    <p>Content</p>
</div>
```

## Development Workflow
1. Add new panels in `index.html`
2. Create matching navigation items with appropriate icons
3. Styles automatically apply from existing CSS
4. No build process - edit files directly

## Common Tasks

### Adding a New Section
1. Add panel HTML in `main-content`
2. Add navigation button with icon in `nav-items`
3. Panel visibility handled automatically by existing JS

### Customizing Theme
Update CSS variables in `styles.css` `:root` section for global changes:
```css
:root {
    --nav-bg: #your-color;
    --nav-width: your-width;
}
```