"use client";
import { useEffect, useRef } from "react";

const COUNT = 20, PARTS = 28;
const VS = `attribute vec2 q;attribute float id;uniform float t,asp;varying float a;varying vec3 c;
void main(){float i=floor(id/${PARTS}.),k=mod(id,${PARTS}.);
 float rod=step(12.,k),w=6.2831*(24.+i)/60.;
 float ang=.75*cos(w*(t-(1.-rod)*k*.018));
 float len=(.6+i*.055)*mix(1.,(k-11.)/17.,rod);
 vec2 p=vec2(sin(ang),-cos(ang))*len;p.y+=.92;
 float s=mix(k<1.?.034:.022*(1.-k/14.),.004,rod);
 a=mix(k<1.?1.:.35*(1.-k/12.),.18,rod);
 c=mix(vec3(.9,.28,.3),vec3(.91,.72,.36),i/${COUNT}.);
 gl_Position=vec4((p.x+q.x*s)/asp,p.y+q.y*s,0.,1.);
 gl_PointSize=1.;a*=1.;vq=q;}`.replace("varying float a;", "varying float a;varying vec2 vq;");
const FS = `precision mediump float;varying float a;varying vec2 vq;varying vec3 c;
void main(){float d=smoothstep(1.,.6,length(vq))*a;gl_FragColor=vec4(c*d,d);}`;

export default function PendulumWave() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl");
    const ext = gl?.getExtension("ANGLE_instanced_arrays");
    if (!canvas || !gl || !ext) return;
    const prog = gl.createProgram()!;
    for (const [type, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]] as const) {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      gl.attachShader(prog, sh);
    }
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    // یک مربع که با instancing برای همهٔ ذرات تکرار می‌شود
    const attr = (name: string, data: number[], size: number, divisor: number) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, name);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
      ext.vertexAttribDivisorANGLE(loc, divisor);
    };
    attr("q", [-1, -1, 1, -1, -1, 1, 1, 1], 2, 0);
    attr("id", Array.from({ length: COUNT * PARTS }, (_, i) => i), 1, 1);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    const uT = gl.getUniformLocation(prog, "t"), uA = gl.getUniformLocation(prog, "asp");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let time = 7, speed = 1, target = 1, last = 0, frame = 0, visible = false;
    const draw = (ms: number) => {
      speed += (target - speed) * 0.05;
      if (last) time += (Math.min(ms - last, 50) / 1000) * speed;
      last = ms;
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(uT, time);
      gl.uniform1f(uA, canvas.width / canvas.height);
      ext.drawArraysInstancedANGLE(gl.TRIANGLE_STRIP, 0, 4, COUNT * PARTS);
      frame = visible && !still ? requestAnimationFrame(draw) : 0;
    };
    const enter = () => (target = 3);
    const leave = () => (target = 1);
    canvas.addEventListener("pointerenter", enter);
    canvas.addEventListener("pointerleave", leave);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !frame) { last = 0; frame = requestAnimationFrame(draw); }
    });
    io.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      canvas.removeEventListener("pointerenter", enter);
      canvas.removeEventListener("pointerleave", leave);
    };
  }, []);
  return (
    <div className="glass overflow-hidden rounded-3xl">
      <canvas ref={ref} aria-hidden className="h-80 w-full" />
    </div>
  );
}
