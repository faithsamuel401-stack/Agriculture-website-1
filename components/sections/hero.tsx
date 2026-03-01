'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Leaf, TrendingUp, Zap } from 'lucide-react';
import Image from 'next/image';
import { useScroll, useTransform } from 'framer-motion';

const carouselImages = [
  '/images/hero/smart-farm-01.jpg',
  '/images/hero/smart-farm-02.jpg',
  '/images/hero/smart-farm-03.jpg',
  '/images/hero/smart-farm-04.jpg',
  '/images/hero/smart-farm-05.jpg',
  '/images/hero/smart-farm-06.jpg',
  '/images/hero/smart-farm-07.jpg',
  '/images/hero/smart-farm-08.jpg',
  '/images/hero/smart-farm-09.jpg',
  '/images/hero/smart-farm-10.jpg',
  '/images/hero/smart-farm-11.jpg',
  '/images/hero/smart-farm-12.jpg',
  '/images/hero/smart-farm-13.jpg',
  '/images/hero/smart-farm-14.jpg',
  '/images/hero/smart-farm-15.jpg',
  '/images/hero/smart-farm-16.jpg',
  '/images/hero/smart-farm-17.jpg',
  '/images/hero/smart-farm-18.jpg',
  '/images/hero/smart-farm-19.jpg',
  '/images/hero/smart-farm-20.jpg',
];

export function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % carouselImages.length);
    }, 5500); // 4s display + 1.5s fade = 5.5s total
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden h-screen flex items-center">
      {/* Background Carousel */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0"
          >
            <Image
              src={carouselImages[currentIndex]}
              alt={`Smart farming technology ${currentIndex + 1}`}
              fill
              className="object-cover"
              priority
            />
          </motion.div>
        </AnimatePresence>

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <Leaf className="w-5 h-5 text-accent" />
              <span className="text-sm font-semibold text-accent">Sustainable Agriculture Tech 2026</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight text-balance">
              Smart Farming Powered by Innovation
            </h1>

            <p className="text-lg text-white/90 mb-8 max-w-xl">
              AgriBridge connects farmers, distributors, and consumers through cutting-edge technology. Streamline your supply chain, access real-time market data, and grow your agricultural business with AI-powered insights.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link href="/marketplace">
                <Button size="lg" className="w-full sm:w-auto">
                  Explore Marketplace
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="w-full sm:w-auto bg-white/20 border-white/30 text-white hover:bg-white/30">
                Watch Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-white/20">
              {[
                { value: '5K+', label: 'Farmers Connected', icon: TrendingUp },
                { value: '₦2.5B+', label: 'Trading Volume', icon: Zap },
                { value: '50+', label: 'Crop Types', icon: Leaf },
              ].map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + idx * 0.1 }}
                  className="group"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <stat.icon className="w-4 h-4 text-accent group-hover:scale-125 transition-transform" />
                    <div className="text-2xl font-bold text-accent">{stat.value}</div>
                  </div>
                  <p className="text-sm text-white/80">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Content - Features Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            {/* Glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-accent/30 to-primary/30 rounded-3xl blur-2xl opacity-60" />
            
            <motion.div
              className="relative rounded-3xl overflow-hidden backdrop-blur-xl bg-white/5 border border-white/20 p-8 shadow-2xl"
              whileHover={{ scale: 1.02, borderColor: 'rgba(255,255,255,0.4)' }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent" />
              
              <div className="relative space-y-6">
                {[
                  { icon: '🛰️', title: 'AI-Powered Drones', desc: 'Real-time crop monitoring and analysis' },
                  { icon: '📊', title: 'IoT Sensor Network', desc: 'Live soil and environmental metrics' },
                  { icon: '🏭', title: 'Smart Greenhouses', desc: 'Automated climate & growth control' },
                ].map((feature, idx) => (
                  <motion.div
                    key={idx}
                    className="flex items-start gap-4 group"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + idx * 0.1 }}
                    whileHover={{ x: 8 }}
                  >
                    <motion.div
                      className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent/30 to-primary/30 flex items-center justify-center text-2xl flex-shrink-0 backdrop-blur-sm border border-white/10"
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                    >
                      {feature.icon}
                    </motion.div>
                    <div>
                      <h3 className="font-semibold text-white group-hover:text-accent transition-colors">{feature.title}</h3>
                      <p className="text-sm text-white/80">{feature.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Carousel Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex gap-2">
        {carouselImages.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`w-2 h-2 rounded-full transition-all ${
              idx === currentIndex ? 'bg-accent w-8' : 'bg-white/40 hover:bg-white/60'
            }`}
            aria-label={`Go to image ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
