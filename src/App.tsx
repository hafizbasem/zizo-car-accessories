import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import Lenis from 'lenis';
import { ScrollProgressGauge } from './components/MotionPrimitives';
import { IgnitionPreloader } from './components/IgnitionPreloader';
import { HeaderNav } from './components/HeaderNav';
import { InteractiveCarHero } from './components/InteractiveCarHero';
import { LiveTelemetryMarquee } from './components/LiveTelemetryMarquee';
import { ServicesStorySection } from './components/ServicesStorySection';
import { MakkahHeatAndMatcher } from './components/MakkahHeatAndMatcher';
import { BeforeAfterCompare } from './components/BeforeAfterCompare';
import { CatalogShowcase } from './components/CatalogShowcase';
import { BookingWizard } from './components/BookingWizard';
import { ThermalLabAndEstimator } from './components/ThermalLabAndEstimator';
import { QualityAndLocationFooter } from './components/QualityAndLocationFooter';

export function App() {
  const [preselectedService, setPreselectedService] = useState<string | null>(null);
  const [, setReady] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" dir="rtl" className="min-h-screen bg-[#07080B] text-[#F8FAFC] relative">
        <IgnitionPreloader onComplete={() => setReady(true)} />
        <ScrollProgressGauge />
        <HeaderNav />

        <main>
          <InteractiveCarHero />
          <LiveTelemetryMarquee />
          <ServicesStorySection onSelectService={(srv) => setPreselectedService(srv)} />
          <MakkahHeatAndMatcher onSelectRecommendation={(srv) => setPreselectedService(srv)} />
          <BeforeAfterCompare />
          <ThermalLabAndEstimator />
          <CatalogShowcase />
          <BookingWizard preselectedService={preselectedService} />
        </main>

        <QualityAndLocationFooter />
      </div>
    </MotionConfig>
  );
}

export default App;
