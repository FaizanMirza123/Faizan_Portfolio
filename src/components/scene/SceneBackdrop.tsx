import { lazy, Suspense, useEffect, useState } from "react";

const PointCloud = lazy(() => import("./PointCloud"));

const webglAvailable = () => {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
};

// Without WebGL the CSS glow below still gives the page its colour.
export default function SceneBackdrop() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(webglAvailable());
  }, []);

  return (
    <div className="scene" aria-hidden="true">
      <div className="scene-glow" />
      {ready && (
        <Suspense fallback={null}>
          <PointCloud />
        </Suspense>
      )}
      <div className="scene-veil" />
    </div>
  );
}
