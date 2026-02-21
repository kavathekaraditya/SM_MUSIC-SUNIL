import { Building, MapPin, Phone, MessageCircle, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const contactInfo = [
  { icon: Building, label: "Company", value: "SM SUNIL Music" },
  { icon: MapPin, label: "Address", value: "AT POST SAVADI, KARANATAKA, INDIA 586214" },
  { icon: Phone, label: "Phone", value: "+91 7795948210" },
  { icon: MessageCircle, label: "WhatsApp", value: "+91 7795948210" },
  { icon: Mail, label: "Email", value: "info@smsunilmusic.com" },
  { icon: Clock, label: "Business Hours", value: "Mon-Sat: 10 AM - 6 PM" },
];

const ContactSection = () => {
  return (
    <section id="contact-us" className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-center font-display text-3xl font-bold text-foreground sm:text-4xl">
          Contact <span className="text-gradient">Us</span>
        </h2>
        <p className="mt-3 text-center text-muted-foreground">
          Get in touch with us for any inquiries
        </p>
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div>
            <h3 className="font-display text-xl font-semibold text-foreground">Contact Information</h3>
            <div className="mt-6 space-y-5">
              {contactInfo.map((item) => (
                <div key={item.label} className="flex items-start gap-3">
                  <item.icon className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <p className="text-sm font-medium text-foreground">{item.label}</p>
                    <p className="text-sm text-muted-foreground">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-border/40 bg-card/60 p-6">
            <h3 className="font-display text-xl font-semibold text-foreground">Send a Message</h3>
            <form className="mt-6 space-y-4">
              <Input placeholder="Your Name" className="bg-input/50" />
              <Input type="email" placeholder="Your Email" className="bg-input/50" />
              <Input placeholder="Subject" className="bg-input/50" />
              <Textarea placeholder="Your Message" rows={4} className="bg-input/50" />
              <Button className="w-full bg-gradient-primary text-primary-foreground hover:opacity-90">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
