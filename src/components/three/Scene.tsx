import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

const GLOBE_R = 2.1

/* -------------------------------------------------------------------------- */
/*  Helpers                                                                    */
/* -------------------------------------------------------------------------- */
function latLonToVec3(lat: number, lon: number, r: number) {
  const phi = (90 - lat) * (Math.PI / 180)
  const theta = (lon + 180) * (Math.PI / 180)
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta),
  )
}

/** Freight hubs — Australasia first, then key global trade partners. */
const HUBS: [number, number][] = [
  [-37.8, 144.9], // Melbourne (HQ)
  [-33.9, 151.2], // Sydney
  [-27.5, 153.0], // Brisbane
  [-31.9, 115.9], // Perth
  [-36.8, 174.8], // Auckland
  [1.35, 103.8], // Singapore
  [22.3, 114.2], // Hong Kong
  [25.3, 55.4], // Dubai
  [34.0, -118.2], // Los Angeles
  [51.5, -0.1], // London
]

const ROUTES: [number, number][] = [
  [0, 5],
  [0, 4],
  [1, 6],
  [0, 1],
  [3, 7],
  [2, 4],
  [5, 9],
  [6, 8],
  [0, 3],
  [1, 2],
  [7, 9],
  [4, 8],
]

/* -------------------------------------------------------------------------- */
/*  Particle globe — a point-cloud sphere (global freight network)             */
/* -------------------------------------------------------------------------- */
function ParticleGlobe({ count = 6500, radius = GLOBE_R }: { count?: number; radius?: number }) {
  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const sky = new THREE.Color('#27aae1')
    const green = new THREE.Color('#39b54a')
    const white = new THREE.Color('#cbf0fe')
    const golden = (1 + Math.sqrt(5)) / 2

    for (let i = 0; i < count; i++) {
      // Fibonacci sphere distribution
      const t = i / count
      const inclination = Math.acos(1 - 2 * t)
      const azimuth = 2 * Math.PI * i * golden
      const x = Math.sin(inclination) * Math.cos(azimuth)
      const y = Math.cos(inclination)
      const z = Math.sin(inclination) * Math.sin(azimuth)
      positions.set([x * radius, y * radius, z * radius], i * 3)

      const c = t < 0.08 ? green : t > 0.9 ? white : sky
      const shade = 0.55 + Math.random() * 0.45
      colors.set([c.r * shade, c.g * shade, c.b * shade], i * 3)
    }
    return { positions, colors }
  }, [count, radius])

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.018}
        vertexColors
        transparent
        opacity={0.9}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  )
}

/* -------------------------------------------------------------------------- */
/*  Freight arcs — glowing routes between hubs with travelling light pulses    */
/* -------------------------------------------------------------------------- */
function FreightArcs({ radius = GLOBE_R }: { radius?: number }) {
  const pulses = useRef<THREE.Points>(null)

  const { lines, curves, pulsePositions, hubPositions } = useMemo(() => {
    const hubVecs = HUBS.map(([la, lo]) => latLonToVec3(la, lo, radius))

    const curves = ROUTES.map(([a, b]) => {
      const start = hubVecs[a]
      const end = hubVecs[b]
      const mid = start
        .clone()
        .add(end)
        .multiplyScalar(0.5)
        .normalize()
        .multiplyScalar(radius * 1.42)
      return new THREE.QuadraticBezierCurve3(start, mid, end)
    })

    const lines = curves.map(
      (c) =>
        new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(c.getPoints(64)),
          new THREE.LineBasicMaterial({
            color: '#27aae1',
            transparent: true,
            opacity: 0.28,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          }),
        ),
    )

    // two pulses per route, phase-offset by half
    const pulsePositions = new Float32Array(curves.length * 2 * 3)
    const hubPositions = new Float32Array(hubVecs.length * 3)
    hubVecs.forEach((v, i) => hubPositions.set([v.x, v.y, v.z], i * 3))

    return { lines, curves, pulsePositions, hubPositions }
  }, [radius])

  // dispose manually-created line resources on unmount
  useEffect(
    () => () => {
      lines.forEach((l) => {
        l.geometry.dispose()
        ;(l.material as THREE.Material).dispose()
      })
    },
    [lines],
  )

  useFrame(({ clock }) => {
    const attr = pulses.current?.geometry.attributes.position as THREE.BufferAttribute | undefined
    if (!attr) return
    const t = clock.elapsedTime
    curves.forEach((c, i) => {
      const p1 = c.getPoint((t * 0.1 + i * 0.083) % 1)
      const p2 = c.getPoint((t * 0.1 + i * 0.083 + 0.5) % 1)
      attr.setXYZ(i * 2, p1.x, p1.y, p1.z)
      attr.setXYZ(i * 2 + 1, p2.x, p2.y, p2.z)
    })
    attr.needsUpdate = true
  })

  return (
    <group>
      {lines.map((l, i) => (
        <primitive key={i} object={l} />
      ))}

      {/* Hub city markers */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[hubPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.055}
          color="#7fe0fb"
          transparent
          opacity={0.95}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>

      {/* Travelling freight pulses */}
      <points ref={pulses}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[pulsePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.075}
          color="#d9f6ff"
          transparent
          opacity={0.95}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>
    </group>
  )
}

/* -------------------------------------------------------------------------- */
/*  Globe assembly — globe + arcs + orbital ring rotating as one unit          */
/* -------------------------------------------------------------------------- */
function GlobeAssembly() {
  const ref = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (!ref.current) return
    ref.current.rotation.y += delta * 0.05
    ref.current.rotation.x = Math.sin(Date.now() * 0.0001) * 0.12
  })

  return (
    <group ref={ref}>
      <ParticleGlobe />
      <FreightArcs />
      {/* Orbital HUD ring */}
      <mesh rotation={[1.35, 0.25, 0]}>
        <ringGeometry args={[GLOBE_R * 1.32, GLOBE_R * 1.325, 128]} />
        <meshBasicMaterial
          color="#27aae1"
          transparent
          opacity={0.18}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  )
}

/* -------------------------------------------------------------------------- */
/*  Data wave — a grid of points undulating like an ocean / data field         */
/* -------------------------------------------------------------------------- */
function DataWave({ size = 26, sep = 0.32 }: { size?: number; sep?: number }) {
  const ref = useRef<THREE.Points>(null)
  const count = size * size

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    let i = 0
    for (let ix = 0; ix < size; ix++) {
      for (let iz = 0; iz < size; iz++) {
        arr[i * 3] = (ix - size / 2) * sep
        arr[i * 3 + 1] = 0
        arr[i * 3 + 2] = (iz - size / 2) * sep
        i++
      }
    }
    return arr
  }, [count, size, sep])

  useFrame(({ clock }) => {
    const geo = ref.current?.geometry
    if (!geo) return
    const pos = geo.attributes.position as THREE.BufferAttribute
    const t = clock.elapsedTime
    let i = 0
    for (let ix = 0; ix < size; ix++) {
      for (let iz = 0; iz < size; iz++) {
        const x = (ix - size / 2) * sep
        const z = (iz - size / 2) * sep
        pos.setY(i, Math.sin(x * 0.6 + t) * 0.35 + Math.cos(z * 0.5 + t * 0.8) * 0.35)
        i++
      }
    }
    pos.needsUpdate = true
  })

  return (
    <points ref={ref} position={[0, -2.6, 0]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.028}
        color="#1490c7"
        transparent
        opacity={0.55}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  )
}

/* -------------------------------------------------------------------------- */
/*  Parallax rig — leans the whole scene toward the cursor                     */
/* -------------------------------------------------------------------------- */
function ParallaxRig({ children }: { children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null)
  const { pointer } = useThree()
  useFrame(() => {
    if (!group.current) return
    group.current.rotation.y += (pointer.x * 0.35 - group.current.rotation.y) * 0.04
    group.current.rotation.x += (-pointer.y * 0.2 - group.current.rotation.x) * 0.04
  })
  return <group ref={group}>{children}</group>
}

export function Scene() {
  return (
    <>
      <color attach="background" args={['#04121c']} />
      <fog attach="fog" args={['#04121c', 6, 12]} />
      <ParallaxRig>
        <group position={[1.1, 0.35, 0]}>
          <GlobeAssembly />
        </group>
        <DataWave />
      </ParallaxRig>
    </>
  )
}
