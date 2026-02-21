import { ChevronRight } from "lucide-react";

const categories = [
  {
    title: "Streaming",
    platforms: ["Spotify", "Apple Music", "JioSaavn", "YouTube Music", "Tidal", "Amazon Music", "TikTok", "Pandora", "Deezer", "Napster"],
  },
  {
    title: "Digital Stores",
    platforms: ["iTunes", "Google Play", "Amazon", "Beatport", "7Digital", "Anghami", "KKBox", "NetEase"],
  },
  {
    title: "Regional Platforms",
    platforms: ["Gaana", "Wynk Music", "Hungama", "Resso", "Boomplay", "Audiomack"],
  },
  {
    title: "Video Platforms",
    platforms: ["YouTube Content ID", "Vevo", "Apple TV Music", "Amazon Music Video", "TikTok", "Instagram Video"],
  },
];

const PlatformsSection = () => {
  return (
    <section id="distribution-platforms" className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-center font-display text-3xl font-bold text-foreground sm:text-4xl">
          Distribution <span className="text-gradient">Platforms</span>
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className="rounded-xl border border-border/40 bg-card/60 p-6"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold text-foreground">
                  {cat.title}
                </h3>
                <ChevronRight className="h-5 w-5 text-primary" />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                {cat.platforms.map((p) => (
                  <span
                    key={p}
                    className="rounded-md bg-secondary px-3 py-2 text-sm text-secondary-foreground"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PlatformsSection;
