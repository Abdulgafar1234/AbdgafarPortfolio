import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ScrollReveal";

import projectEcommerce from "@/assets/project-ecommerce.png";
import projectBanking from "@/assets/project-banking.png";
import projectAiDashboard from "@/assets/project-ai-dashboard.png";
import projectLms from "@/assets/project-lms.png";

const projects = [
  {
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce solution with payment integration, inventory management, and responsive design.",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
    image: projectEcommerce,
  },
  {
    title: "Mobile Banking App",
    description: "Cross-platform mobile application for banking services with secure authentication and real-time transactions.",
    tags: ["React Native", "Python", "PostgreSQL"],
    image: projectBanking,
  },
  {
    title: "AI-Powered Dashboard",
    description: "Analytics dashboard with AI-driven insights, data visualization, and automated reporting features.",
    tags: ["Next.js", "Python", "TensorFlow", "Tailwind"],
    image: projectAiDashboard,
  },
  {
    title: "Learning Management System",
    description: "Educational platform with course management, progress tracking, and interactive learning modules.",
    tags: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
    image: projectLms,
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="section-container bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              A selection of projects that showcase my skills and experience
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ScrollReveal key={project.title} delay={index * 0.1}>
              <div
                className="group rounded-xl bg-card border border-border overflow-hidden card-hover h-full"
                style={{ boxShadow: "var(--shadow-card)" }}
              >
                {/* Project Image */}
                <div className="relative h-48 bg-muted overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-foreground/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    <Button size="icon" variant="secondary" className="rounded-full">
                      <Github className="h-5 w-5" />
                    </Button>
                    <Button size="icon" variant="secondary" className="rounded-full">
                      <ExternalLink className="h-5 w-5" />
                    </Button>
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs font-medium bg-muted rounded-full text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;