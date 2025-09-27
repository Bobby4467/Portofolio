import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Mail, Github, Linkedin, Send } from 'lucide-react';

const Contact = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted');
  };

  return (
    <section id="contact" className="relative min-h-screen py-20 px-6">
      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 section-title">
            Get In Touch
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            I'm always excited to hear about new opportunities, interesting projects, or just
            have a chat about technology. Let's connect!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <Card className="bg-card border border-border shadow-2xl">
            <CardHeader>
              <CardTitle className="text-foreground text-xl font-semibold">Send me a message</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-muted-foreground text-sm font-medium">
                      Name *
                    </Label>
                    <Input
                      id="name"
                      placeholder="Your name"
                      required
                      className="bg-background border-input text-foreground placeholder-muted-foreground focus:border-ring focus:ring-ring/20"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-muted-foreground text-sm font-medium">
                      Email *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your.email@example.com"
                      required
                      className="bg-background border-input text-foreground placeholder-muted-foreground focus:border-ring focus:ring-ring/20"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject" className="text-muted-foreground text-sm font-medium">
                    Subject *
                  </Label>
                  <Input
                    id="subject"
                    placeholder="What's this about?"
                    required
                    className="bg-background border-input text-foreground placeholder-muted-foreground focus:border-ring focus:ring-ring/20"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-muted-foreground text-sm font-medium">
                    Message *
                  </Label>
                  <Textarea
                    id="message"
                    placeholder="Tell me about your project or just say hello!"
                    rows={5}
                    required
                    className="bg-background border-input text-foreground placeholder-muted-foreground focus:border-ring focus:ring-ring/20 resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full hero-gradient text-white hover:shadow-glow transition-all duration-300 font-medium py-3 rounded-xl"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-6 text-foreground">Let's connect</h3>
            </div>

            {/* Contact Cards */}
            <div className="space-y-4">
              {/* Email */}
              <div className="bg-card border border-border rounded-xl p-4 hover:bg-accent/50 transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm font-medium">Email</p>
                    <a
                      href="mailto:tulabobyvenkatesh@gmail.com"
                      className="text-foreground hover:text-primary transition-colors font-medium"
                    >
                      tulabobyvenkatesh@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              {/* LinkedIn */}
              <div className="bg-card border border-border rounded-xl p-4 hover:bg-accent/50 transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Linkedin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm font-medium">LinkedIn</p>
                    <a
                      href="https://www.linkedin.com/in/boby-venkatesh-tula-a94537318?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground hover:text-primary transition-colors font-medium"
                    >
                      Connect with me
                    </a>
                  </div>
                </div>
              </div>

              {/* GitHub */}
              <div className="bg-card border border-border rounded-xl p-4 hover:bg-accent/50 transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                    <Github className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm font-medium">GitHub</p>
                    <a
                      href="https://github.com/Bobby4467"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground hover:text-muted-foreground transition-colors font-medium"
                    >
                      View my code
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Info */}
            <div className="bg-card border border-border rounded-xl p-6">
              <h4 className="text-foreground font-semibold mb-4">Quick Info</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span className="text-muted-foreground text-sm">Available for new opportunities</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-muted-foreground text-sm">Open to remote work</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                  <span className="text-muted-foreground text-sm">Response time: Usually within 24 hours</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
