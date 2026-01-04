"use client";

import { motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { MenuItem } from "@/types";
import { useCartStore } from "@/store/cartStore";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface MenuItemCardProps {
  item: MenuItem;
}

export default function MenuItemCard({ item }: MenuItemCardProps) {
  const { addItem, items, updateQuantity } = useCartStore();
  const cartItem = items.find((i) => i.id === item.id);
  const quantity = cartItem?.quantity || 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 group"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {item.isPopular && (
          <span className="absolute top-3 right-3 bg-amber-600 text-white text-xs font-bold px-2 py-1 rounded-full">
            Popular
          </span>
        )}
      </div>
      
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-serif font-bold text-stone-900">{item.name}</h3>
          <span className="text-amber-600 font-bold">${item.price}</span>
        </div>
        
        <p className="text-stone-500 text-sm mb-4 line-clamp-2">{item.description}</p>
        
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            {item.isVegetarian && (
              <span className="w-2 h-2 rounded-full bg-green-500" title="Vegetarian" />
            )}
            {item.isSpicy && (
              <span className="w-2 h-2 rounded-full bg-red-500" title="Spicy" />
            )}
          </div>

          {quantity > 0 ? (
            <div className="flex items-center gap-3 bg-stone-100 rounded-full px-2 py-1">
              <button
                onClick={() => updateQuantity(item.id, quantity - 1)}
                className="p-1 hover:bg-white rounded-full transition-colors"
              >
                <Minus className="w-4 h-4 text-stone-700" />
              </button>
              <span className="text-sm font-medium w-4 text-center">{quantity}</span>
              <button
                onClick={() => addItem(item)}
                className="p-1 hover:bg-white rounded-full transition-colors"
              >
                <Plus className="w-4 h-4 text-stone-700" />
              </button>
            </div>
          ) : (
            <Button
              size="sm"
              variant="secondary"
              onClick={() => addItem(item)}
              className="rounded-full"
            >
              Add to Cart
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
