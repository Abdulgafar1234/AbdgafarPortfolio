import { Briefcase, Calendar } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const experiences = [
  {
    title: "Software Engineer / Mobile App Developer",
    company: "Freelance & Contract Work",
    period: "2019 - Present",
    description: [
      "Building web and mobile applications for diverse clients",
      "Leading development teams on complex projects including AI initiatives",
      "Client communication and project planning from concept to deployment",
      "Debugging and rewriting applications for cross-platform compatibility",
      "Training and mentoring over 50 developers in modern technologies",
    ],
  },
  {
    title: "Software Engineer",
    company: "Sygatech (Nigeria)",
    period: "Previous Role",
    description: [
      "Built, maintained, and debugged software systems and applications",
      "Rewrote programs for compatibility across different operating systems",
      "Optimized system performance and improved application efficiency",
      "Collaborated with cross-functional teams to deliver quality solutions",
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="section-container">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Work <span className="gradient-text">Experience</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
          </div>
        </ScrollReveal>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-1/2" />

          {experiences.map((exp, index) => (
            <ScrollReveal
              key={exp.title}
              delay={index * 0.15}
              direction={index % 2 === 0 ? "left" : "right"}
            >
              <div
                className={`relative mb-12 last:mb-0 ${
                  index % 2 === 0 ? "md:pr-8 md:text-right md:ml-0 md:mr-auto md:w-1/2" : "md:pl-8 md:ml-auto md:w-1/2"
                } pl-8 md:pl-0`}
              >
                {/* Timeline dot */}
                <div
                  className={`absolute top-0 w-4 h-4 rounded-full bg-primary border-4 border-background ${
                    index % 2 === 0
                      ? "left-0 md:left-auto md:-right-2"
                      : "left-0 md:-left-2"
                  } md:translate-x-0 -translate-x-1/2`}
                />

                <div
                  className="p-6 rounded-xl bg-card border border-border card-hover"
                  style={{ boxShadow: "var(--shadow-card)" }}
                >
                  <div className={`flex items-center gap-2 mb-2 ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                    <Briefcase className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium text-primary">{exp.company}</span>
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-2">{exp.title}</h3>
                  
                  <div className={`flex items-center gap-2 text-sm text-muted-foreground mb-4 ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                    <Calendar className="h-4 w-4" />
                    <span>{exp.period}</span>
                  </div>

                  <ul className={`space-y-2 ${index % 2 === 0 ? "md:text-right" : ""}`}>
                    {exp.description.map((item, i) => (
                      <li key={i} className="text-muted-foreground text-sm">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;