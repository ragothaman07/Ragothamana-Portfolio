import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import SkillGrid from './SkillGrid';
import './About.css';
import Scene from '../Circular/scene';
import Card3D from './Card3D';
import RotatingText from './RotatingText';
import ModelViewer from './ModelViewer';
import HobbyDisplay from "./HobbyDisplay";
import PatternBox from './PatternBox';
import { MotionPathPlugin } from "gsap/MotionPathPlugin";


gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

const About = () => {
  const horizontalRef = useRef(null);
  const panel1Ref = useRef(null);
  const panel2Ref = useRef(null);
  const panel3Ref = useRef(null);
  const headingRef = useRef(null);
  const aboutTextRef = useRef(null);
  const panel2HeadingRef = useRef(null);
  const footerTextRef = useRef(null);
  const workBoxesRef = useRef([]);
  const nameTextRef = useRef(null);

  const [hoveredHobby, setHoveredHobby] = useState(null);

  const titleText = 'Education';
  const aboutText = `I am a passionate developer with strong problem-solving skills and a strategic mindset. I specialize in Java full-stack development and have a solid understanding of fundamental computer science concepts, which helps me build efficient and scalable solutions. I’m good at using tools and technologies effectively, and I’m a very fast learner who quickly adapts to new challenges. Additionally, I possess good leadership qualities that allow me to collaborate well with teams and guide projects toward success.`;
  const titles = ['problem solver', 'developer', 'artist', 'explorer', 'ragothaman'];

  const educationData = [
    {
      wrapperClass: 'card-item-1',
      title: 'Bhaktavatsalam Vidyashram',
      specialization: 'General Stream',
      marks: '66.8%',
      year: '2019',
      smallInfo: ['10'],
      styleOverride: { position: 'relative', top: '-12vh' },
      backContent: 'Studied core subjects, participated in science club and football team.',
    },
    {
      wrapperClass: 'card-item-2',
      title: 'Bhaktavatsalam Vidyashram',
      specialization: 'Computer Science',
      marks: '73%',
      year: '2021',
      smallInfo: ['12'],
      styleOverride: { position: 'relative', top: '10vh' },
      backContent: 'Focused on programming basics, started learning Java & HTML/CSS.',
    },
    {
      wrapperClass: 'card-item-3',
      title: 'S.A. Engineering College',
      specialization: 'Computer Science Engineering',
      marks: '7.9 CGPA',
      year: '2025',
      smallInfo: ['CSE'],
      styleOverride: { position: 'relative', top: '-12vh' },
      backContent: 'Completed projects in Java & web dev. Interned at XYZ company — worked on REST APIs.',
    },
    {
      wrapperClass: 'card-item-4',
      title: 'Current Status',
      specialization: 'Learning New Tech & Improving Daily',
      marks: '∞',
      year: '∞',
      smallInfo: ['∞'],
      styleOverride: { position: 'relative', top: '10vh' },
      backContent: 'Exploring cloud-native tooling, doing personal projects, and interviewing.',
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const panels = [panel1Ref.current, panel2Ref.current, panel3Ref.current];
      const container = horizontalRef.current;
      if (!container || panels.some((p) => !p)) return;

      ScrollTrigger.getAll().forEach((t) => t.kill());

      const scrollTween = gsap.to(panels, {
        xPercent: -100 * (panels.length - 1),
        ease: 'none',
        scrollTrigger: {
          trigger: container,
          pin: true,
          scrub: 1,
          start: 'top top',
          end: () => '+=' + window.innerWidth * (panels.length + 1),
        },
      });
      const wavePath = panel2Ref.current.querySelector("#wavePath");
      const waveDot = panel2Ref.current.querySelector("#waveDot");

      if (wavePath && waveDot) {
        const pathLength = wavePath.getTotalLength();

        // prepare the path for draw animation
        gsap.set(wavePath, {
          strokeDasharray: pathLength,
          strokeDashoffset: pathLength
        });

        // dot motion
        // dot motion
        gsap.to(waveDot, {
          scrollTrigger: {
            trigger: panel2Ref.current,
            containerAnimation: scrollTween,
            start: "left 90%",
            end: "right+=50% right",  // extend scroll distance
            scrub: true,
          },
          ease: "none",
          motionPath: {
            path: wavePath,
            align: wavePath,
            alignOrigin: [0.5, 0.5],
            autoRotate: true,
          },
        });

        // line drawing in sync
        gsap.to(wavePath, {
          scrollTrigger: {
            trigger: panel2Ref.current,
            containerAnimation: scrollTween,
            start: "left 90%",
            end: "right+=50% right",  // same extended distance
            scrub: true,
          },
          strokeDashoffset: 0,
          ease: "none",
        });

      }



      // RotatingText fade
      gsap.set(nameTextRef.current, { opacity: 0 });
      ScrollTrigger.create({
        trigger: panel1Ref.current,
        containerAnimation: scrollTween,
        start: 'left 50%',
        onEnter: () => gsap.to(nameTextRef.current, { opacity: 1, duration: 0.8 }),
        onLeaveBack: () => gsap.to(nameTextRef.current, { opacity: 0, duration: 0.5 }),
      });

      // Heading + Typing effect
      gsap.set(headingRef.current, { x: -200, opacity: 0 });
      gsap.set(aboutTextRef.current, { opacity: 0 });

      let typingCalls = [];

      const startTyping = () => {
        gsap.to(headingRef.current, { x: 0, opacity: 1, duration: 1, ease: 'power3.out' });
        aboutTextRef.current.textContent = '';
        gsap.to(aboutTextRef.current, { opacity: 1, duration: 0.3 });

        let index = 0;
        const typeNext = () => {
          if (index < aboutText.length) {
            aboutTextRef.current.textContent += aboutText[index++];
            typingCalls.push(gsap.delayedCall(0.024, typeNext));
          }
        };
        typeNext();
      };

      const resetTyping = () => {
        typingCalls.forEach(call => call.kill());
        typingCalls = [];
        aboutTextRef.current.textContent = '';
        gsap.to(headingRef.current, { x: 200, opacity: 0, duration: 1 });
        gsap.to(aboutTextRef.current, { opacity: 0, duration: 0.3 });
      };

      ScrollTrigger.create({
        trigger: panel1Ref.current,
        containerAnimation: scrollTween,
        start: 'left 40%',
        onEnter: startTyping,
        onLeaveBack: resetTyping,
      });

      // Panel2 heading flip
      gsap.set(panel2HeadingRef.current, {
        rotationX: -180,
        opacity: 0,
        transformPerspective: 900,
        transformOrigin: '50% 50%',
      });

      ScrollTrigger.create({
        trigger: panel2Ref.current,
        containerAnimation: scrollTween,
        start: 'left 30%',
        end: 'left 30%',
        onEnter: () => {
          gsap.to(panel2HeadingRef.current, {
            rotationX: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
          });
        },
        onLeaveBack: () => {
          gsap.to(panel2HeadingRef.current, {
            rotationX: 180,
            opacity: 0,
            duration: 0.8,
            ease: 'power2.in',
          });
        },
      });

      // Education cards
      const cardConfig = [
        { sel: '.card-item-1', from: '-100vh' },
        { sel: '.card-item-2', from: '100vh' },
        { sel: '.card-item-3', from: '-100vh' },
        { sel: '.card-item-4', from: '100vh' },
      ];

      cardConfig.forEach(({ sel, from }) => {
        const el = container.querySelector(sel);
        if (!el) return;
        gsap.set(el, { opacity: 0, y: from, scale: 0.95 });
        ScrollTrigger.create({
          trigger: el,
          containerAnimation: scrollTween,
          start: 'right 100%',
          end: 'right 20%',
          toggleActions: 'play reverse play reverse',
          onEnter: () =>
            gsap.to(el, {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.8,
              ease: 'back.out(1.1)',
            }),
          onLeave: () =>
            gsap.to(el, {
              opacity: 0,
              y: from,
              scale: 0.95,
              duration: 0.5,
              ease: 'power2.inOut',
            }),
          onEnterBack: () =>
            gsap.to(el, {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.8,
              ease: 'back.out(1.1)',
            }),
          onLeaveBack: () =>
            gsap.to(el, {
              opacity: 0,
              y: from,
              scale: 0.95,
              duration: 0.5,
              ease: 'power2.inOut',
            }),
        });
      });

      // Work boxes
      gsap.set(workBoxesRef.current, { scale: 0, opacity: 0, transformOrigin: "center" });
      workBoxesRef.current.forEach((box) => {
        if (!box) return;
        ScrollTrigger.create({
          trigger: box,
          containerAnimation: scrollTween,
          start: "top 70%",
          once: true,
          onEnter: () => {
            gsap.to(box, {
              scale: 1,
              opacity: 1,
              duration: 0.6,
              ease: "back.out(1.2)"
            });
          }
        });
      });

      // Footer marquee
      const setupFooterAnimation = () => {
        const el = footerTextRef.current;
        if (!el) return;
        el.innerHTML += el.innerHTML;
        const totalWidth = el.scrollWidth / 2;
        gsap.to(el, {
          x: `-=${totalWidth}`,
          duration: 8,
          ease: "none",
          repeat: -1,
          modifiers: {
            x: gsap.utils.unitize(x => parseFloat(x) % totalWidth)
          }
        });
      };
      setupFooterAnimation();

      ScrollTrigger.refresh();

      return () => {
        gsap.killTweensOf(footerTextRef.current);
      };
    }, horizontalRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="text-white w-full overflow-hidden">
      <div ref={horizontalRef} className="relative w-screen h-screen overflow-hidden bag ">
        <div className="flex min-w-[300vw] w-fit h-full relative z-[3] ">
          {/* Panel 1 */}
          <div ref={panel1Ref} className="w-full h-full flex ">

            <video
              className="absolute top-0 left-0 w-full h-full object-cover z-0"
              src="bg"
              autoPlay
              loop
              muted
              playsInline
            />
            <div className="w-1/4 h-full flex items-center justify-center py-3">
              <PatternBox className="w-full h-full rounded-2xl ml-2"><ModelViewer /></PatternBox>
            </div>
            <div className="w-3/4 flex flex-col">
              <div className="h-1/2 rounded-2xl p-4 overflow-hidden flex flex-col justify-start">
                <PatternBox className="w-full h-full rounded-2xl p-1">
                  <div className='flex flex-col p-3'>
                    <div ref={nameTextRef}><RotatingText /></div>
                    <div ref={aboutTextRef} className="text-white text-3xl mt-3"></div>
                  </div>
                </PatternBox>
              </div>
              <div className="h-1/2 flex gap-3 px-3 pb-3">
                <PatternBox className="w-1/2 rounded-2xl p-1"><Scene /></PatternBox>
                <PatternBox className="w-1/2 rounded-2xl flex flex-col items-center justify-center"><SkillGrid /></PatternBox>
              </div>
            </div>
          </div>

          {/* Panel 2 */}
          <div ref={panel2Ref} className="w-full h-full relative bag-2 overflow-hidden flex flex-col">


  <div className="h-[10%] mr-4 ml-2 mt-2 rounded-lg flex items-center justify-center shadow-md"
     style={{ backgroundColor: '#0d0d0d' }}>
  <h2
    ref={panel2HeadingRef}
    className="panel2-flip-heading text-center text-white text-6xl font-bold soda-shake-font"
  >
    {titleText}
  </h2>
</div>






            {/* Bottom 85%: Wave + Cards */}
            <div className="h-[90%] relative flex items-center justify-center z-40">
              {/* --- Wave SVG --- */}
              <svg
                className="absolute top-1/3 left-0 w-full h-[200px] pointer-events-none z-20"
                viewBox="0 0 1200 200"
                preserveAspectRatio="none"
              >
                <path
                  id="wavePath"
                  d="M0,100 
           C50,50 100,150 150,100 
           C200,50 250,150 300,100 
           C350,50 400,150 450,100 
           C500,50 550,150 600,100 
           C650,50 700,150 750,100 
           C800,50 850,150 900,100 
           C950,50 1000,150 1050,100 
           C1100,50 1150,150 1200,100 
           C1250,50 1300,150 1350,100"
                  fill="none"
                  stroke="white"
                  strokeWidth="3"
                  strokeLinecap="round"
                  style={{ filter: "drop-shadow(0px 0px 6px rgba(255,255,255,0.9))" }}
                />

                <circle
                  id="waveDot"
                  r="8"
                  fill="white"
                  style={{ filter: "drop-shadow(0px 0px 12px rgba(255,255,255,1))" }}
                />
              </svg>

              {/* Cards */}
              <div className="flex gap-[3vw] items-center justify-center">
                {educationData.map((edu, idx) => (
                  <div key={idx} className={edu.wrapperClass} style={edu.styleOverride}>
                    <Card3D {...edu} />
                  </div>
                ))}
              </div>
            </div>
          </div>


          {/* Panel 3 */}
          <div ref={panel3Ref} className="min-w-[100vw] w-full h-full bg-white text-black flex flex-col pr-2">
            <div className="h-[10%] bg-gray-300 m-1 rounded-lg flex items-center justify-center">
              <h1 className="text-5xl bold" ref={headingRef}>
                Ragothaman
              </h1>
            </div>
            <div className="h-[80%] flex">
              <div className="w-[70%] bg-gray-100 m-1 rounded-lg p-3">
                <h1 className="d1-heading text-sm" data-text="Hobbys & Interests">
                  <span className="actual-text">&nbsp;Personal space&nbsp;</span>
                  <span aria-hidden="true" className="hover-text">&nbsp;Personal space&nbsp;</span>
                </h1>
                <div className="flex w-full h-[calc(100%-1.5rem)] gap-3">
                  <div className="w-1/2 flex flex-col gap-3 ">
                    <div className="h-1/2 rounded-lg shadow flex items-center justify-start p-3" ref={el => workBoxesRef.current[0] = el} style={{ background: 'linear-gradient(45deg, #feda75, #fa7e1e, #d62976, #962fbf, #4f5bd5)' }}>
                      <span className="stroke-text text-8xl">Instagram Work</span>
                    </div>
                    <div className="h-1/2 rounded-lg shadow bg-black flex items-center justify-start p-3" ref={el => workBoxesRef.current[1] = el}>
                      <span className="stroke-text text-8xl">Loading...</span>
                    </div>
                  </div>
                  <div className="w-1/2 flex flex-col gap-3 ">
                    <div className="h-1/2 rounded-lg shadow bg-[#FF0000] flex items-center justify-start p-3" ref={el => workBoxesRef.current[2] = el}>
                      <span className="stroke-text text-8xl">YouTube Work</span>
                    </div>
                    <div className="h-1/2 rounded-lg shadow bg-black flex items-center justify-start p-3" ref={el => workBoxesRef.current[3] = el}>
                      <span className="stroke-text text-8xl">Loading...</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-[30%] flex flex-col m-1 gap-1">
                <div className="h-1/2 rounded-lg p-2 d1-container flex flex-col overflow-hidden">
                  <div className="mb-1">
                    <h1 className="d1-heading text-sm" data-text="Hobbys & Interests">
                      <span className="actual-text">&nbsp;Hobbies & Interests&nbsp;</span>
                      <span aria-hidden="true" className="hover-text">&nbsp;Hobbies & Interests&nbsp;</span>
                    </h1>
                  </div>
                  <div className="d1-cards flex justify-between flex-1">
                    {['Drawing', 'Photography', 'Anime'].map((hobby, i) => (
                      <div key={i} className="d1-card flex-1 m-1" onMouseEnter={() => setHoveredHobby(hobby)} onMouseLeave={() => setHoveredHobby(null)}>
                        <p className="d1-tip text-xs">{hobby}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="h-1/2 bg-black rounded-lg p-2 flex items-center justify-center"><HobbyDisplay hoveredHobby={hoveredHobby} /></div>
              </div>
            </div>
            <div className="relative mt-auto h-[10%] rounded-lg overflow-hidden">
              <div className="absolute w-fit whitespace-nowrap flex items-center h-full" ref={footerTextRef}>
  <div id='move' className='bg-black text-white flex items-center p-3'>
    {Array(4).fill(0).map((_, i) => 
      <div key={i} className='marquee text-2xl'>
        <h1>| Ragothaman the great |</h1>
      </div>
    )}
  </div>
</div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
