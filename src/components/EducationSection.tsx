import { GraduationCap, BookOpen, Award } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const education = [
  {
    icon: GraduationCap,
    degree: "Bachelor of Science in Computer Science",
    institution: "University of the People",
    status: "In Progress",
    description: "Pursuing a comprehensive computer science education covering algorithms, data structures, software engineering, and more.",
  },
  {
    icon: BookOpen,
    degree: "Bachelor's Degree in Islamic Studies",
    institution: "International Open University",
    status: "Completed",
    description: "A well-rounded education combining faith-based learning with academic excellence.",
  },
  {
    icon: Award,
    degree: "Computer Programming & Practical Training",
    institution: "freeCodeCamp",
    status: "Certified",
    description: "Hands-on programming certifications including web development, data visualization, and responsive design.",
  },
];

const EducationSection = () => {
  return (
    <section id="education" className="section-container">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              <span className="gradient-text">Education</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
          </div>
        </ScrollReveal>

        <div className="space-y-6">
          {education.map((item, index) => (
            <ScrollReveal key={item.degree} delay={index * 0.15}>
              <div
                className="flex gap-6 p-6 rounded-xl bg-card border border-border card-hover"
                style={{ boxShadow: "var(--shadow-card)" }}
              >
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                    <item.icon className="h-7 w-7 text-primary" />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3 className="text-lg font-semibold">{item.degree}</h3>
                    <span className="px-2 py-0.5 text-xs font-medium bg-accent/10 text-accent rounded-full">
                      {item.status}
                    </span>
                  </div>
                  <p className="text-primary font-medium text-sm mb-2">
                    {item.institution}
                  </p>
                  <p className="text-muted-foreground text-sm">
                    {item.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;