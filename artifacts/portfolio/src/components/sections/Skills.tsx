import { motion, type Variants } from "framer-motion";
import { Code2, Monitor, Wrench } from "lucide-react";
import {
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiRedux,
  SiReactquery,
  SiVscodium,
  SiPostman,
  SiVercel,
  SiOpenapiinitiative,
} from "react-icons/si";
import { MdOutlineDynamicForm } from "react-icons/md";
import { TbCursorText } from "react-icons/tb";
import { SectionWrapper } from "@/components/ui/section-wrapper";

type SkillItem = { name: string; icon: React.ElementType; color: string };

const SKILL_CATEGORIES: { label: string; icon: React.ElementType; skills: SkillItem[] }[] = [
  {
    label: "Languages",
    icon: Code2,
    skills: [
      { name: "JavaScript", icon: SiJavascript,      color: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript,      color: "#3178C6" },
    ],
  },
  {
    label: "Front End",
    icon: Monitor,
    skills: [
      { name: "React.js",         icon: SiReact,             color: "#61DAFB" },
      { name: "Next.js",          icon: SiNextdotjs,         color: "#FFFFFF" },
      { name: "Tailwind CSS",     icon: SiTailwindcss,       color: "#06B6D4" },
      { name: "Redux Toolkit",    icon: SiRedux,             color: "#764ABC" },
      { name: "React Query",      icon: SiReactquery,        color: "#FF4154" },
      { name: "React Hook Form",  icon: MdOutlineDynamicForm, color: "#EC5990" },
    ],
  },
  {
    label: "Tools",
    icon: Wrench,
    skills: [
      { name: "VS Code",   icon: SiVscodium,            color: "#007ACC" },
      { name: "Cursor",    icon: TbCursorText,          color: "#A78BFA" },
      { name: "Postman",   icon: SiPostman,             color: "#FF6C37" },
      { name: "Vercel",    icon: SiVercel,              color: "#FFFFFF" },
      { name: "OpenAPI",   icon: SiOpenapiinitiative,   color: "#6BA539" },
    ],
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12 } },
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
                <cat.icon size={20} />
              </div>
              <h4 className="font-display font-semibold text-lg">{cat.label}</h4>
            </div>

            {/* Skills */}
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill) => (
                <span
                  key={skill.name}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-secondary/60 border border-border/60 text-foreground/80 hover:border-primary/50 hover:text-foreground hover:bg-secondary transition-colors cursor-default"
                >
                  <skill.icon size={14} style={{ color: skill.color, flexShrink: 0 }} />
                  {skill.name}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
