import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FiExternalLink, FiGithub } from "react-icons/fi";

// Images
import landioImg from "../assets/projects/landio.png";
import medinovaImg from "../assets/projects/medinova.png";
import meditroImg from "../assets/projects/meditro.png";
import inventoryImg from "../assets/projects/inventory.png";
import taskImg from "../assets/projects/task.png";
import xoImg from "../assets/projects/xo.png";

const projects = [
  {
    title: "Landio — Modern Web Portfolio",
    desc: "A modern and creative portfolio website designed to showcase projects, skills, and professional experience with a clean and elegant interface.",
    live: "https://la-ndi-o.vercel.app/",
    github: "https://github.com/mohamedshawky05/LANdiO",
    image: landioImg,
  },
  {
    title: "Medinova – Medical Services",
    desc: "A responsive web application providing a clean and user-friendly interface for medical services. Built with modern front-end technologies.",
    live: "https://medinova-two.vercel.app/",
    github: "https://github.com/mohamedshawky05/MEDINOVA",
    image: medinovaImg,
  },
  {
    title: "MedI-Tro — Healthcare Website",
    desc: "A sleek, professional website to present healthcare services, medical information and patient support — ideal for clinics or medical startups.",
    live: "https://medi-tro-three.vercel.app/",
    github: "https://github.com/mohamedshawky05/MediTro",
    image: meditroImg,
  },
  {
    title: "Smart Inventory Management",
    desc: "Manage products, track quantities, and export reports. Built with React for small business use.",
    live: "https://store-management-zeta.vercel.app",
    github: "https://github.com/mohamedshawky05/Store-management",
    image: inventoryImg,
  },
  {
    title: "Smart Task Manager",
    desc: "Stay productive with this simple and effective task management app. A clean interface for your daily tasks.",
    live: "https://task-management-lemon-seven.vercel.app/",
    github: "https://github.com/mohamedshawky05/Task-management",
    image: taskImg,
  },
  {
    title: "Tic Tac Toe — XO Game",
    desc: "Enjoy a smooth and interactive Tic Tac Toe game online. Challenge a friend or play solo in this clean and responsive design.",
    live: "https://xo-games-1d74.vercel.app/",
    github: "https://github.com/mohamedshawky05/XOGames",
    image: xoImg,
  },
];

const Projects = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="section-padding">
      <div className="container mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            My <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-20 h-1 gradient-bg mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="project-card group bg-background rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
            >
              {/* Image Section */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-display font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>

                <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                  {project.desc}
                </p>

                <div className="flex gap-3">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary-gradient text-sm py-2 px-4 inline-flex items-center gap-1.5"
                  >
                    <FiExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-glow text-sm py-2 px-4 inline-flex items-center gap-1.5"
                  >
                    <FiGithub className="w-4 h-4" />
                    GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;