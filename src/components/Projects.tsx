import { ExternalLink, Github, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function Projects() {
  const projects = [
    {
      title: "Saathi Sawari",
      description: "A comprehensive travel safety and messaging system concept designed to enhance security and communication for travelers.",
      tags: ["Concept", "Safety", "Messaging"],
      image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80",
      github: "#",
      live: "#"
    },
    {
      title: "Botika",
      description: "An eCommerce platform for selling plants, featuring a complete add-to-cart system built with PHP and Laravel.",
      tags: ["PHP", "Laravel", "eCommerce"],
      image: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=800&q=80",
      github: "#",
      live: "#"
    },
    {
      title: "Cyber Security Labs",
      description: "Hands-on practice with Burp Suite and vulnerability scanning tools to understand web security concepts.",
      tags: ["Security", "Burp Suite", "Testing"],
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80",
      github: "#",
      live: "#"
    }
  ];

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore my recent work and ongoing experiments
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="glass rounded-2xl overflow-hidden hover:shadow-glow transition-all duration-300 group animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 gap-2">
                  <Button size="sm" variant="secondary" className="rounded-full" asChild>
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4 mr-1" />
                      Code
                    </a>
                  </Button>
                  <Button size="sm" className="rounded-full" asChild>
                    <a href={project.live} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 mr-1" />
                      Live
                    </a>
                  </Button>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* Placeholder for future projects */}
          <div className="glass rounded-2xl p-8 flex flex-col items-center justify-center text-center hover:shadow-glow transition-all duration-300 min-h-[400px] animate-scale-in" style={{ animationDelay: "0.3s" }}>
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4">
              <Plus className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-2">More Coming Soon</h3>
            <p className="text-muted-foreground text-sm">
              Currently working on exciting new projects. Stay tuned!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
