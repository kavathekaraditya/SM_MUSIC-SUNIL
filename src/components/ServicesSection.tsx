import {
  Music, TrendingUp, Phone, Mic, BookOpen, Fingerprint,
  FileText, BarChart3, DollarSign, Video, ShieldAlert,
  Award, Youtube, Monitor, ArrowRight
} from "lucide-react";

const services = [
  { icon: Music, title: "Digital Music Distribution", desc: "Get your music on 150+ platforms worldwide with our efficient distribution service.", link: "Start Distributing" },
  { icon: TrendingUp, title: "Music Marketing", desc: "Boost your music's reach through strategic marketing campaigns and promotions.", link: "Start Marketing" },
  { icon: Phone, title: "Callertune (CRBT)", desc: "Create caller tunes and set caller ringback tones across all major telecom networks.", link: "Learn More" },
  { icon: Mic, title: "Artist Services", desc: "We help new and experienced musicians build their career with full support and guidance.", link: "Learn More" },
  { icon: BookOpen, title: "Music Publishing", desc: "Ensure your music copyrights are protected while earning royalties from your work.", link: "Start Publishing" },
  { icon: Fingerprint, title: "Content ID", desc: "Protect your music from unauthorized use with YouTube Content ID integration.", link: "Learn More" },
  { icon: FileText, title: "Lyrics Distribution", desc: "Distribute your lyrics across popular platforms for maximum visibility.", link: "Start Distributing" },
  { icon: BarChart3, title: "Report and Analytics", desc: "Access detailed reports and analytics to track your music's performance worldwide.", link: "Learn More" },
  { icon: DollarSign, title: "Affordable", desc: "Get market-leading pricing for all distribution services across major platforms.", link: "Learn More" },
  { icon: Video, title: "Video Distribution", desc: "Distribute your music videos across platforms for wider audience reach.", link: "Start Distributing" },
  { icon: ShieldAlert, title: "Illegal Takedown", desc: "We help remove illegally distributed content and protect your intellectual property.", link: "Learn More" },
  { icon: Award, title: "IPRS Music Publishing", desc: "Register your music with IPRS for comprehensive royalty collection.", link: "Learn More" },
  { icon: Youtube, title: "YouTube Channel Management", desc: "Complete YouTube channel optimization, strategy, and management services.", link: "Learn More" },
  { icon: Monitor, title: "YouTube CMS", desc: "Advanced Content Management System tools for managing your YouTube content.", link: "Learn More" },
];

const ServicesSection = () => {
  return (
    <section id="our-services" className="bg-gradient-card py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-center font-display text-3xl font-bold text-foreground sm:text-4xl">
          Our <span className="text-gradient">Services</span>
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group rounded-xl border border-border/40 bg-card/60 p-6 backdrop-blur-sm transition-all hover:border-primary/50 hover:bg-card"
            >
              <service.icon className="h-10 w-10 text-primary" />
              <h3 className="mt-4 font-display text-lg font-semibold text-foreground">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {service.desc}
              </p>
              <a
                href="#"
                className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-accent"
              >
                {service.link} <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
