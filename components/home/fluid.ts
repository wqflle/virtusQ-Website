// A small stable-fluids simulation (WebGL2) used as a reveal mask.
// The pointer pushes velocity and drops "dye"; the dye is how much of the
// lower layer shows through. Based on the classic Stam solver:
// advect -> splat -> divergence -> pressure (Jacobi) -> subtract gradient.

const VS = `#version 300 es
in vec2 aPos; out vec2 vUv;
void main(){ vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }`

const ADVECT = `#version 300 es
precision highp float; in vec2 vUv; out vec4 o;
uniform sampler2D uVel; uniform sampler2D uSrc; uniform vec2 uTexel; uniform float uDt; uniform float uDiss;
void main(){
  vec2 p = vUv - uDt * texture(uVel, vUv).xy * uTexel;
  o = uDiss * texture(uSrc, p);
}`

const SPLAT = `#version 300 es
precision highp float; in vec2 vUv; out vec4 o;
uniform sampler2D uTarget; uniform vec2 uPoint; uniform vec3 uColor; uniform float uRadius; uniform float uAspect;
void main(){
  vec2 d = vUv - uPoint; d.x *= uAspect;
  vec3 s = exp(-dot(d, d) / uRadius) * uColor;
  o = vec4(texture(uTarget, vUv).xyz + s, 1.0);
}`

const DIVERGENCE = `#version 300 es
precision highp float; in vec2 vUv; out vec4 o;
uniform sampler2D uVel; uniform vec2 uTexel;
void main(){
  float L = texture(uVel, vUv - vec2(uTexel.x, 0.0)).x;
  float R = texture(uVel, vUv + vec2(uTexel.x, 0.0)).x;
  float B = texture(uVel, vUv - vec2(0.0, uTexel.y)).y;
  float T = texture(uVel, vUv + vec2(0.0, uTexel.y)).y;
  o = vec4(0.5 * (R - L + T - B), 0.0, 0.0, 1.0);
}`

const PRESSURE = `#version 300 es
precision highp float; in vec2 vUv; out vec4 o;
uniform sampler2D uP; uniform sampler2D uDiv; uniform vec2 uTexel;
void main(){
  float L = texture(uP, vUv - vec2(uTexel.x, 0.0)).x;
  float R = texture(uP, vUv + vec2(uTexel.x, 0.0)).x;
  float B = texture(uP, vUv - vec2(0.0, uTexel.y)).x;
  float T = texture(uP, vUv + vec2(0.0, uTexel.y)).x;
  float d = texture(uDiv, vUv).x;
  o = vec4((L + R + B + T - d) * 0.25, 0.0, 0.0, 1.0);
}`

const GRADIENT = `#version 300 es
precision highp float; in vec2 vUv; out vec4 o;
uniform sampler2D uP; uniform sampler2D uVel; uniform vec2 uTexel;
void main(){
  float L = texture(uP, vUv - vec2(uTexel.x, 0.0)).x;
  float R = texture(uP, vUv + vec2(uTexel.x, 0.0)).x;
  float B = texture(uP, vUv - vec2(0.0, uTexel.y)).x;
  float T = texture(uP, vUv + vec2(0.0, uTexel.y)).x;
  vec2 v = texture(uVel, vUv).xy - 0.5 * vec2(R - L, T - B);
  o = vec4(v, 0.0, 1.0);
}`

const DISPLAY = `#version 300 es
precision highp float; in vec2 vUv; out vec4 o;
uniform sampler2D uTop; uniform sampler2D uBottom; uniform sampler2D uDye; uniform sampler2D uVel;
void main(){
  vec2 uv = vec2(vUv.x, 1.0 - vUv.y);
  float m = texture(uDye, vUv).x;
  vec2 v = texture(uVel, vUv).xy;
  // Liquid look: the revealed layer refracts a little along the flow.
  vec2 off = vec2(v.x, -v.y) * 0.00035;
  float a = smoothstep(0.30, 0.40, m);
  vec4 top = texture(uTop, uv);
  vec4 bot = texture(uBottom, uv + off * a);
  vec4 c = mix(top, bot, a);
  // Thin bright meniscus where the two meet.
  float rim = smoothstep(0.22, 0.29, m) * (1.0 - smoothstep(0.29, 0.34, m));
  c.rgb = mix(c.rgb, vec3(1.0), rim * 0.85);
  o = vec4(c.rgb, 1.0);
}`

type FBO = { tex: WebGLTexture; fb: WebGLFramebuffer; w: number; h: number }
type Double = { read: FBO; write: FBO; swap: () => void }

export type Fluid = {
  setLayers: (top: TexImageSource, bottom: TexImageSource) => void
  resize: () => void
  splat: (x: number, y: number, dx: number, dy: number) => void
  frame: (dt: number) => void
  destroy: () => void
  /** Lower the cost per frame. Returns false when there is nothing left to cut. */
  degrade: () => boolean
}

export function createFluid(canvas: HTMLCanvasElement): Fluid | null {
  // Probe on a scratch canvas first: once a canvas has a WebGL context it
  // can never give a 2D one, and the fallback needs 2D.
  const probe = document.createElement('canvas').getContext('webgl2')
  if (!probe || !probe.getExtension('EXT_color_buffer_float')) return null
  probe.getExtension('WEBGL_lose_context')?.loseContext()
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, preserveDrawingBuffer: false })
  if (!gl) return null
  if (!gl.getExtension('EXT_color_buffer_float')) return null
  gl.getExtension('OES_texture_float_linear')
  const linearFloat = !!gl.getExtension('OES_texture_float_linear')

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!
    gl.shaderSource(s, src); gl.compileShader(s)
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader')
    return s
  }
  const vs = compile(gl.VERTEX_SHADER, VS)
  const program = (fs: string) => {
    const p = gl.createProgram()!
    gl.attachShader(p, vs); gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fs))
    gl.bindAttribLocation(p, 0, 'aPos'); gl.linkProgram(p)
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || 'link')
    const u: Record<string, WebGLUniformLocation | null> = {}
    const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS)
    for (let i = 0; i < n; i++) { const info = gl.getActiveUniform(p, i)!; u[info.name] = gl.getUniformLocation(p, info.name) }
    return { p, u }
  }

  let progs: Record<string, ReturnType<typeof program>>
  try {
    progs = {
      advect: program(ADVECT), splat: program(SPLAT), div: program(DIVERGENCE),
      pressure: program(PRESSURE), grad: program(GRADIENT), display: program(DISPLAY),
    }
  } catch {
    return null
  }

  const quad = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, quad)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)

  const filter = linearFloat ? gl.LINEAR : gl.NEAREST
  const makeFBO = (w: number, h: number, internal: number, format: number): FBO => {
    const tex = gl.createTexture()!
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texImage2D(gl.TEXTURE_2D, 0, internal, w, h, 0, format, gl.FLOAT, null)
    const fb = gl.createFramebuffer()!
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb)
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0)
    gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT)
    return { tex, fb, w, h }
  }
  const makeDouble = (w: number, h: number, internal: number, format: number): Double => {
    const d = { read: makeFBO(w, h, internal, format), write: makeFBO(w, h, internal, format), swap() { const t = d.read; d.read = d.write; d.write = t } }
    return d
  }

  let vel: Double, dye: Double, pres: Double, div: FBO
  let simW = 0, simH = 0, dyeW = 0, dyeH = 0
  let pressureIters = 18
  let simScale = 1
  const topTex = gl.createTexture()!, botTex = gl.createTexture()!

  const setupTex = (t: WebGLTexture) => {
    gl.bindTexture(gl.TEXTURE_2D, t)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  }
  setupTex(topTex); setupTex(botTex)

  const resize = () => {
    const aspect = canvas.width / Math.max(1, canvas.height)
    simH = Math.round(128 * simScale); simW = Math.round(simH * aspect)
    dyeH = Math.round(384 * simScale); dyeW = Math.round(dyeH * aspect)
    vel = makeDouble(simW, simH, gl.RG32F, gl.RG)
    pres = makeDouble(simW, simH, gl.R32F, gl.RED)
    div = makeFBO(simW, simH, gl.R32F, gl.RED)
    dye = makeDouble(dyeW, dyeH, gl.R32F, gl.RED)
  }
  resize()

  const bindTex = (unit: number, t: WebGLTexture, loc: WebGLUniformLocation | null) => {
    gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(loc, unit)
  }
  const blit = (target: FBO | null) => {
    if (target) { gl.bindFramebuffer(gl.FRAMEBUFFER, target.fb); gl.viewport(0, 0, target.w, target.h) }
    else { gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, canvas.width, canvas.height) }
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
  }

  const splatInto = (target: Double, x: number, y: number, color: [number, number, number], radius: number) => {
    const { p, u } = progs.splat
    gl.useProgram(p)
    bindTex(0, target.read.tex, u.uTarget)
    gl.uniform2f(u.uPoint, x, y)
    gl.uniform3f(u.uColor, ...color)
    gl.uniform1f(u.uRadius, radius)
    gl.uniform1f(u.uAspect, canvas.width / Math.max(1, canvas.height))
    blit(target.write); target.swap()
  }

  return {
    setLayers(top, bottom) {
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false)
      gl.bindTexture(gl.TEXTURE_2D, topTex)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, top)
      gl.bindTexture(gl.TEXTURE_2D, botTex)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bottom)
    },
    resize,
    // x, y in 0..1 (y up); dx, dy in pixels moved this frame.
    splat(x, y, dx, dy) {
      const k = (1.6 * simH) / Math.max(1, canvas.height) // screen px -> sim cells
      splatInto(vel, x, y, [dx * k, dy * k, 0], 0.0018)
      splatInto(dye, x, y, [1.0, 0, 0], 0.0011)
    },
    frame(dt) {
      const step = Math.min(dt, 1 / 30)
      // Advect velocity.
      gl.useProgram(progs.advect.p)
      let u = progs.advect.u
      gl.uniform2f(u.uTexel, 1 / simW, 1 / simH)
      gl.uniform1f(u.uDt, step * 60)
      gl.uniform1f(u.uDiss, 0.985)
      bindTex(0, vel.read.tex, u.uVel); bindTex(1, vel.read.tex, u.uSrc)
      blit(vel.write); vel.swap()
      // Divergence.
      gl.useProgram(progs.div.p); u = progs.div.u
      gl.uniform2f(u.uTexel, 1 / simW, 1 / simH)
      bindTex(0, vel.read.tex, u.uVel); blit(div)
      // Pressure.
      gl.useProgram(progs.pressure.p); u = progs.pressure.u
      gl.uniform2f(u.uTexel, 1 / simW, 1 / simH)
      bindTex(1, div.tex, u.uDiv)
      for (let i = 0; i < pressureIters; i++) { bindTex(0, pres.read.tex, u.uP); blit(pres.write); pres.swap() }
      // Subtract gradient.
      gl.useProgram(progs.grad.p); u = progs.grad.u
      gl.uniform2f(u.uTexel, 1 / simW, 1 / simH)
      bindTex(0, pres.read.tex, u.uP); bindTex(1, vel.read.tex, u.uVel)
      blit(vel.write); vel.swap()
      // Advect dye (slow fade so the reveal closes back up).
      gl.useProgram(progs.advect.p); u = progs.advect.u
      gl.uniform2f(u.uTexel, 1 / simW, 1 / simH)
      gl.uniform1f(u.uDt, step * 60)
      gl.uniform1f(u.uDiss, 0.978)
      bindTex(0, vel.read.tex, u.uVel); bindTex(1, dye.read.tex, u.uSrc)
      blit(dye.write); dye.swap()
      // Composite.
      gl.useProgram(progs.display.p); u = progs.display.u
      bindTex(0, topTex, u.uTop); bindTex(1, botTex, u.uBottom)
      bindTex(2, dye.read.tex, u.uDye); bindTex(3, vel.read.tex, u.uVel)
      blit(null)
    },
    destroy() {
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    },
    degrade() {
      if (pressureIters > 8) { pressureIters = 8; return true }
      if (simScale > 0.6) { simScale = 0.6; this.resize(); return true }
      return false
    },
  }
}
