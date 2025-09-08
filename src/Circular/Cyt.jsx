import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

const Cyt = () => {
  const meshRef = useRef();
  
  // Using external URL directly
  const texture = useTexture("https://ik.imagekit.io/ragothaman/port-img/Add%20a%20heading.png");

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y -= 0.01; // Slow spin
    }
  });

  return (
    <mesh ref={meshRef} rotation={[0, 0, 0.2]}>
      <cylinderGeometry args={[2, 2, 2, 64, 1, true]} />
      <meshStandardMaterial
        map={texture}
        side={THREE.DoubleSide}
        transparent
      />
    </mesh>
  );
};

export default Cyt;
