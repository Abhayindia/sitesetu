// Loaded lazily by ShaderBg. A hand-written, dependency-free WebGL mesh gradient. It replaced
// @shadergradient/react (three.js, a 1 MB chunk and about 3 s of main-thread work).
// - It draws one full-screen triangle: domain-warped noise blends three brand colors, with film grain on top.
// - It renders at half resolution, since the gradient is soft and the browser upscales it.
// - It stops its frame loop when `playing` is false.
import { useEffect, useRef } from 'react'
import type { ShaderPreset } from './ShaderBg'

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`
const FRAG = `precision mediump float;
uniform vec2 r;uniform float t;uniform vec3 c1,c2,c3;uniform float s,d;
vec3 h(vec3 x){x=fract(x*.3183099+.1);x*=17.;return fract(vec3(x.x*x.y*x.z,x.x*x.y,x.y*x.z)*(x.x+x.y+x.z))*2.-1.;}
float n(vec3 x){vec3 i=floor(x),f=fract(x),u=f*f*(3.-2.*f);
return mix(mix(mix(dot(h(i),f),dot(h(i+vec3(1,0,0)),f-vec3(1,0,0)),u.x),mix(dot(h(i+vec3(0,1,0)),f-vec3(0,1,0)),dot(h(i+vec3(1,1,0)),f-vec3(1,1,0)),u.x),u.y),
mix(mix(dot(h(i+vec3(0,0,1)),f-vec3(0,0,1)),dot(h(i+vec3(1,0,1)),f-vec3(1,0,1)),u.x),mix(dot(h(i+vec3(0,1,1)),f-vec3(0,1,1)),dot(h(i+vec3(1,1,1)),f-1.),u.x),u.y),u.z);}
void main(){vec2 uv=gl_FragCoord.xy/r;vec2 q=(uv-.5)*vec2(r.x/r.y,1.)*d;float tt=t*s;
vec2 w=q+.55*vec2(n(vec3(q*1.1,tt)),n(vec3(q*1.1+7.3,tt)));
float a=smoothstep(-.45,.55,n(vec3(w*.9,tt*.7)));float b=smoothstep(-.35,.6,n(vec3(w*1.4+3.1,tt*.9)));
vec3 col=mix(c3,c1,a);col=mix(col,c2,b*(1.-a*.55));col=mix(col,c3,smoothstep(.35,1.05,length(uv-vec2(.15,.85))*.9));
float g=fract(sin(dot(gl_FragCoord.xy+t,vec2(12.9898,78.233)))*43758.5453);col+=(g-.5)*.045;
gl_FragColor=vec4(col,1.);}`

const rgb = (hex: string) => { const v = parseInt(hex.slice(1), 16); return [(v >> 16) / 255, ((v >> 8) & 255) / 255, (v & 255) / 255] }

export default function ShaderGradientScene({ color1, color2, color3, speed = 0.25, density = 1.3, playing = true }: ShaderPreset) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const state = useRef({ playing, raf: 0, draw: () => {} })
  useEffect(() => {
    const st = state.current
    const el = canvas.current!
    const gl = el.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power', preserveDrawingBuffer: false })
    if (!gl) return
    const sh = (type: number, src: string) => { const x = gl.createShader(type)!; gl.shaderSource(x, src); gl.compileShader(x); return x }
    const prog = gl.createProgram()!
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return
    gl.useProgram(prog)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    const u = (k: string) => gl.getUniformLocation(prog, k)
    gl.uniform3fv(u('c1'), rgb(color1)); gl.uniform3fv(u('c2'), rgb(color2)); gl.uniform3fv(u('c3'), rgb(color3))
    gl.uniform1f(u('s'), speed * 0.35); gl.uniform1f(u('d'), density)
    const uR = u('r'), uT = u('t')
    const SCALE = 0.5 // half resolution: soft gradients do not need full pixels
    const resize = () => { el.width = Math.max(1, Math.round(el.clientWidth * SCALE)); el.height = Math.max(1, Math.round(el.clientHeight * SCALE)); gl.viewport(0, 0, el.width, el.height); gl.uniform2f(uR, el.width, el.height) }
    const ro = new ResizeObserver(resize); ro.observe(el); resize()
    const t0 = performance.now()
    let last = 0
    const frame = (now: number) => {
      st.raf = 0
      if (!st.playing) return
      if (now - last > 33) { last = now; gl.uniform1f(uT, (now - t0) / 1000); gl.drawArrays(gl.TRIANGLES, 0, 3) } // ~30 fps is plenty for ambient motion
      st.raf = requestAnimationFrame(frame)
    }
    st.draw = () => { if (!st.raf) st.raf = requestAnimationFrame(frame) }
    gl.uniform1f(uT, 0); gl.drawArrays(gl.TRIANGLES, 0, 3)
    st.draw()
    return () => { cancelAnimationFrame(st.raf); st.raf = 0; ro.disconnect(); gl.getExtension('WEBGL_lose_context')?.loseContext() }
  }, [color1, color2, color3, speed, density])

  useEffect(() => { state.current.playing = playing; if (playing) state.current.draw() }, [playing])

  return <canvas ref={canvas} className="absolute inset-0 h-full w-full" />
}
