import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { ValueGrid } from "./components/ValueGrid";
import { StackShowcase } from "./components/StackShowcase";
import { WaitlistSection } from "./components/WaitlistSection";
import { FinalCta } from "./components/FinalCta";
import { Footer } from "./components/Footer";

export default function Home() {
  return (
    <div id="top" className="flex flex-1 flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <ValueGrid />
        <StackShowcase />
        <WaitlistSection />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
