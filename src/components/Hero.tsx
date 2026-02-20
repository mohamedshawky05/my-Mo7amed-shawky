import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiDownload, FiEye, FiMail } from "react-icons/fi";
import profileImg from "@/assets/profile-placeholder.png";

const roles = ["Frontend Developer", "React Developer", "UI Developer"];

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setText(current.slice(0, text.length + 1));
          if (text.length + 1 === current.length) {
            setTimeout(() => setIsDeleting(true), 1500);
          }
        } else {
          setText(current.slice(0, text.length - 1));
          if (text.length === 0) {
            setIsDeleting(false);
            setRoleIndex((prev) => (prev + 1) % roles.length);
          }
        }
      },
      isDeleting ? 50 : 100
    );
    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex]);

  return (
    <section id="home" className="min-h-screen flex items-center section-padding pt-32">
      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-primary font-semibold mb-2 text-sm tracking-widest uppercase">
            Welcome to my portfolio
          </p>
          <h1 className="text-4xl md:text-6xl font-display font-bold leading-tight mb-4">
            Hi, I'm{" "}
            <span className="gradient-text">Mohamed Shawky</span>
          </h1>
          <div className="text-xl md:text-2xl font-display text-muted-foreground mb-6 h-8">
            <span>{text}</span>
            <span className="inline-block w-0.5 h-6 bg-primary ml-1 animate-pulse" />
          </div>
          <p className="text-muted-foreground leading-relaxed mb-8 max-w-lg">
            I build modern responsive websites using React, JavaScript and clean UI animations.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="@/assets/MohamedShawkyCV.pdf" download className="btn-primary-gradient inline-flex items-center gap-2">
              <FiDownload /> Download CV
            </a>
            <a href="#projects" className="btn-outline-glow inline-flex items-center gap-2">
              <FiEye /> View Projects
            </a>
            <a href="#contact" className="btn-outline-glow inline-flex items-center gap-2">
              <FiMail /> Contact Me
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex justify-center"
        >
          <div className="relative">
            <div className="absolute -inset-4 rounded-full gradient-bg opacity-20 blur-2xl animate-pulse" />
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden gradient-border float-animation">
              <img
                src={profileImg}
                alt="Mohamed Shawky"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
