import { Car, Phone, Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="border-t border-border bg-card/50 mt-20">
    <div className="container py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Car className="h-6 w-6 text-primary" />
          <span className="font-heading font-bold text-lg text-gradient-gold">Murugan Taxi</span>
        </div>
        <p className="text-sm text-muted-foreground">Your trusted taxi service for safe, comfortable, and affordable rides across Tamil Nadu.</p>
      </div>
      <div>
        <h4 className="font-heading font-semibold mb-3 text-foreground">Quick Links</h4>
        <div className="space-y-2 text-sm text-muted-foreground">
          <Link to="/booking" className="block hover:text-primary">Book a Ride</Link>
          <Link to="/drivers" className="block hover:text-primary">Our Drivers</Link>
          <Link to="/vehicles" className="block hover:text-primary">Vehicles</Link>
          <Link to="/about" className="block hover:text-primary">About Us</Link>
        </div>
      </div>
      <div>
        <h4 className="font-heading font-semibold mb-3 text-foreground">Support</h4>
        <div className="space-y-2 text-sm text-muted-foreground">
          <Link to="/faq" className="block hover:text-primary">FAQ</Link>
          <Link to="/help" className="block hover:text-primary">Help Desk</Link>
        </div>
      </div>
      <div>
        <h4 className="font-heading font-semibold mb-3 text-foreground">Contact</h4>
        <div className="space-y-2 text-sm text-muted-foreground">
          <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /> +91 98765 43210</p>
          <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary" /> info@murugantaxi.com</p>
          <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> Chennai, Tamil Nadu</p>
        </div>
      </div>
    </div>
    <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">
      © 2026 Murugan Taxi. All rights reserved.
    </div>
  </footer>
);

export default Footer;
