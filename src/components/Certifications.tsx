import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Award, BookOpen, Code, Shield, Brain } from 'lucide-react';

const Certifications = () => {
  const certifications = [
    {
      title: 'IT Specialist - Full Stack Development',
      issuer: 'Microsoft/Certiport',
      category: 'Full Stack',
      icon: Code,
      verified: true,
    },
    {
      title: 'IT Specialist - JavaScript',
      issuer: 'Microsoft/Certiport',
      category: 'Frontend',
      icon: Code,
      verified: true,
    },
    {
      title: 'Oracle Certified Foundations Associate',
      issuer: 'Oracle University',
      category: 'Database',
      icon: Award,
      verified: true,
    },
    {
      title: 'The Joy of Computing Using Python',
      issuer: 'NPTEL',
      category: 'Programming',
      icon: BookOpen,
      verified: true,
    },
    {
      title: 'Python Fundamentals',
      issuer: 'Infosys Springboard',
      category: 'Programming',
      icon: Code,
      verified: true,
    },
    {
      title: 'Introduction to Data Science',
      issuer: 'Infosys Springboard',
      category: 'Data Science',
      icon: Brain,
      verified: true,
    },
    {
      title: 'Introduction to Cyber Security',
      issuer: 'Infosys Springboard',
      category: 'Security',
      icon: Shield,
      verified: true,
    },
    {
      title: 'Python Essentials',
      issuer: 'Cisco Networking Academy',
      category: 'Programming',
      icon: Code,
      verified: true,
    },
    {
      title: 'JavaScript Essentials',
      issuer: 'Cisco Networking Academy',
      category: 'Frontend',
      icon: Code,
      verified: true,
    },
    {
      title: 'Technical Hub - Project Space',
      issuer: 'Aditya University',
      category: 'Project',
      icon: Award,
      verified: true,
    },
  ];

  const categoryColors = {
    'Full Stack': 'bg-gradient-to-r from-blue-500 to-purple-500',
    'Frontend': 'bg-gradient-to-r from-green-500 to-blue-500',
    'Database': 'bg-gradient-to-r from-orange-500 to-red-500',
    'Programming': 'bg-gradient-to-r from-purple-500 to-pink-500',
    'Data Science': 'bg-gradient-to-r from-cyan-500 to-blue-500',
    'Security': 'bg-gradient-to-r from-red-500 to-orange-500',
    'Project': 'bg-gradient-to-r from-indigo-500 to-purple-500',
  };

  const categorizedCerts = certifications.reduce((acc, cert) => {
    if (!acc[cert.category]) {
      acc[cert.category] = [];
    }
    acc[cert.category].push(cert);
    return acc;
  }, {} as Record<string, typeof certifications>);

  return (
    <section id="certifications" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 section-title">
            Certifications & Achievements
          </h2>
          <p className="text-lg text-muted-foreground">
            Professional certifications and continuous learning achievements that validate my technical expertise.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          <div className="text-center p-6 glass-effect rounded-lg">
            <div className="text-2xl font-bold text-gradient">{certifications.length}</div>
            <div className="text-sm text-muted-foreground">Total Certifications</div>
          </div>
          <div className="text-center p-6 glass-effect rounded-lg">
            <div className="text-2xl font-bold text-gradient">{Object.keys(categorizedCerts).length}</div>
            <div className="text-sm text-muted-foreground">Categories</div>
          </div>
          <div className="text-center p-6 glass-effect rounded-lg">
            <div className="text-2xl font-bold text-gradient">{certifications.filter(c => c.verified).length}</div>
            <div className="text-sm text-muted-foreground">Verified</div>
          </div>
          <div className="text-center p-6 glass-effect rounded-lg">
            <div className="text-2xl font-bold text-gradient">2024-25</div>
            <div className="text-sm text-muted-foreground">Recent Period</div>
          </div>
        </div>

        {/* Certifications by Category */}
        <div className="space-y-12">
          {Object.entries(categorizedCerts).map(([category, certs]) => (
            <div key={category}>
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-4 h-4 rounded-full ${categoryColors[category as keyof typeof categoryColors]}`}></div>
                <h3 className="text-xl font-bold">{category}</h3>
                <Badge variant="outline">{certs.length} certification{certs.length > 1 ? 's' : ''}</Badge>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {certs.map((cert, index) => (
                  <Card key={index} className="glass-effect hover:shadow-glow transition-all duration-300 group card-rounded">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <cert.icon className="h-6 w-6 text-primary group-hover:scale-110 transition-transform duration-300" />
                        {cert.verified && (
                          <Badge variant="secondary" className="text-xs">
                            Verified
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="text-sm leading-tight">
                        {cert.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <p className="text-xs text-muted-foreground">
                        {cert.issuer}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;