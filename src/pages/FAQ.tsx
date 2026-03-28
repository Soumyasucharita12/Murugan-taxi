import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "How do I book a taxi?", a: "Simply go to our 'Book Now' page, fill in your pickup and drop locations, select your preferred vehicle, and confirm. You can also call us directly." },
  { q: "What payment methods do you accept?", a: "We accept UPI, credit/debit cards, net banking via Razorpay, and cash payments to the driver." },
  { q: "Can I cancel my booking?", a: "Yes, you can cancel up to 1 hour before the scheduled pickup time for a full refund." },
  { q: "Are your drivers verified?", a: "Absolutely. All our drivers undergo thorough background verification and have valid commercial driving licenses." },
  { q: "Do you offer outstation trips?", a: "Yes! We offer one-way and round-trip outstation services across Tamil Nadu and neighboring states." },
  { q: "What is the Acting Driver service?", a: "Our acting driver service provides a professional driver to drive your own car. Perfect for long drives, late nights, or when you simply want to relax." },
  { q: "How are fares calculated?", a: "Fares are based on distance (per km), vehicle type, and trip duration. All prices are shown upfront with no hidden charges." },
  { q: "Is there a minimum booking charge?", a: "Yes, the minimum booking charge is ₹300 for sedans and ₹500 for SUVs and mini buses." },
];

const FAQ = () => (
  <div className="pt-24 pb-16">
    <div className="container max-w-3xl">
      <h1 className="font-heading text-3xl md:text-4xl font-bold text-center mb-2">
        Frequently Asked <span className="text-gradient-gold">Questions</span>
      </h1>
      <p className="text-center text-muted-foreground mb-12">Got questions? We've got answers.</p>

      <Accordion type="single" collapsible className="space-y-3">
        {faqs.map((f, i) => (
          <AccordionItem key={i} value={`faq-${i}`} className="glass-card rounded-xl border border-border/50 px-6">
            <AccordionTrigger className="text-foreground font-medium hover:text-primary">{f.q}</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </div>
);

export default FAQ;
