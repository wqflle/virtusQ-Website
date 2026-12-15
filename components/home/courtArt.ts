// Draws the two hero layers with Canvas 2D:
//  - "court": what you see — a passer on the blue court, drawn as a bold
//    sports pictogram.
//  - "dime":  what Dime sees — the same rep on the orange free zone, as
//    the tracked skeleton with the measurements and the score.
// Both layers share one pose, so stirring the fluid between them reads as
// looking through the player at the data.

type P = [number, number]

// Serve-receive platform, side view facing left, in a 0..1 box.
// Drawn the way sports pictograms are: side-on, straight lines, no detail.
export const POSE: Record<string, P> = {
  head: [0.372, 0.245],
  lSh: [0.425, 0.355], rSh: [0.445, 0.350],
  lEl: [0.330, 0.452], rEl: [0.345, 0.448],
  lWr: [0.228, 0.548], rWr: [0.240, 0.544],
  lHip: [0.560, 0.565], rHip: [0.580, 0.560],
  lKn: [0.392, 0.690], rKn: [0.612, 0.722],
  lAn: [0.420, 0.880], rAn: [0.722, 0.880],
}
const BALL: P = [0.160, 0.505]

const BONES: [string, string][] = [
  ['lSh', 'rSh'], ['lSh', 'lEl'], ['lEl', 'lWr'], ['rSh', 'rEl'], ['rEl', 'rWr'],
  ['lSh', 'lHip'], ['rSh', 'rHip'], ['lHip', 'rHip'],
  ['lHip', 'lKn'], ['lKn', 'lAn'], ['rHip', 'rKn'], ['rKn', 'rAn'],
]

export const COLORS = {
  court: '#13306E',
  courtDeep: '#101114', // Dime ink
  zone: '#FF5B1F',
  line: '#F3EFE6', // Dime chalk
}

export type Frame = { x: number; y: number; s: number } // figure box in px

export function figureBox(w: number, h: number): Frame {
  // Desktop: figure sits right of the headline. Mobile: below it.
  if (w >= 900) {
    const s = Math.min(h * 0.86, w * 0.46)
    return { x: w - s * 0.95, y: h - s * 0.97, s }
  }
  const s = Math.min(w * 1.05, h * 0.52)
  return { x: (w - s) / 2 + s * 0.06, y: h - s * 0.97, s }
}

function pt(f: Frame, p: P): P {
  return [f.x + p[0] * f.s, f.y + p[1] * f.s]
}

function courtLines(ctx: CanvasRenderingContext2D, w: number, h: number, f: Frame, color: string) {
  const lw = Math.max(5, f.s * 0.012)
  ctx.strokeStyle = color
  ctx.lineWidth = lw
  ctx.lineCap = 'butt'
  // Floor line under the feet, an attack line further up court, and the sideline.
  const floorY = f.y + f.s * 0.9
  ctx.beginPath(); ctx.moveTo(0, floorY); ctx.lineTo(w, floorY); ctx.stroke()
  const sideX = f.x + f.s * 0.86
  ctx.beginPath(); ctx.moveTo(sideX, 0); ctx.lineTo(sideX, h); ctx.stroke()
}

function ball(ctx: CanvasRenderingContext2D, f: Frame, fill: string, seam: string) {
  const [bx, by] = pt(f, BALL)
  const r = f.s * 0.058
  ctx.fillStyle = fill
  ctx.beginPath(); ctx.arc(bx, by, r, 0, Math.PI * 2); ctx.fill()
  ctx.strokeStyle = seam
  ctx.lineWidth = Math.max(2, r * 0.12)
  ctx.beginPath(); ctx.arc(bx - r * 0.9, by - r * 0.2, r * 1.05, -0.7, 0.75); ctx.stroke()
  ctx.beginPath(); ctx.arc(bx + r * 0.2, by + r * 1.15, r * 1.1, -2.35, -0.85); ctx.stroke()
  ctx.beginPath(); ctx.arc(bx + r * 0.95, by - r * 0.55, r * 0.95, 2.0, 3.6); ctx.stroke()
}

export function drawCourtLayer(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const f = figureBox(w, h)
  ctx.fillStyle = COLORS.court
  ctx.fillRect(0, 0, w, h)
  courtLines(ctx, w, h, f, 'rgba(255,255,255,0.9)')

  // Pictogram figure: thick round-capped limbs, one solid colour.
  const limb = f.s * 0.058
  ctx.strokeStyle = COLORS.line
  ctx.fillStyle = COLORS.line
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'

  // Torso as a filled quad so it reads as a body, not a stick.
  const q = ['lSh', 'rSh', 'rHip', 'lHip'].map((k) => pt(f, POSE[k]))
  ctx.beginPath(); ctx.moveTo(...q[0]); q.slice(1).forEach((p) => ctx.lineTo(...p)); ctx.closePath()
  ctx.lineWidth = limb; ctx.stroke(); ctx.fill()

  ctx.lineWidth = limb
  for (const [a, b] of BONES) {
    if ((a === 'lSh' && b === 'rSh') || (a === 'lHip' && b === 'rHip')) continue
    const [x1, y1] = pt(f, POSE[a]); const [x2, y2] = pt(f, POSE[b])
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke()
  }
  const [hx, hy] = pt(f, POSE.head)
  ctx.beginPath(); ctx.arc(hx, hy, f.s * 0.047, 0, Math.PI * 2); ctx.fill()

  ball(ctx, f, COLORS.zone, COLORS.court)
}

function angleAt(a: P, b: P, c: P) {
  const v1 = [a[0] - b[0], a[1] - b[1]], v2 = [c[0] - b[0], c[1] - b[1]]
  const d = (v1[0] * v2[0] + v1[1] * v2[1]) / (Math.hypot(v1[0], v1[1]) * Math.hypot(v2[0], v2[1]))
  return Math.acos(Math.max(-1, Math.min(1, d)))
}

export function drawDimeLayer(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const f = figureBox(w, h)
  ctx.fillStyle = COLORS.zone
  ctx.fillRect(0, 0, w, h)
  courtLines(ctx, w, h, f, 'rgba(16,17,20,0.5)')

  const ink = COLORS.courtDeep
  const thin = Math.max(2, f.s * 0.006)
  ctx.lineCap = 'round'

  // Platform line: forearms extended out to the ball.
  const [w1x, w1y] = pt(f, POSE.lWr), [e1x, e1y] = pt(f, POSE.lEl)
  const [bx, by] = pt(f, BALL)
  ctx.setLineDash([thin * 3, thin * 3])
  ctx.strokeStyle = 'rgba(16,17,20,0.7)'; ctx.lineWidth = thin
  ctx.beginPath(); ctx.moveTo(e1x, e1y); ctx.lineTo(w1x + (w1x - e1x) * 0.9, w1y + (w1y - e1y) * 0.9); ctx.stroke()
  ctx.setLineDash([])

  // Skeleton.
  ctx.strokeStyle = ink; ctx.lineWidth = thin * 1.4
  for (const [a, b] of BONES) {
    const [x1, y1] = pt(f, POSE[a]); const [x2, y2] = pt(f, POSE[b])
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke()
  }
  const [hx, hy] = pt(f, POSE.head)
  ctx.beginPath(); ctx.arc(hx, hy, f.s * 0.05, 0, Math.PI * 2); ctx.stroke()

  // Knee angle arc + reading.
  const kn = pt(f, POSE.lKn), hp = pt(f, POSE.lHip), an = pt(f, POSE.lAn)
  const a1 = Math.atan2(hp[1] - kn[1], hp[0] - kn[0])
  const a2 = Math.atan2(an[1] - kn[1], an[0] - kn[0])
  const deg = Math.round((angleAt(hp, kn, an) * 180) / Math.PI)
  ctx.strokeStyle = COLORS.line; ctx.lineWidth = thin * 1.6
  ctx.beginPath(); ctx.arc(kn[0], kn[1], f.s * 0.06, Math.min(a1, a2), Math.max(a1, a2)); ctx.stroke()

  // Joints: white dots ringed in ink (17-point tracking).
  const r = Math.max(4, f.s * 0.011)
  for (const k of Object.keys(POSE)) {
    if (k === 'head') continue
    const [x, y] = pt(f, POSE[k])
    ctx.fillStyle = COLORS.line; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill()
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(1.5, r * 0.35); ctx.stroke()
  }

  // Ball outline + contact ring.
  ctx.strokeStyle = ink; ctx.lineWidth = thin
  ctx.beginPath(); ctx.arc(bx, by, f.s * 0.058, 0, Math.PI * 2); ctx.stroke()

  // Readouts, set in the site face.
  const fs = Math.max(13, f.s * 0.028)
  const face = "'Archivo Variable', system-ui, sans-serif"
  const c2 = ctx as CanvasRenderingContext2D & { fontStretch?: string }
  ctx.fillStyle = ink
  ctx.textBaseline = 'alphabetic'
  ctx.font = `700 ${fs}px ${face}`
  ctx.fillText(`Knee bend ${180 - deg}°`, kn[0] - f.s * 0.2, kn[1] + f.s * 0.075)
  const plat = Math.round((Math.atan2(w1y - e1y, e1x - w1x) * 180) / Math.PI)
  ctx.fillText(`Platform ${plat}°`, w1x - f.s * 0.12, w1y + f.s * 0.1)

  // Score block, up and right of the player, kept on screen.
  ctx.font = `800 ${f.s * 0.16}px ${face}`
  c2.fontStretch = 'expanded'
  const label1 = 'Serve receive', label2 = 'Fix: hands together sooner'
  const scoreW = ctx.measureText('86').width
  ctx.font = `700 ${fs}px ${face}`
  c2.fontStretch = 'normal'
  const textW = Math.max(scoreW, ctx.measureText(label2).width)
  // Keep the readout clear of the sideline and the screen edge.
  const sideX = f.x + f.s * 0.86
  const sx = Math.min(f.x + f.s * 0.6, sideX - textW - f.s * 0.03, w - textW - Math.max(20, w * 0.03))
  const sy = f.y + f.s * 0.2
  ctx.font = `800 ${f.s * 0.16}px ${face}`
  c2.fontStretch = 'expanded'
  ctx.fillStyle = COLORS.line
  ctx.fillText('86', sx, sy)
  c2.fontStretch = 'normal'
  ctx.font = `700 ${fs}px ${face}`
  ctx.fillStyle = ink
  ctx.fillText(label1, sx, sy + fs * 1.5)
  ctx.fillText(label2, sx, sy + fs * 2.85)
}
