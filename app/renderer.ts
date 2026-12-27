import {
  BufferGeometry,
  Float32BufferAttribute,
  Group,
  LineSegments,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
} from "three";
import { network } from "./network";
export function mount(canvas: HTMLCanvasElement, gl: WebGL2RenderingContext) {
  const lean = innerWidth < 760 || navigator.hardwareConcurrency <= 4;
  const renderer = new WebGLRenderer({
    canvas,
    context: gl,
    alpha: true,
    antialias: true,
  });
  const camera = new PerspectiveCamera(36, 1, 0.1, 20);
  camera.position.z = 7;
  const scene = new Scene(),
    group = new Group();
  scene.add(group);
  const { vertices, targets, size, edges } = network(lean);
  const points = new BufferGeometry(),
    lines = new BufferGeometry();
  points.setAttribute("position", new Float32BufferAttribute(vertices, 3));
  points.setAttribute("target", new Float32BufferAttribute(targets, 3));
  lines.setAttribute("target", points.getAttribute("target"));
  points.setAttribute("weight", new Float32BufferAttribute(size, 1));
  lines.setAttribute("position", points.getAttribute("position"));
  lines.setAttribute("weight", points.getAttribute("weight"));
  lines.setIndex(edges);
  const uniforms = {
    time: { value: 0 },
    morph: { value: 0 },
    scale: { value: 1 },
    light: { value: 0 },
  };
  function material(dot: boolean) {
    return new ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,
      vertexShader: `
 attribute float weight;
 attribute vec3 target;
 uniform float time, scale, morph;
 varying float depth, bright, signalPhase;
 void main(){
 vec3 p=mix(position,target,morph);
 p.z+=.2*sin(position.y*2.+position.x)*morph*(1.-morph)*4.;
 signalPhase=position.y*2.5+abs(position.x)*1.9+position.z*1.6-time*2.1;
 vec4 eye=modelViewMatrix*vec4(p,1.);
 depth=clamp((eye.z+8.45)/2.6,.08,1.);
 bright=weight;
 gl_Position=projectionMatrix*eye;
 gl_PointSize=max(1.,weight*scale*(.55+depth)*(1.-.13*morph));
 }`,
      fragmentShader: `
 uniform float light,morph;
 varying float depth,bright,signalPhase;
 void main(){
 float pulse=smoothstep(.92,1.,cos(signalPhase))*(1.-morph)*depth;
 vec3 ink=mix(mix(vec3(.21,.44,.73),vec3(.7,.87,1.),depth*depth),vec3(.12,.32,.57),light);
 vec3 silver=mix(vec3(.94,.98,1.),vec3(.07,.21,.38),light);
 float alpha=(.07+.19*depth+.38*pulse)*(1.-smoothstep(.0,.45,morph));
 #ifdef DOT
 float d=length(gl_PointCoord-.5);
 alpha=(1.-smoothstep(.28,.5,d))*(.15+depth*.83+.24*morph);
 if(bright>3.)ink=silver;
 #endif
 gl_FragColor=vec4(mix(ink,silver,pulse*.8+.32*morph),alpha);
 }`,
      defines: dot ? { DOT: 1 } : {},
    });
  }
  const wire = material(false),
    dust = material(true);
  const connections = new LineSegments(lines, wire);
  group.add(connections, new Points(points, dust));
  let paused = false;
  let raf = 0,
    last = 0,
    t = 0,
    visible = false,
    px = 0,
    py = 0,
    dx = 0,
    dy = 0;
  function draw() {
    uniforms.light.value =
      document.documentElement.dataset.theme === "light" ? 1 : 0;
    renderer.render(scene, camera);
  }
  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    const dt = (now - last) / 1000;
    if (dt < 1 / (lean ? 30 : 60) - 0.001) return;
    last = now;
    t += dt;
    const phase = t % 26;
    const progress = Math.min(
      1,
      Math.max(0, Math.min(phase - 10, 26 - phase) / 3),
    );
    const morph = progress * progress * (3 - 2 * progress);
    uniforms.morph.value = morph;
    connections.visible = morph < 0.45;
    const ease = 1 - Math.exp(-dt * 3);
    dx += (px - dx) * ease;
    dy += (py - dy) * ease;
    group.rotation.set(
      dy + 0.055 * Math.sin(t * 0.52),
      dx + (0.21 - 0.13 * morph) * Math.sin(t * 0.45),
      0.018 * Math.sin(t * 0.37),
    );
    group.scale.setScalar(1 + 0.014 * Math.sin(t * 1.15));
    uniforms.time.value = t;
    draw();
    if (!canvas.style.opacity) canvas.style.opacity = "1";
  }
  function sync() {
    cancelAnimationFrame(raf);
    if (visible && !document.hidden && !paused) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  observer.observe(canvas);
  const resize = new ResizeObserver(() => {
    const width = canvas.clientWidth,
      ratio = Math.min(devicePixelRatio, lean ? 1.4 : 1.8);
    renderer.setPixelRatio(ratio);
    renderer.setSize(width, width, false);
    uniforms.scale.value = ratio * Math.max(0.68, width / 570);
    if (paused) draw();
  });
  resize.observe(canvas);
  function move(e: PointerEvent) {
    if (e.pointerType !== "mouse") return;
    const rect = canvas.getBoundingClientRect();
    px = ((e.clientX - rect.left) / rect.width - 0.5) * 0.23;
    py = ((e.clientY - rect.top) / rect.height - 0.5) * 0.2;
  }
  function reset() {
    px = py = 0;
  }
  document.addEventListener("visibilitychange", sync);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerleave", reset);
  const theme = new MutationObserver(() => {
    if (paused) draw();
  });
  theme.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return {
    setPaused(value: boolean) {
      paused = value;
      sync();
    },
    dispose() {
      theme.disconnect();
      cancelAnimationFrame(raf);
      resize.disconnect();
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", reset);
      points.dispose();
      lines.dispose();
      wire.dispose();
      dust.dispose();
      renderer.dispose();
    },
  };
}
