'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Users, Target, Lightbulb, Award } from 'lucide-react';

export function AboutSection() {
  const stats = [
    { label: 'Farmers Connected', value: '5,000+', icon: Users },
    { label: 'Trading Volume', value: '₦2.5B+', icon: Target },
    { label: 'Crop Types', value: '50+', icon: Lightbulb },
    { label: 'Awards', value: '15+', icon: Award },
  ];

  return (
    <section id="about" className="relative py-20 md:py-32 overflow-hidden bg-background">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl border border-white/20">
              <Image
                src="/images/about-team.jpg"
                alt="AgriBridge Team"
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              {/* Glassmorphic overlay */}
              <div className="absolute inset-0 backdrop-blur-sm bg-black/10" />
            </div>
            {/* Floating Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-6 -right-6 bg-gradient-to-br from-primary/20 to-accent/20 backdrop-blur-xl text-white p-6 rounded-2xl shadow-2xl max-w-xs border border-white/20 hover:border-white/40 transition-all"
              whileHover={{ y: -8, scale: 1.05 }}
            >
              <p className="text-3xl font-bold mb-2 bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">5K+</p>
              <p className="text-sm text-white/90">Farmers trust AgriBridge for their farm operations</p>
            </motion.div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              Empowering Modern Agriculture
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              AgriBridge is Africa's leading agricultural technology platform, connecting farmers, distributors, and consumers through innovative solutions.
            </p>
            <p className="text-lg text-muted-foreground mb-8">
              Since 2024, we've been revolutionizing how agricultural products are grown, tracked, and distributed using cutting-edge technology like drones, IoT sensors, and AI-powered analytics.
            </p>

            {/* Values */}
            <div className="space-y-4 mb-8">
              {[
                { title: 'Sustainable', desc: 'Promoting environmentally responsible farming practices', icon: '🌱' },
                { title: 'Transparent', desc: 'Complete visibility across the supply chain', icon: '👁️' },
                { title: 'Innovative', desc: 'Leveraging AI and IoT for smarter farming', icon: '⚡' },
              ].map((value, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ x: 10, borderColor: 'rgba(255,255,255,0.4)' }}
                  className="flex items-start gap-4 p-5 rounded-xl bg-white/5 dark:bg-white/5 backdrop-blur-xl hover:bg-white/10 dark:hover:bg-white/10 border border-white/20 transition-all"
                >
                  <div className="text-2xl flex-shrink-0 mt-1">
                    {value.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground hover:text-primary transition-colors">{value.title}</h4>
                    <p className="text-sm text-muted-foreground">{value.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <p className="text-sm text-muted-foreground italic">
              Developed by SIMZYFLOXZY 2026
            </p>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -8, scale: 1.02 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative bg-white/5 dark:bg-white/5 backdrop-blur-xl rounded-xl p-6 text-center border border-white/20 group-hover:border-white/40 transition-all h-full">
                <div className="flex justify-center mb-4">
                  <motion.div
                    className="bg-gradient-to-br from-primary/20 to-accent/20 w-14 h-14 rounded-full flex items-center justify-center border border-white/10"
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <stat.icon className="w-7 h-7 text-primary group-hover:text-accent transition-colors" />
                  </motion.div>
                </div>
                <p className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
