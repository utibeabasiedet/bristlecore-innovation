export default function AboutSection() {
  return (
    <section className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Visual */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="relative w-full max-w-md">
              <div className="bg-primary/5 rounded-2xl p-8 border border-border aspect-square flex items-center justify-center">
                <div className="text-center space-y-4">
                  <p className="text-6xl font-bold text-primary">+5</p>
                  <p className="text-lg text-foreground font-semibold">
                    Years of Excellence
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
                About <span className="text-primary">Bristlecore</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                Bristlecore Innovations is a technology-driven company
                passionate about building digital products that scale. We
                combine cutting-edge technology, thoughtful design, and
                strategic consulting to help startups and businesses succeed in
                the digital landscape.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our team of experienced engineers, designers, and consultants
                work collaboratively with clients to turn ideas into reality.
                We're committed to innovation, quality, and delivering
                measurable results that drive business growth.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="border-l-2 border-primary pl-4">
                <p className="text-3xl font-bold text-primary mb-2">50+</p>
                <p className="text-muted-foreground">Projects Completed</p>
              </div>
              <div className="border-l-2 border-primary pl-4">
                <p className="text-3xl font-bold text-primary mb-2">80+</p>
                <p className="text-muted-foreground">Happy Clients</p>
              </div>
              <div className="border-l-2 border-primary pl-4">
                <p className="text-3xl font-bold text-primary mb-2">15+</p>
                <p className="text-muted-foreground">Team Members</p>
              </div>
              <div className="border-l-2 border-primary pl-4">
                <p className="text-3xl font-bold text-primary mb-2">5+</p>
                <p className="text-muted-foreground">Years in Business</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
