import { Canvas, useFrame } from '@react-three/fiber';
import { useRef, type MutableRefObject } from 'react';
import * as THREE from 'three';

type SceneProps = {
  progressRef: MutableRefObject<number>;
};

const IMPACT = 0.43;
const SURFACE_Y = -1.02;
const DROP_START_Y = 1.95;

const SPLASHES = Array.from({ length: 14 }, (_, index) => {
  const angle = (index / 14) * Math.PI * 2 + 0.35;
  const radius = 0.36 + (index % 4) * 0.11;
  const height = 0.5 + (index % 5) * 0.14;
  const size = 0.035 + (index % 3) * 0.014;
  return { angle, radius, height, size };
});

function WaterScene({ progressRef }: SceneProps) {
  const dropRef = useRef<THREE.Group>(null);
  const surfaceRef = useRef<THREE.Mesh>(null);
  const flashRef = useRef<THREE.Mesh>(null);
  const lightRef = useRef<THREE.PointLight>(null);
  const rippleRefs = useRef<Array<THREE.Mesh | null>>([]);
  const splashRefs = useRef<Array<THREE.Mesh | null>>([]);
  const clockRef = useRef(0);

  useFrame((_, delta) => {
    const p = progressRef.current;
    clockRef.current += Math.min(delta, 0.05);
    const t = clockRef.current;

    // Falling droplet
    const drop = dropRef.current;
    if (drop) {
      if (p < 0.06) {
        drop.visible = true;
        drop.position.set(Math.sin(t * 0.7) * 0.04, DROP_START_Y + Math.sin(t * 1.3) * 0.055, 0);
        drop.scale.set(0.92, 0.92, 0.92);
      } else if (p < IMPACT) {
        const f = (p - 0.06) / (IMPACT - 0.06);
        const ease = f * f;
        drop.visible = true;
        drop.position.set(0, DROP_START_Y - ease * (DROP_START_Y - SURFACE_Y - 0.06), 0);
        const stretch = 1 + f * 0.42;
        drop.scale.set(0.92 / Math.sqrt(stretch), 0.92 * stretch, 0.92 / Math.sqrt(stretch));
      } else {
        const after = (p - IMPACT) / 0.055;
        drop.visible = after < 1;
        drop.position.set(0, SURFACE_Y + 0.02, 0);
        const squash = Math.max(0.001, 0.92 * (1 - after));
        drop.scale.set(squash * 1.7, squash * 0.35, squash * 1.7);
      }
    }

    // Surface gently reacts to the ripple
    if (surfaceRef.current) {
      surfaceRef.current.position.y = SURFACE_Y - 0.015;
    }

    const q = Math.max(0, p - IMPACT);

    // Expanding rings
    rippleRefs.current.forEach((ring, index) => {
      if (!ring) return;
      const delay = index * 0.085;
      const local = (q - delay) / 0.62;
      if (local > 0 && local < 1) {
        const radius = 0.28 + local * (3.2 + index * 0.28);
        ring.visible = true;
        ring.scale.set(radius, radius, 1);
        const material = ring.material as THREE.MeshBasicMaterial;
        material.opacity = Math.pow(1 - local, 1.7) * (0.72 - index * 0.09);
      } else {
        ring.visible = false;
      }
    });

    // Impact flash on the water surface
    if (flashRef.current) {
      const local = q / 0.2;
      if (local > 0 && local < 1) {
        flashRef.current.visible = true;
        const radius = 0.25 + local * 1.5;
        flashRef.current.scale.set(radius, radius, 1);
        (flashRef.current.material as THREE.MeshBasicMaterial).opacity = (1 - local) * 0.5;
      } else {
        flashRef.current.visible = false;
      }
    }

    // Brief light pulse at impact
    if (lightRef.current) {
      lightRef.current.intensity = q > 0 && q < 0.5 ? Math.pow(1 - q / 0.5, 2) * 46 : 0;
    }

    // Crown splash droplets
    const splashT = q / 0.32;
    splashRefs.current.forEach((droplet, index) => {
      if (!droplet) return;
      const config = SPLASHES[index];
      if (splashT > 0 && splashT < 1) {
        droplet.visible = true;
        const spread = 0.25 + splashT * config.radius * 2.6;
        droplet.position.set(
          Math.cos(config.angle) * spread,
          SURFACE_Y + Math.sin(splashT * Math.PI) * config.height,
          Math.sin(config.angle) * spread * 0.55,
        );
        const scale = config.size * (1 - splashT * 0.55);
        droplet.scale.setScalar(scale / 0.05);
      } else {
        droplet.visible = false;
      }
    });
  });

  return (
    <>
      <color attach="background" args={['#010b18']} />
      <fog attach="fog" args={['#010b18', 7, 15]} />
      <ambientLight intensity={0.55} color="#9edcff" />
      <directionalLight position={[3.5, 5, 4]} intensity={2.6} color="#e3f8ff" />
      <pointLight position={[-3.5, 1.4, 3]} intensity={22} distance={14} color="#39b9ff" />
      <pointLight position={[2.8, 0.2, 2.4]} intensity={16} distance={12} color="#7ee9ff" />
      <pointLight ref={lightRef} position={[0, SURFACE_Y + 0.5, 0.6]} intensity={0} distance={9} color="#bff6ff" />

      {/* Water surface */}
      <mesh ref={surfaceRef} position={[0, SURFACE_Y - 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[12, 96]} />
        <meshPhysicalMaterial
          color="#04253f"
          roughness={0.14}
          metalness={0.62}
          clearcoat={1}
          clearcoatRoughness={0.08}
        />
      </mesh>

      {/* Soft horizon glow under the surface */}
      <mesh position={[0, SURFACE_Y - 0.035, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3.2, 4.6, 96]} />
        <meshBasicMaterial color="#0a4d7a" transparent opacity={0.22} side={THREE.DoubleSide} />
      </mesh>

      {/* Droplet */}
      <group ref={dropRef}>
        <mesh>
          <sphereGeometry args={[0.46, 64, 64]} />
          <meshPhysicalMaterial
            color="#b7efff"
            roughness={0.03}
            metalness={0.05}
            transmission={0.88}
            thickness={1.1}
            ior={1.33}
            clearcoat={1}
            clearcoatRoughness={0.02}
            transparent
            opacity={0.94}
            envMapIntensity={1.2}
          />
        </mesh>
        <mesh position={[-0.14, 0.2, 0.3]} scale={[0.22, 0.32, 0.16]}>
          <sphereGeometry args={[0.5, 24, 24]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.55} />
        </mesh>
      </group>

      {/* Impact flash */}
      <mesh ref={flashRef} position={[0, SURFACE_Y + 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]} visible={false}>
        <ringGeometry args={[0.72, 1, 80]} />
        <meshBasicMaterial color="#c8f8ff" transparent opacity={0} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>

      {/* Ripples */}
      {Array.from({ length: 5 }, (_, index) => (
        <mesh
          key={index}
          ref={(mesh) => {
            rippleRefs.current[index] = mesh;
          }}
          position={[0, SURFACE_Y + 0.01, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          visible={false}
        >
          <ringGeometry args={[0.965, 1, 128]} />
          <meshBasicMaterial
            color={index % 2 === 0 ? '#c8f8ff' : '#69dcff'}
            transparent
            opacity={0.6}
            side={THREE.DoubleSide}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      ))}

      {/* Crown splash */}
      {SPLASHES.map((_, index) => (
        <mesh
          key={index}
          ref={(mesh) => {
            splashRefs.current[index] = mesh;
          }}
          visible={false}
        >
          <sphereGeometry args={[0.05, 16, 16]} />
          <meshPhysicalMaterial
            color="#c9f6ff"
            roughness={0.05}
            metalness={0.1}
            transmission={0.6}
            thickness={0.4}
            transparent
            opacity={0.9}
          />
        </mesh>
      ))}
    </>
  );
}

export function DropletScene({ progressRef }: SceneProps) {
  return (
    <Canvas
      className="final__canvas"
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
      camera={{ position: [0, 0.72, 6.3], fov: 36, near: 0.1, far: 40 }}
      frameloop="always"
      aria-hidden="true"
    >
      <WaterScene progressRef={progressRef} />
    </Canvas>
  );
}
