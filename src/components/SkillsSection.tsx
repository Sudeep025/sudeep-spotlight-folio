import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const technicalSkills = [
  { name: "Java", category: "Programming" },
  { name: "Python", category: "Programming" },
  { name: "C", category: "Programming" },
  { name: "HTML", category: "Web" },
  { name: "CSS", category: "Web" },
  { name: "JavaScript", category: "Web" },
  { name: "React.js", category: "Framework" },
  { name: "Node.js", category: "Framework" },
  { name: "MySQL", category: "Database" },
  { name: "MongoDB", category: "Database" },
  { name: "Data Structures", category: "Concepts" },
  { name: "OOPS", category: "Concepts" },
  { name: "REST APIs", category: "Concepts" },
  { name: "Git", category: "Tools" },
  { name: "GitHub", category: "Tools" },
  { name: "VS Code", category: "Tools" },
  { name: "PyCharm", category: "Tools" },
];

const softSkills = [
  "Problem Solving",
  "Leadership",
  "Team Collaboration",
  "Communication",
];

const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.5, y: 30 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { 
        type: "spring" as const,
        stiffness: 200,
        damping: 15,
      },
    },
  };

  return (
    <section id="skills" className="section-padding section-alt-bg" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.h2 
            className="section-title"
            whileInView={{ scale: [0.9, 1] }}
            transition={{ duration: 0.5 }}
          >
            Skills
          </motion.h2>
          <p className="section-subtitle mx-auto">
            Technologies and tools I work with
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Technical Skills */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <h3 className="text-xl font-heading font-semibold text-foreground mb-6">
              Technical Skills
            </h3>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="flex flex-wrap gap-3"
            >
              {technicalSkills.map((skill, index) => (
                <motion.span
                  key={skill.name}
                  variants={itemVariants}
                  className="skill-badge"
                  whileHover={{ 
                    scale: 1.1,
                    rotate: [-1, 1, -1, 0],
                    transition: { rotate: { duration: 0.3 } }
                  }}
                  whileTap={{ scale: 0.95 }}
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  {skill.name}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          {/* Soft Skills */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-xl font-heading font-semibold text-foreground mb-6">
              Soft Skills
            </h3>
            <div className="space-y-3">
              {softSkills.map((skill, index) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, x: 30, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, x: 0, scale: 1 } : {}}
                  transition={{ 
                    duration: 0.5, 
                    delay: 0.5 + index * 0.15,
                    type: "spring",
                    stiffness: 150
                  }}
                  whileHover={{ 
                    x: 10, 
                    scale: 1.02,
                    transition: { duration: 0.2 }
                  }}
                  className="bg-card p-4 rounded-xl border border-border flex items-center gap-3 cursor-default group hover:shadow-md hover:border-primary/30 transition-all duration-300"
                >
                  <motion.div 
                    className="w-3 h-3 rounded-full bg-primary"
                    whileHover={{ scale: 1.5 }}
                    animate={{
                      scale: [1, 1.2, 1],
                    }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                  />
                  <span className="font-medium text-foreground group-hover:text-primary transition-colors">
                    {skill}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
