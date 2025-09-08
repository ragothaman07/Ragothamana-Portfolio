import React, { useState, forwardRef, useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Card3D = forwardRef(
  (
    {
      title,
      specialization,
      marks,
      year,
      smallInfo = [],
      wrapperClass = '',
      styleOverride = {},
      containerAnimation,
      index,
      backContent // Add this prop if you want to use the back content
    },
    ref
  ) => {
    const [style, setStyle] = useState({
      transform:
        'perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px) scale(1)',
      transition: 'transform 200ms linear',
    });

    const cardRef = useRef(null);
    const animationTriggered = useRef(false);

    const handleMove = (e) => {
      const el = e.currentTarget;
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rx = ((y - cy) / cy) * -5;
      const ry = ((x - cx) / cx) * 6;
      const s = 1.03;
      setStyle({
        transform: `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale(${s})`,
        transition: 'transform 120ms linear',
      });
    };

    const handleEnter = () => {
      setStyle({
        transform: `perspective(900px) rotateX(0deg) rotateY(0deg) scale(1.2)`,
        transition: 'transform 180ms cubic-bezier(.6,2,.1,2)',
      });
    };

    const handleLeave = () => {
      setStyle({
        transform:
          'perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)',
        transition: 'transform 300ms cubic-bezier(.2,.9,.2,1)',
      });
    };

    useEffect(() => {
      if (!cardRef.current || !containerAnimation || animationTriggered.current) return;

      const fromDirection = index % 2 === 0 ? '-80vh' : '80vh';
      
      gsap.set(cardRef.current, { opacity: 0, y: fromDirection, scale: 0.9 });
      
      ScrollTrigger.create({
        trigger: cardRef.current,
        containerAnimation: containerAnimation,
        start: 'right 90%',
        end: 'right 10%',
        onEnter: () => {
          animationTriggered.current = true;
          gsap.to(cardRef.current, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            ease: 'back.out(1.1)',
          });
        },
        onLeave: () => {
          gsap.to(cardRef.current, {
            opacity: 0,
            y: fromDirection,
            scale: 0.9,
            duration: 0.4,
            ease: 'power2.inOut',
          });
        },
        onEnterBack: () => {
          gsap.to(cardRef.current, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            ease: 'back.out(1.1)',
          });
        },
        onLeaveBack: () => {
          gsap.to(cardRef.current, {
            opacity: 0,
            y: fromDirection,
            scale: 0.9,
            duration: 0.4,
            ease: 'power2.inOut',
          });
        },
      });
    }, [containerAnimation, index]);

    return (
      <div
        ref={el => {
          cardRef.current = el;
          if (ref) {
            if (typeof ref === 'function') {
              ref(el);
            } else {
              ref.current = el;
            }
          }
        }}
        className={`threeD-wrapper ${wrapperClass} w-[320px] h-[260px]`}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        onMouseEnter={handleEnter}
        style={{ perspective: 900, ...styleOverride }}
      >
        <div
          className="threeD-card relative w-full h-full rounded-2xl border border-gray-300 shadow-2xl bg-white flex flex-col justify-between p-6"
          style={style}
        >
          <div className="flex items-start justify-between w-full">
            <div className="flex flex-col items-start text-left">
              <h2 className="text-black text-lg font-bold">{title}</h2>
              <p className="text-gray-600 text-base mt-1">{specialization}</p>
            </div>

            {smallInfo.length > 0 && (
              <div className="flex items-center justify-center w-[60px] h-[60px] bg-white border border-gray-300 rounded-lg shadow-md text-black text-base font-bold text-center leading-tight">
                {smallInfo.join(' ')}
              </div>
            )}
          </div>

          <div className="flex-grow flex items-center justify-center -mt-2">
            <span className="text-4xl font-extrabold text-black">{marks}</span>
          </div>

          <div className="w-full flex items-center justify-center">
            <div className="bg-white text-black rounded-full px-4 py-2 text-sm font-bold shadow-md border border-gray-200">
              Pass Out {year}
            </div>
          </div>
        </div>
      </div>
    );
  }
);

export default Card3D;