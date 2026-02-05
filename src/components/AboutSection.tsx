import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Target, Lightbulb, Users, MessageSquare } from "lucide-react";

const strengths = [
  { icon: Lightbulb, label: "Problem Solving", color: "from-yellow-400 to-orange-500" },
  { icon: Target, label: "Leadership", color: "from-blue-400 to-indigo-500" },
  { icon: Users, label: "Team Collaboration", color: "from-green-400 to-teal-500" },
  { icon: MessageSquare, label: "Strong Communication", color: "from-purple-400 to-pink-500" },
];

const interests = ["Web Development", "Machine Learning", "Cloud Computing", "Software Engineering"];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding section-alt-bg" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle mx-auto">
            Get to know me better
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* About Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <motion.div
              whileHover={{ x: 5 }}
              transition={{ duration: 0.2 }}
              className="group"
            >
              <h3 className="text-xl font-heading font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                Education Summary
              </h3>
              <p className="text-muted-foreground leading-relaxed group-hover:text-foreground/80 transition-colors">
                Bachelor of Computer Applications (BCA) from KLE's GH BCA College, Haveri. 
                A strong foundation in computer science principles, programming languages, 
                and modern web technologies.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ x: 5 }}
              transition={{ duration: 0.2 }}
              className="group"
            >
              <h3 className="text-xl font-heading font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                Career Objective
              </h3>
              <p className="text-muted-foreground leading-relaxed group-hover:text-foreground/80 transition-colors">
                Seeking an entry-level opportunity at a reputed organization where I can 
                apply my technical knowledge, learn new technologies, and contribute 
                effectively to organizational growth. Eager to work in a challenging 
                environment that fosters continuous learning and professional development.
              </p>
            </motion.div>

            <div>
              <h3 className="text-xl font-heading font-semibold text-foreground mb-3">
                Interests
              </h3>
              <div className="flex flex-wrap gap-2">
                {interests.map((interest, index) => (
                  <motion.span
                    key={interest}
                    initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
                    animate={isInView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
                    transition={{ 
                      duration: 0.4, 
                      delay: 0.4 + index * 0.1,
                      type: "spring",
                      stiffness: 200
                    }}
                    whileHover={{ 
                      scale: 1.1, 
                      rotate: 3,
                      transition: { duration: 0.2 }
                    }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 bg-accent text-accent-foreground rounded-full text-sm font-medium cursor-default hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
                  >
                    {interest}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Strengths */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-xl font-heading font-semibold text-foreground mb-6">
              My Strengths
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {strengths.map((strength, index) => (
                <motion.div
                  key={strength.label}
                  initial={{ opacity: 0, y: 30, rotateY: -20 }}
                  animate={isInView ? { opacity: 1, y: 0, rotateY: 0 } : {}}
                  transition={{ 
                    duration: 0.5, 
                    delay: 0.4 + index * 0.1,
                    type: "spring",
                    stiffness: 100
                  }}
                  whileHover={{ 
                    y: -8, 
                    scale: 1.03,
                    transition: { duration: 0.2 }
                  }}
                  className="bg-card p-5 rounded-xl border border-border shadow-sm hover:shadow-lg transition-all duration-300 group cursor-default overflow-hidden relative"
                >
                  {/* Gradient overlay on hover */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${strength.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                  />
                  
                  <div className="flex items-center gap-4 relative z-10">
                    <motion.div 
                      className="w-12 h-12 rounded-lg bg-accent flex items-center justify-center group-hover:bg-primary/10 transition-colors"
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                    >
                      <strength.icon className="w-6 h-6 text-primary" />
                    </motion.div>
                    <span className="font-medium text-foreground group-hover:text-primary transition-colors">
                      {strength.label}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
