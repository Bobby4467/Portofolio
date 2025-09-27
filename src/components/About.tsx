import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Zap, Users, Brain, Eye } from 'lucide-react';

const About = () => {
  const qualities = [
    {
      icon: Zap,
      title: 'Fast Learner',
      description: 'Quick to adapt and master new technologies and frameworks.',
    },
    {
      icon: Users,
      title: 'Team Player',
      description: 'Collaborative approach with strong communication skills.',
    },
    {
      icon: Brain,
      title: 'Problem Solver',
      description: 'Analytical thinking to solve complex technical challenges.',
    },
    {
      icon: Eye,
      title: 'Detail Oriented',
      description: 'Meticulous attention to code quality and user experience.',
    },
  ];

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="about" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 section-title">
            About Me
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Highly motivated and adaptable professional seeking to leverage my skills and efforts in a dynamic and challenging environment. 
            Eager to explore diverse fields, continuously learn, and grow while utilizing my potential to contribute effectively.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gradient">
              Hello! I'm Boby Venkatesh
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              I craft modern, accessible web experiences with React, Node.js, and clean development practices. 
              I care about performance, clarity, and thoughtful interactions that feel effortless. 
              I enjoy collaborating with teams and turning complex requirements into elegant, maintainable solutions.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Currently pursuing Master of Computer Applications (MCA) at Aditya College of Engineering Technology, 
              I bring hands-on experience from internships and personal projects. My journey in technology is driven by 
              passion for innovation and commitment to achieving excellence through dedication.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {qualities.map((quality, index) => (
              <Card key={index} className="glass-effect hover:shadow-glow transition-all duration-300 group">
                <CardContent className="p-6 text-center">
                  <quality.icon className="h-8 w-8 mx-auto mb-3 text-primary group-hover:scale-110 transition-transform duration-300" />
                  <h4 className="font-semibold mb-2">{quality.title}</h4>
                  <p className="text-sm text-muted-foreground">{quality.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="text-center">
          <Button 
            size="lg" 
            className="hero-gradient text-white hover:shadow-glow transition-all duration-300"
            onClick={scrollToContact}
          >
            Let's Work Together
          </Button>
        </div>
      </div>
    </section>
  );
};

export default About;