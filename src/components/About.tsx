import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { FiBriefcase, FiCode, FiBookOpen } from "react-icons/fi";

const cards = [
  { icon: FiBriefcase, title: "1+ Year Experience", desc: "Building real-world web apps" },
  { icon: FiCode, title: "React Developer", desc: "Modern UI with React ecosystem" },
  { icon: FiBookOpen, title: "CS Student", desc: "Zagazig University" },
];

const About = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding">
      <div className="container mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 gradient-bg mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="glass-card rounded-2xl p-6 text-center"
            >
              <card.icon className="w-8 h-8 mx-auto mb-3 text-primary" />
              <h3 className="font-display font-semibold mb-1">{card.title}</h3>
              <p className="text-sm text-muted-foreground">{card.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="glass-card rounded-2xl p-8 max-w-3xl mx-auto"
        >
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Hello! I'm <span className="text-foreground font-semibold">Mohamed Shawky</span>, a passionate Frontend Developer with strong knowledge in HTML, CSS, JavaScript, Bootstrap, Sass, and React.
            </p>
            <p>
              Since I was young, I've been curious about how things work – from TVs and radios to laptops and software. That curiosity led me to coding, where I found the perfect match for my love of problem-solving and building useful things.
            </p>
            <p>
              I enjoy turning ideas into real, responsive websites and applications. Every day I focus on improving my skills and learning new technologies. I believe strong fundamentals are the key to becoming a solid developer and being part of a strong, productive team.
            </p>
            <p>
              I'm currently deepening my knowledge of JavaScript and React, and I'm always excited to explore more about backend tools and deployment.
            </p>
            <p className="text-primary font-semibold">✌️ Peace, and keep coding!</p>
          </div>
          <div className="mt-6">
            <a href="/Mohamed_Shawky_CV.pdf" download className="btn-primary-gradient inline-flex items-center gap-2 text-sm">
              Download CV
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
