import { useRef, useState, useMemo, useCallback } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

// Part configuration - assembled positions + small explode offsets
interface PartConfig {
  id: string;
  geometry: 'box' | 'cylinder' | 'sphere';
  args: number[];
  assembledPos: [number, number, number];
  assembledRot: [number, number, number];
  explodeOffset: [number, number, number]; // Small offset (3-8% of model size)
  material: 'body' | 'accent' | 'circuit' | 'led' | 'led2';
}

const partConfigs: PartConfig[] = [
  // Main chassis - minimal movement
  { id: 'chassis', geometry: 'box', args: [2, 0.5, 1.5], assembledPos: [0, 0, 0], assembledRot: [0, 0, 0], explodeOffset: [0, 0, 0], material: 'body' },
  // Top plate - moves up slightly
  { id: 'topPlate', geometry: 'box', args: [1.6, 0.1, 1.2], assembledPos: [0, 0.35, 0], assembledRot: [0, 0, 0], explodeOffset: [0, 0.15, 0], material: 'accent' },
  // Motor driver - moves up and slightly back
  { id: 'motorDriver', geometry: 'box', args: [0.8, 0.15, 0.6], assembledPos: [0, 0.45, 0], assembledRot: [0, 0, 0], explodeOffset: [0, 0.25, 0.1], material: 'circuit' },
  // Battery - moves down slightly
  { id: 'battery', geometry: 'box', args: [0.9, 0.3, 0.5], assembledPos: [0, -0.45, 0], assembledRot: [0, 0, 0], explodeOffset: [0, -0.2, 0], material: 'accent' },
  // Left motor - moves left slightly
  { id: 'leftMotor', geometry: 'cylinder', args: [0.25, 0.25, 0.4, 16], assembledPos: [-1.2, 0, 0.6], assembledRot: [0, 0, Math.PI / 2], explodeOffset: [-0.25, 0, 0], material: 'circuit' },
  // Right motor - moves right slightly
  { id: 'rightMotor', geometry: 'cylinder', args: [0.25, 0.25, 0.4, 16], assembledPos: [1.2, 0, 0.6], assembledRot: [0, 0, Math.PI / 2], explodeOffset: [0.25, 0, 0], material: 'circuit' },
  // Left wheel - moves left slightly more
  { id: 'leftWheel', geometry: 'cylinder', args: [0.4, 0.4, 0.2, 32], assembledPos: [-1.4, 0, 0.6], assembledRot: [0, 0, Math.PI / 2], explodeOffset: [-0.3, 0, 0], material: 'body' },
  // Right wheel - moves right slightly more
  { id: 'rightWheel', geometry: 'cylinder', args: [0.4, 0.4, 0.2, 32], assembledPos: [1.4, 0, 0.6], assembledRot: [0, 0, Math.PI / 2], explodeOffset: [0.3, 0, 0], material: 'body' },
  // Caster - moves down and back slightly
  { id: 'caster', geometry: 'sphere', args: [0.2, 16, 16], assembledPos: [0, -0.4, -0.7], assembledRot: [0, 0, 0], explodeOffset: [0, -0.15, -0.2], material: 'circuit' },
  // Sensor - moves up and forward slightly
  { id: 'sensor', geometry: 'box', args: [0.5, 0.3, 0.2], assembledPos: [0, 0.2, 0.85], assembledRot: [0, 0, 0], explodeOffset: [0, 0.15, 0.2], material: 'accent' },
  // Left eye - small movement
  { id: 'leftEye', geometry: 'cylinder', args: [0.06, 0.06, 0.1, 16], assembledPos: [-0.12, 0.2, 0.95], assembledRot: [0, 0, 0], explodeOffset: [-0.05, 0.08, 0.1], material: 'circuit' },
  // Right eye - small movement
  { id: 'rightEye', geometry: 'cylinder', args: [0.06, 0.06, 0.1, 16], assembledPos: [0.12, 0.2, 0.95], assembledRot: [0, 0, 0], explodeOffset: [0.05, 0.08, 0.1], material: 'circuit' },
  // Left LED - minimal movement
  { id: 'leftLED', geometry: 'sphere', args: [0.05, 8, 8], assembledPos: [-0.8, 0.28, 0.5], assembledRot: [0, 0, 0], explodeOffset: [-0.1, 0.05, 0.05], material: 'led' },
  // Right LED - minimal movement
  { id: 'rightLED', geometry: 'sphere', args: [0.05, 8, 8], assembledPos: [0.8, 0.28, 0.5], assembledRot: [0, 0, 0], explodeOffset: [0.1, 0.05, 0.05], material: 'led2' },
];

interface RobotPartProps {
  config: PartConfig;
  explodeAmount: number;
  materials: Record<string, THREE.Material>;
}

function RobotPart({ config, explodeAmount, materials }: RobotPartProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Calculate position based on explode amount
  const position: [number, number, number] = [
    config.assembledPos[0] + config.explodeOffset[0] * explodeAmount,
    config.assembledPos[1] + config.explodeOffset[1] * explodeAmount,
    config.assembledPos[2] + config.explodeOffset[2] * explodeAmount,
  ];

  const material = materials[config.material];

  if (config.geometry === 'box') {
    return (
      <mesh ref={meshRef} position={position} rotation={config.assembledRot} material={material} castShadow receiveShadow>
        <boxGeometry args={config.args as [number, number, number]} />
      </mesh>
    );
  } else if (config.geometry === 'cylinder') {
    return (
      <mesh ref={meshRef} position={position} rotation={config.assembledRot} material={material} castShadow receiveShadow>
        <cylinderGeometry args={config.args as [number, number, number, number]} />
      </mesh>
    );
  } else {
    return (
      <mesh ref={meshRef} position={position} rotation={config.assembledRot} material={material} castShadow receiveShadow>
        <sphereGeometry args={config.args as [number, number, number]} />
      </mesh>
    );
  }
}

interface RobotKitProps {
  explodeAmount: number;
  wireframe: boolean;
  onHover: (hovered: boolean) => void;
  onClick: () => void;
}

function RobotKit({ explodeAmount, wireframe, onHover, onClick }: RobotKitProps) {
  const groupRef = useRef<THREE.Group>(null);
  const twistRef = useRef(0);

  // Materials
  const materials = useMemo(() => ({
    body: new THREE.MeshStandardMaterial({
      color: '#FFFFFF',
      roughness: 0.3,
      metalness: 0.1,
      wireframe,
    }),
    accent: new THREE.MeshStandardMaterial({
      color: '#FF6B35',
      roughness: 0.2,
      metalness: 0.3,
      wireframe,
    }),
    circuit: new THREE.MeshStandardMaterial({
      color: '#1A1A2E',
      roughness: 0.5,
      metalness: 0.2,
      wireframe,
    }),
    led: new THREE.MeshBasicMaterial({ color: '#10B981' }),
    led2: new THREE.MeshBasicMaterial({ color: '#3B82F6' }),
  }), [wireframe]);

  // Animation frame
  useFrame((state) => {
    if (groupRef.current) {
      // Gentle floating animation
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.05;
      
      // Pre-twist rotation during explode (first 30% of animation)
      const twistAmount = Math.min(explodeAmount * 3, 1) * (Math.PI / 9); // 20 degrees max
      twistRef.current = twistAmount;
      
      // Combine idle rotation with twist
      groupRef.current.rotation.y = (state.clock.elapsedTime * 0.05) + twistRef.current;
    }
  });

  // Raycasting for hover - only trigger on model meshes
  const handlePointerOver = useCallback(() => {
    onHover(true);
  }, [onHover]);

  const handlePointerOut = useCallback(() => {
    onHover(false);
  }, [onHover]);

  const handleClick = useCallback(() => {
    onClick();
  }, [onClick]);

  return (
    <group ref={groupRef}>
      {/* Invisible hit box for easier hovering */}
      <mesh
        position={[0, 0, 0]}
        visible={false}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      >
        <boxGeometry args={[4, 2, 3]} />
      </mesh>

      {/* Visible parts */}
      {partConfigs.map((config) => (
        <RobotPart
          key={config.id}
          config={config}
          explodeAmount={explodeAmount}
          materials={materials}
        />
      ))}

      {/* Circuit lines - fade out when exploded */}
      {explodeAmount < 0.3 && (
        <group>
          <mesh position={[0, 0.26, 0.4]} material={materials.accent}>
            <boxGeometry args={[1.8, 0.02, 0.02]} />
          </mesh>
          <mesh position={[0, 0.26, -0.4]} material={materials.accent}>
            <boxGeometry args={[1.8, 0.02, 0.02]} />
          </mesh>
          <mesh position={[-0.8, 0.26, 0]} material={materials.accent}>
            <boxGeometry args={[0.02, 0.02, 1.3]} />
          </mesh>
          <mesh position={[0.8, 0.26, 0]} material={materials.accent}>
            <boxGeometry args={[0.02, 0.02, 1.3]} />
          </mesh>
        </group>
      )}
    </group>
  );
}

// Floating particles for atmosphere
function Particles() {
  const pointsRef = useRef<THREE.Points>(null);

  const points = useMemo(() => {
    const particles = new Float32Array(30 * 3);
    for (let i = 0; i < 30; i++) {
      particles[i * 3] = (Math.random() - 0.5) * 12;
      particles[i * 3 + 1] = (Math.random() - 0.5) * 8;
      particles[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    return particles;
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.03;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[points, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#FF6B35" transparent opacity={0.4} sizeAttenuation />
    </points>
  );
}

// Main Component
interface Robot3DProps {
  className?: string;
}

export function Robot3D({ className = '' }: Robot3DProps) {
  const [wireframe, setWireframe] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [explodeAmount, setExplodeAmount] = useState(0);
  const animationRef = useRef<number | null>(null);
  const targetRef = useRef(0);

  // Smooth animation
  const animate = useCallback(() => {
    const diff = targetRef.current - explodeAmount;
    if (Math.abs(diff) < 0.005) {
      setExplodeAmount(targetRef.current);
      animationRef.current = null;
      return;
    }
    
    // Smooth step
    const step = diff * 0.12;
    setExplodeAmount(prev => prev + step);
    animationRef.current = requestAnimationFrame(animate);
  }, [explodeAmount]);

  const handleHover = useCallback((hovered: boolean) => {
    setIsHovering(hovered);
    targetRef.current = hovered ? 1 : 0;
    if (!animationRef.current) {
      animationRef.current = requestAnimationFrame(animate);
    }
  }, [animate]);

  const handleClick = useCallback(() => {
    setWireframe(prev => !prev);
  }, []);

  return (
    <div className={`relative ${className}`}>
      {/* 3D Canvas */}
      <div className="aspect-square">
        <Canvas
          shadows
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true }}
          style={{ cursor: isHovering ? 'pointer' : 'default' }}
        >
          <PerspectiveCamera makeDefault position={[0, 1.5, 5]} fov={50} />
          
          <OrbitControls
            enablePan={false}
            enableZoom={true}
            minDistance={3}
            maxDistance={8}
            minPolarAngle={Math.PI / 4}
            maxPolarAngle={Math.PI / 2}
            autoRotate={false}
          />

          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 8, 5]} intensity={1} castShadow shadow-mapSize={[1024, 1024]} />
          <pointLight position={[-5, 5, -5]} intensity={0.4} color="#3B82F6" />
          <pointLight position={[5, 5, -5]} intensity={0.4} color="#FF6B35" />

          <Environment preset="city" />

          <RobotKit 
            explodeAmount={explodeAmount} 
            wireframe={wireframe} 
            onHover={handleHover}
            onClick={handleClick}
          />

          <ContactShadows position={[0, -1.2, 0]} opacity={0.25} scale={8} blur={2} far={4} />
          <Particles />
        </Canvas>
      </div>

      {/* Subtle hover indicator - no text labels */}
      {isHovering && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="w-48 h-48 rounded-full border border-[#FF6B35]/20 animate-pulse" />
        </div>
      )}

      {/* Wireframe indicator - subtle, no text */}
      {wireframe && (
        <div className="absolute top-4 right-4 w-3 h-3 rounded-full bg-[#3B82F6] animate-pulse" />
      )}
    </div>
  );
}

// Simplified 3D for smaller spaces
export function Robot3DCompact({ className = '' }: { className?: string }) {
  const materials = useMemo(() => ({
    body: new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: 0.3, metalness: 0.1 }),
    accent: new THREE.MeshStandardMaterial({ color: '#FF6B35', roughness: 0.2, metalness: 0.3 }),
    circuit: new THREE.MeshStandardMaterial({ color: '#1A1A2E', roughness: 0.5, metalness: 0.2 }),
    led: new THREE.MeshBasicMaterial({ color: '#10B981' }),
    led2: new THREE.MeshBasicMaterial({ color: '#3B82F6' }),
  }), []);

  return (
    <div className={`${className}`}>
      <div className="aspect-video bg-gradient-to-br from-[#FFF0E6] to-[#FFF9E6] rounded-2xl flex items-center justify-center border border-gray-100 overflow-hidden">
        <Canvas shadows dpr={[1, 1.5]}>
          <PerspectiveCamera makeDefault position={[0, 1.5, 5]} fov={50} />
          <ambientLight intensity={0.6} />
          <directionalLight position={[3, 5, 3]} intensity={0.8} />
          
          <group>
            {/* Chassis */}
            <mesh position={[0, 0, 0]} material={materials.body}>
              <boxGeometry args={[2, 0.5, 1.5]} />
            </mesh>
            {/* Top Plate */}
            <mesh position={[0, 0.35, 0]} material={materials.accent}>
              <boxGeometry args={[1.6, 0.1, 1.2]} />
            </mesh>
            {/* Wheels */}
            <mesh position={[-1.4, 0, 0.6]} rotation={[0, 0, Math.PI / 2]} material={materials.body}>
              <cylinderGeometry args={[0.4, 0.4, 0.2, 32]} />
            </mesh>
            <mesh position={[1.4, 0, 0.6]} rotation={[0, 0, Math.PI / 2]} material={materials.body}>
              <cylinderGeometry args={[0.4, 0.4, 0.2, 32]} />
            </mesh>
          </group>
          
          <ContactShadows position={[0, -1, 0]} opacity={0.3} scale={6} blur={1} />
        </Canvas>
      </div>
    </div>
  );
}
