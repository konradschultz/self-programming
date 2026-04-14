import { useEffect, useRef, type ReactNode } from 'react';
import LandingNav from '../components/landing/LandingNav';
import HeroSection from '../components/landing/HeroSection';
import PainSection from '../components/landing/PainSection';
import SolutionSection from '../components/landing/SolutionSection';
import HowItWorksSection from '../components/landing/HowItWorksSection';
import TestimonialsSection from '../components/landing/TestimonialsSection';
import PricingSection from '../components/landing/PricingSection';
import FAQSection from '../components/landing/FAQSection';
import FinalCTASection from '../components/landing/FinalCTASection';
import LandingFooter from '../components/landing/LandingFooter';

const FadeIn = ({ children }: { children: ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.remove('opacity-0', 'translate-y-4');
          el.classList.add('opacity-100', 'translate-y-0');
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="opacity-0 translate-y-4 transition-all duration-700 ease-out"
    >
      {children}
    </div>
  );
};

const LandingPage = () => (
  <div className="min-h-screen bg-base-100">
    <LandingNav />
    <HeroSection />
    <FadeIn><PainSection /></FadeIn>
    <FadeIn><SolutionSection /></FadeIn>
    <FadeIn><HowItWorksSection /></FadeIn>
    <FadeIn><TestimonialsSection /></FadeIn>
    <FadeIn><PricingSection /></FadeIn>
    <FadeIn><FAQSection /></FadeIn>
    <FadeIn><FinalCTASection /></FadeIn>
    <LandingFooter />
  </div>
);

export default LandingPage;
