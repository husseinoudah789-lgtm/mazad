import Header from '@/components/landing/header';
import Hero from '@/components/landing/hero';
import Features from '@/components/landing/features';
import ValuationCta from '@/components/landing/valuation-cta';
import About from '@/components/landing/about';
import Download from '@/components/landing/download';
import Footer from '@/components/landing/footer';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Features />
        <ValuationCta />
        <About />
        <Download />
      </main>
      <Footer />
    </div>
  );
}
