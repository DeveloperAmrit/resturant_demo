"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { menuItems } from "@/lib/data";
import MenuItemCard from "@/components/features/menu/MenuItemCard";
import { cn } from "@/lib/utils";

const categories = ["All", "Starters", "Mains", "Desserts", "Beverages"];

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems = activeCategory === "All"
    ? menuItems
    : menuItems.filter((item) => item.category === activeCategory);

  return (
    <div className="min-h-screen bg-stone-50 pb-20">
      {/* Header */}
      <div className="bg-stone-900 text-white py-20 text-center">
        <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4">Our Menu</h1>
        <p className="text-stone-400 max-w-2xl mx-auto px-4">
          Discover our carefully curated selection of dishes, prepared with passion and the finest ingredients.
        </p>
      </div>

      <div className="container mx-auto px-4 -mt-8">
        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 shadow-sm",
                activeCategory === category
                  ? "bg-amber-600 text-white shadow-md scale-105"
                  : "bg-white text-stone-600 hover:bg-stone-100"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredItems.map((item) => (
            <MenuItemCard key={item.id} item={item} />
          ))}
        </motion.div>

        {filteredItems.length === 0 && (
          <div className="text-center py-20 text-stone-500">
            No items found in this category.
          </div>
        )}
      </div>
    </div>
  );
}
