import { LayoutWrapper } from '@/components/layout-wrapper';
import { HeroSection } from '@/components/sections/hero';
import { ServicesSection } from '@/components/sections/services';
import { AboutSection } from '@/components/sections/about';
import { TestimonialsSection } from '@/components/sections/testimonials';
import { FAQSection } from '@/components/sections/faq';
import { SubscriptionsSection } from '@/components/sections/subscriptions';
import { NewsletterSection } from '@/components/sections/newsletter';
import { ContactSection } from '@/components/sections/contact';

export default function Home() {
  return (
    <LayoutWrapper>
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <TestimonialsSection />
      <FAQSection />
      <SubscriptionsSection />
      <NewsletterSection />
      <ContactSection />
    </LayoutWrapper>
  );
}
