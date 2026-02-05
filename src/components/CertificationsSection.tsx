import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Award, CheckCircle, Sparkles } from "lucide-react";

const certifications = [
  {
    title: "Front-End Development with React",
    issuer: "Seminar Room & KLE BCA, Haveri",
    description: "Comprehensive training in React.js development and modern frontend practices.",
  },
  {
    title: "Python & Machine Learning Certification",
    issuer: "Seminar Room & KLE BCA, Haveri",
    description: "In-depth course covering Python programming and machine learning fundamentals.",
  },
  {
    title: "Advanced Machine Learning & Introduction to Deep Learning",
    issuer: "Seminar Room & KLE BCA, Haveri",
    description: "Advanced techniques in machine learning and neural network architectures for deep learning applications.",
  },
];

const CertificationsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding section-alt-bg" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="section-title">Certifications</h2>
          <p className="section-subtitle mx-auto">
            Professional certifications and achievements
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ 
                duration: 0.5, 
                delay: 0.2 + index * 0.15,
                type: "spring",
                stiffness: 120
              }}
              whileHover={{ 
                y: -8,
                scale: 1.02,
                transition: { duration: 0.2 }
              }}
              className="bg-card p-6 rounded-xl border border-border hover:shadow-lg hover:border-primary/30 transition-all duration-500 group card-hover-glow relative overflow-hidden"
            >
              {/* Hover gradient overlay */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              />

              {/* Sparkle effect on hover */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                whileHover={{ opacity: 1, scale: 1 }}
                className="absolute top-3 right-3"
              >
                <Sparkles className="w-4 h-4 text-primary/50" />
              </motion.div>

              <div className="flex items-start gap-4 relative z-10">
                <motion.div 
                  className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-all duration-300"
                  whileHover={{ rotate: 10, scale: 1.1 }}
                >
                  <Award className="w-7 h-7 text-primary icon-float" />
                </motion.div>
                <div className="flex-1">
                  <h3 className="text-lg font-heading font-semibold text-foreground mb-1 group-hover:text-primary transition-colors duration-300">
                    {cert.title}
                  </h3>
                  <motion.p 
                    className="text-sm text-primary font-medium mb-2 flex items-center gap-2"
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.4 + index * 0.15 }}
                  >
                    <motion.span
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                    >
                      <CheckCircle className="w-4 h-4" />
                    </motion.span>
                    {cert.issuer}
                  </motion.p>
                  <p className="text-sm text-muted-foreground group-hover:text-foreground/70 transition-colors duration-300">
                    {cert.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
