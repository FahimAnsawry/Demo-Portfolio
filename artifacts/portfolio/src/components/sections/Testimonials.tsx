import { SectionWrapper } from "@/components/ui/section-wrapper";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Quote } from "lucide-react";

const TESTIMONIALS = [
  { 
    name: "Sarah Jenkins", 
    role: "CTO at TechCorp", 
    quote: "Fahim completely transformed our frontend. The codebase is so much cleaner now, and the UI is flawless. Highly recommend his expertise in React.", 
    initials: "SJ" 
  },
  { 
    name: "Marcus Lee", 
    role: "Founder of StartupX", 
    quote: "Working with Fahim was a breeze. He understands both design and development, which is a rare and incredibly valuable combination.", 
    initials: "ML" 
  },
  { 
    name: "Elena Rodriguez", 
    role: "Product Manager", 
    quote: "Fahim delivered our project ahead of schedule. His attention to detail in the micro-interactions really made the product shine to our investors.", 
    initials: "ER" 
  }
];

export function Testimonials() {
  return (
    <SectionWrapper id="testimonials" className="bg-secondary/20 border-y border-border/50">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-sm font-bold tracking-widest uppercase text-primary mb-2">Word on the street</h2>
        <h3 className="text-3xl md:text-5xl font-display font-bold tracking-tight">
          What clients say.
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {TESTIMONIALS.map((testimonial, i) => (
          <Card key={i} className="glass-card flex flex-col h-full bg-background/50 border-border/40">
            <CardContent className="pt-8 pb-6 px-6 flex-1 flex flex-col">
              <Quote className="text-primary/40 w-10 h-10 mb-4" />
              <p className="text-foreground/80 italic mb-8 flex-1 leading-relaxed text-lg">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <Avatar className="h-12 w-12 border border-border">
                  <AvatarFallback className="bg-primary/20 text-primary font-bold">
                    {testimonial.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  );
}
