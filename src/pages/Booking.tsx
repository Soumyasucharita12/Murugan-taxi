import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { MapPin, Calendar, Car, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

const Booking = () => {
  const [searchParams] = useSearchParams();
  const preService = searchParams.get("service") || "";

  const [form, setForm] = useState({
    pickup: "",
    drop: "",
    date: "",
    time: "",
    vehicle: preService === "minibus" ? "minibus" : preService === "cab" ? "sedan" : "",
    service: preService || "",
  });

  const handleChange = (field: string, value: string) => setForm((p) => ({ ...p, [field]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.pickup || !form.drop || !form.date || !form.time || !form.vehicle) {
      toast.error("Please fill all fields");
      return;
    }
    toast.success("Booking confirmed! Redirecting to payment...");
    // Razorpay integration placeholder
  };

  return (
    <div className="pt-24 pb-16">
      <div className="container max-w-2xl">
        <h1 className="font-heading text-3xl md:text-4xl font-bold mb-2 text-center">
          Book Your <span className="text-gradient-gold">Ride</span>
        </h1>
        <p className="text-center text-muted-foreground mb-10">Fill in the details and we'll get you moving.</p>

        <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-8 space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="flex items-center gap-2 text-foreground"><MapPin className="h-4 w-4 text-primary" /> Pickup Location</Label>
              <Input placeholder="Enter pickup address" value={form.pickup} onChange={(e) => handleChange("pickup", e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label className="flex items-center gap-2 text-foreground"><MapPin className="h-4 w-4 text-primary" /> Drop Location</Label>
              <Input placeholder="Enter drop address" value={form.drop} onChange={(e) => handleChange("drop", e.target.value)} />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="flex items-center gap-2 text-foreground"><Calendar className="h-4 w-4 text-primary" /> Date</Label>
              <Input type="date" value={form.date} onChange={(e) => handleChange("date", e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label className="flex items-center gap-2 text-foreground"><Calendar className="h-4 w-4 text-primary" /> Time</Label>
              <Input type="time" value={form.time} onChange={(e) => handleChange("time", e.target.value)} />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="flex items-center gap-2 text-foreground"><Car className="h-4 w-4 text-primary" /> Service</Label>
              <Select value={form.service} onValueChange={(v) => handleChange("service", v)}>
                <SelectTrigger><SelectValue placeholder="Select service" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="acting-driver">Acting Driver</SelectItem>
                  <SelectItem value="cab">Cab Booking</SelectItem>
                  <SelectItem value="minibus">Mini Bus Booking</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="flex items-center gap-2 text-foreground"><Car className="h-4 w-4 text-primary" /> Vehicle Type</Label>
              <Select value={form.vehicle} onValueChange={(v) => handleChange("vehicle", v)}>
                <SelectTrigger><SelectValue placeholder="Select vehicle" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="sedan">Sedan</SelectItem>
                  <SelectItem value="suv">SUV</SelectItem>
                  <SelectItem value="minibus">Mini Bus</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button type="submit" size="lg" className="w-full text-base font-semibold gap-2">
            <CreditCard className="h-4 w-4" /> Confirm & Pay
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Booking;
