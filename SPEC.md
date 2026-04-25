# Destapaciones Tesei - Landing Page Specification

## 1. Project Overview
- **Project name**: Destapaciones Tesei Landing
- **Type**: Marketing landing page (Next.js App Router)
- **Core functionality**: Convert visitors to WhatsApp contacts for emergency plumbing services
- **Target users**: Homeowners and businesses in Argentina needing urgent drain cleaning/plumbing

## 2. UI/UX Specification

### Layout Structure
- **Header**: Fixed navigation with logo and WhatsApp CTA
- **Hero Section**: Full viewport height, urgent messaging + primary CTA
- **Services Section**: 3-column grid (mobile: stacked)
- **Benefits Section**: Icon + text cards
- **Social Proof**: Instagram reel embed
- **CTA Section**: Final conversion push
- **Footer**: Contact info, social links, legal

### Responsive Breakpoints
- Mobile: < 640px (primary target)
- Tablet: 640px - 1024px
- Desktop: > 1024px

### Visual Design

#### Color Palette
- **Primary Blue**: #0066CC (trust, water)
- **Dark Blue**: #004499 (professionalism)
- **Light Blue**: #E6F3FF (backgrounds)
- **Accent Green**: #25D366 (WhatsApp, action)
- **White**: #FFFFFF
- **Dark Text**: #1A1A2E
- **Light Text**: #666666
- **Background**: #F8FAFC

#### Typography
- **Headings**: "Poppins", sans-serif (700 weight)
- **Body**: "Inter", sans-serif (400, 500 weight)
- **Hero Title**: 48px desktop / 32px mobile
- **Section Titles**: 36px desktop / 24px mobile
- **Body Text**: 16px / 18px

#### Spacing System
- Section padding: 80px vertical (desktop), 48px (mobile)
- Container max-width: 1200px
- Card gap: 24px
- Element spacing: 16px base

#### Visual Effects
- Subtle shadows on cards: `0 4px 20px rgba(0,102,204,0.1)`
- Hover transitions: 0.3s ease
- Button hover: scale(1.02) + shadow increase
- Smooth scroll behavior

### Components

#### WhatsApp Floating Button
- Fixed bottom-right position
- Green background (#25D366)
- White WhatsApp icon
- Pulse animation on load
- Z-index: 1000

#### Hero Section
- Background: Gradient blue (#0066CC → #004499)
- White text
- Subtle water wave pattern (CSS)
- Large CTA button

#### Service Cards
- Icon + title + description
- Hover lift effect
- Blue border-left accent

#### Benefit Items
- Checkmark icon
- Bold title
- Supporting text

#### Instagram Embed
- Centered container
- Aspect ratio 16:9 max
- Loading lazy

## 3. Functionality Specification

### Core Features
1. **WhatsApp Integration**
   - Number: +54 9 11 4095-0827
   - Format: wa.me/5491140950827
   - Pre-filled message: "Hola, necesito una destapación urgente"
   - Floating button (all pages)
   - Inline buttons (Hero, CTA sections)

2. **Social Links**
   - Facebook: https://www.facebook.com/share/1EVTWAv4ys/
   - Instagram: https://www.instagram.com/destapacionestesei
   - YouTube: https://youtube.com/@destapacionestesei5505

3. **Instagram Reel Embed**
   - Source: https://www.instagram.com/reel/DXae0f0iLYD/
   - Fallback: Direct iframe embed

4. **SEO Implementation**
   - Meta title: "Destapaciones Tesei | Servicio de Plomería 24/7 Argentina"
   - Meta description: "Destapaciones urgentes 24/7 en Argentina. Servicio profesional de plomería. Llámanos al WhatsApp."
   - Open Graph tags
   - Structured data (LocalBusiness)

### Performance Requirements
- Lighthouse score: 90+ (performance, accessibility, SEO)
- Lazy loading on below-fold images
- No render-blocking resources
- Font display: swap
- Image optimization via next/image

## 4. Acceptance Criteria

### Visual Checkpoints
- [ ] Hero section displays with gradient background and wave pattern
- [ ] WhatsApp floating button visible and animated
- [ ] Services grid shows 3 cards (stacked on mobile)
- [ ] Benefits section shows all 3 benefit items
- [ ] Instagram reel embeds and plays
- [ ] Footer shows all social links and contact info

### Functional Checkpoints
- [ ] All WhatsApp links open wa.me with pre-filled message
- [ ] All external links open in new tab
- [ ] Smooth scroll works for any anchor links
- [ ] Page is fully responsive across breakpoints
- [ ] SEO meta tags present in head

### Performance Checkpoints
- [ ] No console errors on load
- [ ] Images use lazy loading
- [ ] Fonts use display: swap
- [ ] Total CLS < 0.1

## 5. Content

### Hero
- **Title**: "Destapaciones Urgentas 24/7"
- **Subtitle**: "Solución profesional inmediata para tu hogar o negocio. Servicio garantizado en toda Argentina."
- **CTA Text**: "Chatear por WhatsApp"

### Services
1. **Destapaciones de Cañerías**
   - Desobstrucción de pluviales, cloacas y厨房
   - Máquina tecnológica sin dañar caños
   
2. **Plomería General**
   - Reparación de pérdida de agua
   - Cambio de griferías y caños
   - Instalaciones sanitarias
   
3. **Emergencias**
   - Atención inmediata las 24 horas
   - sin cargo a cualquier zona de CABA y GBA

### Benefits
1. "Somos un servicio calificado para desobstrucción de cañerías"
2. "Todos nuestros servicios son 100% garantizados"
3. "Atención rápida - llegamos en minutos a tu zona"

### Footer
- Phone: +54 9 11 4095-0827
- Email: info@destapacionestesei.com
- Zone: Buenos Aires, Argentina