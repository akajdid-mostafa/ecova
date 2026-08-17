import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import Button from "@/components/shared/Button";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const elemsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero entrance
      gsap.fromTo(
        bgRef.current,
        { scale: 1.2, opacity: 0 },
        { scale: 1, opacity: 0.8, duration: 2, ease: "power3.out" },
      );

      gsap.fromTo(
        elemsRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
          delay: 0.5,
        },
      );

      // Parallax
      gsap.to(bgRef.current, {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const addToRefs = (el) => {
    if (el && !elemsRef.current.includes(el)) {
      elemsRef.current.push(el);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen pb-12 pt-28 sm:pt-32 md:pt-36 flex items-center justify-center overflow-hidden bg-brand-dark"
    >
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <img
          ref={bgRef}
          src="/images/photo-1466611653911-95081537e5b7.webp"
          alt="Wind Turbines on Green Hills"
          className="w-full h-full object-cover opacity-0 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/20 to-transparent" />
      </div>

      {/* Faint horizontal line */}

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col justify-between">
        {/* Main Title Area */}
        <div className="flex flex-col justify-center">
          <div className="max-w-5xl text-white">
            <div
              ref={addToRefs}
              className="inline-flex items-center gap-2 text-sm font-medium mb-4 sm:mb-6 text-white/90"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
              Innovative Solution
            </div>
            <h1
              ref={addToRefs}
              className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5.5rem] font-medium leading-[1.1] tracking-tight"
            >
              Clean, smart energy solutions shaping a better tomorrow
            </h1>
          </div>
        </div>

        {/* Bottom Elements */}
        <div
          ref={addToRefs}
          className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8 sm:gap-12 lg:gap-8 w-full mt-8 sm:mt-12"
        >
          {/* Bottom Left */}
          <div className="max-w-[26rem]">
            <p className="text-base sm:text-lg text-gray-200 mb-6 sm:mb-8 leading-relaxed">
              Our sustainable, cost-efficient solar systems lower your energy
              expenses and reduce your overall carbon footprint.
            </p>
            <Button href="/services" variant="primary" size="lg" radius="rounded">
              Explore Solutions
            </Button>
          </div>

          {/* Bottom Right */}
          <div className="flex flex-col items-start lg:items-end gap-12 w-full lg:w-auto">
            <div className="dark-glass p-4 sm:p-5 rounded-[2rem] flex items-center gap-4 sm:gap-6 w-full sm:max-w-[24rem]">
              <img
                src="/images/photo-1497436072909-60f360e1d4b1.webp"
                alt="Sustainable Optimization"
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover shrink-0"
              />
              <div className="text-white">
                <h4 className="font-medium text-lg sm:text-xl leading-tight mb-3 sm:mb-4">
                  Sustainable
                  <br />
                  Optimization
                </h4>
                <a
                  href="/services/smart-monitoring"
                  className="text-sm font-medium border-b border-white pb-1 hover:text-brand-primary hover:border-brand-primary transition-colors inline-block"
                >
                  View Details
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
