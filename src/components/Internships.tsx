import { Card, CardContent } from '@/components/ui/card';

const Internships = () => {
  const internships = [
    {
      title: 'Project Intern (Full Stack Development)',
      company: 'Technical Hub, Aditya University',
      duration: 'Sep 2024 - Apr 2025',
      achievements: [
       'Built and deployed a web-based platform enabling college students to upload and showcase academic projects with details & GitHub repositories, PDFs, and images',
       ' Designed and i mplemented responsive UI with React.js and integrated dynamic filters & search features to improve user experience',
      'Developed backend APIs with Node.js and MongoDB to support file uploads, project storage, and efficient data retrieval'

      ]
    },
    {
      title: 'Artificial Intelligence Intern',
      company: 'Skill Dzire (AICTE Approved)',
      duration: 'May 2025 - July 2025',
      achievements: [
        'Completed intensive 6-week AI/ML program covering machine learning algorithms, data preprocessing, and model evaluation',
        'Built and deployed 3 AI models with 85%+ accuracy for classification and prediction tasks',
        'Gained expertise in Python libraries including TensorFlow, Pandas, and NumPy for data science applications'
      ]
    }
  ];

  return (
    <section id="internships" className="py-20 px-6">
      <div className="container mx-auto">
        {/* Main Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 section-title">
            Internships & Training
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Practical experience aligned with modern web development.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="max-w-4xl mx-auto relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-400 via-purple-500 to-cyan-400"></div>
          
          {/* Internship Cards */}
          <div className="space-y-12">
            {internships.map((internship, index) => (
              <div key={index} className="relative flex items-start">
                {/* Timeline Dot */}
                <div className="absolute left-6 w-4 h-4 bg-cyan-400 rounded-full border-4 border-slate-900 z-10"></div>
                
                {/* Card */}
                <div className="ml-16 flex-1">
                  <Card className="glass-effect border-0 dark:bg-slate-900/50 bg-white/80 backdrop-blur-xl card-rounded-lg">
                    <CardContent className="p-8">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                        <div>
                          <h3 className="text-xl font-bold dark:text-white text-slate-900 mb-2">
                            {internship.title}
                          </h3>
                          <p className="text-gray-400 dark:text-gray-400 text-sm">
                            {internship.company}
                          </p>
                        </div>
                        <div className="mt-2 md:mt-0">
                          <p className="text-gray-400 dark:text-gray-400 text-sm md:text-right">
                            {internship.duration}
                          </p>
                        </div>
                      </div>
                      
                      {/* Achievements List */}
                      <ul className="space-y-3">
                        {internship.achievements.map((achievement, achievementIndex) => (
                          <li key={achievementIndex} className="flex items-start gap-3">
                            <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                            <p className="dark:text-white text-slate-700 text-sm leading-relaxed">
                              {achievement}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Internships;



