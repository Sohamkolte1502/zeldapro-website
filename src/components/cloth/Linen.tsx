import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef, type RefObject } from 'react'
import * as THREE from 'three'
import { type PointerStore } from './clothMath'

export type { PointerStore }

const vertexShader = /* glsl */ `
uniform float uTime;
uniform vec2 uPointer;
uniform vec2 uVel;
uniform float uStrength;

varying vec3 vNormal;
varying vec2 vWorldXY;

float pointerBump(vec2 p) {
  vec2 d = p - uPointer;
  float speed = length(uVel);
  vec2 dir = speed > 0.001 ? normalize(uVel) : vec2(1.0, 0.0);
  vec2 perp = vec2(-dir.y, dir.x);
  float along = dot(d, dir);
  float across = dot(d, perp);
  float sy = 0.9;
  float sx = 0.9 * (1.0 + min(speed * 0.6, 1.0));
  float A = 0.05;
  return A * uStrength * exp(-(along * along / (2.0 * sx * sx) + across * across / (2.0 * sy * sy)));
}

float heightAt(vec2 p) {
  float bump = pointerBump(p);
  vec2 d = p - uPointer;
  float dist = length(d);
  float folds = sin(atan(d.y, d.x) * 5.0 + dist * 2.5) * exp(-dist * 1.8) * 0.012 * uStrength;
  float drift = sin(p.x * 0.4 + uTime * 0.15) * cos(p.y * 0.35 - uTime * 0.12) * 0.01;
  return bump + folds + drift;
}

void main() {
  vWorldXY = position.xy;
  float eps = 0.08;
  float h = heightAt(position.xy);
  float hx = heightAt(position.xy + vec2(eps, 0.0)) - heightAt(position.xy - vec2(eps, 0.0));
  float hy = heightAt(position.xy + vec2(0.0, eps)) - heightAt(position.xy - vec2(0.0, eps));
  vec3 n = normalize(vec3(-hx / (2.0 * eps) * 5.0, -hy / (2.0 * eps) * 5.0, 1.0));

  vec3 transformed = position + vec3(0.0, 0.0, h);
  vNormal = normalMatrix * n;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(transformed, 1.0);
}
`

const fragmentShader = /* glsl */ `
varying vec3 vNormal;
varying vec2 vWorldXY;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

void main() {
  vec3 base = vec3(0.9686, 0.9686, 0.9569);
  vec2 uv = vWorldXY;
  float w1 = sin(uv.x * 91.0) * sin(uv.y * 50.0);
  float w2 = step(0.5, fract(uv.x * 45.5)) * step(0.5, fract(uv.y * 25.0));
  float weave = mix(w1, w2, 0.55);
  float n = hash(floor(uv * vec2(91.0, 50.0))) * 0.04;
  weave = weave * 0.12 + n * 2.0;
  vec3 albedo = base + vec3(weave);

  vec3 lightDir = normalize(vec3(-0.6, 0.8, 0.9));
  float lambert = max(dot(normalize(vNormal), lightDir), 0.0) * 0.35 + 0.65;
  vec3 col = albedo * lambert;
  vec3 shadowWarm = vec3(0.953, 0.937, 0.902);
  col = mix(col, col * shadowWarm, (1.0 - lambert) * 0.5);

  float vig = 1.0 - 0.12 * length(uv * vec2(0.08, 0.14));
  col *= vig;

  gl_FragColor = vec4(col, 1.0);
}
`

type LinenProps = {
  pointerRef: RefObject<PointerStore>
}

export function Linen({ pointerRef }: LinenProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const smooth = useRef(new THREE.Vector2(0, 0))
  const smoothVel = useRef(new THREE.Vector2(0, 0))
  const prevRaw = useRef(new THREE.Vector2(0, 0))
  const smoothStrength = useRef(0)
  const leaveAt = useRef<number | null>(null)
  const hasPrev = useRef(false)

  const { geometry, material } = useMemo(() => {
    const geo = new THREE.PlaneGeometry(40, 24, 220, 130)
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uVel: { value: new THREE.Vector2(0, 0) },
        uStrength: { value: 0 },
      },
      vertexShader,
      fragmentShader,
    })
    return { geometry: geo, material: mat }
  }, [])

  useEffect(() => {
    return () => {
      geometry.dispose()
      material.dispose()
    }
  }, [geometry, material])

  useFrame((state, delta) => {
    const mat = material
    mat.uniforms.uTime.value = state.clock.elapsedTime

    const store = pointerRef.current
    if (!store) return

    if (store.strength > 0) {
      leaveAt.current = null
    } else if (leaveAt.current === null && smoothStrength.current > 0.001) {
      leaveAt.current = state.clock.elapsedTime
    }

    let targetStrength = store.strength
    if (store.strength <= 0 && leaveAt.current !== null) {
      const elapsed = state.clock.elapsedTime - leaveAt.current
      targetStrength = Math.max(0, 1 - elapsed / 1.2)
      if (targetStrength <= 0) leaveAt.current = null
    }

    smooth.current.x += (store.x - smooth.current.x) * 0.08
    smooth.current.y += (store.y - smooth.current.y) * 0.08
    smoothStrength.current += (targetStrength - smoothStrength.current) * 0.08

    if (hasPrev.current && delta > 1e-6) {
      const vx = (store.x - prevRaw.current.x) / delta
      const vy = (store.y - prevRaw.current.y) / delta
      smoothVel.current.x += (vx - smoothVel.current.x) * 0.08
      smoothVel.current.y += (vy - smoothVel.current.y) * 0.08
    }
    prevRaw.current.set(store.x, store.y)
    hasPrev.current = true

    mat.uniforms.uPointer.value.copy(smooth.current)
    mat.uniforms.uVel.value.copy(smoothVel.current)
    mat.uniforms.uStrength.value = smoothStrength.current
  })

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      material={material}
    />
  )
}