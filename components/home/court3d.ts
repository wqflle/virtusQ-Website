// A regulation indoor volleyball court in three.js, to FIVB measurements.
// Units are metres. x runs along the court (net at x = 0, our half x > 0),
// z runs across it, y is up.
//
//   Court:        18 × 9 m, lines 5 cm wide and part of the court
//   Attack lines: rear edge 3 m from the centre-line axis, dashed
//                 extensions 5 × 15 cm with 20 cm gaps past each sideline
//   Service zone: 15 cm marks, 20 cm behind the end line, on the sideline extensions
//   Free zone:    5 m beyond the sidelines, 6.5 m beyond the end lines
//   Net:          9.5 m wide, 1 m deep, top at 2.43 m, 10 cm mesh,
//                 7 cm top band, 5 cm bottom band, 5 cm side bands,
//                 antennas 1.8 m long (80 cm above the net), red/white 10 cm stripes
//   Posts:        1 m outside the sidelines
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

const COURT_L = 18, COURT_W = 9
const ZONE_END = 6.5, ZONE_SIDE = 5
const FLOOR_L = COURT_L + ZONE_END * 2   // 31 m
const FLOOR_W = COURT_W + ZONE_SIDE * 2  // 19 m
const LINE = 0.05
const NET_TOP = 2.43

const COLORS = {
  court: '#245099',  // in-court blue
  zone: '#F2581E',   // free zone (Dime orange under hall lights)
  line: '#F7F7F2',
  arena: '#101218', // Dime ink, a touch of the hall's blue
}

export const SCREEN_SRCS = [
  '/screens/dime-2.webp', '/screens/dime-3.webp', '/screens/dime-4.webp',
  '/screens/dime-5.webp', '/screens/dime-6.webp', '/screens/dime-1.webp',
]

// Rotation positions on our half, seen from behind our end line.
// (Camera looks toward -x, so +z is on the viewer's left.)
const POSITIONS: Record<number, [number, number]> = {
  1: [6.6, -3.0], 6: [6.6, 0], 5: [6.6, 3.0],
  2: [1.7, -3.0], 3: [1.7, 0], 4: [1.7, 3.0],
}

function noise(ctx: CanvasRenderingContext2D, w: number, h: number, amount: number) {
  const img = ctx.getImageData(0, 0, w, h)
  const d = img.data
  for (let i = 0; i < d.length; i += 4) {
    const n = (Math.random() - 0.5) * amount
    d[i] += n; d[i + 1] += n; d[i + 2] += n
  }
  ctx.putImageData(img, 0, 0)
}

function floorTexture(maxAniso: number) {
  const PX = 128 // pixels per metre
  const cv = document.createElement('canvas')
  cv.width = Math.round(FLOOR_L * PX)
  cv.height = Math.round(FLOOR_W * PX)
  const g = cv.getContext('2d')!
  // Canvas x = court x (metres from the left end), canvas y = court z.
  const X = (m: number) => (m + FLOOR_L / 2) * PX
  const Z = (m: number) => (m + FLOOR_W / 2) * PX

  g.fillStyle = COLORS.zone
  g.fillRect(0, 0, cv.width, cv.height)
  g.fillStyle = COLORS.court
  g.fillRect(X(-9), Z(-4.5), COURT_L * PX, COURT_W * PX)

  // Fine sports-floor grain, before the lines so the paint sits on top.
  noise(g, cv.width, cv.height, 10)

  g.fillStyle = COLORS.line
  const rect = (x0: number, z0: number, x1: number, z1: number) =>
    g.fillRect(X(x0), Z(z0), (x1 - x0) * PX, (z1 - z0) * PX)

  // Boundary: sidelines and end lines, inside the 18 × 9.
  rect(-9, -4.5, 9, -4.5 + LINE)
  rect(-9, 4.5 - LINE, 9, 4.5)
  rect(-9, -4.5, -9 + LINE, 4.5)
  rect(9 - LINE, -4.5, 9, 4.5)
  // Centre line, centred under the net.
  rect(-LINE / 2, -4.5, LINE / 2, 4.5)
  // Attack lines (rear edge 3 m from the centre-line axis) on both halves.
  for (const s of [1, -1]) {
    const x0 = s > 0 ? 3 - LINE : -3
    rect(x0, -4.5, x0 + LINE, 4.5)
    // Dashed extensions: 5 dashes, 15 cm long, 20 cm gaps, past each sideline.
    for (const side of [1, -1]) {
      for (let k = 0; k < 5; k++) {
        const a = 4.5 + 0.2 + k * 0.35
        const za = side > 0 ? a : -a - 0.15
        rect(x0, za, x0 + LINE, za + 0.15)
      }
    }
    // Service-zone marks: 15 cm, 20 cm behind the end line, on each sideline extension.
    const xs = s > 0 ? 9 + 0.2 : -9 - 0.2 - 0.15
    for (const z of [-4.5, 4.5 - LINE]) rect(xs, z, xs + 0.15, z + LINE)
  }

  // Painted sponsor marks in the free zone behind each end line, like a real event court.
  g.save()
  g.fillStyle = 'rgba(247,247,242,0.92)'
  g.font = `800 ${1.25 * PX}px 'Archivo Variable', system-ui, sans-serif`
  ;(g as CanvasRenderingContext2D & { fontStretch?: string }).fontStretch = 'expanded'
  g.textAlign = 'center'; g.textBaseline = 'middle'
  for (const s of [1, -1]) {
    g.save()
    g.translate(X(s * 12.2), Z(0))
    g.rotate(s * Math.PI / 2)
    g.fillText('DIME', 0, 0)
    g.restore()
  }
  g.restore()

  const tex = new THREE.CanvasTexture(cv)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = maxAniso
  return tex
}

function netTexture() {
  // 1 px = 1 cm: 950 × 100.
  const cv = document.createElement('canvas')
  cv.width = 950; cv.height = 100
  const g = cv.getContext('2d')!
  g.clearRect(0, 0, 950, 100)
  g.strokeStyle = 'rgba(12,14,20,0.95)'
  g.lineWidth = 1.2
  for (let x = 25; x < 950; x += 10) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 100); g.stroke() }
  for (let y = 0; y < 100; y += 10) { g.beginPath(); g.moveTo(0, y); g.lineTo(950, y); g.stroke() }
  g.fillStyle = '#F7F7F2'
  g.fillRect(0, 0, 950, 7)       // top band 7 cm
  g.fillRect(0, 95, 950, 5)      // bottom band 5 cm
  g.fillRect(25, 0, 5, 100)      // side bands 5 cm, over the sidelines
  g.fillRect(920, 0, 5, 100)
  const tex = new THREE.CanvasTexture(cv)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 8
  return tex
}

function antennaTexture() {
  const cv = document.createElement('canvas')
  cv.width = 4; cv.height = 180
  const g = cv.getContext('2d')!
  for (let i = 0; i < 18; i++) { g.fillStyle = i % 2 ? '#F7F7F2' : '#D7261E'; g.fillRect(0, i * 10, 4, 10) }
  const tex = new THREE.CanvasTexture(cv)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function phoneTexture(img: HTMLImageElement) {
  const w = 600, h = 1304, r = 64, bez = 14
  const cv = document.createElement('canvas')
  cv.width = w + bez * 2; cv.height = h + bez * 2
  const g = cv.getContext('2d')!
  const rr = (x: number, y: number, ww: number, hh: number, rad: number) => {
    g.beginPath(); g.roundRect(x, y, ww, hh, rad)
  }
  g.fillStyle = '#0a0a0a'; rr(0, 0, cv.width, cv.height, r + bez); g.fill()
  g.save(); rr(bez, bez, w, h, r); g.clip(); g.drawImage(img, bez, bez, w, h); g.restore()
  const tex = new THREE.CanvasTexture(cv)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 8
  return tex
}

type Key = { pos: THREE.Vector3; look: THREE.Vector3 }

// Broadcast camera -> swoop over our end -> behind the end line at eye height.
const KEYS: Key[] = [
  { pos: new THREE.Vector3(1.5, 10.5, 17.5), look: new THREE.Vector3(0, 0.6, 0) },
  { pos: new THREE.Vector3(9.5, 13.5, 8.5), look: new THREE.Vector3(1.5, 0.4, 0) },
  { pos: new THREE.Vector3(14.2, 3.2, 3.2), look: new THREE.Vector3(1, 1.3, 0) },
  { pos: new THREE.Vector3(15.4, 2.05, 0.5), look: new THREE.Vector3(0, 1.35, 0) },
]

// Phones: stay higher and further back so the lineup and net still fit.
const KEYS_NARROW: Key[] = [
  { pos: new THREE.Vector3(0, 24, 27), look: new THREE.Vector3(0, 0, 0) },
  { pos: new THREE.Vector3(14, 19, 7), look: new THREE.Vector3(2, 0.2, 0) },
  { pos: new THREE.Vector3(18.5, 8.5, 1), look: new THREE.Vector3(3, 0.3, 0) },
  { pos: new THREE.Vector3(18, 6.4, 0.3), look: new THREE.Vector3(3, 0.6, 0) },
]

const ease = (t: number) => t * t * (3 - 2 * t)

export type CourtScene = {
  setProgress: (p: number) => void
  resize: () => void
  render: () => void
  dispose: () => void
}

export async function createCourt(canvas: HTMLCanvasElement, onReady: () => void): Promise<CourtScene | null> {
  let renderer: THREE.WebGLRenderer
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
  } catch {
    return null
  }
  const small = window.innerWidth < 760
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.25 : 1.5))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.NeutralToneMapping
  renderer.toneMappingExposure = 0.92
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap
  renderer.shadowMap.autoUpdate = false // the light never moves: bake once, re-render on demand
  renderer.shadowMap.needsUpdate = true

  const scene = new THREE.Scene()
  scene.background = new THREE.Color(COLORS.arena)
  scene.fog = new THREE.Fog(COLORS.arena, 24, 62)
  const pmrem = new THREE.PMREMGenerator(renderer)
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environmentIntensity = 0.35

  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 200)

  // Hall lighting: a soft sky fill plus a bank of overhead lights.
  scene.add(new THREE.HemisphereLight('#e8eeff', '#1a2440', 0.55))
  const key = new THREE.DirectionalLight('#ffffff', 1.5)
  key.position.set(4, 18, 6)
  key.castShadow = true
  key.shadow.mapSize.set(1024, 1024)
  const sc = key.shadow.camera
  sc.left = -16; sc.right = 16; sc.top = 11; sc.bottom = -11; sc.near = 1; sc.far = 40
  key.shadow.bias = -0.0004
  key.shadow.radius = 5
  scene.add(key)
  for (const x of [-8, 0, 8]) {
    const s = new THREE.SpotLight('#fff7ea', 30, 30, Math.PI / 4.2, 0.7, 1.6)
    s.position.set(x, 13, 0); s.target.position.set(x, 0, 0)
    scene.add(s, s.target)
  }

  // Arena floor around the playing area, then the court itself.
  const surround = new THREE.Mesh(
    new THREE.PlaneGeometry(140, 140),
    new THREE.MeshStandardMaterial({ color: '#181b24', roughness: 0.9 }),
  )
  surround.rotation.x = -Math.PI / 2
  surround.position.y = -0.002
  surround.receiveShadow = true
  scene.add(surround)

  try { await document.fonts.ready } catch { /* optional */ }
  const floorMat = new THREE.MeshPhysicalMaterial({
    map: floorTexture(renderer.capabilities.getMaxAnisotropy()),
    roughness: 0.42, clearcoat: 0.55, clearcoatRoughness: 0.32,
  })
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(FLOOR_L, FLOOR_W), floorMat)
  floor.rotation.x = -Math.PI / 2
  floor.receiveShadow = true
  scene.add(floor)

  // Posts, padding, net, antennas, cable.
  const postMat = new THREE.MeshStandardMaterial({ color: '#d9dde4', metalness: 0.6, roughness: 0.35 })
  const padMat = new THREE.MeshStandardMaterial({ color: '#101114', roughness: 0.7 })
  for (const z of [-5.5, 5.5]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.6, 20), postMat)
    post.position.set(0, 1.3, z); post.castShadow = true; scene.add(post)
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 1.9, 24), padMat)
    pad.position.set(0, 0.95, z); pad.castShadow = true; scene.add(pad)
  }
  const net = new THREE.Mesh(
    new THREE.PlaneGeometry(9.5, 1),
    new THREE.MeshStandardMaterial({ map: netTexture(), transparent: true, alphaTest: 0.25, side: THREE.DoubleSide, roughness: 0.8 }),
  )
  net.rotation.y = Math.PI / 2
  net.position.set(0, NET_TOP - 0.5, 0)
  net.castShadow = true
  scene.add(net)
  const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 11, 6), postMat)
  cable.rotation.x = Math.PI / 2
  cable.position.set(0, NET_TOP - 0.03, 0)
  scene.add(cable)
  const antMat = new THREE.MeshStandardMaterial({ map: antennaTexture(), roughness: 0.4 })
  for (const z of [-4.53, 4.53]) {
    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 1.8, 10), antMat)
    ant.position.set(0, NET_TOP - 0.1, z) // 1.8 m tall: 1 m alongside the net, 80 cm above it
    ant.castShadow = true
    scene.add(ant)
  }

  // Perimeter LED boards and seating, so it reads as an event hall.
  const boardTex = (() => {
    const cv = document.createElement('canvas'); cv.width = 2048; cv.height = 96
    const g = cv.getContext('2d')!
    g.fillStyle = '#101114'; g.fillRect(0, 0, 2048, 96)
    g.font = `800 58px 'Archivo Variable', system-ui, sans-serif`
    ;(g as CanvasRenderingContext2D & { fontStretch?: string }).fontStretch = 'expanded'
    g.textBaseline = 'middle'
    let x = 30, i = 0
    while (x < 2048) {
      const t = i % 2 ? 'Film a rep. Get a score.' : 'DIME'
      g.fillStyle = i % 2 ? '#F7F7F2' : '#FF5B1F'
      g.fillText(t, x, 50); x += g.measureText(t).width + 90; i++
    }
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping
    return t
  })()
  const boardMat = (len: number) => {
    const t = boardTex.clone(); t.needsUpdate = true; t.repeat.set(len / 14, 1)
    return new THREE.MeshStandardMaterial({ color: '#000', emissive: '#ffffff', emissiveMap: t, emissiveIntensity: 0.9, roughness: 0.6 })
  }
  const addBoard = (len: number, x: number, z: number, ry: number) => {
    const b = new THREE.Mesh(new THREE.BoxGeometry(len, 0.9, 0.12), [
      new THREE.MeshStandardMaterial({ color: '#14161c' }), new THREE.MeshStandardMaterial({ color: '#14161c' }),
      new THREE.MeshStandardMaterial({ color: '#14161c' }), new THREE.MeshStandardMaterial({ color: '#14161c' }),
      boardMat(len), new THREE.MeshStandardMaterial({ color: '#14161c' }),
    ])
    b.position.set(x, 0.45, z); b.rotation.y = ry; b.castShadow = true
    scene.add(b)
  }
  addBoard(FLOOR_W, -FLOOR_L / 2 - 0.3, 0, Math.PI / 2)            // far end
  addBoard(FLOOR_L, 0, -FLOOR_W / 2 - 0.3, 0)                        // far sideline
  const standMat = new THREE.MeshStandardMaterial({ color: '#1a1d26', roughness: 0.95 })
  const seatMat = new THREE.MeshStandardMaterial({ color: '#232838', roughness: 0.8 })
  const addStand = (len: number, ox: number, oz: number, ry: number) => {
    const g = new THREE.Group()
    for (let r = 0; r < 12; r++) {
      const step = new THREE.Mesh(new THREE.BoxGeometry(len, 0.5, 0.9), r % 2 ? standMat : seatMat)
      step.position.set(0, 1.2 + r * 0.5, -(1.6 + r * 0.9))
      step.receiveShadow = true
      g.add(step)
    }
    g.position.set(ox, 0, oz); g.rotation.y = ry
    scene.add(g)
  }
  addStand(FLOOR_W + 6, -FLOOR_L / 2, 0, Math.PI / 2)
  addStand(FLOOR_L + 6, 0, -FLOOR_W / 2, 0)

  // Arena backdrop: the stands and lighting rig from a generated photo
  // (public/arena.png), wrapped on curved walls behind the far end and the
  // far sideline. Only the top of the photo is used (no floor, no net).
  // If the file is missing, the modelled stands above are enough.
  await new Promise<void>((resolve) => {
    new THREE.TextureLoader().load('/arena.png', (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace
      tex.repeat.set(1, 0.4)
      tex.offset.set(0, 0.6)
      tex.anisotropy = 4
      const mat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, fog: true, color: '#c9ccd6' })
      for (const center of [-Math.PI / 2, Math.PI]) {
        const span = 1.5
        const wall = new THREE.Mesh(new THREE.CylinderGeometry(34, 34, 17, 48, 1, true, center - span / 2, span), mat)
        wall.position.y = 8
        scene.add(wall)
      }
      resolve()
    }, undefined, () => resolve())
  })

  // App screens standing at the six rotation positions on our half.
  const loader = (src: string) => new Promise<HTMLImageElement>((res, rej) => {
    const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = src
  })
  const PANEL_H = 1.85
  const PANEL_W = PANEL_H * (628 / 1332)
  const panels: THREE.Group[] = []
  const imgs = await Promise.all(SCREEN_SRCS.map((s) => loader(s).catch(() => null)))
  imgs.forEach((im, i) => {
    if (!im) return
    const [px, pz] = POSITIONS[i + 1]
    const base = new THREE.Group()
    base.position.set(px, 0.01, pz)
    base.rotation.y = Math.PI / 2 // face our end line (+x)
    const pivot = new THREE.Group()
    const geo = new THREE.PlaneGeometry(PANEL_W, PANEL_H)
    geo.translate(0, PANEL_H / 2, 0)
    const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({
      map: phoneTexture(im), roughness: 0.35, metalness: 0, side: THREE.DoubleSide, transparent: true,
      emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.12,
    }))
    ;(mesh.material as THREE.MeshStandardMaterial).emissiveMap = (mesh.material as THREE.MeshStandardMaterial).map
    mesh.castShadow = true
    pivot.add(mesh)
    base.add(pivot)
    scene.add(base)
    panels.push(pivot)
  })

  let progress = 0
  let dirty = true, rendered = false
  let slowRenders = 0
  let keys = KEYS
  let curve = new THREE.CatmullRomCurve3(keys.map((k) => k.pos), false, 'centripetal')
  const tmpLook = new THREE.Vector3()

  const place = () => {
    const t = ease(Math.min(1, Math.max(0, progress)))
    camera.position.copy(curve.getPoint(t))
    const seg = t * (keys.length - 1)
    const i = Math.min(keys.length - 2, Math.floor(seg))
    tmpLook.lerpVectors(keys[i].look, keys[i + 1].look, ease(seg - i))
    camera.lookAt(tmpLook)
    panels.forEach((pv, idx) => {
      const r = Math.min(1, Math.max(0, progress * 1.7 - 0.25 - idx * 0.08))
      pv.rotation.x = -Math.PI / 2 * (1 - ease(r))
    })
  }

  const api: CourtScene = {
    setProgress(p) {
      if (Math.abs(p - progress) < 0.0005 && rendered) return
      progress = p; place(); dirty = true
      // Panels move while they stand up, so their shadows need a refresh.
      renderer.shadowMap.needsUpdate = true
    },
    resize() {
      const w = canvas.clientWidth, h = canvas.clientHeight
      if (!w || !h) return
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      // Narrow screens: widen the lens so the court still fits.
      camera.fov = camera.aspect < 0.8 ? 52 : camera.aspect < 1.2 ? 46 : 38
      camera.updateProjectionMatrix()
      dirty = true
      renderer.shadowMap.needsUpdate = true
      const next = camera.aspect < 0.8 ? KEYS_NARROW : KEYS
      if (next !== keys) {
        keys = next
        curve = new THREE.CatmullRomCurve3(keys.map((k) => k.pos), false, 'centripetal')
      }
      place()
    },
    render() {
      if (!dirty) return
      dirty = false; rendered = true
      // Hold 24 fps while scrolling: drop resolution, then shadows, if a frame is slow.
      const t0 = performance.now()
      renderer.render(scene, camera)
      const ms = performance.now() - t0
      if (ms > 1000 / 30) {
        slowRenders++
        if (slowRenders > 3 && renderer.getPixelRatio() > 1) { renderer.setPixelRatio(1); api.resize(); slowRenders = 0 }
        else if (slowRenders > 3 && renderer.shadowMap.enabled) {
          renderer.shadowMap.enabled = false
          scene.traverse((o) => { const m = (o as THREE.Mesh).material as THREE.Material | undefined; if (m) m.needsUpdate = true })
          slowRenders = 0
        }
      } else slowRenders = 0
    },
    dispose() {
      renderer.dispose()
      pmrem.dispose()
      scene.traverse((o) => {
        const m = o as THREE.Mesh
        if (m.geometry) m.geometry.dispose()
        const mat = m.material as THREE.MeshStandardMaterial | undefined
        if (mat) { mat.map?.dispose(); mat.dispose() }
      })
    },
  }
  api.resize(); place(); api.render()
  onReady()
  return api
}
