import React, { useEffect, useRef } from "react";
import gsap from "gsap";

const hobbyImages = {
  Drawing: [
    "https://ik.imagekit.io/ragothaman/port-img/IMG_20250908_112126.jpg",
    "https://ik.imagekit.io/ragothaman/port-img/IMG_20250908_112516.jpg",
    "https://ik.imagekit.io/ragothaman/port-img/IMG_20250908_112325.jpg",
  ],
  Photography: [
    "https://ik.imagekit.io/ragothaman/port-img/IMG_20221230_220707.jpg",
    "https://ik.imagekit.io/ragothaman/port-img/IMG_20230117_175226.jpg",
    "https://ik.imagekit.io/ragothaman/port-img/IMG_20220114_080950.jpg",
  ],
  Anime: [
    "https://ik.imagekit.io/ragothaman/port-img/download%20(1).jpeg",
    "https://ik.imagekit.io/ragothaman/port-img/%CB%9A%E2%AD%91_%20%CD%9F%CD%9F%CD%9E%CD%9E%E2%9E%B3%20%E1%B4%AC%E2%81%B1%20%E1%B4%AC%CA%B3%E1%B5%97.jpeg",
    "https://ik.imagekit.io/ragothaman/port-img/Orange%20Kurosaki.jpeg",
  ],
};

const HobbyDisplay = ({ hoveredHobby }) => {
  const containerRef = useRef(null);
  const sliderRef = useRef(null);

  useEffect(() => {
    if (!hoveredHobby) return;

    const slider = sliderRef.current;
    if (!slider) return;

    // Duplicate content for seamless loop
    slider.innerHTML += slider.innerHTML;

    const totalWidth = slider.scrollWidth / 2;

    const anim = gsap.to(slider, {
      x: `-=${totalWidth}`,
      duration: 12,
      ease: "none",
      repeat: -1,
      modifiers: {
        x: gsap.utils.unitize((x) => parseFloat(x) % totalWidth),
      },
    });

    return () => anim.kill();
  }, [hoveredHobby]);

  if (!hoveredHobby) {
    return (
      <div className="flex items-center justify-center w-full h-full bg-black text-white text-lg rounded-xl">
        Hover over a hobby
      </div>
    );
  }

  const images = hobbyImages[hoveredHobby];

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden bg-black rounded-xl w-full h-full flex items-center justify-start"
    >
      <div
        ref={sliderRef}
        className="flex gap-4 h-full items-center"
      >
        {images.map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`${hoveredHobby} ${i + 1}`}
            className="rounded-lg flex-shrink-0 h-[90%] object-cover"
            draggable={false}
          />
        ))}
      </div>
    </div>
  );
};

export default HobbyDisplay;
