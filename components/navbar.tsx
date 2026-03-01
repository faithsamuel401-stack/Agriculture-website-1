'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useCart } from '@/lib/store';
import { Menu, X, ShoppingCart, Heart, User, Search, Home, Zap, Package, Award, Phone, Settings, Bell, LogOut, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { items } = useCart();
  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '/', icon: Home },
    { label: 'Services', href: '#services', icon: Zap },
    { label: 'Marketplace', href: '/marketplace', icon: Package },
    { label: 'About', href: '#about', icon: Award },
    { label: 'Contact', href: '#contact', icon: Phone },
  ];

  const profileMenuItems = [
    { label: 'Dashboard', href: '/dashboard', icon: BarChart3 },
    { label: 'Account Settings', href: '/settings', icon: Settings },
    { label: 'Notifications', href: '/notifications', icon: Bell },
    { label: 'Logout', href: '/logout', icon: LogOut },
  ];

  return (
    <motion.nav
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/10 dark:bg-black/20 backdrop-blur-xl border-b border-white/20 shadow-lg'
          : 'bg-white/5 dark:bg-black/5 backdrop-blur-md border-b border-white/10'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary hover:opacity-80 transition-opacity">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center text-white font-bold text-sm">
                AG
              </div>
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                AgriBridge
              </span>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-2">
            {navItems.map((item, idx) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href={item.href}
                  className="px-4 py-2 text-sm font-medium text-foreground hover:text-primary hover:bg-white/10 dark:hover:bg-white/5 backdrop-blur-sm rounded-lg transition-all flex items-center gap-2 group"
                >
                  <motion.span
                    className="group-hover:scale-110 transition-transform"
                  >
                    <item.icon className="w-4 h-4" />
                  </motion.span>
                  {item.label}
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Search Bar - Hidden on mobile */}
          <motion.div
            className="hidden sm:flex items-center bg-white/10 dark:bg-white/5 border border-white/20 backdrop-blur-sm rounded-full px-4 py-2 flex-1 max-w-xs mx-4 group hover:bg-white/20 dark:hover:bg-white/10 transition-all"
            whileFocus={{ scale: 1.02 }}
          >
            <Search className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
            <input
              type="text"
              placeholder="Search products, crops..."
              className="ml-3 bg-transparent text-sm outline-none w-full text-foreground placeholder-muted-foreground"
            />
          </motion.div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Notifications */}
            <motion.button
              className="hidden sm:inline-flex p-2.5 hover:bg-white/10 dark:hover:bg-white/5 backdrop-blur-sm rounded-full transition-colors relative group"
              title="Notifications"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Bell className="w-5 h-5 group-hover:text-primary transition-colors" />
              <motion.span
                className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
              />
            </motion.button>

            {/* Wishlist */}
            <motion.button
              className="hidden sm:inline-flex p-2.5 hover:bg-white/10 dark:hover:bg-white/5 backdrop-blur-sm rounded-full transition-colors group"
              title="Wishlist"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Heart className="w-5 h-5 group-hover:text-accent transition-colors" />
            </motion.button>

            {/* Cart */}
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link href="/marketplace" className="relative p-2.5 hover:bg-white/10 dark:hover:bg-white/5 backdrop-blur-sm rounded-full transition-colors inline-flex items-center group">
                <ShoppingCart className="w-5 h-5 group-hover:text-primary transition-colors" />
                {cartCount > 0 && (
                  <motion.span
                    className="absolute -top-1 -right-1 bg-accent text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                  >
                    {cartCount}
                  </motion.span>
                )}
              </Link>
            </motion.div>

            {/* Profile Menu - Desktop */}
            <div className="hidden sm:block relative">
              <motion.button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="p-2.5 hover:bg-white/10 dark:hover:bg-white/5 backdrop-blur-sm rounded-full transition-colors group"
                title="Account"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <User className="w-5 h-5 group-hover:text-primary transition-colors" />
              </motion.button>

              {isProfileOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute right-0 mt-3 w-52 bg-white/10 dark:bg-black/20 backdrop-blur-xl border border-white/20 rounded-xl shadow-2xl overflow-hidden"
                >
                  <div className="px-4 py-3 border-b border-white/10">
                    <p className="text-sm font-semibold text-foreground">Account</p>
                  </div>
                  {profileMenuItems.map((item, idx) => (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <Link
                        href={item.href}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-foreground hover:bg-white/10 dark:hover:bg-white/5 transition-colors group"
                        onClick={() => setIsProfileOpen(false)}
                      >
                        <item.icon className="w-4 h-4 group-hover:text-primary transition-colors" />
                        {item.label}
                      </Link>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2.5 hover:bg-white/10 dark:hover:bg-white/5 backdrop-blur-sm rounded-full transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                animate={{ rotate: isOpen ? 90 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </motion.div>
            </motion.button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden pb-4 border-t border-white/10 space-y-1"
          >
            {/* Mobile Search */}
            <div className="px-2 py-3">
              <div className="flex items-center bg-white/10 dark:bg-white/5 border border-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                <Search className="w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="ml-3 bg-transparent text-sm outline-none w-full text-foreground placeholder-muted-foreground"
                />
              </div>
            </div>

            {/* Navigation Links */}
            {navItems.map((item, idx) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <Link
                  href={item.href}
                  className="block px-4 py-2.5 text-sm font-medium text-foreground hover:text-primary hover:bg-white/10 dark:hover:bg-white/5 rounded-lg transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              </motion.div>
            ))}

            {/* Mobile Profile Links */}
            <div className="border-t border-white/10 mt-3 pt-2">
              {profileMenuItems.map((item, idx) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: (navItems.length + idx) * 0.05 }}
                >
                  <Link
                    href={item.href}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-foreground hover:bg-white/10 dark:hover:bg-white/5 rounded-lg transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    <item.icon className="w-4 h-4" />
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}
