import React from 'react';
import { ShoppingCart, Star, Eye } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onViewDetails: (productId: string) => void;
}

export default function ProductCard({ product, onAddToCart, onViewDetails }: ProductCardProps) {
  const isInStock = product.stock > 0;

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow overflow-hidden group">
      {/* Image Container */}
      <div className="relative h-48 sm:h-56 bg-gray-200 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        {!isInStock && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="text-white font-bold text-lg">Out of Stock</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5">
        {/* Category */}
        <p className="text-xs sm:text-sm text-blue-600 font-semibold uppercase tracking-wide mb-2">
          {product.category}
        </p>

        {/* Name */}
        <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2 line-clamp-2">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center mb-3">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={16}
                className={i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-300'}
              />
            ))}
          </div>
          <span className="text-xs sm:text-sm text-gray-600 ml-2">({product.rating})</span>
        </div>

        {/* Price */}
        <p className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
          ${product.price.toFixed(2)}
        </p>

        {/* Stock Status */}
        <p className={`text-xs sm:text-sm font-medium mb-4 ${
          isInStock ? 'text-green-600' : 'text-red-600'
        }`}>
          {isInStock ? `${product.stock} in stock` : 'Out of stock'}
        </p>

        {/* Buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => onViewDetails(product.id)}
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-gray-100 text-gray-900 font-semibold rounded-lg hover:bg-gray-200 transition-colors text-sm"
          >
            <Eye size={16} />
            <span className="hidden sm:inline">View</span>
          </button>
          <button
            onClick={() => onAddToCart(product)}
            disabled={!isInStock}
            className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 font-semibold rounded-lg transition-colors text-sm ${
              isInStock
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            <ShoppingCart size={16} />
            <span className="hidden sm:inline">Add</span>
          </button>
        </div>
      </div>
    </div>
  );
}