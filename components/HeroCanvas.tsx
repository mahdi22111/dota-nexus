"use client";
import { useEffect, useRef } from "react";

const VS = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const FS = `precision mediump float;
uniform vec2 r,m;uniform float t,s,o;
mat2 rot(float a){return mat2(cos(a),-sin(a),sin(a),cos(a));}
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
vec3 spin(vec3 p){p.xz*=rot(t*.5+m.x*3.+s*4.);p.xy*=rot(.18*sin(t*.7)+(m.y-.5)*.6);return p;}
float map(vec3 p){p=spin(p);p.y*=.62;return (abs(p.x)+abs(p.y)+abs(p.z)-.72)*.5;}
void main(){
 float asp=r.x/r.y;
 vec2 c=vec2(asp>1.4?.23:.5,.5);
 vec2 q=(gl_FragCoord.xy/r-c)*vec2(asp,1.)*2.4;
 q.y-=.05*sin(t*1.3);
 vec3 ro=vec3(0,0,-3.),rd=normalize(vec3(q,2.6)),p;
 float d=0.,glow=0.;bool hit=false;
 for(int i=0;i<48;i++){p=ro+rd*d;float k=map(p);glow+=.012/(.04+abs(k)*4.);
  if(k<.002){hit=true;break;}d+=k;if(d>6.)break;}
 vec3 red=vec3(1.,.23,.28),ember=vec3(1.,.62,.36);
 vec3 col=red*glow*(.25+.3*o);float a=glow*(.2+.2*o);
 if(hit){vec2 e=vec2(.004,0);
  vec3 n=normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));
  float l=max(dot(n,normalize(vec3(.5,.7,-.6))),0.),f=pow(1.-max(dot(n,-rd),0.),2.);
  float v=.5+.5*sin(spin(p).y*14.-t*3.);
  col=vec3(.16,.01,.04)+red*l*.8+ember*f*1.1+ember*pow(v,8.)*.5+pow(l,20.);a=1.;}
 for(int i=0;i<2;i++){float k=float(i);vec2 o=rot(k*1.2-.5)*q;o.y*=3.2+k;
  float ring=.006/(abs(length(o)-1.25-.2*k)+.006);
  float run=.35+.65*pow(.5+.5*sin(atan(o.y,o.x)-t*(1.5+k)),4.);
  if(!hit||o.y<0.){col+=mix(red,ember,k)*ring*run;a+=ring*run;}}
 for(int i=0;i<2;i++){vec2 g=q*(7.+float(i)*6.);g.y-=t*(.8+float(i)*.5);
  vec2 id=floor(g),f=fract(g)-.5;
  float sp=step(.93,h(id+float(i)*9.))*smoothstep(.12,0.,length(f))*smoothstep(1.9,.4,length(q));
  col+=ember*sp;a+=sp;}
 float dim=asp>1.4?1.:.35;
 gl_FragColor=vec4(min(col,1.)*dim,clamp(a,0.,1.)*dim);
}`;

export default function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl");
    if (!canvas || !gl) return;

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
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (name: string) => gl.getUniformLocation(prog, name);
    const uR = u("r"), uM = u("m"), uT = u("t"), uS = u("s"), uO = u("o");

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rest = { x: 0.25, y: 0.5 };
    const mouse = { ...rest };
    const target = { ...rest, o: 0 };
    let hover = 0;
    const box = canvas.parentElement!;
    let frame = 0;
    let visible = true;

    const draw = (ms: number) => {
      const dpr = Math.min(window.devicePixelRatio, 1.5);
      const w = Math.round(canvas.clientWidth * dpr);
      const h = Math.round(canvas.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(uR, w, h);
      mouse.x += (target.x - mouse.x) * 0.08;
      mouse.y += (target.y - mouse.y) * 0.08;
      hover += (target.o - hover) * 0.08;
      gl.uniform2f(uM, mouse.x, mouse.y);
      gl.uniform1f(uO, hover);
      gl.uniform1f(uT, ms / 1000);
      gl.uniform1f(uS, Math.min(window.scrollY / 600, 1));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      frame = visible && !still ? requestAnimationFrame(draw) : 0;
    };

    const move = (e: PointerEvent) => {
      const b = canvas.getBoundingClientRect();
      target.x = (e.clientX - b.left) / b.width;
      target.y = 1 - (e.clientY - b.top) / b.height;
      target.o = 1;
    };
    const leave = () => Object.assign(target, rest, { o: 0 });
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) frame = requestAnimationFrame(draw);
    });
    io.observe(canvas);
    box.addEventListener("pointermove", move, { passive: true });
    box.addEventListener("pointerleave", leave);
    box.addEventListener("pointercancel", leave);

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      box.removeEventListener("pointermove", move);
      box.removeEventListener("pointerleave", leave);
      box.removeEventListener("pointercancel", leave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
}
