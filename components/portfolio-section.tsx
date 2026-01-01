import { Card } from "@/components/ui/card";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "E-Commerce Platform",
    category: "Web Development",
    description:
      "Full-stack e-commerce solution with payment integration and inventory management",
  },
  {
    title: "SaaS Dashboard",
    category: "UI/UX Design + Development",
    description:
      "Analytics dashboard with real-time data visualization for enterprise clients",
  },
  {
    title: "Mobile App",
    category: "Web Development",
    description:
      "Cross-platform mobile app for task management and team collaboration",
  },
  {
    title: "Brand Identity",
    category: "Graphic Design",
    description:
      "Complete brand identity system including logo, guidelines, and marketing assets",
  },
  {
    title: "API Integration",
    category: "IT Consulting",
    description:
      "Strategic technology consulting and legacy system modernization",
  },
  {
    title: "Design System",
    category: "UI/UX Design",
    description:
      "Scalable design system and component library for multi-product company",
  },
];

export default function PortfolioSection() {
  return (
    <section className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground">
            Our Work
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Showcase of projects that solved real problems and delivered
            measurable results
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <Card
              key={idx}
              className="p-8 border border-border bg-card hover:border-primary/50 hover:shadow-lg transition-all duration-300 group cursor-pointer"
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <p className="text-sm font-semibold text-primary mb-2">
                    {project.category}
                  </p>
                  <h3 className="text-xl font-bold text-foreground">
                    {project.title}
                  </h3>
                </div>
                <ArrowUpRight
                  className="text-primary/40 group-hover:text-primary transition-colors"
                  size={24}
                />
              </div>
              <p className="text-muted-foreground leading-relaxed">
                {project.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
