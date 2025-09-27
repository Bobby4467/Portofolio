import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const Achievements = () => {
  return (
    <section id="achievements" className="relative min-h-screen py-20 px-6">
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 section-title">Key Achievements</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Measurable results and milestones that demonstrate my technical capabilities and impact.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Full-Stack Application Development */}
          <Card className="bg-card border border-border shadow-2xl">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-foreground text-lg md:text-xl font-semibold">
                  Full-Stack Application Development
                </CardTitle>
                <div className="text-primary font-bold text-xl whitespace-nowrap">2+ Projects</div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                Successfully delivered 2 production-ready applications with modern tech stack
              </p>
              <div className="flex items-center justify-between mt-6 pt-4 border-t border-border">
                <div className="flex items-center gap-2 text-muted-foreground text-sm">
                  <span className="w-2 h-2 bg-emerald-400 rounded-full" />
                  Verified Achievement
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Component Architecture */}
          <Card className="bg-card border border-border shadow-2xl">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-foreground text-lg md:text-xl font-semibold">
                  Component Architecture
                </CardTitle>
                <div className="text-primary font-bold text-xl whitespace-nowrap">40+ Components</div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                Built reusable React component library for scalable frontend development
              </p>
              <div className="flex items-center justify-between mt-6 pt-4 border-t border-border">
                <div className="flex items-center gap-2 text-muted-foreground text-sm">
                  <span className="w-2 h-2 bg-emerald-400 rounded-full" />
                  Verified Achievement
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Achievements;


