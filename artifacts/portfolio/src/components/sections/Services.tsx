import { motion } from "framer-motion";
import { Bot, MonitorSmartphone, Network } from "lucide-react";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const SERVICES = [
  {
    title: "AI Automation",
    desc: "Integrate LLMs and custom AI pipelines to automate repetitive tasks and create smart, generative features within your product.",
    icon: Bot,
  },
  {
    title: "Web Development",
    desc: "Build pixel-perfect, highly responsive, and accessible web applications using React, Next.js, and modern CSS frameworks.",
    icon: MonitorSmartphone,
  },
  {
    title: "API Integration",
    desc: "Seamlessly connect and orchestrate third-party services, payment gateways, and databases to build robust full-stack solutions.",
    icon: Network,
  },
];

export function Services() {
  return (
    <SectionWrapper id="services">
      <div className="mb-16">
        <h2 className="text-sm font-bold tracking-widest uppercase text-primary mb-2">What I Offer</h2>
        <h3 className="text-3xl md:text-5xl font-display font-bold tracking-tight">
          Specialized services for modern products.
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {SERVICES.map((service, index) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true, margin: "-50px" }}
          >
            <Card className="h-full glass-card border-t border-l border-white/5 relative overflow-hidden group">
              {/* Subtle top gradient line on hover */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <CardHeader className="pt-8">
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <service.icon size={24} />
                </div>
                <CardTitle className="text-xl font-display">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {service.desc}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
