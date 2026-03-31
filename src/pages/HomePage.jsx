import HeroSection from "../components/sections/HeroSection";
import MaterialStorySection from "../components/sections/MaterialStorySection";
import CollectionZoomGallerySection from "../components/sections/CollectionZoomGallerySection";
import ClosingCinematicSection from "../components/sections/ClosingCinematicSection";
import FounderNoteSection from "../components/sections/FounderNoteSection";

function HomePage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-50">
      <HeroSection />
      <MaterialStorySection />
      <CollectionZoomGallerySection />
      <ClosingCinematicSection />
      <FounderNoteSection />
    </main>
  );
}

export default HomePage;
