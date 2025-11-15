import { Code2, Shield, Sparkles, Coffee } from "lucide-react";

export function About() {
  const highlights = [
    {
      icon: Code2,
      title: "Web Development",
      description: "Learning C#, .NET, Laravel, PHP, and modern web technologies"
    },
    {
      icon: Shield,
      title: "Cybersecurity",
      description: "Exploring web security, Burp Suite, and vulnerability scanning"
    },
    {
      icon: Sparkles,
      title: "Fashion & Content",
      description: "Growing my presence as a fashion influencer on Instagram"
    },
    {
      icon: Coffee,
      title: "Practical Learning",
      description: "Working on personal projects and enjoying the journey"
    }
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A passionate learner combining technology with creativity
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="glass rounded-2xl p-8 shadow-elevated animate-scale-in">
            <h3 className="text-2xl font-bold mb-4">Who I Am</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              I'm a tech-focused student based in Nepal, currently diving deep into various 
              areas of technology while maintaining a balanced life between learning and personal growth.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              My days start early with college from 6:30 to 12:00, and I love exploring the city 
              afterward. I'm passionate about movies, relatable stories, and creating visually pleasing 
              things that make a difference.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Beyond coding, I'm building my presence as a fashion influencer on Instagram, 
              combining my love for aesthetic content with my technical skills.
            </p>
          </div>

          <div className="glass rounded-2xl p-8 shadow-elevated animate-scale-in" style={{ animationDelay: "0.1s" }}>
            <h3 className="text-2xl font-bold mb-4">What I Do</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Currently mastering multiple technologies including C#, .NET, Laravel, and PHP. 
              I believe in practical learning through building real projects that solve actual problems.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              I'm particularly interested in cybersecurity and web security, exploring tools like 
              Burp Suite and understanding how to build secure, reliable applications.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Each project I work on is an opportunity to learn something new and push my boundaries 
              as a developer.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, index) => (
            <div
              key={item.title}
              className="glass rounded-xl p-6 hover:shadow-glow transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4">
                <item.icon className="h-6 w-6 text-white" />
              </div>
              <h4 className="font-semibold mb-2">{item.title}</h4>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
