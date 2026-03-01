'use client';

import { useState } from 'react';
import { LayoutWrapper } from '@/components/layout-wrapper';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useCart, useWishlist, useFilters } from '@/lib/store';
import { Heart, ShoppingCart, Star, Search, Filter, ArrowUpDown } from 'lucide-react';
import { motion } from 'framer-motion';

const allProducts = [
  { id: '1', name: 'Organic Wheat Seeds', category: 'Seeds', price: 22500, rating: 4.8, reviews: 124, image: '🌾', description: 'Premium organic wheat seeds' },
  { id: '2', name: 'Natural Fertilizer Mix', category: 'Fertilizers', price: 32500, rating: 4.6, reviews: 89, image: '🥬', description: 'Nutrient-rich natural fertilizer' },
  { id: '3', name: 'Drip Irrigation System', category: 'Equipment', price: 140000, rating: 4.9, reviews: 156, image: '💧', description: 'Complete drip irrigation setup' },
  { id: '4', name: 'Corn Seeds (Hybrid)', category: 'Seeds', price: 27500, rating: 4.7, reviews: 142, image: '🌽', description: 'High-yield hybrid corn seeds' },
  { id: '5', name: 'Organic Pest Control', category: 'Pesticides', price: 17500, rating: 4.4, reviews: 67, image: '🦗', description: 'Eco-friendly pest management' },
  { id: '6', name: 'Farm Tool Set', category: 'Tools', price: 60000, rating: 4.5, reviews: 98, image: '🔨', description: 'Essential tools for farming' },
  { id: '7', name: 'Soybean Seeds', category: 'Seeds', price: 24000, rating: 4.7, reviews: 112, image: '🌱', description: 'Premium soybean varieties' },
  { id: '8', name: 'Soil pH Tester', category: 'Equipment', price: 47500, rating: 4.6, reviews: 78, image: '🧪', description: 'Digital soil testing kit' },
  { id: '9', name: 'Organic Compost', category: 'Fertilizers', price: 20000, rating: 4.8, reviews: 143, image: '🪨', description: 'Premium aged compost' },
];

export default function MarketplacePage() {
  const [sortBy, setSortBy] = useState('popular');
  const [showFilters, setShowFilters] = useState(false);
  const { addItem } = useCart();
  const { isInWishlist, addItem: addWishlist, removeItem: removeWishlist } = useWishlist();
  const { category, setCategory, search, setSearch } = useFilters();

  const categories = ['All Products', 'Seeds', 'Fertilizers', 'Equipment', 'Pesticides', 'Tools'];

  let filtered = allProducts;
  if (category !== 'All Products') {
    filtered = filtered.filter((p) => p.category === category);
  }
  if (search) {
    filtered = filtered.filter((p) => 
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (sortBy === 'price-low') {
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    filtered = [...filtered].sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    filtered = [...filtered].sort((a, b) => b.rating - a.rating);
  }

  return (
    <LayoutWrapper>
      <div className="bg-gradient-to-b from-secondary to-background py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">Full Marketplace</h1>
          <p className="text-muted-foreground mb-8">
            Browse our complete selection of agricultural products
          </p>

          {/* Search Bar */}
          <div className="relative mb-8">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Controls */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg hover:bg-secondary transition-colors md:hidden"
            >
              <Filter className="w-4 h-4" />
              Filters
            </button>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="popular">Most Popular</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          {showFilters && (
            <div className="lg:col-span-1 lg:sticky lg:top-20">
              <div className="bg-secondary rounded-lg p-6 h-fit">
                <h3 className="font-semibold text-foreground mb-4">Categories</h3>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setCategory(cat)}
                      className={`block w-full text-left px-3 py-2 rounded-lg transition-colors ${
                        category === cat
                          ? 'bg-primary text-white'
                          : 'text-foreground hover:bg-border'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {filtered.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-muted-foreground text-lg">No products found</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((product, idx) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: idx * 0.05 }}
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
                            <Heart
                              className="w-5 h-5"
                              fill={isInWishlist(product.id) ? 'currentColor' : 'none'}
                            />
                          </button>
                        </div>
                        <CardTitle className="text-lg">{product.name}</CardTitle>
                        <CardDescription>{product.category}</CardDescription>
                      </CardHeader>

                      <CardContent className="flex-1 flex flex-col">
                        <p className="text-sm text-muted-foreground mb-4 flex-1">
                          {product.description}
                        </p>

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

                        <div className="flex items-center justify-between gap-3">
                          <p className="text-2xl font-bold text-primary">₦{product.price.toLocaleString()}</p>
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
            )}
          </div>
        </div>
      </div>
    </LayoutWrapper>
  );
}
