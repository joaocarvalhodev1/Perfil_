import { motion } from "framer-motion";
import { ChevronDown, Github, Linkedin, Mail, MapPin, Download } from "lucide-react";
import TypewriterText from "./TypewriterText";
import NeonButton from "./NeonButton";

const HeroSection = () => {
  const roles = [
    "Desenvolvedor Full Stack",
    "Desenvolvedor Web",
    "CST em Análise e Desenvolvimento de Sistemas",
    "Desenvolvedor Mobile",
    "Desenvolvedor Desktop",
  ];

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
    >
      {/* Decorative Elements */}
      <div className="absolute inset-0 cyber-grid opacity-30" />
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-neon-blue/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-neon-purple/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10 flex-1 flex items-center">
        <div className="flex flex-col lg:flex-row items-center justify-between w-full">
          {/* Text Column */}
          <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-center text-center mt-20 lg:mt-0">
            {/* Status Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="font-mono text-sm text-muted-foreground">
                Disponível para projetos
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-7xl lg:text-8xl font-orbitron font-bold mb-6"
            >
              <span className="text-foreground">JOAO</span>
              <br />
              <span className="gradient-text">CARLOS</span>
            </motion.h1>

            {/* Typewriter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl md:text-2xl lg:text-3xl font-rajdhani font-medium mb-6 h-12"
              translate="no"
            >
              <TypewriterText texts={roles} speed={80} />
            </motion.div>

            {/* Location */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex items-center justify-center gap-2 text-muted-foreground mb-8"
            >
              <MapPin className="w-4 h-4 text-primary" />
              <span className="font-rajdhani">Brasília, DF, Brasil</span>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap items-center justify-center gap-4 mb-12"
            >
              <NeonButton
                variant="primary"
                size="lg"
                onClick={() => {
                  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <Mail className="w-5 h-5" />
                Entre em Contato
              </NeonButton>
              <NeonButton
                variant="secondary"
                size="lg"
                href={`${import.meta.env.BASE_URL}Joao_Carlos.pdf`}
                target="_blank"
              >
                <Download className="w-5 h-5" />
                Download CV
              </NeonButton>
              <NeonButton
                variant="outline"
                size="lg"
                onClick={() => {
                  document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Saiba Mais
              </NeonButton>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex items-center justify-center gap-6"
            >
              {[
                { icon: Github, href: "https://github.com/joaocarvalhodev1", label: "GitHub" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/joaosouzac/", label: "LinkedIn" },
                { icon: Mail, href: "https://mail.google.com/mail/?view=cm&fs=1&to=joaocarvalho.dev1@gmail.com", label: "Email" },
              ].map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("mailto") ? undefined : "_blank"}
                  rel={social.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-3 rounded-xl bg-card border border-border hover:border-primary hover:bg-primary/10 transition-all duration-300 group"
                  aria-label={social.label}
                >
                  <social.icon className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: 50, filter: "blur(10px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:flex w-full lg:w-1/2 justify-end items-end self-end pt-10 relative z-20"
          >
            {/* Ambient light behind image */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-primary/20 rounded-full blur-[100px] -z-10" />
            <img 
              src={`${import.meta.env.BASE_URL}profile_ph.png`}
              alt="João Carlos" 
              className="object-contain h-[85vh] lg:h-[100vh] w-auto drop-shadow-[0_0_40px_rgba(var(--primary),0.15)] origin-bottom scale-110 lg:scale-125 transition-transform duration-700 hover:scale-[1.15] lg:hover:scale-[1.30]"
            />
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
          }}
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
        >
          <span className="font-mono text-xs tracking-wider">SCROLL</span>
          <ChevronDown className="w-5 h-5" />
        </motion.a>
      </motion.div>
    </section>
  );
};

export default HeroSection;
