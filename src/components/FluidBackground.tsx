import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const vertexShader = `
varying vec2 v_uv;
void main() {
  v_uv = uv;
  gl_Position = vec4(position, 1.0);
}
`;

const fragmentShader = `
precision mediump float;

uniform float u_time;
uniform vec2 u_mouse;
uniform vec2 u_resolution;
uniform float u_rotationSpeed;
uniform float u_pointerActive;
uniform float u_scrollSpeed;

varying vec2 v_uv;

vec2 hash43(vec3 p) {
  p = fract(p * vec3(5.3983, 5.4427, 6.9371));
  p += dot(p.yzx, p.xyz + vec3(21.5351, 14.3137, 15.3219));
  return vec2(p.x * p.y * 95.4337, p.y * p.z * 97.5961);
}

float noise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  vec2 a = hash43(i);
  vec2 b = hash43(i + vec3(1.0, 0.0, 0.0));
  vec2 c = hash43(i + vec3(0.0, 1.0, 0.0));
  vec2 d = hash43(i + vec3(1.0, 1.0, 0.0));
  vec2 x0 = mix(a, b, f.x);
  vec2 x1 = mix(c, d, f.x);
  return mix(x0, x1, f.y).x;
}

mat2 rot(float a) {
  float s = sin(a), c = cos(a);
  return mat2(c, -s, s, c);
}

vec2 fluidField(vec2 p, float t) {
  float n1 = noise(vec3(p * 1.5, t * 0.2)) * 0.3;
  float n2 = noise(vec3(p * 3.0 + 100.0, t * 0.15)) * 0.15;
  float angle = (n1 + n2) * 6.28318;
  return vec2(cos(angle), sin(angle));
}

void main() {
  vec2 uv = v_uv;
  vec2 mouse = u_mouse / u_resolution;
  vec2 aspect = vec2(u_resolution.x / u_resolution.y, 1.0);
  uv -= vec2(0.5);
  uv *= aspect;
  mouse -= vec2(0.5);
  mouse *= aspect;

  float t = u_time * u_rotationSpeed;

  float strength = 2.0;
  float radius = 0.35;
  float dist = length(uv);
  float angle = atan(uv.y, uv.x);
  uv += vec2(cos(angle), sin(angle)) * (strength * exp(-dist * dist / (radius * radius * 2.0)) * u_scrollSpeed);

  vec2 p = uv * 3.0;
  vec2 acc = vec2(0.0);
  vec2 vel = vec2(0.0);
  float decay = 1.0;

  for (int i = 0; i < 6; i++) {
    vec2 field = fluidField(p * decay + 50.0 + acc, t);
    acc += field * 0.015 * decay;
    vel += field * 0.015 * decay;
    decay *= 0.85;
  }

  float swirl = vel.x * 3.0 + vel.y * 2.0 + noise(vec3(p * 0.8 + vel * 2.0, t * 0.1)) * 0.5 + noise(vec3(p * 2.0 + vel * 3.0, t * 0.08)) * 0.25;

  vec3 color1 = vec3(0.91, 0.89, 0.85);
  vec3 color2 = vec3(0.85, 0.80, 0.75);
  vec3 color3 = vec3(0.60, 0.50, 0.45);
  vec3 color4 = vec3(0.30, 0.25, 0.22);

  swirl = clamp(swirl, 0.0, 1.0);
  vec3 color = mix(color1, color2, smoothstep(0.0, 0.3, swirl));
  color = mix(color, color3, smoothstep(0.3, 0.6, swirl));
  color = mix(color, color4, smoothstep(0.6, 1.0, swirl));

  float mouseDist = length(uv - mouse);
  if (u_pointerActive > 0.5 && mouseDist < 0.5) {
    float influence = (0.5 - mouseDist) / 0.5;
    influence = pow(influence, 2.0);
    color += vec3(0.05, 0.0, -0.05) * influence;
  }

  gl_FragColor = vec4(color, 1.0);
}
`;

export default function FluidBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);
  const pointerRef = useRef({ x: 0, y: 0, prevX: 0, prevY: 0, active: 0, timer: 0 as ReturnType<typeof setTimeout> | null });
  const scrollSpeedRef = useRef(0);
  const clockRef = useRef(new THREE.Clock());

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    rendererRef.current = renderer;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        u_time: { value: 0 },
        u_mouse: { value: new THREE.Vector2(0, 0) },
        u_resolution: { value: new THREE.Vector2(window.innerWidth * Math.min(window.devicePixelRatio, 2), window.innerHeight * Math.min(window.devicePixelRatio, 2)) },
        u_rotationSpeed: { value: 0.5 },
        u_pointerActive: { value: 0.0 },
        u_scrollSpeed: { value: 0.0 },
      },
    });
    materialRef.current = material;

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const onPointerMove = (e: PointerEvent) => {
      const ptr = pointerRef.current;
      ptr.prevX = ptr.x;
      ptr.prevY = ptr.y;
      ptr.x = e.clientX;
      ptr.y = window.innerHeight - e.clientY;
      ptr.active = 1;

      if (ptr.timer) clearTimeout(ptr.timer);
      ptr.timer = setTimeout(() => {
        ptr.active = 0;
      }, 200);
    };

    let scrollTimeout: ReturnType<typeof setTimeout> | null = null;
    const onScroll = () => {
      const speed = Math.abs(window.scrollY - lastScrollY) / 500;
      scrollSpeedRef.current = Math.min(speed, 1);
      lastScrollY = window.scrollY;

      if (scrollTimeout) clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        scrollSpeedRef.current = 0;
      }, 150);
    };

    let lastScrollY = window.scrollY;

    const onResize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      renderer.setSize(window.innerWidth, window.innerHeight);
      material.uniforms.u_resolution.value.set(window.innerWidth * dpr, window.innerHeight * dpr);
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    let animId = 0;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clockRef.current.getElapsedTime();
      material.uniforms.u_time.value = elapsed;

      const ptr = pointerRef.current;
      const smoothX = THREE.MathUtils.lerp(material.uniforms.u_mouse.value.x, ptr.x, 0.08);
      const smoothY = THREE.MathUtils.lerp(material.uniforms.u_mouse.value.y, ptr.y, 0.08);
      material.uniforms.u_mouse.value.set(smoothX, smoothY);
      material.uniforms.u_pointerActive.value = THREE.MathUtils.lerp(material.uniforms.u_pointerActive.value, ptr.active, 0.05);
      material.uniforms.u_scrollSpeed.value = THREE.MathUtils.lerp(material.uniforms.u_scrollSpeed.value, scrollSpeedRef.current, 0.05);

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (pointerRef.current.timer) clearTimeout(pointerRef.current.timer);
      if (scrollTimeout) clearTimeout(scrollTimeout);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
        pointerEvents: 'none',
      }}
    />
  );
}
