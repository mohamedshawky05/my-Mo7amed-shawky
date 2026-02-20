import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FiLayout, FiZap, FiUsers } from "react-icons/fi";

const reasons = [
  {
    icon: FiLayout,
    title: "Clean Responsive UI Design",
    desc: "Pixel-perfect, mobile-first interfaces that look great on every device.",
  },
  {
    icon: FiZap,
    title: "Strong JS & React Fundamentals",
    desc: "Deep understanding of core concepts for building robust applications.",
  },
  {
    icon: FiUsers,
    title: "Fast Learning & Teamwork",
    desc: "Quick to adapt to new technologies and collaborate effectively.",
  },
];

const WhyHireMe = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding">
      <div className="container mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Why <span className="gradient-text">Hire Me?</span>
          </h2>
          <div className="w-20 h-1 gradient-bg mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="glass-card rounded-2xl p-8 text-center group"
            >
              <div className="w-16 h-16 rounded-2xl gradient-bg flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <r.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="font-display font-semibold mb-2">{r.title}</h3>
              <p className="text-sm text-muted-foreground">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyHireMe;
