import { Shield, Clock, Heart, Award } from "lucide-react";

const values = [
  { icon: Shield, title: "Safety First", desc: "All vehicles are GPS-tracked and drivers are verified with background checks." },
  { icon: Clock, title: "24/7 Availability", desc: "We're available round the clock, 365 days a year for your convenience." },
  { icon: Heart, title: "Customer Care", desc: "Dedicated support team to assist you before, during, and after your ride." },
  { icon: Award, title: "Best Prices", desc: "Transparent pricing with no hidden charges. Pay what you see." },
];

const About = () => (
  <div className="pt-24 pb-16">
    <div className="container max-w-4xl">
      <h1 className="font-heading text-3xl md:text-4xl font-bold text-center mb-2">
        About <span className="text-gradient-gold">Murugan Taxi</span>
      </h1>
      <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
        Founded in Chennai, Murugan Taxi has been providing reliable and affordable transportation services across Tamil Nadu for over a decade. Our mission is to make every journey safe, comfortable, and memorable.
      </p>

      <div className="grid sm:grid-cols-2 gap-6 mb-16">
        {values.map((v) => (
          <div key={v.title} className="glass-card rounded-xl p-6 flex gap-4">
            <v.icon className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-heading font-semibold text-foreground mb-1">{v.title}</h3>
              <p className="text-sm text-muted-foreground">{v.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="glass-card rounded-2xl p-8 text-center glow-gold">
        <h2 className="font-heading text-2xl font-bold text-foreground mb-3">Our Promise</h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          We treat every ride like it's for our own family. From the cleanliness of our vehicles to the professionalism of our drivers, every detail matters to us. Your trust is our greatest asset.
        </p>
      </div>
    </div>
  </div>
);

export default About;
