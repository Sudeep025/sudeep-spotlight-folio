import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Calendar, Award, Sparkles } from "lucide-react";

const educationData = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "KLE's GH BCA College, Haveri",
    university: "Haveri University",
    year: "2023 – 2026",
    grade: "CGPA: 8.56",
    icon: GraduationCap,
    highlight: true,
  },
  {
    degree: "PUC (PCMB)",
    institution: "Pre-University Education",
    year: "Completed",
    grade: "68.6%",
    icon: Award,
    highlight: false,
  },
  {
    degree: "SSLC",
    institution: "Secondary School Education",
    year: "Completed",
    grade: "87.84%",
    icon: Award,
    highlight: false,
  },
];

const EducationSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="section-padding" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="section-title">Education</h2>
          <p className="section-subtitle mx-auto">
            My academic journey and qualifications
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <div className="relative">
            {/* Animated timeline line */}
            <motion.div 
              initial={{ height: 0 }}
              animate={isInView ? { height: "100%" } : {}}
              transition={{ duration: 1, delay: 0.3 }}
              className="absolute left-6 md:left-8 top-0 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-border"
            />

            {/* Education items */}
            <div className="space-y-8">
              {educationData.map((edu, index) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, x: -50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ 
                    duration: 0.6, 
                    delay: 0.3 + index * 0.2,
                    type: "spring",
                    stiffness: 100
                  }}
                  className="relative pl-16 md:pl-20 group"
                >
                  {/* Timeline dot with pulse */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ 
                      duration: 0.4, 
                      delay: 0.4 + index * 0.2,
                      type: "spring",
                      stiffness: 200
                    }}
                    whileHover={{ scale: 1.1 }}
                    className={`absolute left-0 w-12 md:w-16 h-12 md:h-16 rounded-full flex items-center justify-center transition-all duration-300 ${
                      edu.highlight
                        ? "bg-primary text-primary-foreground shadow-lg"
                        : "bg-secondary text-secondary-foreground group-hover:bg-primary group-hover:text-primary-foreground"
                    }`}
                  >
                    {edu.highlight && (
                      <motion.div
                        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="absolute inset-0 rounded-full bg-primary"
                      />
                    )}
                    <edu.icon className="w-6 h-6 relative z-10" />
                  </motion.div>

                  {/* Content card */}
                  <motion.div
                    whileHover={{ 
                      y: -5, 
                      x: 5,
                      transition: { duration: 0.2 }
                    }}
                    className={`p-6 rounded-xl border transition-all duration-300 hover:shadow-lg ${
                      edu.highlight
                        ? "bg-card border-primary/20 shadow-sm hover:border-primary/40"
                        : "bg-card border-border hover:border-primary/30"
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                      <h3 className="text-lg font-heading font-semibold text-foreground group-hover:text-primary transition-colors">
                        {edu.degree}
                      </h3>
                      <motion.span
                        whileHover={{ scale: 1.05, rotate: 2 }}
                        className={`px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1 ${
                          edu.highlight
                            ? "bg-primary/10 text-primary"
                            : "bg-secondary text-secondary-foreground"
                        }`}
                      >
                        {edu.highlight && <Sparkles className="w-3 h-3" />}
                        {edu.grade}
                      </motion.span>
                    </div>

                    <p className="text-muted-foreground mb-2 group-hover:text-foreground/80 transition-colors">
                      {edu.institution}
                    </p>
                    
                    {edu.university && (
                      <p className="text-sm text-muted-foreground mb-2">
                        {edu.university}
                      </p>
                    )}

                    <motion.div 
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                      whileHover={{ x: 5 }}
                    >
                      <Calendar className="w-4 h-4" />
                      <span>{edu.year}</span>
                    </motion.div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
