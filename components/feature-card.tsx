'use client';

import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  gradient?: string;
  delay?: number;
  index?: number;
}

export function FeatureCard({
  icon: Icon,
  title,
  description,
  gradient = 'from-primary/20 to-accent/20',
  delay = 0,
  index = 0,
}: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      viewport={{ once: true }}
      className="group relative"
    >
      {/* Animated background glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <motion.div
        className="relative bg-white/5 dark:bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/20 group-hover:border-white/40 transition-all h-full"
        whileHover={{
          y: -12,
          borderColor: 'rgba(255, 255, 255, 0.4)',
        }}
      >
        {/* Icon container */}
        <motion.div
          className={`inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br ${gradient} mb-6 border border-white/10 backdrop-blur-sm`}
          whileHover={{
            scale: 1.15,
            rotate: 360,
          }}
          transition={{ duration: 0.6 }}
        >
          <Icon className="w-8 h-8 text-primary group-hover:text-accent transition-colors" />
        </motion.div>

        {/* Content */}
        <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
          {description}
        </p>

        {/* Learn more link */}
        <motion.a
          href="#"
          className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:gap-3 transition-all"
          whileHover={{ x: 4 }}
        >
          Explore
          <motion.span animate={{ x: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
            →
          </motion.span>
        </motion.a>
      </motion.div>
    </motion.div>
  );
}
