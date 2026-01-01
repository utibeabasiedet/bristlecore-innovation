import { Card } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Discover & Plan",
    description:
      "We understand your goals, challenges, and vision to create a strategic roadmap.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Beautiful, user-centered designs that align with your brand and business goals.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "Scalable development using best practices, clean code, and modern frameworks.",
  },
  {
    number: "04",
    title: "Test & Launch",
    description:
      "Rigorous testing and optimization before a smooth, successful launch.",
  },
  {
    number: "05",
    title: "Support & Growth",
    description:
      "Ongoing support, maintenance, and strategic guidance for long-term success.",
  },
];

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-secondary/30"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground">
            Our Process
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A proven methodology for delivering exceptional results
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {steps.map((step, idx) => (
            <div key={idx} className="relative">
              <Card className="p-6 border border-border bg-card h-full flex flex-col">
                <p className="text-4xl font-bold text-primary/20 mb-4">
                  {step.number}
                </p>
                <h3 className="text-lg font-bold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {step.description}
                </p>
              </Card>
              {idx < steps.length - 1 && (
                <div className="hidden lg:flex absolute top-1/2 -right-2 text-primary/40">
                  <ArrowRight size={24} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
