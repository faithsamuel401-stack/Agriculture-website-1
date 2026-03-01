'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    id: 1,
    question: 'What payment methods do you accept?',
    answer: 'We accept bank transfers, mobile money (MTN, Airtel, Glo), Stripe, and PayPal. All transactions are secure and encrypted for your protection.',
  },
  {
    id: 2,
    question: 'How do I track my shipments in real-time?',
    answer: 'Once you make a purchase or shipping request, you receive a tracking number. Simply log into your dashboard or use our mobile app to monitor your shipment in real-time with GPS updates.',
  },
  {
    id: 3,
    question: 'What products are available on the marketplace?',
    answer: 'We offer a wide range of agricultural products including seeds, fertilizers, pesticides, farm equipment, processed goods, and more from verified sellers across Nigeria.',
  },
  {
    id: 4,
    question: 'How accurate are the ag-tools and yield predictions?',
    answer: 'Our tools use advanced AI and machine learning trained on years of agricultural data. Accuracy typically ranges from 85-95% depending on weather variables and farmer inputs.',
  },
  {
    id: 5,
    question: 'Is my farm data secure?',
    answer: 'Yes. We use enterprise-grade encryption, comply with international data protection standards, and never share your data without permission. Your privacy is our priority.',
  },
  {
    id: 6,
    question: 'What support do you offer to new users?',
    answer: 'We provide 24/7 customer support via chat, email, and phone. New users also get personalized onboarding and access to our comprehensive knowledge base and video tutorials.',
  },
];

export function FAQSection() {
  const [openId, setOpenId] = useState<number | null>(null);

  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/5 to-background" />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <HelpCircle className="w-6 h-6 text-primary" />
            <span className="text-primary font-semibold">FAQ</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Common <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Questions</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Find answers to frequently asked questions about our services
          </p>
        </motion.div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div
              key={faq.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              viewport={{ once: true }}
            >
              <button
                onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                className="w-full text-left"
              >
                <motion.div
                  className="w-full bg-white/5 dark:bg-white/5 backdrop-blur-xl border border-white/20 rounded-lg p-5 hover:border-white/40 transition-all duration-300 group"
                  whileHover={{ x: 4 }}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-foreground text-lg group-hover:text-primary transition-colors">
                      {faq.question}
                    </h3>
                    <motion.div
                      animate={{ rotate: openId === faq.id ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex-shrink-0"
                    >
                      <ChevronDown className="w-5 h-5 text-primary" />
                    </motion.div>
                  </div>
                </motion.div>
              </button>

              {/* Answer */}
              <AnimatePresence>
                {openId === faq.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="bg-white/5 dark:bg-white/5 backdrop-blur-xl border border-white/20 border-t-0 rounded-b-lg p-5 text-muted-foreground">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Contact CTA */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
        >
          <p className="text-muted-foreground mb-4">
            Didn't find what you're looking for?
          </p>
          <motion.a
            href="#contact"
            className="inline-block bg-gradient-to-r from-primary to-accent text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-shadow"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Contact Our Team
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
