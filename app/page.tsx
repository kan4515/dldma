import { CtaSection } from "@/components/CtaSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { IntroSection } from "@/components/IntroSection";
import { NoticeSection } from "@/components/NoticeSection";
import { ProgramSection } from "@/components/ProgramSection";
import { ReviewSection } from "@/components/ReviewSection";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <IntroSection />
        <ProgramSection />
        <NoticeSection />
        <ReviewSection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
