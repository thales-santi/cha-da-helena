import { Hero } from "@/components/Hero";
import { GiftExplanation } from "@/components/GiftExplanation";
import { RsvpSection } from "@/components/RsvpSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <GiftExplanation />
      <RsvpSection />
      <Footer />
    </main>
  );
}
