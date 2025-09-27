import { Card, CardContent } from '@/components/ui/card';
import { Zap, Server, CheckCircle } from 'lucide-react';

const Experience = () => {
  const experienceLevels = [
    {
      icon: Zap,
      title: 'Frontend Development',
      description: 'React, JavaScript, Modern CSS',
      iconColor: 'bg-purple-500',
      iconBg: 'bg-purple-500/20',
    },
    {
      icon: Server,
      title: 'Backend Development',
      description: 'Node.js, Express, REST APIs',
      iconColor: 'text-cyan-400',
      iconBg: 'bg-transparent',
    },
    {
      icon: CheckCircle,
      title: 'Full-Stack',
      description: 'End-to-end development',
      iconColor: 'bg-green-600',
      iconBg: 'bg-green-600/20',
    },
  ];

  return (
    <section id="experience" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 section-title">
            Experience Level
          </h2>
        </div>

        {/* Experience Level Cards */}
        <div className="max-w-4xl mx-auto">
          <Card className="glass-effect border-0 bg-slate-900/50 backdrop-blur-xl card-rounded-xl">
            <CardContent className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {experienceLevels.map((level, index) => {
                  const IconComponent = level.icon;
                  return (
                    <div key={index} className="text-center">
                      {/* Icon */}
                      <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${level.iconBg} ${
                        level.icon === Server ? 'border-2 border-cyan-400' : ''
                      }`}>
                        <IconComponent 
                          className={`w-8 h-8 ${
                            level.icon === Server 
                              ? 'text-cyan-400' 
                              : level.icon === Zap 
                                ? 'text-white' 
                                : 'text-white'
                          }`} 
                        />
                      </div>
                      
                      {/* Title */}
                      <h3 className="text-xl font-bold text-white mb-2">
                        {level.title}
                      </h3>
                      
                      {/* Description */}
                      <p className="text-gray-400 text-sm">
                        {level.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Experience;