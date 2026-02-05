import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Phone, MapPin, Linkedin, Github } from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "sudeeppatil649@gmail.com",
    href: "mailto:sudeeppatil649@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 6360938649",
    href: "tel:+916360938649",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Haveri, Karnataka, India",
    href: null,
  },
];

const socialLinks = [
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sudeep-patil-a2aa6a27a/",
    color: "hover:bg-[#0077B5]/10 hover:text-[#0077B5] hover:border-[#0077B5]/30",
    hoverBg: "#0077B5",
  },
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/Sudeep025",
    color: "hover:bg-foreground/10 hover:text-foreground hover:border-foreground/30",
    hoverBg: "currentColor",
  },
];

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="section-padding" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle mx-auto">
            Feel free to reach out for opportunities or just to say hello!
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Contact Info Side */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col items-center gap-8"
          >
            <div className="prose dark:prose-invert text-center mb-4">
              <h3 className="text-2xl font-semibold mb-4">Let's Connect</h3>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-6 w-full">
              {contactInfo.map((contact, index) => (
                <motion.div
                  key={contact.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  {contact.href ? (
                    <a
                      href={contact.href}
                      className="flex flex-col items-center gap-4 p-6 rounded-2xl bg-card border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300 group h-full justify-center"
                    >
                      <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <contact.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-muted-foreground mb-1">{contact.label}</p>
                        <p className="font-medium text-foreground group-hover:text-primary transition-colors">{contact.value}</p>
                      </div>
                    </a>
                  ) : (
                    <div className="flex flex-col items-center gap-4 p-6 rounded-2xl bg-card border border-border h-full justify-center">
                      <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                        <contact.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-muted-foreground mb-1">{contact.label}</p>
                        <p className="font-medium text-foreground">{contact.value}</p>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            <div className="flex gap-4 pt-8">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.5 + index * 0.1, type: "spring" }}
                  whileHover={{ y: -5 }}
                  className={`p-4 rounded-full border border-border bg-card text-muted-foreground transition-all duration-300 ${social.color}`}
                >
                  <social.icon size={24} />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
