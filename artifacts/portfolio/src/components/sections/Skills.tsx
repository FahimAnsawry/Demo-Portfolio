import { motion, type Variants } from "framer-motion";
import { Code2, Paintbrush, Braces, Atom, Triangle } from "lucide-react";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { Card } from "@/components/ui/card";

const SKILLS = [
  { name: "HTML5", desc: "Semantic & Accessible", icon: Code2 },
  { name: "CSS3", desc: "Tailwind & Animations", icon: Paintbrush },
  { name: "JavaScript", desc: "ES6+ & TypeScript", icon: Braces },
  { name: "React", desc: "Hooks & Context", icon: Atom },
  { name: "Next.js", desc: "SSR & App Router", icon: Triangle },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export function Skills() {
  return (
    <SectionWrapper id="skills" className="bg-secondary/20 border-y border-border/50">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-sm font-bold tracking-widest uppercase text-primary mb-2">Technical Arsenal</h2>
        <h3 className="text-3xl md:text-5xl font-display font-bold tracking-tight mb-6">
          Tools I use to build.
        </h3>
        <p className="text-lg text-muted-foreground">
          A focused stack centered around modern web standards and React ecosystem, ensuring scalable and performant applications.
        </p>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6"
      >
        {SKILLS.map((skill) => (
          <motion.div key={skill.name} variants={itemVariants}>
            <Card className="glass-card flex flex-col items-center text-center p-6 h-full hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 cursor-default group">
              <div className="w-16 h-16 rounded-2xl bg-secondary border border-border/50 flex items-center justify-center mb-6 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                <skill.icon size={28} strokeWidth={1.5} className="text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <h4 className="font-display font-semibold text-lg mb-1">{skill.name}</h4>
              <p className="text-sm text-muted-foreground">{skill.desc}</p>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
