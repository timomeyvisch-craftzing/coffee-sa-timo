# SA Coffee Co. - Mobile App

A beautiful, mobile-optimized e-commerce app for South African Coffee Store, designed with Linear's exact design language.

## 🎨 Design Features

- **Linear Design Language**: Inter typography, purple accent (#606bd2), 8px grid spacing
- **Mobile-First**: Fully responsive design optimized for mobile devices
- **Three Complete Pages**:
  - **Home Page** (`index.html`) - Hero section, featured products, brand story
  - **Product Selection** (`products.html`) - Filterable product grid with 12 coffee varieties
  - **Checkout** (`checkout.html`) - Secure checkout with Stripe integration

## 🚀 Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/sa-coffee-mobile-app.git
   cd sa-coffee-mobile-app
   ```

2. **Open in browser**
   - Simply open `index.html` in any modern web browser
   - Or use a local server:
     ```bash
     python3 -m http.server 8000
     # Visit http://localhost:8000
     ```

3. **Navigate the app**
   - Start on the home page
   - Click "Shop Now" to browse products
   - Click "Add to Cart" on any product to proceed to checkout
   - Complete your order on the checkout page

## 📱 Mobile Experience

This app is designed to be viewed on mobile devices. For the best experience:
- Use Chrome or Safari on iOS/Android
- View in portrait mode
- Enable JavaScript for full navigation functionality

## 🛠 Tech Stack

- **HTML5** - Semantic markup
- **Tailwind CSS** (CDN) - Utility-first styling
- **Vanilla JavaScript** - Navigation and interactivity
- **Google Fonts** - Inter typography
- **Material Icons** - Icon system

## 📂 Project Structure

```
sa-coffee-mobile-app/
├── index.html          # Home page
├── products.html       # Product selection page
├── checkout.html       # Checkout page
├── navigation.js       # Navigation script
├── README.md          # This file
└── .agent/            # Agent skills (development tools)
    └── skills/
```

## 🎯 Features

### Home Page
- Compelling hero section with CTAs
- Featured signature blends (3 products)
- Trust badges (Ethically Sourced, Freshly Roasted, Free Shipping)
- Newsletter signup
- Full footer with links

### Product Selection
- Left sidebar with filters:
  - Origin (Ethiopia, Kenya, Rwanda, South Africa)
  - Roast Level (Light, Medium, Dark)
  - Price Range
- 12 product cards with:
  - High-quality product images
  - Product name and origin
  - Roast level badge
  - Price in South African Rand (R)
  - Add to Cart button
- Sorting options
- Pagination

### Checkout
- Two-column layout (60/40 split)
- Contact information form
- Shipping address form
- Shipping method selection
- Stripe payment integration (styled)
- Order summary with:
  - Product list
  - Price breakdown
  - Promo code input
  - Trust badges

## 🎨 Design System

### Colors
- **Primary**: `#606bd2` (Purple)
- **Background Light**: `#f6f6f8`
- **Background Dark**: `#13141f`
- **Text**: `#0F1419` (light mode), `#FFFFFF` (dark mode)

### Typography
- **Font**: Inter (Google Fonts)
- **Headings**: Bold (600-700 weight)
- **Body**: Regular (400 weight)
- **Sizes**: 64px (hero), 40px (page titles), 18px (product names), 16px (body)

### Spacing
- **Grid**: 8px base unit
- **Common values**: 8, 16, 24, 32, 48, 64, 80, 120px

### Components
- **Border Radius**: 6-8px
- **Shadows**: `0 1px 3px rgba(0,0,0,0.1)`
- **Transitions**: 150-200ms

## 📄 License

This project was created using Google's Stitch design tool and is for demonstration purposes.

## 🙏 Credits

- **Design**: Created with [Google Stitch](https://stitch.new)
- **Inspiration**: Linear's design system
- **Coffee Images**: AI-generated product photography
- **Icons**: Google Material Icons

---

**Built with ❤️ for coffee lovers**
