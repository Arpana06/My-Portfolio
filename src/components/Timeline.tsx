import { GraduationCap, Code, Shield, Sparkles } from "lucide-react";

export function Timeline() {
  const experiences = [
    {
      icon: GraduationCap,
      title: "Computer Science Student",
      period: "2023 - Present",
      description: "Pursuing studies in computer science while actively learning multiple programming languages and frameworks."
    },
    {
      icon: Code,
      title: "Web Development Journey",
      period: "2024 - Present",
      description: "Building full-stack applications with PHP, Laravel, and modern JavaScript frameworks."
    },
    {
      icon: Shield,
      title: "Cybersecurity Exploration",
      period: "2024 - Present",
      description: "Learning web security practices, penetration testing, and working with tools like Burp Suite."
    },
    {
      icon: Sparkles,
      title: "Fashion Content Creator",
      period: "2024 - Present",
      description: "Growing an Instagram presence as a fashion influencer, combining creativity with digital skills."
    }
  ];

  return (
    <section id="timeline" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            My <span className="gradient-text">Journey</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Key milestones and ongoing adventures
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary/20" />

          <div className="space-y-12">
            {experiences.map((experience, index) => (
              <div
                key={experience.title}
                className="relative flex gap-6 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Icon */}
                <div className="relative z-10 flex-shrink-0">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-glow">
                    <experience.icon className="h-7 w-7 text-white" />
                  </div>
                </div>

                {/* Content */}
                <div className="glass rounded-2xl p-6 flex-1 shadow-elevated hover:shadow-glow transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                    <h3 className="text-xl font-bold">{experience.title}</h3>
                    <span className="text-sm text-muted-foreground font-medium">
                      {experience.period}
                    </span>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {experience.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
