import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Html } from "@react-three/drei";
import { PCDLoader } from "three/examples/jsm/loaders/PCDLoader.js";
import * as THREE from "three";

import RobotMarker from "../RobotMarker/RobotMarker";
import { StaticPCDProvider } from "../../ros/providers/StaticPCDProvider";

function PointCloud() {
  const [points, setPoints] = useState<THREE.Points | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const loader = new PCDLoader();
    const provider = new StaticPCDProvider();

    provider.getPointCloudPath().then((path) => {
      loader.load(
        path,
        (pcd) => {
          pcd.material.size = 0.03;
          setPoints(pcd);
        },
        undefined,
        () => {
          setError(true);
        }
      );
    });
  }, []);

  if (error) {
    return (
      <Html center>
        <div className="rounded bg-red-500 px-3 py-2 text-white">
          Failed to load map
        </div>
      </Html>
    );
  }

  if (!points) {
    return (
      <Html center>
        <div className="rounded bg-slate-800 px-3 py-2 text-white">
          Loading map...
        </div>
      </Html>
    );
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
    <div className="relative h-full w-full">
      <Canvas camera={{ position: [3, 3, 8], fov: 60 }}>
        <color attach="background" args={["#0f172a"]} />

        <ambientLight intensity={3} />

        <PointCloud />

        <OrbitControls ref={controlsRef} />
      </Canvas>

      <RobotMarker />
    </div>
  );
}
