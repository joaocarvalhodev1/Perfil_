import { motion } from "framer-motion";
import { Github, Code } from "lucide-react";
import SectionTitle from "./SectionTitle";
import NeonCard from "./NeonCard";



const projects = [
  {
    id: 1,
    title: "Oheim",
    description: "CRM para gestão de clientes, serviços e processos internos para Imobiliária.",
    image: `${import.meta.env.BASE_URL}Oheim.png`,
    technologies: ["React", "Tailwind CSS", "Node.js", "Express", "Prisma", "PostgreSQL"],
    github: "https://github.com/joaocarvalhodev1",
    glowColor: "pink" as const,
  },

    {
    id: 2,
    title: "Perfil",
    description: "Meu portfólio para apresentação dos meus projetos.",
    image: `${import.meta.env.BASE_URL}perfil_project.png`,
    technologies: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Vite"],
    github: "https://github.com/joaocarvalhodev1",
    glowColor: "cyan" as const,
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 relative">
      <div className="absolute inset-0 hex-pattern opacity-30" />
      
      <div className="container mx-auto px-4 relative z-10">
        <SectionTitle
          title="Public Projects"
          subtitle="Conheça alguns dos meus trabalhos open source"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <NeonCard glowColor={project.glowColor} className="h-full">
                <div className="flex flex-col h-full">
                  {/* Project Image */}
                  <div className="relative overflow-hidden rounded-lg mb-4 group">
                    <motion.img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent opacity-60" />
                    
                    {/* Overlay with links on hover */}
                    <div className="absolute inset-0 bg-dark-bg/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="p-3 rounded-full bg-neon-blue/20 border border-neon-blue text-neon-blue hover:bg-neon-blue hover:text-primary-foreground transition-all duration-300"
                      >
                        <Github className="w-5 h-5" />
                      </motion.a>
                    </div>
                  </div>

                  {/* Project Info */}
                  <div className="flex-1 flex flex-col">
                    {/* Title */}
                    <h3 className="text-xl font-orbitron font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="text-muted-foreground font-rajdhani text-sm leading-relaxed mb-4 flex-1">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 mt-auto">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 text-xs font-mono rounded-md bg-dark-surface border border-border text-neon-cyan"
                        >
                          <Code className="w-3 h-3 inline mr-1" />
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </NeonCard>
            </motion.div>
          ))}
        </div>

        {/* View More Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <motion.a
            href="https://github.com/joaocarvalhodev1"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-3 font-orbitron font-semibold rounded-lg bg-transparent border-2 border-primary text-primary hover:bg-primary/10 hover:shadow-[0_0_20px_hsl(var(--neon-blue)/0.3)] transition-all duration-300"
          >
            <Github className="w-5 h-5" />
            Ver mais no GitHub
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
