import { Link } from "react-router-dom";
import { Car, Users, Bus, Star, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-taxi.jpg";

const services = [
  { icon: Users, title: "Acting Driver", desc: "Professional drivers to drive your own car safely to your destination.", link: "/booking?service=acting-driver" },
  { icon: Car, title: "Cab Booking", desc: "Comfortable sedan & SUV cabs for city rides and outstation trips.", link: "/booking?service=cab" },
  { icon: Bus, title: "Mini Bus Booking", desc: "Spacious mini buses for group travel, events, and pilgrimages.", link: "/booking?service=minibus" },
];

const Index = () => (
  <div>
    {/* Hero */}
    <section className="relative min-h-[90vh] flex items-center">
      <div className="absolute inset-0">
        <img src={heroImg} alt="Murugan Taxi hero" width={1920} height={1080} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/40" />
      </div>
      <div className="container relative z-10 py-20">
        <div className="max-w-xl space-y-6 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium">
            <Star className="h-4 w-4" /> Trusted by 10,000+ riders
          </div>
          <h1 className="font-heading text-5xl md:text-6xl font-extrabold leading-tight">
            Your Ride, <span className="text-gradient-gold">Your Way</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Safe, reliable, and affordable taxi service across Tamil Nadu. Book a cab, hire a driver, or rent a mini bus — all in one place.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/booking">
              <Button size="lg" className="text-base font-semibold gap-2">
                Book Now <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="/drivers">
              <Button size="lg" variant="outline" className="text-base font-semibold border-primary/30 text-primary hover:bg-primary/10">
                View Drivers
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>

    {/* Services */}
    <section className="container py-20">
      <h2 className="font-heading text-3xl md:text-4xl font-bold text-center mb-4">Our <span className="text-gradient-gold">Services</span></h2>
      <p className="text-center text-muted-foreground mb-12 max-w-lg mx-auto">Choose from our range of premium transportation services.</p>
      <div className="grid md:grid-cols-3 gap-6">
        {services.map((s) => (
          <Link to={s.link} key={s.title} className="glass-card rounded-xl p-8 hover:border-primary/40 transition-all group">
            <s.icon className="h-10 w-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="font-heading text-xl font-semibold mb-2 text-foreground">{s.title}</h3>
            <p className="text-sm text-muted-foreground mb-4">{s.desc}</p>
            <span className="text-primary text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
              Book now <ArrowRight className="h-3 w-3" />
            </span>
          </Link>
        ))}
      </div>
    </section>

    {/* Stats */}
    <section className="container py-16">
      <div className="glass-card rounded-2xl p-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center glow-gold">
        {[
          ["10,000+", "Happy Riders"],
          ["50+", "Vehicles"],
          ["12+", "Expert Drivers"],
          ["4.8★", "Average Rating"],
        ].map(([val, label]) => (
          <div key={label}>
            <div className="font-heading text-3xl font-bold text-primary">{val}</div>
            <div className="text-sm text-muted-foreground mt-1">{label}</div>
          </div>
        ))}
      </div>
    </section>
  </div>
);

export default Index;
