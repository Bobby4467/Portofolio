import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Download, Eye, EyeOff } from 'lucide-react';

const RESUME_PATH = '/Tula Boby venkatesh_Resume.pdf';

const Resume = () => {
  const [showPreview, setShowPreview] = useState(false);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = RESUME_PATH;
    link.download = 'Boby_Venkatesh_Tula_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="resume" className="py-20 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 section-title">Resume</h2>
          <p className="text-lg text-muted-foreground">Download or view my latest resume below.</p>
        </div>

        <div className="flex items-center justify-center gap-4 mb-8">
          <Button onClick={handleDownload} className="hero-gradient text-white">
            <Download className="h-4 w-4 mr-2" />
            Download Resume
          </Button>
          <Button variant="outline" onClick={() => setShowPreview((v) => !v)}>
            {showPreview ? (
              <>
                <EyeOff className="h-4 w-4 mr-2" />
                Hide Preview
              </>
            ) : (
              <>
                <Eye className="h-4 w-4 mr-2" />
                View Resume
              </>
            )}
          </Button>
        </div>

        {showPreview && (
          <div className="max-w-5xl mx-auto glass-effect card-rounded-lg overflow-hidden">
            <iframe
              src={RESUME_PATH}
              title="Resume Preview"
              className="w-full"
              style={{ height: '70vh' }}
            />
          </div>
        )}

        <div className="mt-10 max-w-5xl mx-auto">
          <div className="bg-card border border-border rounded-xl p-8 text-center shadow-2xl">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-3 section-title">
              Ready to Work Together?
            </h3>
            <p className="text-muted-foreground mb-6">
              I'm currently open to new opportunities and exciting projects. Let's discuss how I can contribute to your team.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Button className="hero-gradient text-white" asChild>
                <a href="#contact">Contact Me</a>
              </Button>
              <Button variant="outline" asChild>
                <a href="https://www.linkedin.com/in/boby-venkatesh-tula-a94537318?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer">
                  Connect on LinkedIn
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;


