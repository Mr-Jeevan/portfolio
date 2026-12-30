import React, { useEffect, useRef } from "react";
import { ArrowDown, Download, ExternalLink } from "lucide-react";
import gsap from "gsap";
import InteractiveNeuralSphere from "./InteractiveNetwork";

const Hero: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 1 });

    tl.fromTo(
      titleRef.current,
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out" },
    )
      .fromTo(
        subtitleRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" },
        "-=0.3",
      )
      .fromTo(
        Array.from(buttonsRef.current?.children ?? []),
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.2, ease: "power2.out" },
        "-=0.2",
      );

    // Floating animation for hero section
    gsap.to(heroRef.current, {
      y: -10,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "power2.inOut",
    });
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-dark-bg"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 bg-radial-gradient">
        <div className="absolute top-20 left-10 w-64 h-64 bg-yellow-tint rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-tint rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-yellow-tint to-primary-yellow/10 rounded-full blur-3xl"></div>
      </div>

      <div ref={heroRef} className="max-w-7xl mx-auto px-4 z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left">
            <h1
              ref={titleRef}
              className="text-5xl py-3 md:text-7xl font-bold mb-6 text-primary-yellow tracking-wider"
            >
              A R Jeevanraj
            </h1>

            <p
              ref={subtitleRef}
              className="text-xl md:text-2xl text-text-white mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              Full-Stack Developer crafting exceptional digital experiences with
              the
              <span className="text-primary-yellow font-semibold">
                {" "}
                Java Backend
              </span>{" "}
              and creative design
            </p>

            <div
              ref={buttonsRef}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center"
            >
              <a
                href="#projects"
                className="group px-8 py-3 bg-primary-yellow text-dark-bg rounded-full text-white font-medium hover:bg-hover-yellow transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-primary-yellow/25 hover:-translate-y-0.5"
              >
                View Projects
                <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="https://drive.google.com/drive/folders/1SIgAL7M0faPO62keJoo3wfjm6XlxWK47?usp=sharing"
                target="_blank"
                className="group px-8 py-3 border-2 border-border-gray text-text-white rounded-full font-medium hover:bg-yellow-tint hover:border-primary-yellow transition-all duration-300 flex items-center gap-2"
              >
                View Resume
                <Download className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
              </a>
            </div>
          </div>

          {/* Interactive 3D Network Visualization */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative w-80 h-80 md:w-96 md:h-96">
              <InteractiveNeuralSphere />
            </div>
          </div>
        </div>
        <div className="mt-16 text-center">
          <ArrowDown className="w-6 h-6 mx-auto text-text-muted animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
