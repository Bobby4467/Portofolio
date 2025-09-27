import { Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="mt-24 border-t border-border bg-gradient-to-b from-slate-900 to-slate-950">
      <div className="container mx-auto max-w-6xl px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="mb-2">
              <span className="text-primary font-semibold">CK</span>
              <span className="text-foreground font-bold ml-1">Portfolio</span>
            </div>
            <h3 className="text-base text-muted-foreground max-w-sm leading-relaxed">
              Full‑stack developer crafting delightful interfaces and reliable backends.
            </h3>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-3xl font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li><button className="text-blue-300 hover:text-primary transition-colors" onClick={() => scrollTo('home')}>Home</button></li>
              <li><button className="text-blue-300 hover:text-primary transition-colors" onClick={() => scrollTo('about')}>About</button></li>
              <li><button className="text-blue-300 hover:text-primary transition-colors" onClick={() => scrollTo('projects')}>Projects</button></li>
              <li><button className="text-blue-300 hover:text-primary transition-colors" onClick={() => scrollTo('contact')}>Contact</button></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-3xl font-semibold text-foreground mb-4">Resources</h4>
            <ul className="space-y-3">
              <li><a className="text-blue-300 hover:text-primary transition-colors" href="/resume.pdf" target="_blank" rel="noopener noreferrer">Resume</a></li>
              <li><a className="text-blue-300 hover:text-primary transition-colors" href="/resume.pdf" download>Download PDF</a></li>
              <li><a className="text-blue-300 hover:text-primary transition-colors" href="mailto:tulabobyvenkatesh@gmail.com">Email</a></li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-3xl font-semibold text-foreground mb-4">Connect</h4>
            <div className="flex items-center gap-3">
              <a href="https://github.com/Bobby4467" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-primary/20 text-blue-300 grid place-items-center transition-transform duration-200 hover:-translate-y-0.5 hover:bg-primary/30">
                <Github className="h-5 w-5" />
              </a>
              <a href="https://www.linkedin.com/in/boby-venkatesh-tula-a94537318?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-primary/20 text-blue-300 grid place-items-center transition-transform duration-200 hover:-translate-y-0.5 hover:bg-primary/30">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="mailto:tulabobyvenkatesh@gmail.com" className="w-10 h-10 rounded-full bg-primary/20 text-blue-300 grid place-items-center transition-transform duration-200 hover:-translate-y-0.5 hover:bg-primary/30">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-blue-200/80">© {currentYear} Boby Venkatesh Tula. All rights reserved.</p>
          <div className="flex items-center gap-3">
            <a href="mailto:tulabobyvenkatesh@gmail.com" className="px-3 py-1.5 rounded-md bg-primary/20 text-blue-200 hover:bg-primary/30 transition-all duration-200 hover:-translate-y-0.5 text-sm shadow-sm">Email</a>
            <button onClick={scrollToTop} className="px-3 py-1.5 rounded-md bg-slate-800 text-blue-200 hover:bg-slate-700 transition-all duration-200 hover:-translate-y-0.5 text-sm shadow-sm">Back to top</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;