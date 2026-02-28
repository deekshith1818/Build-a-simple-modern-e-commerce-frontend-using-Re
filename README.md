# ShopHub - Modern E-Commerce Frontend

A beautiful, responsive e-commerce frontend application built with React, TypeScript, and Tailwind CSS. Features a complete shopping experience with product browsing, filtering, detailed product views, shopping cart management, and checkout flow.

## Features

✨ **Core Features:**
- 🏠 Responsive home page with hero section and featured products
- 🛍️ Product grid with advanced filtering (category, price range) and sorting (price, rating, newest)
- 📄 Detailed product pages with images, descriptions, and specifications
- 🛒 Shopping cart sidebar with add/remove/update quantity functionality
- 💳 Complete checkout flow with order summary and payment form
- 📱 Mobile-first responsive design (works on all devices)
- ⚡ Smooth animations and transitions
- 🎨 Modern, clean UI with professional styling

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library
- **Vite** - Fast build tool and dev server

## Project Structure

```
src/
├── App.tsx                 # Root component with routing logic
├── components/
│   ├── Header.tsx         # Navigation header with cart icon
│   ├── Hero.tsx           # Hero banner section
│   ├── ProductGrid.tsx    # Product grid with filters and sorting
│   ├── ProductCard.tsx    # Reusable product card component
│   ├── ProductDetail.tsx  # Detailed product view
│   ├── CartSidebar.tsx    # Sliding cart sidebar
│   ├── CartItem.tsx       # Cart item component
│   ├── Checkout.tsx       # Checkout page with form
│   └── Footer.tsx         # Footer with links and social media
├── context/
│   └── CartContext.tsx    # Global cart state management
├── data/
│   └── products.ts        # Static product data (15 products)
├── types/
│   └── index.ts           # TypeScript interfaces
└── index.css              # Global styles
```

## Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd shophub-ecommerce
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:5173` (or the URL shown in terminal)

## Building for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

## Preview Production Build

```bash
npm run preview
```

## Component Hierarchy

```
App
├── Header
├── Hero (Home page)
├── ProductGrid (Products page)
│   └── ProductCard (multiple)
├── ProductDetail (Product detail page)
├── Checkout (Checkout page)
├── CartSidebar
│   └── CartItem (multiple)
└── Footer
```

## Key Features Explained

### 1. **Product Filtering & Sorting**
- Filter by category (Electronics, Clothing, Home & Garden, Sports)
- Filter by price range (0-1000)
- Sort by: Newest, Price (Low to High), Price (High to Low), Highest Rated

### 2. **Shopping Cart**
- Add/remove products
- Update quantities
- Real-time cart total calculation
- Tax calculation (10%)
- Persistent cart state using React Context

### 3. **Checkout Flow**
- Customer information form (name, email, address)
- Payment information form (card details)
- Order summary with itemized breakdown
- Form validation
- Success confirmation page

### 4. **Responsive Design**
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px)
- Touch-friendly buttons and controls
- Optimized images and layouts

## State Management

The application uses **React Context API** for global cart state management:

```typescript
const { cart, addToCart, removeFromCart, updateQuantity, getCartTotal } = useCart();
```

## Product Data

The application includes 15 sample products across 4 categories:
- **Electronics**: Headphones, Smart Watch, Phone Charger, USB-C Hub
- **Clothing**: T-Shirt, Jeans, Winter Jacket, Wool Sweater
- **Home & Garden**: Coffee Maker, Desk Lamp, Cutting Board Set, Plant Pot Set
- **Sports**: Yoga Mat, Running Shoes, Dumbbell Set

Each product includes:
- ID, name, price, description
- Product image (placeholder URLs)
- Category and rating
- Stock level

## Customization

### Adding New Products
Edit `/src/data/products.ts` and add new products to the array:

```typescript
{
  id: '16',
  name: 'Product Name',
  price: 99.99,
  description: 'Product description',
  image: 'https://placehold.co/400x400?text=Product',
  category: 'Category Name',
  rating: 4.5,
  stock: 20,
}
```

### Changing Colors
Edit `tailwind.config.js` to customize the color scheme. The app uses blue as the primary color.

### Adding New Pages
Add new state to `App.tsx` and create corresponding components in `/src/components/`.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Optimized component rendering with React.memo
- Efficient state management with Context API
- Lazy loading of product images
- Minified production build

## Future Enhancements

- 🔐 User authentication and accounts
- 💾 Persistent cart storage (localStorage)
- 🔍 Product search functionality
- ⭐ User reviews and ratings
- 📦 Order tracking
- 🎁 Coupon/discount codes
- 🌙 Dark mode
- 🌍 Multi-language support

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues or questions, please create an issue in the repository.

---

**Made with ❤️ for great shopping experiences**
