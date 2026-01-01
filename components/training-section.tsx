import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { BookOpen, Code2, Users } from "lucide-react";

export default function TrainingSection() {
  return (
    <section
      id="training"
      className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-background"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
                Training & <span className="text-primary">Mentorship</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                Upskill your team with hands-on training and personalized
                mentorship from industry experts.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex gap-4">
                <Code2 className="text-primary flex-shrink-0" size={28} />
                <div>
                  <h3 className="font-bold text-foreground mb-1">
                    Practical Skills
                  </h3>
                  <p className="text-muted-foreground">
                    Real-world projects and hands-on learning
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <Users className="text-primary flex-shrink-0" size={28} />
                <div>
                  <h3 className="font-bold text-foreground mb-1">
                    Expert Mentorship
                  </h3>
                  <p className="text-muted-foreground">
                    Guidance from experienced professionals
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <BookOpen className="text-primary flex-shrink-0" size={28} />
                <div>
                  <h3 className="font-bold text-foreground mb-1">
                    Comprehensive Curriculum
                  </h3>
                  <p className="text-muted-foreground">
                    From fundamentals to advanced concepts
                  </p>
                </div>
              </div>
            </div>

            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Join Our Training Program
            </Button>
          </div>

          {/* Programs Grid */}
          <div className="grid grid-cols-1 gap-4">
            <Card className="p-6 border border-border bg-card hover:border-primary/50 transition-colors">
              <h3 className="font-bold text-foreground mb-2">
                Web Development Bootcamp
              </h3>
              <p className="text-sm text-muted-foreground">
                12-week intensive program covering React, Next.js, and modern
                web development
              </p>
            </Card>
            <Card className="p-6 border border-border bg-card hover:border-primary/50 transition-colors">
              <h3 className="font-bold text-foreground mb-2">
                UI/UX Design Course
              </h3>
              <p className="text-sm text-muted-foreground">
                Learn design fundamentals, Figma, and user-centered design
                principles
              </p>
            </Card>
            <Card className="p-6 border border-border bg-card hover:border-primary/50 transition-colors">
              <h3 className="font-bold text-foreground mb-2">
                Leadership Mentorship
              </h3>
              <p className="text-sm text-muted-foreground">
                1-on-1 coaching for CTOs, technical leads, and engineering
                managers
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
