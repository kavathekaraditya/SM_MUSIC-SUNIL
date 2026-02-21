import { useState } from "react";
import { Menu, X, Music } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = ["Home", "Artists", "Our Services", "Distribution Platforms", "Contact Us", "Team"];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleFormClick = () => {
    window.open("https://docs.google.com/forms/d/e/1FAIpQLSdtHMpuPR0nGG3UcSAwcFD8-64-m6Nmb561b4EAYsATuW8bwg/viewform", "_blank");
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Music className="h-7 w-7 text-primary" />
          <span className="font-display text-xl font-bold tracking-tight text-foreground">
            SM SUNIL <span className="text-gradient">MUSIC</span>
          </span>
        </div>

        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
              className="text-base text-muted-foreground transition-colors hover:text-foreground"
            >
              {link}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button variant="outline" size="sm" className="border-primary/50 text-primary hover:bg-primary/10" onClick={handleFormClick}>
            Get Started
          </Button>
          <Button size="sm" className="bg-gradient-primary text-primary-foreground hover:opacity-90" onClick={handleFormClick}>
            Sign Up
          </Button>
        </div>

        <button
          className="lg:hidden text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-border/50 bg-background/95 backdrop-blur-xl lg:hidden">
          <nav className="container mx-auto flex flex-col gap-3 px-4 py-4">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                onClick={() => setMobileOpen(false)}
              >
                {link}
              </a>
            ))}
            <Button size="sm" className="mt-2 bg-gradient-primary text-primary-foreground" onClick={handleFormClick}>
              Get Started
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
