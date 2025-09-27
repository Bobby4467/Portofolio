import { Button } from '@/components/ui/button';
import { Github, Linkedin, Mail } from 'lucide-react';
// import profileImage from '@/assets/profile-image.jpg';

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground">Hello, I'm</p>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
                <span className="text-gradient">Boby Venkatesh Tula</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-muted-foreground">
                Full-Stack Developer ||
              </p>
              
              <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
                Highly motivated and adaptable professional seeking to leverage my skills in dynamic environments. 
                Full Stack Developer with hands-on experience in React.js, Node.js, and modern web technologies. 
                Passionate about creating innovative solutions and continuous learning.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button 
                  size="lg" 
                  className="hero-gradient text-white hover:shadow-glow transition-all duration-300"
                  onClick={() => scrollToSection('projects')}
                >
                  View Projects
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={() => scrollToSection('contact')}
                >
                  Get In Touch
                </Button>
              </div>
              
              <div className="flex gap-4 justify-center lg:justify-start pt-4">
                <Button variant="ghost" size="sm" asChild>
                  <a href="https://github.com/Bobby4467" target="_blank" rel="noopener noreferrer">
                    <Github className="h-5 w-5" />
                  </a>
                </Button>
                <Button variant="ghost" size="sm" asChild>
                  <a href="https://www.linkedin.com/in/boby-venkatesh-tula-a94537318?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="h-5 w-5" />
                  </a>
                </Button>
                <Button variant="ghost" size="sm" asChild>
                  <a href="mailto:tulabobyvenkatesh@gmail.com">
                    <Mail className="h-5 w-5" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
          
          {/* Right Content - Profile Image */}
          <div className="flex-1 flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-56 h-56 md:w-72 md:h-72 lg:w-96 lg:h-96 rounded-full overflow-hidden shadow-glow glass-effect p-2">
                <img
                  src="/profile5.png"
                  alt="Boby Venkatesh Tula"
                  className="w-full h-full rounded-full object-cover"
                  loading="eager"
                />
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary rounded-full opacity-60 animate-pulse"></div>
              <div className="absolute -bottom-6 -left-6 w-12 h-12 bg-purple-500 rounded-full opacity-40"></div>
              <div className="absolute top-1/2 -right-8 w-6 h-6 bg-blue-400 rounded-full opacity-50"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;