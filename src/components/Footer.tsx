import { Music } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border/40 bg-card/40 py-10">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2">
            <Music className="h-5 w-5 text-primary" />
          </div>
          <p className="text-sm text-muted-foreground">
            © 2026 SM SUNIL MUSIC. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
