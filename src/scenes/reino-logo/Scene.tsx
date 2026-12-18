import { useEffect, useLayoutEffect, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Group, Mesh } from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { animateLogo } from "./motion";
import { studioMetal } from "./studio";

type Status = { onReady: () => void; onFailure: () => void };

function dispose(model: Group) {
  model.traverse((part) => {
    if (part instanceof Mesh) {
      part.geometry.dispose();
      part.material.dispose();
    }
  });
}

function Sculpture({ model, onReady, onFailure }: Status & { model: Group }) {
  const { gl, camera, invalidate, size } = useThree();

  useLayoutEffect(() => {
    camera.zoom = size.width / 7.5;
    camera.updateProjectionMatrix();
    invalidate();
  }, [camera, size.width, invalidate]);

  useEffect(() => {
    const canvas = gl.domElement;
    canvas.addEventListener("webglcontextlost", onFailure);
    gl.debug.onShaderError = onFailure;
    const stop = animateLogo(model, canvas, invalidate);
    // Keep the poster until Three has presented the first complete frame.
    let reveal = requestAnimationFrame(() => {
      reveal = requestAnimationFrame(onReady);
    });
    return () => {
      cancelAnimationFrame(reveal);
      canvas.removeEventListener("webglcontextlost", onFailure);
      gl.debug.onShaderError = null;
      stop();
    };
  }, [model, gl, invalidate, onReady, onFailure]);

  return <primitive object={model} />;
}

export default function Scene({ onReady, onFailure }: Status) {
  const [model, setModel] = useState<Group>();

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    let loaded: Group | undefined;
    async function load() {
      const response = await fetch("/models/reino-logo.glb", { signal });
      if (!response.ok) throw new Error("GLB unavailable");
      const { scene } = await new GLTFLoader().parseAsync(await response.arrayBuffer(), "");
      loaded = scene;
      if (signal.aborted) return dispose(scene);
      for (const name of ["Rook", "RUpper", "RLeg"]) {
        const part = scene.getObjectByName(name);
        if (!(part instanceof Mesh)) throw new Error("Invalid logo");
        part.material.dispose();
        part.material = studioMetal(name === "Rook");
      }
      setModel(scene);
    }
    load().catch(() => {
      if (!signal.aborted) onFailure();
    });
    return () => {
      controller.abort();
      if (loaded) dispose(loaded);
    };
  }, [onFailure]);

  if (!model) return null;
  return (
    <Canvas
      orthographic
      camera={{ position: [0, 0, 12] }}
      frameloop="demand"
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true }}
    >
      <Sculpture model={model} onReady={onReady} onFailure={onFailure} />
    </Canvas>
  );
}
