import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Calendar, Award, Sparkles } from "lucide-react";

const education = [
  {
    institution: "KLE’s GH BCA College, Haveri",
    degree: "Bachelor of Computer Applications (BCA)",
    year: "2023 - 2026",
    description: "Haveri University | CGPA : 8.56",
  },
  {
    institution: "MRM PU College, Haveri",
    degree: "PUC / Class 12 (PCMB)",
    year: "2022",
    description: "Score : 68.6%",
  },
  {
    institution: "J P Rotary high School Haveri",
    degree: "SSLC / Class 10",
    year: "2020",
    description: "Score : 87.84%",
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
              {education.map((edu, index) => (
                <motion.div
                  key={index}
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
                    className="absolute left-0 w-12 md:w-16 h-12 md:h-16 rounded-full flex items-center justify-center transition-all duration-300 bg-secondary text-secondary-foreground group-hover:bg-primary group-hover:text-primary-foreground shadow-sm"
                  >
                    <GraduationCap className="w-6 h-6 relative z-10" />
                  </motion.div>

                  {/* Content card */}
                  <motion.div
                    whileHover={{
                      y: -5,
                      x: 5,
                      transition: { duration: 0.2 }
                    }}
                    className="p-6 rounded-xl border border-border bg-card transition-all duration-300 hover:shadow-lg hover:border-primary/30"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                      <h3 className="text-lg font-heading font-semibold text-foreground group-hover:text-primary transition-colors">
                        {edu.degree}
                      </h3>
                      <span className="px-3 py-1 rounded-full text-sm font-medium bg-secondary text-secondary-foreground">
                        {edu.description}
                      </span>
                    </div>

                    <p className="text-muted-foreground mb-2 font-medium">
                      {edu.institution}
                    </p>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground mt-4">
                      <Calendar className="w-4 h-4" />
                      <span>{edu.year}</span>
                    </div>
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
