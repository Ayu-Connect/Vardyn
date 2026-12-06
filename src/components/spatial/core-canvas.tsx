"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import {
  ExtrudeGeometry,
  Group,
  Mesh,
  Path,
  Shape,
  Vector2,
  Vector3,
} from "three";
import type { SpatialState } from "./interaction-state";

type Props = {
  active: boolean;
  reduced: boolean;
  interactive: boolean;
  state?: SpatialState;
  onSelect?: (index: number) => void;
  gesturePointer?: { x: number; y: number } | null;
  onNodeHover?: (index: number | null) => void;
  scrollInput?: RefObject<number>;
};
const nodePositions: [number, number, number][] = [
  [-2.15, 1.25, 0],
  [0, 2.15, -0.4],
  [2.15, 1.25, 0],
  [2.15, -1.25, 0],
  [0, -2.15, -0.4],
  [-2.15, -1.25, 0],
];

function ArchitecturalCore({
  active,
  reduced,
  interactive,
  state,
  onSelect,
  gesturePointer,
  onNodeHover,
  scrollInput,
}: Props) {
  const group = useRef<Group>(null);
  const core = useRef<Group>(null);
  const nodeMeshes = useRef<(Mesh | null)[]>([]);
  const lastHover = useRef<number | null>(null);
  const { camera, pointer, invalidate, raycaster } = useThree();
  const geometry = useMemo(() => {
    const shape = new Shape();
    shape.moveTo(-1.2, -1.2);
    shape.lineTo(1.2, -1.2);
    shape.lineTo(1.2, 1.2);
    shape.lineTo(-1.2, 1.2);
    shape.closePath();
    const hole = new Path();
    hole.moveTo(-0.89, -0.89);
    hole.lineTo(-0.89, 0.89);
    hole.lineTo(0.89, 0.89);
    hole.lineTo(0.89, -0.89);
    hole.closePath();
    shape.holes.push(hole);
    const result = new ExtrudeGeometry(shape, {
      depth: 0.22,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.035,
      bevelThickness: 0.035,
    });
    result.center();
    return result;
  }, []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  useEffect(
    () => () => {
      document.body.style.cursor = "";
    },
    [],
  );
  useEffect(() => {
    invalidate();
  }, [state, active, reduced, gesturePointer, invalidate]);
  const targetCamera = useMemo(() => new Vector3(), []);
  const gestureVector = useMemo(() => new Vector2(), []);
  useFrame((_, delta) => {
    if (!group.current || !core.current) return;
    const factor = reduced ? 1 : Math.min(1, delta * 4);
    const rotation = state?.rotation ?? { x: -0.18, y: -0.55 };
    group.current.rotation.x +=
      (rotation.x +
        (interactive || reduced
          ? 0
          : pointer.y * 0.08 + (scrollInput?.current ?? 0) * 0.16) -
        group.current.rotation.x) *
      factor;
    group.current.rotation.y +=
      (rotation.y +
        (interactive || reduced ? 0 : pointer.x * 0.12) -
        group.current.rotation.y) *
      factor;
    if (active && !reduced && !interactive)
      core.current.rotation.y += delta * 0.075;
    const selected = nodePositions[state?.selected ?? 0];
    targetCamera.set(
      state?.focused ? selected[0] * 0.12 : 0,
      state?.focused ? selected[1] * 0.1 : 0.1,
      (interactive ? 8.5 : 6.7) / (state?.zoom ?? 1),
    );
    camera.position.lerp(targetCamera, reduced ? 1 : factor);
    camera.lookAt(0, 0, 0);
    if (gesturePointer) {
      gestureVector.set(gesturePointer.x * 2 - 1, 1 - gesturePointer.y * 2);
      raycaster.setFromCamera(gestureVector, camera);
      const hits = raycaster.intersectObjects(
        nodeMeshes.current.filter((mesh): mesh is Mesh => mesh !== null),
      );
      const index = hits.length
        ? nodeMeshes.current.indexOf(hits[0].object as Mesh)
        : null;
      if (index !== lastHover.current) {
        lastHover.current = index;
        onNodeHover?.(index);
      }
    } else lastHover.current = null;
  });
  return (
    <group ref={group}>
      <group
        ref={core}
        rotation={[0.35, 0.15, -0.25]}
        scale={interactive ? 0.72 : 1}
      >
        {[0, 1, 2].map((index) => (
          <mesh
            key={index}
            geometry={geometry}
            rotation={
              index === 0
                ? [0, 0, 0]
                : index === 1
                  ? [Math.PI / 2, 0, 0]
                  : [0, Math.PI / 2, 0]
            }
          >
            <meshStandardMaterial
              color={index === 1 ? "#75839f" : "#aeb5c3"}
              metalness={0.92}
              roughness={0.23}
            />
          </mesh>
        ))}
        {[0, 1, 2, 3].map((index) => (
          <mesh
            key={index}
            position={[index < 2 ? -1.2 : 1.2, index % 2 ? 1.2 : -1.2, 0.15]}
          >
            <boxGeometry args={[0.16, 0.16, 0.08]} />
            <meshStandardMaterial
              color="#7795ff"
              emissive="#425dba"
              emissiveIntensity={0.65}
              metalness={0.5}
              roughness={0.3}
            />
          </mesh>
        ))}
      </group>
      {interactive &&
        nodePositions.map((position, index) => (
          <group key={index} position={position}>
            <mesh
              ref={(mesh) => {
                nodeMeshes.current[index] = mesh;
              }}
              rotation={[0.3, 0.3, 0.2]}
              onClick={(event) => {
                event.stopPropagation();
                onSelect?.(index);
              }}
              onPointerOver={(event) => {
                event.stopPropagation();
                document.body.style.cursor = "pointer";
              }}
              onPointerOut={() => {
                document.body.style.cursor = "";
              }}
            >
              {index === 0 ? (
                <boxGeometry args={[0.42, 0.42, 0.42]} />
              ) : index === 1 ? (
                <octahedronGeometry args={[0.33]} />
              ) : index === 2 ? (
                <coneGeometry args={[0.3, 0.5, 3]} />
              ) : index === 3 ? (
                <torusGeometry args={[0.26, 0.075, 8, 4]} />
              ) : index === 4 ? (
                <cylinderGeometry args={[0.28, 0.28, 0.4, 6]} />
              ) : (
                <icosahedronGeometry args={[0.32, 0]} />
              )}
              <meshStandardMaterial
                color={
                  index === 5
                    ? "#77d9bb"
                    : state?.selected === index
                      ? "#7795ff"
                      : "#8792a8"
                }
                metalness={0.65}
                roughness={0.3}
                emissive={state?.selected === index ? "#263b7a" : "#000000"}
              />
            </mesh>
            <mesh
              rotation={[0, 0, Math.atan2(position[1], position[0])]}
              position={[-position[0] * 0.29, -position[1] * 0.29, 0]}
            >
              <boxGeometry args={[0.75, 0.012, 0.012]} />
              <meshBasicMaterial
                color={state?.selected === index ? "#7795ff" : "#313d53"}
              />
            </mesh>
          </group>
        ))}
    </group>
  );
}

/** Local runtime frame sampling adjusts rendering resolution. These are quality
 * control thresholds, not published performance measurements or guarantees. */
function PerformanceController({
  active,
  reduced,
  dpr,
  onQualityChange,
}: {
  active: boolean;
  reduced: boolean;
  dpr: number;
  onQualityChange: (dpr: number) => void;
}) {
  const sample = useRef({
    frames: 0,
    seconds: 0,
    slowWindows: 0,
    fastWindows: 0,
  });
  useEffect(() => {
    sample.current = { frames: 0, seconds: 0, slowWindows: 0, fastWindows: 0 };
  }, [active, reduced]);
  useFrame((_, delta) => {
    if (!active || reduced || delta <= 0 || delta > 1) return;
    const metrics = sample.current;
    metrics.frames += 1;
    metrics.seconds += delta;
    if (metrics.seconds < 2.5 || metrics.frames < 30) return;
    const fps = metrics.frames / metrics.seconds;
    metrics.frames = 0;
    metrics.seconds = 0;
    metrics.slowWindows = fps < 42 ? metrics.slowWindows + 1 : 0;
    metrics.fastWindows = fps > 57 ? metrics.fastWindows + 1 : 0;
    const ceiling = Math.min(1.5, Math.max(1, window.devicePixelRatio || 1));
    if (metrics.slowWindows >= 2 && dpr > 1) {
      onQualityChange(Math.max(1, dpr - 0.25));
      metrics.slowWindows = 0;
      metrics.fastWindows = 0;
    } else if (metrics.fastWindows >= 4 && dpr < ceiling) {
      onQualityChange(Math.min(ceiling, dpr + 0.25));
      metrics.slowWindows = 0;
      metrics.fastWindows = 0;
    }
  });
  return null;
}

export default function CoreCanvas(props: Props) {
  const [dpr, setDpr] = useState(() =>
    Math.min(1.5, Math.max(1, window.devicePixelRatio || 1)),
  );
  return (
    <Canvas
      className="core-canvas"
      role={props.interactive ? "group" : "img"}
      aria-label={
        props.interactive
          ? "Interactive architectural capability environment; equivalent controls follow"
          : "Original Vardyn Core architectural sculpture"
      }
      dpr={dpr}
      frameloop={props.active && !props.reduced ? "always" : "demand"}
      camera={{ position: [0, 0.1, props.interactive ? 8.5 : 6.7], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      onCreated={({ gl }) => {
        gl.setClearColor("#08090b", 0);
      }}
    >
      <PerformanceController
        active={props.active}
        reduced={props.reduced}
        dpr={dpr}
        onQualityChange={setDpr}
      />
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 6, 5]} intensity={2.3} color="#dfe5ff" />
      <directionalLight
        position={[-4, -2, 3]}
        intensity={1.4}
        color="#6683d8"
      />
      <Environment resolution={64} frames={1}>
        <Lightformer
          position={[0, 4, -3]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[8, 3, 1]}
          intensity={3}
        />
        <Lightformer
          position={[-4, 0, 2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[3, 8, 1]}
          intensity={2}
        />
        <Lightformer
          position={[3, -2, 3]}
          rotation={[0, -Math.PI / 4, 0]}
          scale={[2, 6, 1]}
          intensity={1.5}
          color="#7795ff"
        />
      </Environment>
      <ArchitecturalCore {...props} />
    </Canvas>
  );
}
