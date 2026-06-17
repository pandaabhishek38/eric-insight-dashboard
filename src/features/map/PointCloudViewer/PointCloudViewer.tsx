import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { PCDLoader } from "three/examples/jsm/loaders/PCDLoader.js";
import * as THREE from "three";

function PointCloud() {
  const [points, setPoints] = useState<THREE.Points | null>(null);

  useEffect(() => {
    const loader = new PCDLoader();

    loader.load("/sample.pcd", (pcd) => {
      pcd.material.size = 0.03;
      setPoints(pcd);
    });
  }, []);

  if (!points) {
    return null;
  }

  return <primitive object={points} />;
}

export default function PointCloudViewer() {
  const controlsRef = useRef<any>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "r") {
        controlsRef.current?.reset();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div className="h-full w-full">
      <Canvas camera={{ position: [3, 3, 8], fov: 60 }}>
        <color attach="background" args={["#0f172a"]} />

        <ambientLight intensity={3} />

        <PointCloud />

        <OrbitControls ref={controlsRef} />
      </Canvas>
    </div>
  );
}
