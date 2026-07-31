# Kule Sekuwa Corner - Brand Guidelines & Technical Blueprint

## Brand Identity & Logo Concept

### Brand Essence
Kule Sekuwa Corner blends rustic, authentic open-fire culinary traditions with a sleek, minimalist aesthetic. The brand evokes warmth, heritage, and contemporary comfort.

### Logo Concept: "The Ember & Arc"
- **Visual Icon**: Minimalist geometric fusion of an ascending flame/ember combined with a curved dining dome, represented through precise line weights
- **Primary Header Font**: Cinzel or Playfair Display (upscale, elegant touch)
- **Body Font**: Plus Jakarta Sans or Inter (ultra-clean modern readability)

### Color Palette
- **Primary (Deep Charcoal)**: `#121212` - Represents modern elegance and night ambiance
- **Secondary (Warm Terracotta/Ember)**: `#D95326` - Represents live fire, sekuwa warmth, and hospitality
- **Accent (Muted Gold)**: `#C5A059` - Represents premium hospitality and luxury
- **Background Neutral (Sand/Off-White)**: `#F9F8F6` - Ensures high readability and warmth

---

## Mid-Century Aesthetic UI & UX Principles

### UI Design System
- **Grid System**: 12-column fluid grid with standard 24px container padding on mobile and 64px on desktop
- **Card Design**: Soft rounded corners (border-radius: 16px), subtle drop shadows (box-shadow: 0 10px 30px rgba(0,0,0,0.05)), and border highlights (1px solid rgba(255,255,255,0.1))
- **Whitespace**: Generous padding around sections to let imagery and typography breathe

### UX Best Practices
- **Zero Friction**: Users can view menus, check room/table availability, and reserve in 3 steps or fewer
- **Visual Feedback**: Instant micro-interactions on every click, hover, and input focus
- **Accessibility (a11y)**: WCAG 2.1 AA compliant contrast ratios across all text elements and interactive components

---

## Navigation Bar (Navbar) Architecture

### Layout & Behavior
- **Desktop View**: Fixed top navigation with semi-transparent glassmorphism backdrop
  - Backdrop: `backdrop-filter: blur(12px); background: rgba(18, 18, 18, 0.8);`
- **Mobile View**: Full-screen slide-down overlay menu triggered by a smooth hamburger-to-cross icon morph

### Navigation Links
1. Home
2. About Us
3. Menu & Dining (Dropdown: Sekuwa Specials, Continental, Bar & Beverages)
4. Stays & Rooms
5. Gallery
6. Contact

### CTA Button
- **Text**: "Reserve Table" or "Book Stay"
- **Color**: Warm Terracotta `#D95326`

---

## Smooth Animations (Framer Motion / CSS Specifications)

### Page Transitions
- Fade and slight upward translation
- **Specs**: opacity: 0 → 1, y: 20px → 0px over 0.4s cubic-bezier(0.16, 1, 0.3, 1)

### Scroll Reveals
- Elements fade in and slide up as user scrolls into viewport using Intersection Observers

### Hover States
- **Buttons**: Lift slightly (translateY(-2px)) with enhanced shadow depth
- **Image Cards**: Zoom in smoothly (scale(1.03) over 0.5s)

### Navbar Shrink
- On scroll past 50px, navbar height contracts from 80px to 64px with solid background transition

---

## Reservation Option Workflow

### User Journey
1. **Trigger**: User clicks "Reserve Table" or "Book Room"
2. **Selection Modal / Dedicated Page**:
   - Step 1: Choose Experience Type (Table Reservation vs. Room Booking)
   - Step 2: Select Date, Time Slot, and Number of Guests / Rooms
   - Step 3: Enter Guest Details (Name, Phone, Email, Special Requests/Dietary notes)
   - Step 4: Instant Confirmation Screen with unique Booking Reference Code (e.g., KSC-84920) and calendar sync option

---

## Fully Working Backend Architecture

### Tech Stack Blueprint
- **Runtime**: Node.js with Express.js (or Next.js API Routes / Server Actions)
- **Database**: PostgreSQL (via Prisma ORM) for reliable relational data management (Users, Reservations, Menu, Rooms)
- **Authentication**: JWT (JSON Web Tokens) + Bcrypt for secure password hashing and role-based access (Customer vs. Admin)