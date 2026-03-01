'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Package, Truck, BarChart3, Shield, Zap, TrendingUp } from 'lucide-react';

const services = [
  {
    icon: Package,
    title: 'Digital Marketplace',
    description: 'Connect directly with buyers and sellers. Access ₦2.5B+ trading volume with secure transactions.',
    image: '/images/service-marketplace.jpg',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Truck,
    title: 'Smart Logistics',
    description: 'Real-time GPS tracking and IoT-enabled shipment monitoring for agricultural products.',
    image: '/images/service-logistics.jpg',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: BarChart3,
    title: 'Farm Tools Suite',
    description: 'AI-powered analytics, yield calculators, and farm management planning tools.',
    image: '/images/service-tools.jpg',
    color: 'from-purple-500 to-pink-500',
  },
];

export function ServicesSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="services" className="relative py-20 md:py-32 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -translate-y-1/2" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Our Core Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive agricultural technology solutions designed to streamline your farming operations and maximize profitability
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="group relative"
            >
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <motion.div
                className="relative bg-white/5 dark:bg-white/5 rounded-2xl overflow-hidden border border-white/20 hover:border-white/40 transition-all duration-300 h-full flex flex-col shadow-lg backdrop-blur-xl"
                whileHover={{ y: -8 }}
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  
                  {/* Icon badge */}
                  <motion.div
                    className={`absolute top-4 right-4 bg-gradient-to-br ${service.color} p-3 rounded-full text-white shadow-lg`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <service.icon className="w-6 h-6" />
                  </motion.div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground flex-1 mb-4 text-sm leading-relaxed">
                    {service.description}
                  </p>
                  <motion.button
                    className="text-primary font-semibold flex items-center gap-2 hover:gap-3 transition-all hover:translate-x-1"
                    whileHover={{ x: 4 }}
                  >
                    Learn More
                    <motion.span animate={{ x: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
                      →
                    </motion.span>
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            { icon: Zap, label: 'Lightning Fast', text: 'Sub-second transaction processing' },
            { icon: Shield, label: 'Enterprise Security', text: 'Bank-level encryption & compliance' },
            { icon: TrendingUp, label: 'Growth Focused', text: 'Tools to scale your farm business' },
          ].map((feature, idx) => (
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
                <motion.div
                  className="bg-gradient-to-br from-primary/20 to-accent/20 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                >
                  <feature.icon className="w-7 h-7 text-primary" />
                </motion.div>
                <h4 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">{feature.label}</h4>
                <p className="text-sm text-muted-foreground">{feature.text}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
