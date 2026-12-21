"use client";

const items = [
  "Brand Identity",
  "Web Design",
  "Web Development",
  "Paid Advertising",
  "Social Media Marketing",
  "Content & Creative",
  "Business Growth Strategy",
];

export function Marquee() {
  return (
    <section
      aria-label="Capabilities marquee"
      className="marquee-container relative overflow-hidden border-y border-border bg-card/60 py-5 backdrop-blur-sm"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent sm:w-28" />

      <div className="flex overflow-hidden">
        <div className="animate-rivozen-marquee flex shrink-0 items-center gap-10 pr-10">
          {items.concat(items).map((item, i) => (
            <span
              key={`a-${i}`}
              className="flex shrink-0 items-center gap-10 text-xl font-medium tracking-tight text-foreground/75 md:text-2xl"
            >
              <span>{item}</span>
              <span
                className="font-serif text-lg italic text-primary-ink/70"
                aria-hidden="true"
              >
                /
              </span>
            </span>
          ))}
        </div>
        <div
          aria-hidden="true"
          className="animate-rivozen-marquee flex shrink-0 items-center gap-10 pr-10"
        >
          {items.concat(items).map((item, i) => (
            <span
              key={`b-${i}`}
              className="flex shrink-0 items-center gap-10 text-xl font-medium tracking-tight text-foreground/75 md:text-2xl"
            >
              <span>{item}</span>
              <span
                className="font-serif text-lg italic text-primary-ink/70"
                aria-hidden="true"
              >
                /
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
