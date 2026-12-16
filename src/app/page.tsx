import Comparison from "@/components/blocks/comparison";
import Download from "@/components/blocks/download";
import FAQ from "@/components/blocks/faq";
import HowItWorks from "@/components/blocks/how-it-works";
import SyncEngine from "@/components/blocks/sync-engine";
import { Hero } from "@/features/home/components/hero";
import { SecuritySection } from "@/features/home/components/security-section";
import { VaultFolder } from "@/features/home/components/vault-folder";
import { SmoothScroll } from "@/lib/smooth-scroll";

export default function HomePage() {
  return (
    <main>
      <SmoothScroll />
      <Hero />
      <VaultFolder />
      <HowItWorks />
      <SyncEngine />
      <Comparison />
      <SecuritySection />
      <FAQ />
      <Download />
    </main>
  );
}
