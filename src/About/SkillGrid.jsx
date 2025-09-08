import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

const skillData = [
  {
    title: "Java Full Stack",
    items: [
      { icon: "https://ik.imagekit.io/ragothaman/Icons/Java.svg?updatedAt=1756221102152", label: "Java" },
      { icon: "https://ik.imagekit.io/ragothaman/Icons/Spring.svg?updatedAt=1756221106595", label: "Spring" },
      { icon: "https://ik.imagekit.io/ragothaman/Icons/React.svg?updatedAt=1756221106552", label: "React" },
      { icon: "https://ik.imagekit.io/ragothaman/Icons/MongoDB.svg?updatedAt=1756221102252", label: "MongoDB" },
      { icon: "https://ik.imagekit.io/ragothaman/Icons/MySQL.svg?updatedAt=1756221103263", label: "SQL" },
      { icon: "https://ik.imagekit.io/ragothaman/Icons/Spring.svg?updatedAt=1756221106595", label: "Spring Services" },
    ],
  },
  {
    title: "Helping Libraries and Languages",
    items: [
      { icon: "https://ik.imagekit.io/ragothaman/Icons/Tailwind%20CSS.svg?updatedAt=1756221107429", label: "Tailwind" },
      { icon: "https://ik.imagekit.io/ragothaman/Icons/gsap-greensock.svg?updatedAt=1756221102099", label: "GSAP" },
      { icon: "https://ik.imagekit.io/ragothaman/Icons/Three.js.svg?updatedAt=1756221110068", label: "R3F", invert: true },
      { icon: "https://ik.imagekit.io/ragothaman/Icons/Node.js.svg?updatedAt=1756221103240", label: "Node.js" },
      { icon: "https://ik.imagekit.io/ragothaman/Icons/C_%20(CSharp).svg?updatedAt=1756221098222", label: "C#" },
      { icon: "https://ik.imagekit.io/ragothaman/Icons/Python.svg?updatedAt=1756221106975", label: "Python" },
    ],
  },
  {
    title: "Tools",
    items: [
      { icon: "https://ik.imagekit.io/ragothaman/Icons/chatgpt-3.svg?updatedAt=1756221098225", label: "GPTs", invert: true },
      { icon: "https://ik.imagekit.io/ragothaman/Icons/postman-icon-svgrepo-com.svg?updatedAt=1756221106268", label: "Postman" },
      { icon: "https://ik.imagekit.io/ragothaman/Icons/canva-wordmark-2.svg?updatedAt=1756221098539", label: "Canva" },
      { icon: "https://ik.imagekit.io/ragothaman/Icons/office-365-1.svg?updatedAt=1756221105390", label: "MS Office" },
      { icon: "https://ik.imagekit.io/ragothaman/Icons/GitHub.svg?updatedAt=1756221098238", label: "Git", invert: true },
      { icon: "https://ik.imagekit.io/ragothaman/Icons/Visual%20Studio%20Code%20(VS%20Code).svg?updatedAt=1756221110592", label: "VS Code" },
    ],
  },
  {
    title: "Personality",
    items: [
      { icon: "https://ik.imagekit.io/ragothaman/Icons/brain-svgrepo-com.svg?updatedAt=1756221098598", label: "Observer", invert: true },
      { icon: "https://ik.imagekit.io/ragothaman/Icons/learn-svgrepo-com.svg?updatedAt=1756221102191", label: "Learner", invert: true },
      { icon: "https://ik.imagekit.io/ragothaman/Icons/talking-svgrepo-com.svg?updatedAt=1756221107651", label: "Communicator", invert: true },
      { icon: "https://ik.imagekit.io/ragothaman/Icons/proud-pose-svgrepo-com.svg?updatedAt=1756221106427", label: "Optimistic", invert: true },
      { icon: "https://ik.imagekit.io/ragothaman/Icons/idea-svgrepo-com.svg?updatedAt=1756221102146", label: "Creative", invert: true },
      { icon: "https://ik.imagekit.io/ragothaman/Icons/multi-talented-multitasking-svgrepo-com.svg?updatedAt=1756221102199", label: "Multi-tasker", invert: true },
    ],
  },
];

const SkillGrid = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const panelRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
  const interval = setInterval(() => {
    // fade/scale out icons first
    gsap.to(panelRef.current.querySelectorAll(".skill-card"), {
      scale: 0,
      opacity: 0,
      duration: 0.6,
      stagger: 0.08,
      ease: "power2.inOut",
      onComplete: () => {
        // fade old title out first
        gsap.to(titleRef.current, {
          x: 100,
          opacity: 0,
          duration: 0.6,
          ease: "power2.inOut",
          onComplete: () => {
            // update panel index AFTER old title leaves
            setCurrentIndex((prev) => (prev + 1) % skillData.length);

            // fade new title in smoothly
            gsap.fromTo(
              titleRef.current,
              { x: -120, opacity: 0 },
              { x: 0, opacity: 1, duration: 0.6, ease: "power3.out" }
            );

            // animate new icons popping in
            gsap.fromTo(
              panelRef.current.querySelectorAll(".skill-card"),
              { scale: 0, opacity: 0 },
              {
                scale: 1,
                opacity: 1,
                duration: 1,
                stagger: 0.15,
                ease: "back.out(1.3)"
              }
            );
          }
        });
      }
    });
  }, 5000);

  return () => clearInterval(interval);
}, []);

  const panel = skillData[currentIndex];

  return (
    <div className="w-full h-full py-4 text-center">
      <h2 className="text-4xl font-bold pb-3">Skills</h2>

      <div ref={panelRef} className="shadow-lg rounded-2xl p-2 max-w-3xl mx-auto">
        <h3 ref={titleRef} className="text-xl font-semibold mb-6">
          {panel.title}
        </h3>

        <div className="grid grid-cols-3 gap-16">
          {panel.items.map((item, idx) => (
            <div
              key={idx}
              className="skill-card flex flex-col items-center justify-start cursor-default select-none pt-2"
            >
              <img
                src={item.icon}
                alt={item.label}
                className={`w-10 h-10 mb-1 ${item.invert ? "invert" : ""}`}
              />
              <span className="text-sm font-medium">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SkillGrid;
