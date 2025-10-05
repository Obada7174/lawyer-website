# Modern Lawyer Website

A stunning, fully responsive law firm website built with Next.js 15, TypeScript, TailwindCSS v4, and Framer Motion. Features advanced animations, Arabic/English bilingual support with RTL, and a modern design system.

## ✨ Features

### 🎨 Design & UX
- **Modern Design System**: Professional color palette with gradients, custom shadows, and consistent spacing
- **Advanced Animations**: Framer Motion powered scroll-triggered, staggered, and smooth transitions
- **Fully Responsive**: Mobile-first design optimized for all screen sizes (mobile, tablet, desktop)
- **Glass Morphism**: Modern glass effects with backdrop blur
- **Custom Scrollbar**: Styled scrollbars matching the design system
- **Dark Mode Support**: Automatic dark mode based on system preferences

### 🌐 Internationalization
- **Bilingual Support**: Complete English and Arabic translations
- **RTL Support**: Full Right-to-Left layout support for Arabic
- **Language Switcher**: Seamless language switching with persistent preferences
- **Localized Content**: All UI elements, forms, and sections fully translated

### 🧩 Components

#### UI Components
- **Button**: Multiple variants (primary, secondary, outline, ghost) with loading states and animations
- **Input**: Animated text inputs with validation states
- **Textarea**: Multi-line text input with animations
- **Card**: Reusable card component with hover effects

#### Sections
1. **Hero**: Eye-catching hero section with animated background, gradient text, and CTAs
2. **Services**: 6 service cards with icons and smooth animations (Corporate Law, Civil Litigation, Family Law, Real Estate, Criminal Defense, Immigration)
3. **About**: Company info with animated statistics and visual elements
4. **Testimonials**: Creative Bento Grid layout with client reviews and star ratings
5. **Contact**: Comprehensive contact form with validation, contact info cards, and map placeholder
6. **Footer**: Multi-column footer with social links, newsletter signup, and navigation

#### Navigation
- Sticky navigation with glass effect on scroll
- Mobile-responsive hamburger menu
- Smooth scroll to sections
- Language toggle

### 🎯 Key Highlights

- **100% TypeScript**: Type-safe codebase
- **Modern Stack**: Next.js 15 with App Router and Turbopack
- **Performance Optimized**: Static generation, optimized animations
- **Accessibility**: WCAG compliant forms and navigation
- **SEO Ready**: Comprehensive metadata and OpenGraph support
- **Form Validation**: Client-side validation with error messages

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd lawyer-website
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
lawyer-website/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with I18n provider
│   │   ├── page.tsx            # Main page component
│   │   └── globals.css         # Global styles and design system
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.tsx      # Reusable button component
│   │   │   ├── Input.tsx       # Form input component
│   │   │   ├── Textarea.tsx    # Textarea component
│   │   │   └── Card.tsx        # Card component
│   │   ├── sections/
│   │   │   ├── Hero.tsx        # Hero section
│   │   │   ├── Services.tsx    # Services section
│   │   │   ├── About.tsx       # About section
│   │   │   ├── Testimonials.tsx # Testimonials section
│   │   │   └── Contact.tsx     # Contact section
│   │   ├── Navigation.tsx      # Main navigation
│   │   └── Footer.tsx          # Footer component
│   └── i18n/
│       ├── context.tsx         # I18n context and provider
│       └── translations/
│           ├── en.json         # English translations
│           └── ar.json         # Arabic translations
├── package.json
├── tsconfig.json
├── next.config.ts
└── README.md
```

## 🎨 Design System

### Colors
- **Primary**: Blue (#2563eb → #1e40af)
- **Secondary**: Amber (#f59e0b)
- **Accent**: Purple (#8b5cf6)
- **Muted**: Slate (#64748b)
- **Gradients**: Dynamic gradients for visual appeal

### Typography
- **Sans**: Geist Sans (modern, clean)
- **Mono**: Geist Mono (code blocks)

### Animations
- **Scroll-triggered**: Content reveals on scroll
- **Staggered**: Sequential animation delays
- **Hover effects**: Interactive micro-animations
- **Page load**: Smooth entry animations

## 🌍 Translations

Translations are stored in `src/i18n/translations/`:
- `en.json` - English content
- `ar.json` - Arabic content

To add new translations:
1. Add keys to both translation files
2. Use the `useI18n()` hook to access translations
3. Reference using `t.section.key`

Example:
```tsx
const { t } = useI18n();
<h1>{t.hero.title}</h1>
```

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🎭 Animation Examples

All animations use Framer Motion for smooth, performant effects:

- **Fade in on scroll**: Components appear as you scroll
- **Stagger children**: Sequential animation of grid items
- **Hover animations**: Scale, rotate, and color transitions
- **Page transitions**: Smooth navigation between sections

## 🛠️ Tech Stack

- **Framework**: Next.js 15.5.4
- **Language**: TypeScript
- **Styling**: TailwindCSS v4
- **Animations**: Framer Motion
- **Font**: Geist Sans & Geist Mono
- **Build Tool**: Turbopack

## 📝 Customization

### Update Company Information

Edit translation files in `src/i18n/translations/`:
- Company name, tagline, contact details
- Service descriptions
- Testimonials
- Footer content

### Modify Design System

Edit `src/app/globals.css`:
- Color variables
- Shadow definitions
- Border radius
- Custom animations

### Add New Sections

1. Create component in `src/components/sections/`
2. Import and add to `src/app/page.tsx`
3. Add navigation link if needed
4. Update translations

## 🔧 Development Commands

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📧 Contact

For questions or support, please contact us through the website's contact form.

---

Built with ❤️ using Next.js and modern web technologies.
