import { Quote } from "lucide-react";

const testimonials = [
  {
    text: "I've had some not-so-great experiences with remodeling in the past, so after carefully evaluating my options, I chose Excellus and I will definitely continue working with them in the future. They truly care about quality and transparency.",
    name: "Celmi Silva",
    location: "Homeowner",
  },
  {
    text: "The best work ever!",
    name: "Go Visa",
    location: "Go Visa's CEO",
  },
  {
    text: "High quality service and professionalism. You can hire with confidence. I hired it and it was the best thing I did.",
    name: "Vanessa Castro",
    location: "Architect",
  },
];

export default function ExcellusTestimonials() {
  return (
    <section id="depoimentos" className="py-10 md:py-16 bg-secondary/30 texture-noise">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
          <span className="eyebrow">Testimonials</span>
          <h2 className="mt-4 text-2xl md:text-6xl font-light text-foreground leading-[1.05]">
            The Confidence of <span className="text-gold-gradient">Our Clients</span>
          </h2>
          <div className="mt-5 flex justify-center">
            <span className="gold-divider w-12 md:w-14" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-7">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="luxe-card p-6 md:p-10 flex flex-col"
            >
              <Quote className="h-6 w-6 md:h-8 md:w-8 text-primary mb-5 md:mb-6 opacity-80" strokeWidth={1.3} />
              <blockquote className="text-foreground/85 leading-relaxed font-light text-[0.9rem] md:text-[0.98rem] flex-1">
                "{t.text}"
              </blockquote>
              <figcaption className="mt-7 pt-6 border-t border-border/60">
                <div className="font-[var(--font-heading)] text-lg font-medium text-foreground">
                  {t.name}
                </div>
                <div className="text-xs tracking-[0.18em] uppercase text-muted-foreground font-light mt-1">
                  {t.location}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}