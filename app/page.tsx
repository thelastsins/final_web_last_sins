import Navbar from "./Components/Navbar";
import AnimatedHero from "./Components/AnimatedHero";
import ChapterSection from "./Components/ChapterSection";
import AuthorSection from "./Components/AuthorSection";
import ArchivesSection from "./Components/ArchivesSection";
export default function Home() {
  return (
    <main>
      <Navbar />
      <AnimatedHero />
      <ChapterSection />
      <AuthorSection />
      <ArchivesSection />
    </main>
  );
}