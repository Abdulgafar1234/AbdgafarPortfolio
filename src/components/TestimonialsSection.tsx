import { Quote } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

import testimonialSarah from "@/assets/testimonial-sarah.png";
import testimonialMichael from "@/assets/testimonial-michael.png";
import testimonialEmily from "@/assets/testimonial-emily.png";
import testimonialDavid from "@/assets/testimonial-david.png";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Product Manager at TechCorp",
    content: "Abdul is an exceptional developer who consistently delivers high-quality work. His attention to detail and ability to translate complex requirements into elegant solutions made him invaluable to our team.",
    image: testimonialSarah,
  },
  {
    name: "Michael Chen",
    role: "CTO at StartupHub",
    content: "Working with Abdul was a game-changer for our startup. He built our entire platform from scratch and his technical expertise in both frontend and backend development exceeded our expectations.",
    image: testimonialMichael,
  },
  {
    name: "Emily Rodriguez",
    role: "Lead Designer at CreativeAgency",
    content: "Abdul has an incredible ability to bring designs to life. His pixel-perfect implementations and smooth animations transformed our mockups into stunning, interactive experiences.",
    image: testimonialEmily,
  },
  {
    name: "David Park",
    role: "Engineering Manager at FinanceApp",
    content: "I had the pleasure of mentoring Abdul early in his career, and his growth has been remarkable. His dedication to clean code and best practices makes him a standout engineer.",
    image: testimonialDavid,
  },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-20 bg-muted/30">
      <div className="section-container">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Testimonials
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              What People <span className="gradient-text">Say</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Feedback from colleagues, clients, and collaborators I've had the pleasure of working with.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <ScrollReveal
              key={testimonial.name}
              delay={index * 0.1}
              direction={index % 2 === 0 ? "left" : "right"}
            >
              <div className="group relative bg-card border border-border rounded-2xl p-6 lg:p-8 h-full transition-all duration-300 hover:shadow-lg hover:border-primary/30">
                {/* Quote icon */}
                <Quote className="absolute top-6 right-6 h-8 w-8 text-primary/20 group-hover:text-primary/40 transition-colors" />
                
                {/* Content */}
                <p className="text-muted-foreground mb-6 leading-relaxed relative z-10">
                  "{testimonial.content}"
                </p>
                
                {/* Author */}
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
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

export default TestimonialsSection;
