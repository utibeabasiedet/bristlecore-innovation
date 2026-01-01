import { Check } from "lucide-react";

const reasons = [
  "Scalable, maintainable software architecture",
  "Clean, modern design systems",
  "Strong focus on long-term product growth",
  "Real-world, practical tech training",
  "Collaborative and transparent workflow",
];

export default function WhyChooseSection() {
  return (
    <section className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
                Why Choose <span className="text-primary">Bristlecore</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                We believe in partnership, quality, and innovation. Here's what
                sets us apart.
              </p>
            </div>

            <div className="space-y-4">
              {reasons.map((reason, idx) => (
                <div key={idx} className="flex gap-4 items-start">
                  <div className="bg-primary/20 rounded-full p-2 flex-shrink-0 mt-1">
                    <Check className="text-primary" size={20} />
                  </div>
                  <p className="text-foreground font-medium leading-relaxed">
                    {reason}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="relative w-full max-w-md space-y-6">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-24 bg-card border border-border rounded-xl shadow-sm"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
