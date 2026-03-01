'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const tiers = [
  {
    name: 'Starter',
    price: '₦14,999',
    period: '/month',
    description: 'Perfect for small farms just getting started',
    features: [
      'Basic marketplace access',
      'Up to 10 product listings',
      'Email support',
      'Standard analytics dashboard',
      'Mobile app access',
    ],
    popular: false,
  },
  {
    name: 'Professional',
    price: '₦39,999',
    period: '/month',
    description: 'Ideal for established operations',
    features: [
      'Advanced marketplace access',
      'Unlimited product listings',
      'Priority email & phone support',
      'Advanced analytics & insights',
      'Logistics dashboard',
      'Bulk import tools',
      'API access',
      'Custom integrations',
    ],
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'pricing',
    description: 'For large-scale operations',
    features: [
      'Full platform access',
      'Dedicated account manager',
      'Custom integrations',
      '24/7 premium support',
      'Advanced compliance tools',
      'White-label options',
      'Data analytics suite',
      'Custom reporting',
      'Priority feature requests',
    ],
    popular: false,
  },
];

export function SubscriptionsSection() {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden bg-gradient-to-b from-background to-secondary/50">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Simple, <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Transparent Pricing</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the plan that's right for your farm. Upgrade or downgrade anytime. No hidden fees.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {tiers.map((tier, idx) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -12 }}
              className={`relative group ${tier.popular ? 'lg:scale-105' : ''}`}
            >
              {/* Glow effect */}
              {tier.popular && (
                <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-accent/30 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              )}

              <Card
                className={`h-full flex flex-col relative backdrop-blur-xl bg-white/5 dark:bg-white/5 border-white/20 group-hover:border-white/40 transition-all ${
                  tier.popular ? 'border-2 border-primary shadow-2xl' : ''
                }`}
              >
                {tier.popular && (
                  <motion.div
                    className="bg-gradient-to-r from-primary to-accent text-white text-sm font-semibold py-2 px-4 text-center"
                    animate={{ scale: [1, 1.02, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                  >
                    Most Popular
                  </motion.div>
                )}
                <CardHeader>
                  <CardTitle className="text-2xl">{tier.name}</CardTitle>
                  <CardDescription>{tier.description}</CardDescription>
                  <div className="mt-6 mb-4">
                    <span className="text-5xl font-bold text-foreground">
                      {tier.price}
                    </span>
                    <span className="text-muted-foreground ml-2">{tier.period}</span>
                  </div>
                </CardHeader>

                <CardContent className="flex-1 flex flex-col">
                  <Button
                    size="lg"
                    className={`w-full mb-8 ${
                      tier.popular
                        ? ''
                        : 'bg-secondary text-foreground hover:bg-border'
                    }`}
                  >
                    Get Started
                  </Button>

                  <div className="space-y-4 flex-1">
                    {tier.features.map((feature, fIdx) => (
                      <motion.div
                        key={fIdx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 + fIdx * 0.05 }}
                        className="flex items-start gap-3"
                      >
                        <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-foreground">{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="mt-20 max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">
            Frequently Asked Questions
          </h3>
          <div className="space-y-4">
            {[
              {
                q: 'Can I change my plan anytime?',
                a: 'Yes! You can upgrade or downgrade your plan at any time. Changes take effect on your next billing cycle.',
              },
              {
                q: 'Is there a free trial?',
                a: 'Yes, we offer a 14-day free trial with full access to the Professional plan. No credit card required.',
              },
              {
                q: 'What payment methods do you accept?',
                a: 'We accept all major credit cards, bank transfers, Nigerian bank transfers, and digital payment methods like Flutterwave, Paystack, and Stripe for your convenience.',
              },
              {
                q: 'Do you offer discounts for annual billing?',
                a: 'Yes, customers who choose annual billing get 20% off the monthly subscription price. Annual payment in Nigerian Naira is processed securely.',
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -4, borderColor: 'rgba(255, 255, 255, 0.4)' }}
                className="group bg-white/5 dark:bg-white/5 backdrop-blur-xl rounded-xl p-6 border border-white/20 transition-all hover:bg-white/10 dark:hover:bg-white/10"
              >
                <h4 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">{item.q}</h4>
                <p className="text-sm text-muted-foreground">{item.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
