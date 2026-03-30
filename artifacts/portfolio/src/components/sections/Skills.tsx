import { motion, type Variants } from "framer-motion";
import { Code2, Monitor, Wrench } from "lucide-react";
import { SectionWrapper } from "@/components/ui/section-wrapper";

const SKILL_CATEGORIES = [
  {
    label: "Languages",
    icon: Code2,
    skills: ["JavaScript", "TypeScript", "C++"],
  },
  {
    label: "Front End",
    icon: Monitor,
    skills: ["React.js", "Next.js", "Tailwind CSS", "Redux Toolkit", "React Query", "React Hook Form"],
  },
  {
    label: "Tools",
    icon: Wrench,
    skills: ["VS Code", "Cursor", "Postman", "Vercel", "OpenAPI"],
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 280, damping: 22 } },
};

export function Skills() {
  return (
    <SectionWrapper id="skills" className="bg-secondary/20 border-y border-border/50">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-sm font-bold tracking-widest uppercase text-primary mb-2">Technical Skills</h2>
        <h3 className="text-3xl md:text-5xl font-display font-bold tracking-tight mb-6">
          Tools I use to build.
        </h3>
        <p className="text-lg text-muted-foreground">
          A focused stack built around the modern React ecosystem — designed for scalable, performant web applications.
        </p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {SKILL_CATEGORIES.map((cat) => (
          <motion.div
            key={cat.label}
            variants={cardVariants}
            className="glass-card rounded-2xl p-7 flex flex-col gap-5 hover:border-primary/40 hover:shadow-primary/10 hover:shadow-lg transition-all duration-300"
          >
            {/* Header */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                <cat.icon size={20} strokeWidth={1.75} />
              </div>
              <h4 className="font-display font-semibold text-lg">{cat.label}</h4>
            </div>

            {/* Chips */}
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 rounded-lg text-sm font-medium bg-secondary/60 border border-border/60 text-foreground/80 hover:border-primary/50 hover:text-foreground hover:bg-secondary transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
