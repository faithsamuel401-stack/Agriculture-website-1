'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { useCart, useWishlist } from '@/lib/store';

const products = [
  {
    id: '1',
    name: 'Organic Wheat Seeds',
    category: 'Seeds',
    price: 22500,
    rating: 4.8,
    reviews: 124,
    image: '🌾',
    description: 'Premium organic wheat seeds from certified farms',
    inStock: true,
  },
  {
    id: '2',
    name: 'Natural Fertilizer Mix',
    category: 'Fertilizers',
    price: 32500,
    rating: 4.6,
    reviews: 89,
    image: '🥬',
    description: 'Nutrient-rich natural fertilizer blend',
    inStock: true,
  },
  {
    id: '3',
    name: 'Drip Irrigation System',
    category: 'Equipment',
    price: 140000,
    rating: 4.9,
    reviews: 156,
    image: '💧',
    description: 'Complete drip irrigation setup for farms',
    inStock: true,
  },
  {
    id: '4',
    name: 'Corn Seeds (Hybrid)',
    category: 'Seeds',
    price: 27500,
    rating: 4.7,
    reviews: 142,
    image: '🌽',
    description: 'High-yield hybrid corn seeds',
    inStock: true,
  },
  {
    id: '5',
    name: 'Organic Pest Control',
    category: 'Pesticides',
    price: 17500,
    rating: 4.4,
    reviews: 67,
    image: '🦗',
    description: 'Eco-friendly pest management solution',
    inStock: true,
  },
  {
    id: '6',
    name: 'Farm Tool Set',
    category: 'Tools',
    price: 60000,
    rating: 4.5,
    reviews: 98,
    image: '🔨',
    description: 'Essential tools for modern farming',
    inStock: true,
  },
];

export function MarketplaceSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { addItem } = useCart();
  const { isInWishlist, addItem: addWishlist, removeItem: removeWishlist } = useWishlist();

  const categories = ['All', 'Seeds', 'Fertilizers', 'Equipment', 'Pesticides', 'Tools'];
  const filtered = selectedCategory === 'All' 
    ? products 
    : products.filter((p) => p.category === selectedCategory);

  return (
    <section className="py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Marketplace
          </h2>
          <p className="text-muted-foreground max-w-2xl">
            Browse thousands of agricultural products from trusted suppliers. Get quality seeds, tools, fertilizers, and more delivered to your farm.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-primary text-white'
                  : 'bg-secondary text-foreground hover:bg-border'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Card className="h-full flex flex-col hover:shadow-lg transition-shadow">
                <CardHeader className="pb-0">
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-5xl">{product.image}</span>
                    <button
                      onClick={() => {
                        if (isInWishlist(product.id)) {
                          removeWishlist(product.id);
                        } else {
                          addWishlist(product.id);
                        }
                      }}
                      className={`p-2 rounded-lg transition-colors ${
                        isInWishlist(product.id)
                          ? 'bg-red-100 text-red-600'
                          : 'bg-secondary text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <Heart className="w-5 h-5" fill={isInWishlist(product.id) ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                  <CardTitle className="text-lg">{product.name}</CardTitle>
                  <CardDescription>{product.category}</CardDescription>
                </CardHeader>

                <CardContent className="flex-1 flex flex-col">
                  <p className="text-sm text-muted-foreground mb-4 flex-1">
                    {product.description}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(product.rating)
                              ? 'fill-accent text-accent'
                              : 'text-muted-foreground'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {product.rating} ({product.reviews})
                    </span>
                  </div>

                  {/* Price and Action */}
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-2xl font-bold text-primary">₦{product.price.toLocaleString()}</p>
                    </div>
                    <Button
                      size="sm"
                      onClick={() =>
                        addItem({
                          id: product.id,
                          name: product.name,
                          price: product.price,
                          quantity: 1,
                          image: product.image,
                        })
                      }
                      className="gap-2"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      Add
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <Button size="lg" variant="outline">
            View All Products
          </Button>
        </div>
      </div>
    </section>
  );
}
