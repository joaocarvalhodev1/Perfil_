import { motion } from "framer-motion";
import { GraduationCap, Code, Rocket, Coffee,Hammer } from "lucide-react";
import SectionTitle from "./SectionTitle";
import NeonCard from "./NeonCard";

const stats = [
  { icon: Rocket, value: "5+", label: "Projetos" },
  { icon: GraduationCap, value: "2024", label: "Formatura - SENAC" },
  { icon: GraduationCap, value: "2025", label: "Formatura - UDF" },
  { icon: GraduationCap, value: "25+", label: "Cursos" },
  { icon: Hammer, value: "404", label: "Limites não encontrados" },
  { icon: Coffee, value: "24/7", label: "Building" },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="absolute inset-0 hex-pattern" />
      
      <div className="container mx-auto px-4 relative z-10">
        <SectionTitle
          title="Sobre Mim"
          subtitle="Conheça um pouco da minha história e trajetória na programação"
        />

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
<div className="space-y-4 text-muted-foreground font-rajdhani text-lg leading-relaxed">
              <p>
                <span className="text-primary font-mono">{">"}</span> Olá! Eu sou o{" "}
                <span className="text-neon-cyan font-semibold">João Carlos</span>, Engenheiro de Software{" "}
                <span className="text-neon-purple">Full Stack</span> especializado em construir plataformas SaaS escaláveis.
              </p>
              <p>
                <span className="text-primary font-mono">{">"}</span> Minha especialidade é transformar regras de negócio complexas em{" "}
                <span className="text-neon-pink">interfaces premium</span>, garantindo alta performance e uma experiência de usuário impecável para clientes reais.
              </p>
              <p>
              <span className="text-primary font-mono">{">"}</span> No ecossistema Front-End, construo arquiteturas robustas utilizando:{" "}
                <span className="text-neon-cyan">React 18</span> &{" "}
                <span className="text-neon-purple">TypeScript</span> (tipagem estrita e escalabilidade), gestão de estado avançada com{" "}
                <span className="text-yellow-400">React Query</span> e estilização moderna via{" "}
                <span className="text-blue-400">Tailwind CSS</span> & Shadcn UI.
              </p>
              <p>
                <span className="text-primary font-mono">{">"}</span> No Back-End, foco em infraestrutura e dados com{" "}
                <span className="text-green-400">Node.js</span>,{" "}
                <span className="text-neon-cyan">PostgreSQL</span>, ORMs como{" "}
                <span className="text-neon-purple">Prisma</span> e integrações com{" "}
                <span className="text-orange-400">Supabase</span>, garantindo sistemas seguros, APIs em tempo real e automações preparadas para o mercado enterprise.
              </p>
            </div>

            {/* Terminal-style quote */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="p-4 bg-dark-surface border border-border rounded-lg font-mono text-sm"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="w-3 h-3 rounded-full bg-destructive" />
                <span className="w-3 h-3 rounded-full bg-yellow-500" />
                <span className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <p className="text-muted-foreground">
                <span className="text-primary">$</span> echo "Transformando ideias em código"
              </p>
              <p className="text-neon-cyan mt-1">→ "Transformando ideias em código"</p>
            </motion.div>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, index) => (
              <NeonCard
                key={stat.label}
                glowColor={["blue", "purple", "cyan", "pink"][index % 4] as any}
                delay={index * 0.1}
              >
                <div className="text-center">
                  <stat.icon className="w-8 h-8 mx-auto mb-3 text-primary" />
                  <div className="text-3xl md:text-4xl font-orbitron font-bold gradient-text mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground font-rajdhani">
                    {stat.label}
                  </div>
                </div>
              </NeonCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
