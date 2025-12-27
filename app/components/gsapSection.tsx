"use client";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

const GsapSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      if (!textRef.current || !containerRef.current) return;
      
      const textEl = textRef.current;
      const containerEl = containerRef.current;

      const split = new SplitText(textEl, { type: "chars" });
      
      gsap.set(textEl, { x: window.innerWidth });

      const getScrollDistance = () => {
        const textWidth = textEl.scrollWidth;
        const viewportWidth = window.innerWidth;
        return textWidth + viewportWidth;
      };

      const scrollTween = gsap.to(textEl, {
        x: () => -textEl.scrollWidth,
        ease: "none",
        scrollTrigger: {
          trigger: containerEl,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${getScrollDistance()}`,
          invalidateOnRefresh: true,
        },
      });

      split.chars.forEach((char) => {
        gsap.fromTo(
          char,
          {
            opacity: 0,
            rotation: gsap.utils.random(-30, 30),
            y: gsap.utils.random(-100, 100),
            scale: 0.5,
          },
          {
            opacity: 1,
            rotation: 0,
            y: 0,
            scale: 1,
            ease: "back.out(2)",
            scrollTrigger: {
              trigger: char,
              containerAnimation: scrollTween,
              start: "right right",
              end: "right center",
              scrub: 1,
            },
          }
        );
      });

    },
    { scope: containerRef, dependencies: [] }
  );

  return (
    <section
      ref={containerRef}
      className="w-full h-screen flex items-center overflow-hidden bg-gray-900"
    >
      <h1
        ref={textRef}
        className="whitespace-nowrap text-5xl md:text-7xl lg:text-9xl font-bold text-white"
      >
        we wanna be where people are...
      </h1>
    </section>
  );
};

export default GsapSection;