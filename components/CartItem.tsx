import React from 'react';
import { Trash2, Minus, Plus } from 'lucide-react';
import { CartItem as CartItemType } from '../types';

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
}

export default function CartItem({ item, onUpdateQuantity, onRemove }: CartItemProps) {
  const subtotal = item.product.price * item.quantity;

  return (
    <div className="flex gap-4 py-4 border-b border-gray-200 last:border-b-0">
      {/* Product Image */}
      <div className="flex-shrink-0 w-20 h-20 bg-gray-200 rounded-lg overflow-hidden">
        <img
          src={item.product.image}
          alt={item.product.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Product Info */}
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-gray-900 text-sm sm:text-base line-clamp-2">
          {item.product.name}
        </h3>
        <p className="text-gray-600 text-sm mt-1">
          ${item.product.price.toFixed(2)}
        </p>

        {/* Quantity Controls */}
        <div className="flex items-center gap-2 mt-3">
          <button
            onClick={() => onUpdateQuantity(item.product.id, Math.max(1, item.quantity - 1))}
            className="p-1 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <Minus size={16} />
          </button>
          <span className="px-2 py-1 bg-gray-100 rounded text-sm font-semibold text-gray-900">
            {item.quantity}
          </span>
          <button
            onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
            className="p-1 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <Plus size={16} />
          </button>
        </div>
      </div>

      {/* Subtotal and Remove */}
      <div className="flex flex-col items-end justify-between">
        <p className="font-bold text-gray-900">
          ${subtotal.toFixed(2)}
        </p>
        <button
          onClick={() => onRemove(item.product.id)}
          className="p-1 text-red-600 hover:text-red-800 transition-colors"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}