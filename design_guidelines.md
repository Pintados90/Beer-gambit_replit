# Chess Tournament Manager Design Guidelines

## Design Approach
**Utility-Focused Design System Approach** - This application prioritizes functionality and ease of use for tournament management and gameplay. Following Material Design principles for clear information hierarchy and intuitive interactions.

## Core Design Elements

### Color Palette
**Light Mode:**
- Primary: 220 91% 50% (Chess blue)
- Secondary: 0 0% 20% (Dark gray for text)
- Background: 0 0% 98% (Off-white)
- Surface: 0 0% 100% (Pure white cards)
- Success: 120 60% 50% (Win green)
- Warning: 45 100% 60% (Draw orange)
- Error: 0 70% 50% (Loss red)

**Dark Mode:**
- Primary: 220 91% 60% (Lighter chess blue)
- Secondary: 0 0% 80% (Light gray text)
- Background: 220 13% 8% (Dark blue-gray)
- Surface: 220 13% 12% (Slightly lighter cards)
- Success/Warning/Error: Same hues with adjusted lightness for contrast

### Typography
- **Primary Font:** Inter (Google Fonts) - clean, readable sans-serif
- **Headers:** 600-700 weight, sizes from text-xl to text-3xl
- **Body:** 400-500 weight, text-sm to text-base
- **Monospace:** JetBrains Mono for timer display

### Layout System
**Tailwind spacing units:** 2, 4, 6, 8, 12, 16
- Consistent use of p-4, m-6, gap-4 throughout
- Component spacing: space-y-6 for forms
- Grid gaps: gap-8 for card layouts

### Component Library

**Navigation:**
- Clean tab-based navigation between Tournament Management and Live Game modes
- Breadcrumb navigation for multi-step processes

**Forms:**
- Card-based form sections with subtle shadows
- Input groups with clear labels and validation states
- Dropdown menus with search functionality for player selection
- Slider component for timer minutes with visual feedback

**Tournament Dashboard:**
- Data table with sorting and filtering capabilities
- Player statistics cards showing win/loss ratios
- Match history timeline with color-coded results

**Chess Interface:**
- 8x8 grid with alternating light (240 20% 95%) and dark (25 25% 25%) squares
- Drag-and-drop piece movement with hover states
- Captured pieces area with organized display
- Prominent timer display with start/pause/reset controls

**Interactive Elements:**
- Primary buttons with rounded corners (rounded-lg)
- Icon buttons for quick actions (play, pause, reset)
- Toast notifications for match saves and errors
- Modal dialogs for match confirmation

### Visual Hierarchy
- Clear section separation using whitespace and subtle borders
- Consistent card shadows (shadow-sm for subtle depth)
- Strategic use of color for status indicators (green/red/orange for win/loss/draw)
- Typography scale that guides user attention to primary actions

### User Experience Patterns
- Progressive disclosure: Show essential controls first, advanced options on demand
- Immediate feedback for all user actions
- Clear success/error states with appropriate messaging
- Responsive design optimizing for both desktop tournament management and tablet gameplay

**No animations** - Focus remains on functionality and quick interactions for tournament efficiency.