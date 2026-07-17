import { Code2, Users, Rocket, GraduationCap } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const highlights = [
  {
    icon: Code2,
    title: "5+ Years Experience",
    description: "Building scalable web and mobile applications",
  },
  {
    icon: Users,
    title: "50+ Developers Trained",
    description: "Mentoring and leading development teams",
  },
  {
    icon: Rocket,
    title: "AI Project Leadership",
    description: "Leading cutting-edge AI development initiatives",
  },
  {
    icon: GraduationCap,
    title: "CS Student",
    description: "Pursuing BSc at University of the People",
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="section-container">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              About <span className="gradient-text">Me</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal direction="left">
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm a passionate Software Engineer with hands-on experience in web development,
                mobile applications, and cross-platform systems. I've worked in client-facing roles,
                led development teams including AI-related projects, trained over 50 developers,
                and contributed to system optimization and performance improvements.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Currently pursuing a Bachelor's degree in Computer Science at the University of
                the People, I'm constantly strengthening both my academic foundation and practical
                expertise. I believe in writing clean, maintainable code and building solutions
                that make a real impact.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 gap-4">
            {highlights.map((item, index) => (
              <ScrollReveal key={item.title} delay={index * 0.1} direction="right">
                <div
                  className="p-6 rounded-xl bg-card border border-border card-hover h-full"
                  style={{ boxShadow: "var(--shadow-card)" }}
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <item.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;