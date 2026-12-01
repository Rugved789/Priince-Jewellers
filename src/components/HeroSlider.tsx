import { useStore } from "./StoreProvider";
import { Button } from "@/components/ui/button";
import { useCallback, useEffect, useState } from "react";
import weddingHero from "@/assets/prince-wedding-hero.jpg";
import diamondHero from "@/assets/prince-diamond-hero.jpg";

export function HeroSlider() {
  const { settings: { slides } } = useStore();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = useCallback((next: number) => setIndex((next + slides.length) % slides.length), [slides.length]);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), 5000);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  if (!slides.length) return null;
  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured collections"
      className="relative mx-auto w-full max-w-[1400px] overflow-hidden px-3 pt-3 md:px-6"
    >
      <div className="relative overflow-hidden rounded-xl bg-site-import-muted">
        <div
          className="flex transition-transform duration-700 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((slide, i) => (
            <div
              key={slide.title}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}`}
              aria-hidden={i !== index}
              className="relative w-full shrink-0"
              style={{ aspectRatio: "16 / 7", minHeight: 180 }}
            >
              <img
                src={slide.title === "Everyday Diamond Rings" ? "/site-assets/Diamond Rings/Diamond Square-Frame Ring Duo.png" : slide.image}
                alt={slide.title}
                width={1600}
                height={704}
                loading={i === 0 ? "eager" : "lazy"}
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", maxWidth: "none" }}
                className={`${"object-cover"}`}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-site-import-foreground/70 via-site-import-foreground/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 max-w-md text-site-import-primary-foreground md:bottom-14 md:left-14">
                <p className="mb-1 text-xs uppercase tracking-[0.2em] md:text-sm">Priince Jewellers</p>
                <h2 className="text-xl font-semibold leading-tight md:text-5xl">{slide.title}</h2>
                <p className="mt-2 text-sm md:text-lg">{slide.text}</p>
                {slide.link && <Button asChild className="mt-3 min-w-40 border border-gold bg-site-import-primary !text-site-import-primary-foreground shadow-md transition-all hover:-translate-y-0.5 hover:bg-site-import-accent"><a href={slide.link}>Shop collection</a></Button>}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div
        className="mt-3 flex justify-center gap-2"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {slides.map((slide, i) => (
          <button
            key={slide.title}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
            onClick={() => go(i)}
            className={`h-2 rounded-full transition-all ${i === index ? "w-6 bg-site-import-primary" : "w-2 bg-site-import-border"}`}
          />
        ))}
      </div>
    </section>
  );
}
