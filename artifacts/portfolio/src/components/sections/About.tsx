import { CheckCircle2 } from "lucide-react";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { Card } from "@/components/ui/card";

const TRAITS = [
  "3+ Years of Professional Experience",
  "React & Next.js Ecosystem Specialist",
  "Focus on Clean, Maintainable Code",
  "Responsive & Mobile-First Approach",
  "Obsessed with UI/UX & Micro-interactions"
];

export function About() {
  return (
    <SectionWrapper id="about">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Left Col: Text */}
        <div className="space-y-6">
          <h2 className="text-sm font-bold tracking-widest uppercase text-primary mb-2">About Me</h2>
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold tracking-tight">
            Bridging great design with clean code.
          </h3>
          <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
            <p>
              I'm a passionate web developer with a knack for building fast, accessible, and visually polished digital products. I believe that a great user interface shouldn't just look stunning—it should feel effortless to use.
            </p>
            <p>
              Whether it's a complex SaaS dashboard, a high-converting landing page, or connecting sophisticated AI APIs to a slick frontend, I thrive on turning complex problems into elegant solutions.
            </p>
          </div>
        </div>

        {/* Right Col: Highlights Card */}
        <div className="relative">
          {/* Decorative glow behind card */}
          <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent opacity-30 blur-2xl rounded-[2rem]" />
          
          <Card className="relative glass-card p-8 md:p-10 rounded-[2rem] border-t border-l border-white/10">
            <h4 className="text-xl font-display font-semibold mb-6 text-foreground">Why work with me?</h4>
            <ul className="space-y-4">
              {TRAITS.map((trait, i) => (
                <li key={i} className="flex items-start gap-4">
                  <div className="mt-1 bg-primary/20 p-1 rounded-full text-primary">
                    <CheckCircle2 size={16} strokeWidth={3} />
                  </div>
                  <span className="text-foreground/90 font-medium">{trait}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </SectionWrapper>
  );
}
