import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, Layers, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Machine Learning Models",
    type: "Academic Project",
    description:
      "Developed multiple machine learning models including regression and classification techniques with complete data preprocessing and visualization.",
    technologies: ["Python", "NumPy", "Pandas", "Matplotlib", "Seaborn"],
    features: [
      "Data cleaning and preprocessing",
      "Model training and evaluation",
      "Data visualization",
    ],
    github: "https://github.com/Sudeep025/Python-",
    icon: Code2,
  },
  {
    title: "Employee Management System",
    type: "MERN Stack Project",
    description:
      "Created a React-based Employee Management System with employee listing, add, update, and delete functionality.",
    technologies: ["HTML", "CSS", "JavaScript", "React.js"],
    features: [
      "CRUD operations",
      "Responsive UI",
      "Component-based design",
    ],
    github: "https://github.com/Sudeep025/EMS",
    icon: Layers,
  },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="section-padding" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="section-title">Projects</h2>
          <p className="section-subtitle mx-auto">
            Showcasing my work and technical capabilities
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50, rotateX: -10 }}
              animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{ 
                duration: 0.6, 
                delay: 0.2 + index * 0.2,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.3 }
              }}
              className="project-card group card-hover-glow border-glow"
            >
              {/* Project Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <motion.span 
                    className="text-xs font-medium text-primary uppercase tracking-wider"
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.5 + index * 0.2 }}
                  >
                    {project.type}
                  </motion.span>
                  <h3 className="text-xl font-heading font-semibold text-foreground mt-1 group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                </div>
                <motion.div 
                  className="w-12 h-12 rounded-lg bg-accent flex items-center justify-center group-hover:bg-primary/20 transition-all duration-300"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                >
                  <project.icon className="w-6 h-6 text-primary icon-float" />
                </motion.div>
              </div>

              {/* Description */}
              <p className="text-muted-foreground mb-4 leading-relaxed group-hover:text-foreground/80 transition-colors duration-300">
                {project.description}
              </p>

              {/* Features */}
              <div className="mb-4">
                <h4 className="text-sm font-medium text-foreground mb-2">Key Features:</h4>
                <ul className="space-y-1">
                  {project.features.map((feature, fIndex) => (
                    <motion.li
                      key={feature}
                      initial={{ opacity: 0, x: -10 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.6 + index * 0.2 + fIndex * 0.1 }}
                      className="text-sm text-muted-foreground flex items-center gap-2 group-hover:text-foreground/70 transition-colors"
                    >
                      <motion.span 
                        className="w-1.5 h-1.5 rounded-full bg-primary"
                        whileHover={{ scale: 2 }}
                      />
                      {feature}
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.technologies.map((tech, tIndex) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.7 + index * 0.2 + tIndex * 0.05 }}
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-xs font-medium cursor-default hover:bg-primary/10 hover:text-primary transition-colors duration-300"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>

              {/* Links */}
              <motion.div 
                className="flex gap-3 pt-4 border-t border-border"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.8 + index * 0.2 }}
              >
                <motion.div 
                  className="flex-1"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full group/btn hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                    onClick={() => window.open(project.github, "_blank")}
                  >
                    <Github size={16} className="group-hover/btn:rotate-12 transition-transform" />
                    View on GitHub
                    <ExternalLink size={14} className="ml-auto group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                  </Button>
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
