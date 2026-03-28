import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import sedanImg from "@/assets/sedan.jpg";
import suvImg from "@/assets/suv.jpg";
import minibusImg from "@/assets/minibus.jpg";

const vehicles = [
  { name: "Sedan", img: sedanImg, seats: "4 Passengers", price: "₹12/km", desc: "Comfortable sedans perfect for city rides and short trips.", link: "/booking?vehicle=sedan" },
  { name: "SUV", img: suvImg, seats: "6 Passengers", price: "₹16/km", desc: "Spacious SUVs ideal for family trips and outstation travel.", link: "/booking?vehicle=suv" },
  { name: "Mini Bus", img: minibusImg, seats: "12–20 Passengers", price: "₹22/km", desc: "Perfect for group travel, corporate events, and pilgrimages.", link: "/booking?vehicle=minibus" },
];

const Vehicles = () => (
  <div className="pt-24 pb-16">
    <div className="container">
      <h1 className="font-heading text-3xl md:text-4xl font-bold text-center mb-2">
        Our <span className="text-gradient-gold">Fleet</span>
      </h1>
      <p className="text-center text-muted-foreground mb-12">Well-maintained vehicles for every occasion.</p>

      <div className="grid md:grid-cols-3 gap-8">
        {vehicles.map((v) => (
          <div key={v.name} className="glass-card rounded-2xl overflow-hidden hover:border-primary/40 transition-all group">
            <div className="aspect-video overflow-hidden">
              <img src={v.img} alt={v.name} loading="lazy" width={800} height={512} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="p-6 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-heading text-xl font-bold text-foreground">{v.name}</h3>
                <span className="text-primary font-semibold">{v.price}</span>
              </div>
              <p className="text-sm text-muted-foreground">{v.desc}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">{v.seats}</span>
                <Link to={v.link}>
                  <Button size="sm" className="gap-1">Book <ArrowRight className="h-3 w-3" /></Button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default Vehicles;
