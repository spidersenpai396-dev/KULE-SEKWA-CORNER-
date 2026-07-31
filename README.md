# Kule Sekuwa Corner - Technical Blueprint & Complete System

Welcome to the official technical and design documentation for Kule Sekuwa Corner, a modern boutique hospitality and dining platform.

## Project Overview

This is a comprehensive Next.js 14 application with TypeScript, featuring:
- Full-stack reservation system for tables and rooms
- Modern UI with glassmorphism and smooth animations
- Complete backend architecture with PostgreSQL and Prisma ORM
- JWT-based authentication with role-based access
- Responsive design with mobile-first approach

## Tech Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom theme
- **Animations**: Framer Motion
- **Forms**: React Hook Form + Zod validation
- **Icons**: Lucide React

### Backend
- **Runtime**: Node.js with Next.js API Routes
- **Database**: PostgreSQL (via Prisma ORM)
- **Authentication**: JWT + Bcrypt
- **Email**: Nodemailer (for booking confirmations)

## Brand Identity

### Color Palette
- **Primary (Deep Charcoal)**: `#121212`
- **Secondary (Warm Terracotta)**: `#D95326`
- **Accent (Muted Gold)**: `#C5A059`
- **Background Neutral**: `#F9F8F6`

### Typography
- **Headers**: Playfair Display
- **Body**: Inter

## Project Structure

```
kule-sekuwa-corner/
├── prisma/
│   └── schema.prisma          # Database schema
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Homepage
│   │   ├── globals.css        # Global styles
│   │   └── reserve/
│   │       └── page.tsx       # Reservation workflow
│   ├── components/
│   │   ├── Navbar.tsx         # Sticky navigation with glassmorphism
│   │   ├── Footer.tsx         # Site footer
│   │   ├── ReservationForm.tsx
│   │   ├── MenuCard.tsx
│   │   └── RoomCard.tsx
│   ├── lib/
│   │   ├── prisma.ts          # Prisma client singleton
│   │   └── auth.ts            # JWT utilities + reference code generator
│   ├── types/
│   │   └── index.ts           # TypeScript interfaces
│   └── app/api/
│       ├── auth/
│       │   └── route.ts       # Authentication endpoints
│       ├── reservations/
│       │   └── route.ts       # Reservation CRUD
│       ├── menu/
│       │   └── route.ts       # Menu items API
│       └── rooms/
│           └── route.ts       # Rooms API
├── docs/
│   └── BRAND_GUIDELINES.md   # Comprehensive brand & technical specs
├── package.json
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── postcss.config.js
├── .env.example
└── README.md
```

## Database Schema

The Prisma schema includes:
- **User**: Authentication and user management (CUSTOMER, ADMIN, STAFF)
- **Reservation**: Table and room bookings with reference codes
- **MenuItem**: Menu items organized by category
- **Room**: Room inventory with amenities
- **Review**: Customer reviews and ratings
- **Contact**: Contact form submissions

## Features Implemented

### Frontend
- ✅ Sticky navigation bar with glassmorphism effect
- ✅ Smooth scroll reveal animations
- ✅ Desktop dropdown menu with hover effects
- ✅ Mobile-responsive slide-down overlay menu
- ✅ 4-step reservation workflow (Type → Details → Guest Info → Confirmation)
- ✅ Animated progress indicator
- ✅ Form validation and user feedback
- ✅ Reference code generation (KSC-XXXXX format)
- ✅ Hero section with call-to-action
- ✅ Features showcase
- ✅ About preview section
- ✅ Menu category cards
- ✅ Contact information bar

### Design System
- ✅ Custom Tailwind configuration with brand colors
- ✅ Component classes (btn-primary, btn-secondary, card, input-field)
- ✅ Responsive spacing and typography scale
- ✅ Smooth transitions and hover states

## Getting Started

### Prerequisites
- Node.js 18+ installed
- PostgreSQL database (local or cloud)
- Git for version control

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd kule-sekuwa-corner
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Edit `.env.local` with your configuration:
```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/kule_sekuwa_corner"

# NextAuth.js
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"

# JWT
JWT_SECRET="your-jwt-secret-key-here"

# Email (Optional - nodemailer)
EMAIL_SERVER_USER="your-email@gmail.com"
EMAIL_SERVER_PASSWORD="your-app-password"
EMAIL_FROM="Kule Sekuwa Corner <noreply@kulesekuwacorner.com>"

# Admin
ADMIN_EMAIL="admin@kulesekuwacorner.com"
```

4. Initialize the database:
```bash
npx prisma migrate dev --name init
npx prisma db seed  # Optional: seed initial data
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Routes

| Route | Description |
|-------|-------------|
| `/` | Homepage with hero, features, and CTAs |
| `/reserve` | Reservation workflow (table/room booking) |
| `/about` | About Us page |
| `/menu` | Menu overview page |
| `/menu/sekuwa` | Sekuwa Specials |
| `/menu/continental` | Continental dishes |
| `/menu/bar` | Bar & Beverages |
| `/rooms` | Stays & Rooms listing |
| `/gallery` | Photo gallery |
| `/contact` | Contact page |
| `/admin` | Admin dashboard (requires ADMIN role) |

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user

### Reservations
- `GET /api/reservations` - List user's reservations
- `POST /api/reservations` - Create new reservation
- `GET /api/reservations/:id` - Get reservation details
- `PATCH /api/reservations/:id` - Update reservation
- `DELETE /api/reservations/:id` - Cancel reservation

### Menu
- `GET /api/menu` - Get all menu items
- `GET /api/menu/:category` - Get menu items by category

### Rooms
- `GET /api/rooms` - Get all rooms
- `GET /api/rooms/:id` - Get room details

### Contact
- `POST /api/contact` - Submit contact form

## Booking Reference Codes

All reservations generate a unique reference code in the format: `KSC-XXXXXXX`
- Example: `KSC-M8X3K2P`
- Generated using timestamp + random string
- Used for booking confirmation and lookup

## Animation Specifications

### Page Transitions
- Duration: 0.4s
- Easing: cubic-bezier(0.16, 1, 0.3, 1)
- Effect: Fade + upward translation (y: 20px → 0px)

### Scroll Reveals
- Trigger: Intersection Observer
- Animation: Fade in + slide up
- Threshold: 10% visibility

### Hover States
- Buttons: translateY(-2px) with enhanced shadow
- Images: scale(1.03) over 0.5s
- Cards: shadow enhancement + subtle lift

### Navbar
- Initial height: 80px
- Scrolled height: 64px (triggers at 50px scroll)
- Transition: 0.3s with backdrop blur

## Responsive Breakpoints

- **Mobile**: < 1024px (lg)
- **Tablet**: 768px - 1023px
- **Desktop**: ≥ 1024px

## Accessibility (WCAG 2.1 AA)

- Minimum contrast ratio: 4.5:1 for normal text
- Minimum contrast ratio: 3:1 for large text
- All interactive elements have focus indicators
- Semantic HTML5 elements
- Proper heading hierarchy
- Alt text for images
- Keyboard navigation support

## Performance Targets

- First Contentful Paint: < 1.5s
- Time to Interactive: < 3s
- Cumulative Layout Shift: < 0.1
- First Input Delay: < 100ms

## Browser Support

- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)

## Contributing

This is a comprehensive technical blueprint demonstrating full-stack implementation patterns. Key areas for extension:

1. **Payment Integration**: Stripe or PayPal for online payments
2. **Calendar Integration**: Google Calendar API sync
3. **SMS Notifications**: Twilio for booking confirmations
4. **Admin Dashboard**: Full CRUD for menu, rooms, and reservations
5. **Image Upload**: Cloud storage for menu and room images
6. **Review System**: Customer review and rating moderation
7. **Analytics**: Google Analytics or Plausible integration
8. **SEO**: Meta tags, Open Graph, structured data

## License

This project is provided as a technical blueprint for educational and implementation purposes.

## Documentation

For complete brand guidelines, UI/UX specifications, and technical architecture, refer to:
- `docs/BRAND_GUIDELINES.md` - Comprehensive design system and workflow specifications
- `prisma/schema.prisma` - Complete database schema with relationships
- Inline code comments throughout the codebase

## Support

For questions or support regarding this implementation, please refer to the comprehensive documentation in the `docs/` folder.

---

**Built with**: Next.js 14, TypeScript, Tailwind CSS, Prisma, PostgreSQL, Framer Motion, and Lucide Icons.