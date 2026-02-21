import { Button } from "@/components/ui/button";

const HeroSection = () => {
  const handleFormClick = () => {
    window.open("https://docs.google.com/forms/d/e/1FAIpQLSdtHMpuPR0nGG3UcSAwcFD8-64-m6Nmb561b4EAYsATuW8bwg/viewform", "_blank");
  };

  return (
    <section id="home" className="relative flex min-h-[80vh] items-center justify-center bg-gradient-hero pt-16">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[120px]" />
      </div>
      <div className="container relative z-10 mx-auto px-4 text-center">
        <h1 className="font-display text-4xl font-bold leading-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
          Distribute Your Music{" "}
          <span className="text-gradient">Globally</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
          Reach millions of listeners worldwide through 150+ music platforms
        </p>
        <Button className="mt-8 bg-gradient-primary px-12 py-6 text-xl text-primary-foreground glow-primary hover:opacity-90" onClick={handleFormClick}>
          Start Distributing Now
        </Button>
      </div>
    </section>
  );
};

export default HeroSection;
