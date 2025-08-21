import { Header } from '@/components/header';
import { HeroSection } from '@/components/hero-section';
import { CountdownSection } from '@/components/countdown-section';
import { AboutSection } from '@/components/about-section';
import { ExperienceSection } from '@/components/experience-section';
import { MinistersSection } from '@/components/ministers-section';
import { ScheduleSection } from '@/components/schedule-section';
import { MemoriesSection } from '@/components/memories-section';
import { TestimonialsSection } from '@/components/testimonials-section';
import { Footer } from '@/components/footer';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <CountdownSection />
      <AboutSection />
      <ExperienceSection />
      <MinistersSection />
      {/* <ScheduleSection />
      <MemoriesSection /> */}
      <TestimonialsSection />
      <Footer />
    </div>
  );
}
