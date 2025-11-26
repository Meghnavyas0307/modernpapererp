# Design Guidelines: Modern Paper ERP System - Premium Edition

## Design Approach

**Selected Framework**: Modern Premium Design with Glassmorphism + Material Design + Neon Color Palette

**Justification**: As a professional manufacturing ERP system, we combine cutting-edge glassmorphic design with vibrant neon colors for a premium SaaS aesthetic. Inspired by Stripe, Salesforce, and Monday.com, featuring smooth animations, gradient backgrounds, and sophisticated visual hierarchy.

## Core Design Elements

### Color Palette (Neon Premium)

**Primary Colors**:
- Neon Blue: #2196F3 (210° 100% 48%)
- Purple: #8E44AD (260° 85% 60%)
- Teal: #1ABC9C (180° 90% 48%)
- Gold: #F39C12 (46° 100% 50%)
- Emerald: #2ECC71 (139° 77% 45%)

**Visual Effects**:
- Glassmorphism with 16px blur, 80% opacity backgrounds
- Gradient borders and text gradients
- Soft shadows (0 4px 15px with color tints)
- Neon glow effects on hover

### Typography Hierarchy

**Font Family**: Poppins or Inter via Google Fonts CDN (premium, modern)
- **Headings**: 
  - Page titles: text-2xl font-semibold
  - Section headers: text-lg font-semibold
  - Card titles: text-base font-medium
- **Body Text**: text-sm for general content, text-xs for secondary information
- **Data Tables**: text-sm font-mono for numerical data (quantities, prices, SKUs)
- **Labels**: text-xs font-medium uppercase tracking-wide for form labels

### Layout System

**Spacing Units**: Use Tailwind units of 1, 2, 4, 6, and 8 consistently
- Component padding: p-4 to p-6
- Section gaps: gap-4 to gap-6
- Card margins: m-4
- Table cell padding: p-2

**Grid Structure**:
- Sidebar navigation: Fixed 64 width (w-64)
- Main content area: Full remaining width with max-w-7xl centered
- Dashboard cards: 3-column grid (grid-cols-3) for KPIs, 2-column (grid-cols-2) for charts
- Forms: Single column with max-w-2xl for readability

### Component Library

**Navigation**:
- Fixed left sidebar with company logo at top (h-16 header)
- Vertical module list with icons from Heroicons
- Collapsible sub-menus for nested sections
- Active state indicator on current module

**Dashboard Components**:
- KPI cards with large numbers (text-3xl font-bold) and trend indicators
- Quick action buttons in top-right (+ New Order, + New Batch)
- Recent activity feed with timestamps
- Production status overview with progress bars

**Data Tables**:
- Sticky headers for long scrolls
- Alternating row treatment for readability
- Action buttons (Edit, View, Delete) in rightmost column
- Sortable column headers with sort indicators
- Pagination controls at bottom (showing "1-25 of 234 items")
- Search and filter controls above table

**Forms**:
- Clear field groupings with subtle dividers
- Input fields: Full-width with consistent h-10 height
- Required field indicators
- Inline validation messages
- Submit/Cancel button group right-aligned at bottom
- Multi-step forms with progress indicator at top

**Modal Overlays**:
- Max-width modal (max-w-2xl) centered on screen
- Backdrop with subtle blur
- Close button (×) in top-right
- Action buttons at bottom (Cancel left, Primary right)

**Status Indicators**:
- Pills/badges for order status (Pending, In Production, Completed)
- Dot indicators for inventory levels (In Stock, Low Stock, Out of Stock)
- Progress bars for production batch completion

**Data Visualization**:
- Line charts for production trends
- Bar charts for inventory by product type
- Donut charts for order distribution
- Use Chart.js or Recharts library

### Module-Specific Layouts

**Inventory Management**:
- Split view: Product list (left 2/5) + Details panel (right 3/5)
- Stock level warnings with icon indicators
- Quick filters for product categories

**Production Planning**:
- Calendar/timeline view for job scheduling
- Machine assignment grid showing capacity
- Batch details card with specifications (GSM, ply count, dimensions)

**Sales Orders**:
- Customer search autocomplete at top
- Order line items table with quantity/price calculations
- Delivery scheduling date picker
- Order summary sidebar showing totals

**Quality Control**:
- Batch testing checklist with pass/fail toggles
- Photo upload for defect documentation
- Compliance certificate generation

### Responsive Behavior

**Desktop (primary target)**:
- Full sidebar visible
- Multi-column layouts for efficiency
- Detailed data tables with all columns

**Tablet**:
- Collapsible sidebar (hamburger menu)
- 2-column grid maximum
- Horizontal scroll for wide tables

**Mobile**:
- Bottom navigation bar for key modules
- Single column layouts
- Simplified card views replacing tables

### Interactions

**Navigation**: Instant module switching with subtle loading states
**Forms**: Autosave indicators, clear field focus states
**Tables**: Click row to view details, select checkboxes for bulk actions
**Animations**: Minimal - only for loading states and transitions (no decorative motion)

## Critical Implementation Notes

- Prioritize data density and scanning efficiency over whitespace
- Maintain consistent table structures across all modules
- Use monospace fonts for SKUs, batch numbers, and numerical data
- Implement keyboard shortcuts for power users (/, Ctrl+K for search)
- Show contextual help tooltips on hover for complex fields
- Display user role and permissions in header
- Include timestamp/user tracking on all records

This ERP system emphasizes clarity, efficiency, and data accessibility for manufacturing operations staff.