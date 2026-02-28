import React, { useState } from 'react';
import { ShoppingCart } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import ProductDetail from './components/ProductDetail';
import CartSidebar from './components/CartSidebar';
import Checkout from './components/Checkout';
import Footer from './components/Footer';
import { CartProvider, useCart } from './context/CartContext';
import { products } from './data/products';

type Page = 'home' | 'products' | 'product-detail' | 'checkout';

function AppContent() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { cart } = useCart();

  const handleProductSelect = (productId: string) => {
    setSelectedProductId(productId);
    setCurrentPage('product-detail');
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setCurrentPage('checkout');
  };

  const handleCheckoutComplete = () => {
    setCurrentPage('home');
  };

  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
    setIsCartOpen(false);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header 
        onNavigate={handleNavigate}
        cartItemCount={cart.length}
        onCartClick={() => setIsCartOpen(!isCartOpen)}
      />
      
      <main className="flex-1">
        {currentPage === 'home' && (
          <>
            <Hero 
              title="Welcome to ShopHub"
              subtitle="Discover amazing products at unbeatable prices"
              ctaText="Shop Now"
              onCTA={() => handleNavigate('products')}
            />
            <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
              <h2 className="text-3xl font-bold text-gray-900 mb-12">Featured Products</h2>
              <ProductGrid 
                products={products.slice(0, 6)}
                onProductSelect={handleProductSelect}
                onAddToCart={() => setIsCartOpen(true)}
              />
            </section>
          </>
        )}

        {currentPage === 'products' && (
          <section className="py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <h1 className="text-4xl font-bold text-gray-900 mb-12">All Products</h1>
              <ProductGrid 
                products={products}
                onProductSelect={handleProductSelect}
                onAddToCart={() => setIsCartOpen(true)}
              />
            </div>
          </section>
        )}

        {currentPage === 'product-detail' && selectedProductId && (
          <ProductDetail 
            productId={selectedProductId}
            onAddToCart={() => setIsCartOpen(true)}
            onClose={() => setCurrentPage('products')}
          />
        )}

        {currentPage === 'checkout' && (
          <Checkout 
            onComplete={handleCheckoutComplete}
            onCancel={() => setCurrentPage('home')}
          />
        )}
      </main>

      <CartSidebar 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onCheckout={handleCheckout}
      />

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}