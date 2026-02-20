import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FaHtml5, FaCss3Alt, FaJs, FaBootstrap, FaReact } from "react-icons/fa";

const skills = [
  { name: "HTML", icon: FaHtml5, level: 95, color: "hsl(14, 100%, 57%)" },
  { name: "CSS", icon: FaCss3Alt, level: 90, color: "hsl(207, 90%, 54%)" },
  { name: "JavaScript", icon: FaJs, level: 85, color: "hsl(53, 93%, 54%)" },
  { name: "Bootstrap", icon: FaBootstrap, level: 88, color: "hsl(261, 51%, 51%)" },
  { name: "React", icon: FaReact, level: 82, color: "hsl(193, 95%, 68%)" },
];

const Skills = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="section-padding">
      <div className="container mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            My <span className="gradient-text">Skills</span>
          </h2>
          <div className="w-20 h-1 gradient-bg mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 max-w-4xl mx-auto">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="skill-card group cursor-default"
            >
              <skill.icon
                className="w-12 h-12 mx-auto mb-4 transition-transform duration-300 group-hover:scale-110"
                style={{ color: skill.color }}
              />
              <h3 className="font-display font-semibold mb-2">{skill.name}</h3>
              <div className="w-full h-2 rounded-full bg-muted overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={inView ? { width: `${skill.level}%` } : {}}
                  transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                  className="h-full rounded-full gradient-bg"
                />
              </div>
              <p className="text-xs text-muted-foreground mt-2">{skill.level}%</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
