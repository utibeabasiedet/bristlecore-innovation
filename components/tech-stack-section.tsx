import { Card } from "@/components/ui/card";

const techStack = {
  Frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
  Backend: ["NestJS", "PostgreSQL", "MongoDB", "Node.js"],
  "Design & UI": ["Figma", "Adobe Photoshop", "Adobe Illustrator"],
};

export default function TechStackSection() {
  return (
    <section
      id="tech"
      className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-secondary/30"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground">
            Technology Stack
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Modern tools and frameworks we use to build exceptional solutions
          </p>
        </div>

        {/* Tech Stack Categories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {Object.entries(techStack).map(([category, techs]) => (
            <Card key={category} className="p-8 border border-border bg-card">
              <h3 className="text-xl font-bold text-foreground mb-6">
                {category}
              </h3>
              <div className="space-y-3">
                {techs.map((tech, idx) => (
                  <div
                    key={idx}
                    className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mr-2 mb-2"
                  >
                    {tech}
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
