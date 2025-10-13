import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      items: ['React', 'React Router', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'],
    },
    {
      title: 'Backend',
      items: ['Node.js', 'Express.js', 'Python.', 'Java'],
    },
    {
      title: 'Database',
      items: ['MongoDB', 'REST APIs'],
    },
    {
      title: 'Tools',
      items: ['Git', 'GitHub', 'Vite' ,'VS code' , 'Android Studio' ,'Figma' , 'Postman'] ,
    },
  ];

  return (
    <section id="skills" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 section-title">
            Technical Skills
          </h2>
          <p className="text-lg text-muted-foreground">
            A comprehensive overview of the technologies and tools I use to bring ideas to life.
          </p>
        </div>

        {/* Skill Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <Card key={index} className="bg-card border border-border shadow-2xl">
              <CardHeader className="text-center">
                <CardTitle className="text-lg">{category.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {category.items.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between rounded-full bg-muted/30 border border-border px-4 py-2"
                    >
                      <span className="text-sm">{item}</span>
                      <span className="w-2 h-2 rounded-full bg-indigo-400" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Intentionally no progress bars to match the design */}

        
      </div>
    </section>
  );
};

export default Skills;