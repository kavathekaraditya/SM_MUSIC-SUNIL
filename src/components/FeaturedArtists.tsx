import artist1 from "@/assets/artist1.jpg";
import artist2 from "@/assets/artist2.jpg";
import artist3 from "@/assets/artist3.jpg";
import artist4 from "@/assets/artist4.jpg";
import artist5 from "@/assets/artist5.jpg";
import { Music, Youtube, Instagram, Facebook } from "lucide-react";

const artists = [
  { name: "SM Sunil", role: "Owner", img: artist5, platforms: ["spotify", "youtube", "instagram", "facebook"] },
  { name: "Yallappa Jeerigiwad", role: "Singer", img: artist1, platforms: ["spotify", "youtube", "instagram", "facebook"] },
  { name: "Somu Kempatti", role: "Singer", img: artist2, platforms: ["spotify", "youtube", "instagram", "facebook"] },
  { name: "Devaraaj Jodahali", role: "Singer", img: artist3, platforms: ["spotify", "youtube", "instagram"] },
  { name: "Anand Akkisagar", role: "Singer", img: artist4, platforms: ["spotify", "youtube"] },
,
];

const FeaturedArtists = () => {
  return (
    <section id="artists" className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-center font-display text-3xl font-bold text-foreground sm:text-4xl">
          Featured <span className="text-gradient">Artists</span>
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {artists.map((artist) => (
            <div
              key={artist.name}
              className="group overflow-hidden rounded-xl border border-border/50 bg-card transition-all hover:border-primary/40 hover:glow-primary"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={artist.img}
                  alt={artist.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <h3 className="font-display text-lg font-semibold text-foreground">{artist.name}</h3>
                <p className="text-sm text-muted-foreground">{artist.role}</p>
                <div className="mt-3 flex gap-2">
                  <Music className="h-4 w-4 text-primary" />
                  <Youtube className="h-4 w-4 text-muted-foreground hover:text-foreground" />
                  <Instagram className="h-4 w-4 text-muted-foreground hover:text-foreground" />
                  <Facebook className="h-4 w-4 text-muted-foreground hover:text-foreground" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedArtists;
