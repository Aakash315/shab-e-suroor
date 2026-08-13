import GrainOverlay from "@/components/GrainOverlay";
import TopBar from "@/components/TopBar";
import RadioPlayer from "@/components/RadioPlayer";

export default function Home() {
  return (
    <main className="relative flex min-h-dvh flex-1 flex-col items-center justify-between overflow-hidden">
      <div
        className="hero-bg fixed inset-0 z-0 bg-cover bg-center"
        aria-hidden="true"
      >
        <div className="h-full w-full bg-gradient-to-b from-black/35 via-transparent to-black/80" />
      </div>

      <GrainOverlay />

      <TopBar />

      <div className="flex-1" />

      <RadioPlayer />
    </main>
  );
}
