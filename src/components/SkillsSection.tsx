import { Badge } from "@/components/ui/badge";
import ScrollReveal from "@/components/ScrollReveal";

const skillCategories = [
  {
    title: "Frontend",
    skills: ["HTML5", "CSS3", "JavaScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Backend",
    skills: ["PHP", "Python", "Spring", "Hibernate", "Node.js"],
  },
  {
    title: "Database",
    skills: ["MongoDB", "MySQL", "PostgreSQL"],
  },
  {
    title: "Mobile",
    skills: ["React Native", "Cross-platform Development", "Mobile App Development"],
  },
  {
    title: "Tools & Others",
    skills: ["Git", "Docker", "Debugging & Troubleshooting", "API Development"],
  },
  {
    title: "Soft Skills",
    skills: ["Team Leadership", "Training & Mentoring", "Client Communication", "Project Planning"],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="section-container bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Skills & <span className="gradient-text">Expertise</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              A comprehensive toolkit built over years of hands-on experience
            </p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <ScrollReveal key={category.title} delay={index * 0.1}>
              <div
                className="p-6 rounded-xl bg-card border border-border card-hover h-full"
                style={{ boxShadow: "var(--shadow-card)" }}
              >
                <h3 className="font-semibold text-lg mb-4 text-primary">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className="px-3 py-1 text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;