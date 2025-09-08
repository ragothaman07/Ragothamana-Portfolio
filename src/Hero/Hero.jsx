import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import spinnerImage from "/src/assets/img/spin.png";
import crownGif2 from "/src/assets/img/Crown2.gif";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const nameWrapperRef = useRef();
  const spinnerRef = useRef();
  const innerImageRef = useRef();

  useEffect(() => {
    // Spinner animations
    gsap.to(spinnerRef.current, {
      rotation: 360,
      repeat: -1,
      ease: "linear",
      duration: 4,
    });

    gsap.to(innerImageRef.current, {
      rotation: -360,
      repeat: -1,
      ease: "linear",
      duration: 2,
    });

    // Letter pulse animation
    gsap.to(".letter", {
      scale: 1.3,
      yoyo: true,
      repeat: -1,
      ease: "power1.inOut",
      duration: 0.7,
      stagger: {
        each: 0.12,
        repeat: -1,
        yoyo: true,
      },
    });

    // Curve animation
    gsap.fromTo(
      ".curve-wrapper",
      { scale: 0.8, opacity: 0.4 },
      {
        scale: 0.9,
        opacity: 1,
        duration: 2.5,
        ease: "power2.inOut",
        yoyo: true,
        repeat: -1,
      }
    );

    // Scroll arrow pulse
    gsap.to(".scroll-arrow", {
      opacity: 0.25,
      scale: 1.3,
      y: 5,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
      stagger: 0.12,
    });

    // Scroll indicator fade
    gsap.to(".scroll-indicator", {
      opacity: 0,
      duration: 0.4,
      ease: "power1.out",
      scrollTrigger: {
        trigger: "#smooth-content",
        start: "top top",
        end: "top+=80px top",
        scrub: true,
        onEnter: () => {
          gsap.to(".scroll-indicator", { opacity: 0, duration: 0.25 });
        },
        onLeaveBack: () => {
          gsap.to(".scroll-indicator", { opacity: 1, duration: 0.25 });
        },
      },
    });

    // Seamless infinite marquee for "Ragothaman"
    const el = nameWrapperRef.current;
    if (el) {
      el.innerHTML += el.innerHTML; // duplicate content for seamless loop
      const totalWidth = el.scrollWidth / 2;

      gsap.to(el, {
        x: `-=${totalWidth}`,
        duration: 12,
        ease: "none", // linear motion
        repeat: -1,
        modifiers: {
          x: gsap.utils.unitize((x) => {
            let val = parseFloat(x);
            return val <= -totalWidth ? val + totalWidth : val;
          }),
        },
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div
      className="fixed top-0 left-0 w-full h-full z-10 overflow-visible"
      style={{
        backgroundColor: "#121212",
        backgroundImage: `
          radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.05) 1px, transparent 0),
          linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 0),
          linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 0)
        `,
        backgroundSize: "35px 35px, 18px 18px, 18px 18px",
      }}
    >
      {/* Grid overlays */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: `repeating-linear-gradient(45deg, transparent, transparent 9px, rgba(255, 255, 255, 0.03) 9px, rgba(255, 255, 255, 0.03) 18px)`,
          opacity: 0.7,
          zIndex: 1,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: `radial-gradient(circle, rgba(255, 255, 255, 0.06) 1px, transparent 1px)`,
          backgroundSize: "55px 55px",
          opacity: 0.5,
          zIndex: 2,
          pointerEvents: "none",
        }}
      />

      {/* Scrolling Name */}
      <div className="absolute top-1/2 transform -translate-y-1/2 w-full overflow-hidden z-10">
        <div className="w-fit whitespace-nowrap" ref={nameWrapperRef}>
          <h1 className="giamlass-font text-[24rem] inline-block text-white py-1">
            {"Ragothaman   ".split("").map((char, i) => (
              <span key={i} className="inline-block letter">
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </h1>
        </div>
      </div>

      {/* Crown */}
      <div className="fixed left-1/2 -translate-x-1/2 z-20 pr-12">
        <img src={crownGif2} alt="Crown" className="w-36 h-auto" />
      </div>

      {/* Hero image replaced with external URL */}
      <div className="absolute bottom-0 w-full z-10">
        <img
          src="https://ik.imagekit.io/ragothaman/port-img/hero-final.PNG?updatedAt=1757324897809"
          alt="Hero"
          className="hero w-full"
        />
      </div>

      {/* Spinner circle */}
      <div
        className="absolute z-20"
        style={{ bottom: "1.5rem", right: "2.5rem" }}
      >
        <div
          className="w-28 h-28 rounded-full flex items-center justify-center"
          style={{ position: "relative" }}
        >
          {/* Spinner ring */}
          <div
            ref={spinnerRef}
            className="absolute top-0 left-0 w-full h-full border-3 border-t-white border-r-white border-b-transparent border-l-transparent rounded-full"
          ></div>

          {/* Inner spinning image */}
          <img
            ref={innerImageRef}
            src={spinnerImage}
            alt="icon"
            className="w-16 h-16 z-10"
          />
        </div>
      </div>

      {/* Scroll indicators */}
      <div className="scroll-indicator absolute bottom-8 left-6 z-20 flex flex-col items-start gap-1">
        <p className="text-white text-base font-medium glow-text">Scroll Down</p>
        <div className="flex flex-col gap-1">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="scroll-arrow w-1.5 h-1.5 rounded-full bg-white" />
          ))}
        </div>
      </div>

      {/* Left arrows */}
      <div
        className="scroll-indicator absolute bottom-3 z-20 flex flex-col items-center gap-1"
        style={{ left: "20%" }}
      >
        {[...Array(4)].map((_, i) => (
          <svg
            key={i}
            className="scroll-arrow w-4 h-4 text-white"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 16L6 10H18L12 16Z" />
          </svg>
        ))}
      </div>

      {/* Right arrows */}
      <div
        className="scroll-indicator absolute bottom-3 z-20 flex flex-col items-center gap-1"
        style={{ right: "20%" }}
      >
        {[...Array(4)].map((_, i) => (
          <svg
            key={i}
            className="scroll-arrow w-4 h-4 text-white"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 16L6 10H18L12 16Z" />
          </svg>
        ))}
      </div>
    </div>
  );
};

export default Hero;
