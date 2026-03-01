'use client';

import Image from 'next/image';
import { LayoutWrapper } from '@/components/layout-wrapper';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const tiers = [
  {
    name: 'Starter',
    price: '₦14,999',
    period: '/month',
    description: 'Perfect for small farms',
    features: [
      'Basic marketplace access',
      'Up to 10 product listings',
      'Email support',
      'Standard analytics',
      'Mobile app access',
    ],
    popular: false,
  },
  {
    name: 'Professional',
    price: '₦39,999',
    period: '/month',
    description: 'For established operations',
    features: [
      'Unlimited product listings',
      'Advanced marketplace access',
      'Priority support',
      'Advanced analytics',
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
    description: 'For large operations',
    features: [
      'Full platform access',
      'Dedicated account manager',
      'Custom integrations',
      '24/7 support',
      'Advanced compliance',
      'White-label options',
      'Analytics suite',
      'Custom reporting',
    ],
    popular: false,
  },
];

export default function SubscriptionsPage() {
  return (
    <LayoutWrapper>
      {/* Hero Section with Image */}
      <div className="relative h-64 sm:h-80 md:h-96 overflow-hidden">
        <Image
          src="/images/compliance-security.jpg"
          alt="Subscription plans and security"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white max-w-2xl px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Simple, Transparent Pricing</h1>
            <p className="text-lg text-white/90">
              Choose the plan that's right for your farm. Transparent pricing, no hidden fees.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-b from-secondary to-background py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Upgrade or downgrade anytime. Start with a 14-day free trial.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {tiers.map((tier, idx) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Card
                className={`h-full flex flex-col ${
                  tier.popular ? 'border-primary border-2 shadow-xl md:scale-105' : ''
                }`}
              >
                {tier.popular && (
                  <div className="bg-accent text-white text-sm font-semibold py-2 px-4 text-center">
                    Most Popular
                  </div>
                )}

                <CardHeader>
                  <CardTitle className="text-2xl">{tier.name}</CardTitle>
                  <CardDescription>{tier.description}</CardDescription>
                  <div className="mt-6">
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

        {/* FAQ */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-foreground mb-8 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {[
              {
                q: 'Can I upgrade or downgrade my plan?',
                a: 'Yes, you can change your plan anytime. Changes take effect immediately.',
              },
              {
                q: 'Do you offer a free trial?',
                a: 'Yes, 14-day free trial of the Professional plan with no credit card required.',
              },
              {
                q: 'What payment methods are accepted?',
                a: 'We accept all major credit cards, bank transfers, and digital payment methods.',
              },
              {
                q: 'Is there an annual discount?',
                a: 'Yes, save 20% when you choose annual billing instead of monthly.',
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-secondary rounded-lg p-6 border border-border"
              >
                <h3 className="font-semibold text-foreground mb-2">{item.q}</h3>
                <p className="text-sm text-muted-foreground">{item.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </LayoutWrapper>
  );
}
