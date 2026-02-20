import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FiSend, FiPhone, FiMail } from "react-icons/fi";
import { FaWhatsapp, FaLinkedin, FaGithub, FaFacebook } from "react-icons/fa";

const socials = [
  { icon: FaWhatsapp, label: "WhatsApp", href: "https://wa.me/201553480299", color: "hsl(142, 70%, 49%)" },
  { icon: FaLinkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/mohamed-shawky-5a0b4a305", color: "hsl(210, 80%, 45%)" },
  { icon: FaGithub, label: "GitHub", href: "https://github.com/mohamedshawky05", color: "hsl(0, 0%, 60%)" },
  { icon: FaFacebook, label: "Facebook", href: "https://www.facebook.com/share/16tx1V7ShH/", color: "hsl(220, 46%, 48%)" },
];

const Contact = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailto = `mailto:contact@mohamedshawky.dev?subject=Portfolio Contact from ${form.name}&body=${encodeURIComponent(form.message)}%0A%0AFrom: ${form.name} (${form.email})`;
    window.open(mailto);
  };

  return (
    <section id="contact" className="section-padding">
      <div className="container mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <div className="w-20 h-1 gradient-bg mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <motion.form
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="glass-card rounded-2xl p-8 space-y-5"
          >
            <div>
              <label className="block text-sm font-medium mb-2">Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-muted border border-border focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-muted border border-border focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Message</label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-muted border border-border focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors resize-none"
                placeholder="Your message..."
              />
            </div>
            <button type="submit" className="btn-primary-gradient w-full inline-flex items-center justify-center gap-2">
              <FiSend /> Send Message
            </button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="space-y-6"
          >
            <div className="glass-card rounded-2xl p-8">
              <h3 className="font-display font-semibold text-lg mb-6">Connect With Me</h3>
              <div className="grid grid-cols-2 gap-4">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-card rounded-xl p-4 flex items-center gap-3 hover:scale-105 transition-transform"
                  >
                    <s.icon className="w-6 h-6" style={{ color: s.color }} />
                    <span className="text-sm font-medium">{s.label}</span>
                  </a>
                ))}
              </div>
            </div>

            <a
              href="https://wa.me/201553480299"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-gradient w-full inline-flex items-center justify-center gap-2 text-center"
            >
              <FaWhatsapp className="w-5 h-5" /> Chat on WhatsApp
            </a>
            <a
              href="https://github.com/mohamedshawky05"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-glow w-full inline-flex items-center justify-center gap-2 text-center"
            >
              <FaGithub className="w-5 h-5" /> Visit GitHub
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
