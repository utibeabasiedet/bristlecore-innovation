import { Card } from "@/components/ui/card";
import { Code2, Palette, Paintbrush, BookOpen, Shield } from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Web Development",
    description:
      "Modern, scalable web applications built with React, Next.js, and cutting-edge technologies.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description:
      "Beautiful, intuitive interfaces designed with user-centered principles and modern aesthetics.",
  },
  {
    icon: Paintbrush,
    title: "Graphic Design",
    description:
      "Brand identity, marketing materials, and visual communications that stand out.",
  },
  {
    icon: BookOpen,
    title: "Tech Training & Mentorship",
    description:
      "Hands-on training programs and personalized mentorship to upskill your team.",
  },
  {
    icon: Shield,
    title: "IT Consulting",
    description:
      "Strategic technology guidance for startups and businesses looking to scale.",
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-background"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive solutions for all your technology, design, and
            training needs
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <Card
                key={idx}
                className="p-8 border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300 bg-card hover:bg-card/50"
              >
                <div className="bg-primary/10 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                  <Icon className="text-primary" size={28} />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
