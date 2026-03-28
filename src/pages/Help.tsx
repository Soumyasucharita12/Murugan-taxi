import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useState } from "react";

const Help = () => {
  const [msg, setMsg] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!msg.name || !msg.email || !msg.message) {
      toast.error("Please fill all fields");
      return;
    }
    toast.success("Message sent! We'll get back to you shortly.");
    setMsg({ name: "", email: "", message: "" });
  };

  return (
    <div className="pt-24 pb-16">
      <div className="container max-w-5xl">
        <h1 className="font-heading text-3xl md:text-4xl font-bold text-center mb-2">
          Help <span className="text-gradient-gold">Desk</span>
        </h1>
        <p className="text-center text-muted-foreground mb-12">Need assistance? We're here to help 24/7.</p>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <h2 className="font-heading text-xl font-semibold text-foreground">Contact Information</h2>
            {[
              { icon: Phone, label: "Phone", value: "+91 98765 43210" },
              { icon: Mail, label: "Email", value: "support@murugantaxi.com" },
              { icon: MapPin, label: "Office", value: "123, Anna Salai, Chennai - 600002" },
              { icon: Clock, label: "Hours", value: "24/7 — Always Available" },
              { icon: MessageCircle, label: "WhatsApp", value: "+91 98765 43210" },
            ].map((c) => (
              <div key={c.label} className="flex items-start gap-4 glass-card rounded-xl p-4">
                <c.icon className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <div className="text-sm font-medium text-foreground">{c.label}</div>
                  <div className="text-sm text-muted-foreground">{c.value}</div>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-8 space-y-4">
            <h2 className="font-heading text-xl font-semibold text-foreground">Send us a Message</h2>
            <div className="space-y-2">
              <Label className="text-foreground">Name</Label>
              <Input placeholder="Your name" value={msg.name} onChange={(e) => setMsg((p) => ({ ...p, name: e.target.value }))} />
            </div>
            <div className="space-y-2">
              <Label className="text-foreground">Email</Label>
              <Input type="email" placeholder="your@email.com" value={msg.email} onChange={(e) => setMsg((p) => ({ ...p, email: e.target.value }))} />
            </div>
            <div className="space-y-2">
              <Label className="text-foreground">Message</Label>
              <Textarea placeholder="How can we help?" rows={4} value={msg.message} onChange={(e) => setMsg((p) => ({ ...p, message: e.target.value }))} />
            </div>
            <Button type="submit" className="w-full">Send Message</Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Help;
