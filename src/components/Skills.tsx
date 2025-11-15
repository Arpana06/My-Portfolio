import { Badge } from "@/components/ui/badge";

export function Skills() {
  const skillCategories = [
    {
      category: "Languages & Frameworks",
      skills: ["C#", ".NET", "PHP", "Laravel", "JavaScript", "TypeScript", "React"]
    },
    {
      category: "Web Technologies",
      skills: ["HTML5", "CSS3", "Tailwind CSS", "Responsive Design", "REST APIs"]
    },
    {
      category: "Security & Tools",
      skills: ["Burp Suite", "Web Security", "Vulnerability Scanning", "Git", "VS Code"]
    },
    {
      category: "Currently Learning",
      skills: ["Node.js", "Database Design", "DevOps", "Cloud Platforms"]
    }
  ];

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Tech <span className="gradient-text">Stack</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Technologies and tools I work with
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={category.category}
              className="glass rounded-2xl p-8 shadow-elevated animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-gradient-to-r from-primary to-secondary animate-glow" />
                {category.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="outline"
                    className="px-4 py-2 text-sm hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 glass rounded-2xl p-8 text-center shadow-elevated animate-fade-in-up">
          <p className="text-muted-foreground">
            Always eager to learn new technologies and expand my skill set. 
            Currently exploring advanced backend development and cloud platforms.
          </p>
        </div>
      </div>
    </section>
  );
}
