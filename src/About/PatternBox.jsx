import React from "react";

const PatternBox = ({ children, className = "" }) => {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Darker background grid pattern */}
      <div
        className="absolute inset-0"
        style={{
          "--color": "rgba(80, 80, 80, 0.25)", // slightly dimmer gray lines
          backgroundColor: "#0a0a0a", // darker base (closer to black)
          backgroundImage: `
            linear-gradient(
              0deg,
              transparent 24%,
              var(--color) 25%,
              var(--color) 26%,
              transparent 27%,
              transparent 74%,
              var(--color) 75%,
              var(--color) 76%,
              transparent 77%,
              transparent
            ),
            linear-gradient(
              90deg,
              transparent 24%,
              var(--color) 25%,
              var(--color) 26%,
              transparent 27%,
              transparent 74%,
              var(--color) 75%,
              var(--color) 76%,
              transparent 77%,
              transparent
            )
          `,
          backgroundSize: "55px 55px",
        }}
      />
      {/* Content */}
      <div className="relative z-10 w-full h-full">{children}</div>
    </div>
  );
};

export default PatternBox;
