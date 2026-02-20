import { FaWhatsapp, FaLinkedin, FaGithub, FaFacebook } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <a href="#home" className="text-2xl font-display font-bold gradient-text">
            MS.
          </a>

          <div className="flex gap-6">
            {["Home", "About", "Skills", "Projects", "Contact"].map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                {l}
              </a>
            ))}
          </div>

          <div className="flex gap-4">
            {[
              { icon: FaWhatsapp, href: "https://wa.me/201553480299" },
              { icon: FaLinkedin, href: "https://www.linkedin.com/in/mohamed-shawky-5a0b4a305" },
              { icon: FaGithub, href: "https://github.com/mohamedshawky05" },
              { icon: FaFacebook, href: "https://www.facebook.com/share/16tx1V7ShH/" },
            ].map((s) => (
              <a
                key={s.href}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary/10 hover:text-primary transition-colors"
              >
                <s.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        <div className="text-center mt-8 pt-6 border-t border-border">
          <p className="text-sm text-muted-foreground">
            © 2026 Mohamed Shawky. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
