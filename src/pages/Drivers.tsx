import { Star, Car } from "lucide-react";
import { drivers } from "@/data/drivers";

const Drivers = () => (
  <div className="pt-24 pb-16">
    <div className="container">
      <h1 className="font-heading text-3xl md:text-4xl font-bold text-center mb-2">
        Our <span className="text-gradient-gold">Expert Drivers</span>
      </h1>
      <p className="text-center text-muted-foreground mb-12">Experienced, professional, and courteous — meet our team.</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {drivers.map((d) => (
          <div key={d.id} className="glass-card rounded-xl overflow-hidden hover:border-primary/40 transition-all group">
            <div className="aspect-square overflow-hidden">
              <img src={d.photo} alt={d.name} loading="lazy" width={200} height={200} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="p-5 space-y-2">
              <h3 className="font-heading font-semibold text-lg text-foreground">{d.name}</h3>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-1 text-primary"><Star className="h-3.5 w-3.5" /> {d.rating}</span>
                <span>{d.experience} yrs exp</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-1 text-muted-foreground"><Car className="h-3.5 w-3.5" /> {d.vehicle}</span>
                <span className="font-semibold text-primary">₹{d.price}/day</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default Drivers;
