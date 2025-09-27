import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Github, Globe } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'ProjectHub',
      subtitle: 'Department Project Showcase Platform',
      description: 'Built and deployed a web-based platform for students to upload and showcase projects with details, GitHub repos, PDFs, and images. Integrated dynamic filters, search, and responsive UI; backend with Node.js + MongoDB for file uploads and project storage.',
      technologies: ['React.js', 'Node.js', 'JavaScript', 'MongoDB', 'HTML', 'CSS'],
      image: '/projecthub1.png',
      links: {
        demo: '#',
        github: '#',
      },
      featured: true,
    },
    {
      title: 'TrackBack',
      subtitle: 'Lost and Found Platform for University',
      description: 'Designed and developed in under a week with glassmorphism UI and real-time search functionality. Integrated item submission, alerts, and custom SMTP verification; deployed on Vercel with Supabase achieving 94/100 performance score.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'SQL', 'Supabase', 'Vercel', 'SMTP'],
      image: '/trackback1.png',
      links: {
        demo: '#',
        github: '#',
      },
      featured: true,
    },
  ];

  return (
    <section id="projects" className="py-20 px-6 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 section-title">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground">
            A showcase of my recent work, highlighting my skills in full-stack development, problem-solving, and creating impactful solutions.
          </p>
        </div>

        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <Card key={index} className="glass-effect hover:shadow-glow transition-all duration-300 group overflow-hidden card-rounded-lg">
              {/* Project Image */}
              <div className="h-48 relative overflow-hidden">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-primary/20 to-purple-500/20" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                    <Globe className="h-3 w-3" />
                    <span>Full-Stack Application</span>
                  </div>
                  {project.featured && (
                    <Badge className="hero-gradient text-white">
                      Featured Project
                    </Badge>
                  )}
                </div>
              </div>

              <CardHeader>
                <CardTitle className="text-xl text-gradient group-hover:scale-105 transition-transform duration-300">
                  {project.title}
                </CardTitle>
                <p className="text-sm font-medium text-muted-foreground">
                  {project.subtitle}
                </p>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, i) => (
                    <Badge key={i} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-3 pt-2">
                  <Button size="sm" variant="outline" asChild>
                    <a href="https://tracback.vercel.app/" target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Live Demo
                    </a>
                  </Button>
                  <Button size="sm" variant="ghost" asChild>
                    <a href="https://github.com/Bobby4467/TrackBack/tree/main/Mainpage" target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4 mr-2" />
                      View Code
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            
            <Github className="h-4 w-4 mr-2" />
             <a href="https://github.com/Bobby4467?tab=repositories" target="_blank" rel="noopener noreferrer">
            View All Projects on GitHub 
             </a>
          </Button>
        
        </div>
      </div>
    </section>
  );
};

export default Projects;