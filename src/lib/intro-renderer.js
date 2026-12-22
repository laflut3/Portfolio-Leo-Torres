// Adapted from the user-supplied intro-lt.html. Colors converted to grayscale.

'use strict'
const { sin, cos, PI, hypot, max, min, pow } = Math
const tau = PI * 2
const clamp = (x) => min(1, max(0, x))
function smooth(a, b, t) {
  const x = clamp((t - a) / (b - a))
  return x * x * (3 - 2 * x)
}
const unit = ([x, y, z]) => {
  const k = 1 / hypot(x, y, z)
  return [x * k, y * k, z * k]
}
const mid = (a, b) => unit([a[0] + b[0], a[1] + b[1], a[2] + b[2]])
function rotation(yaw, pitch, roll) {
  const cy = cos(yaw),
    sy = sin(yaw),
    cx = cos(pitch),
    sx = sin(pitch),
    cz = cos(roll),
    sz = sin(roll)
  return ([x, y, z]) => {
    const u = x * cy + z * sy,
      v = z * cy - x * sy,
      w = y * cx - v * sx
    return [cz * u - sz * w, sz * u + cz * w, v * cx + y * sx]
  }
}
// Subdivide an icosahedron, sharing the vertices along neighbouring faces.
function geodesic() {
  const f = (1 + Math.sqrt(5)) / 2
  const verts = [],
    edges = [],
    faces = []
  const ids = new Map(),
    seen = new Set()
  const id = (p) => {
    const k = p.map((v) => v.toFixed(5)).join(',')
    if (!ids.has(k)) {
      ids.set(k, verts.length)
      verts.push(p)
    }
    return ids.get(k)
  }
  const split = (a, b, c, depth) => {
    if (depth) {
      const u = mid(a, b),
        v = mid(b, c),
        w = mid(c, a)
      split(a, u, w, depth - 1)
      split(u, b, v, depth - 1)
      split(w, v, c, depth - 1)
      split(u, v, w, depth - 1)
      return
    }
    const face = [id(a), id(b), id(c)]
    faces.push(face)
    for (let i = 0; i < 3; i++) {
      const m = face[i],
        n = face[(i + 1) % 3],
        k = min(m, n) + '/' + max(m, n)
      if (!seen.has(k)) {
        seen.add(k)
        edges.push([m, n])
      }
    }
  }
  const points = []
  for (const a of [-1, 1])
    for (const b of [-f, f]) points.push([0, a, b], [a, b, 0], [b, 0, a])
  const near = (a, b) => hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 2.01
  points.forEach((a, i) =>
    points.slice(i + 1).forEach((b, j) => {
      if (near(a, b))
        for (const c of points.slice(i + j + 2))
          if (near(a, c) && near(b, c)) split(unit(a), unit(b), unit(c), 2)
    }),
  )
  return { verts, edges, faces }
}
const mesh = geodesic()
let seed = 127
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
const stars = Array.from({ length: 235 }, () => [
  rand() * 2 - 1,
  rand() * 2 - 1,
  rand(),
  rand() * tau,
])
// Outlines from the two paths of the graphite and steel LT.
const outline = [
  [0, 0],
  [14, 0],
  [14, 37],
]
function corner(a, b, d) {
  const p = outline[outline.length - 1]
  for (let i = 1; i <= 16; i++) {
    const t = i / 16,
      s = 1 - t
    const at = (k) =>
      s * s * s * p[k] +
      3 * s * s * t * a[k] +
      3 * s * t * t * b[k] +
      t * t * t * d[k]
    outline.push([at(0), at(1)])
  }
}
corner([14, 43.1], [17.9, 47], [24, 47])
outline.push([64, 47], [54.9, 60], [20, 60])
corner([8.4, 60], [0, 51.6], [0, 40])
const tee = [
  [18, 0],
  [64, 0],
  [55.6, 12],
  [44, 12],
  [44, 41],
  [31, 41],
  [31, 12],
  [18, 12],
]
const duration = 3.65
function paintIntro(ctx, time, name, label) {
  const W = ctx.canvas.width,
    H = ctx.canvas.height,
    size = min(H, W / 0.91),
    scale = size / 1000
  const width = W / scale,
    height = H / scale,
    t = min(duration, max(0, time))
  const settle = smooth(0.35, 1.82, t),
    exit = smooth(2.94, 3.54, t)
  const drift = pow(1 - clamp(t / 1.76), 3)
  const cy = 142 * drift - 124 * settle,
    cx = 170 * drift
  const radius =
    (182 + 476 * drift + 33 * (1 - settle) - 4 * t) * (1 + exit * 1.1)
  const opacity = 1 - smooth(3, 3.48, t)
  ctx.setTransform(scale, 0, 0, scale, W / 2, H / 2)
  ctx.globalAlpha = 1
  ctx.fillStyle = '#171717'
  ctx.fillRect(-width / 2, -height / 2, width, height)
  function disk(x, y, r, col, alpha = 1) {
    ctx.globalAlpha = clamp(alpha)
    ctx.fillStyle = col
    ctx.beginPath()
    ctx.arc(x, y, r, 0, tau)
    ctx.fill()
  }
  const stops = (g, colors) => {
    for (const [offset, color] of colors) g.addColorStop(offset, color)
    return g
  }
  function halo(x, y, r, color, alpha) {
    if (alpha < 0.002) return
    const g = stops(ctx.createRadialGradient(x, y, 0, x, y, r), [
      [0, color],
      [0.33, color + '68'],
      [0.68, color + '19'],
      [1, color + '00'],
    ])
    disk(x, y, r, g, alpha)
  }
  function line(a, b, x, y, w, col, alpha) {
    ctx.globalAlpha = clamp(alpha)
    ctx.strokeStyle = col
    ctx.lineWidth = w
    ctx.beginPath()
    ctx.moveTo(a, b)
    ctx.lineTo(x, y)
    ctx.stroke()
  }
  function poly(points, color, alpha) {
    ctx.beginPath()
    for (const [x, y] of points) ctx.lineTo(x, y)
    ctx.closePath()
    ctx.fillStyle = color
    ctx.globalAlpha = clamp(alpha)
    ctx.fill()
  }
  function flare(x, y, gain, k) {
    halo(x, y, 48 * k, '#a5a5a5', 0.37 * gain)
    halo(x, y, 13 * k, '#cecece', gain)
    disk(x, y, 2.9 * k, '#ffffff', gain)
    const streak = stops(
      ctx.createLinearGradient(x - 46 * k, y, x + 46 * k, y),
      [
        [0, '#cccccc00'],
        [0.5, '#f1f1f1'],
        [1, '#cccccc00'],
      ],
    )
    line(x - 46 * k, y, x + 46 * k, y, 0.84 * k, streak, gain * 0.68)
  }
  halo(0, cy, 880, '#464646', 0.37 * opacity)
  halo(-320 + cx, cy - 235, 650, '#535353', 0.23 * opacity)
  ctx.save()
  ctx.translate(cx, cy)
  const zoom = 1 + drift * 0.72 + exit * 0.54
  for (const [u, v, z, a] of stars) {
    const x =
      (u * max(width * 0.55, 720) - cx * 0.85) * pow(zoom, z) + t * 8 * z
    const y =
      (v * max(height * 0.57, 800) - cy * 0.48) * pow(zoom, z) - t * 3 * z
    const bright = (0.16 + 0.38 * z) * (0.72 + 0.28 * sin(t * 2 + a)) * opacity
    if (z > 0.95) halo(x, y, 7, '#cbcbcb', bright * 0.55)
    disk(x, y, 0.5 + z * z * 1.05, '#dadada', bright)
  }
  const lightAngle = -2.56 + 0.43 * t
  const lx = cos(lightAngle),
    ly = sin(lightAngle)
  const planet = opacity * (1 - 0.55 * smooth(1.1, 2.45, t))
  halo(0, 0, radius * 1.85, '#868686', 0.42 * planet)
  halo(lx * radius, ly * radius, radius * 0.86, '#9a9a9a', 0.44 * planet)
  const orbitScale = 1 + 0.88 * drift + pow(exit, 2) * 2.65
  const rings = [
    [381, 0.31 + 0.28 * cos(t * 1.6), -0.41 + 0.105 * t, 0.95 + t * 2.35],
    [315, 0.42 + 0.21 * sin(t * 1.5), 0.73 - 0.19 * t, 3.6 - t * 2.04],
    [261, 0.82 + 0.14 * sin(t * 1.75), -1.22 + t * 0.41, 4.4 + t * 1.73],
  ]
  function orbit(front) {
    rings.forEach(([base, tilt, roll, phase], j) => {
      const r = base * orbitScale,
        turn = rotation(0, PI / 2 - tilt, roll)
      const point = (a) => turn([r * cos(a), r * sin(a), 0])
      const ink = j === 0 ? '#e9e9e9' : j === 1 ? '#b1b1b1' : '#aeaeae'
      const gain = opacity * (1 - 0.14 * settle) * (j === 2 ? 0.65 : 1)
      const first = front ? 0 : PI
      let p = point(first)
      for (let i = 1; i <= 132; i++) {
        const a = first + (i * PI) / 132,
          q = point(a)
        const depth = (q[2] / r + 1) * 0.5
        const tail = ((phase - a) * (j === 1 ? -1 : 1) + tau * 8) % tau
        const power =
          0.15 +
          0.25 * depth +
          0.14 * (0.5 + 0.5 * cos(3 * a + t)) +
          0.65 * Math.exp(-tail * 2)
        line(p[0], p[1], q[0], q[1], 1.05 + depth * 1.14, ink, power * gain)
        p = q
      }
      const [x, y, z] = point(phase)
      if (z >= 0 === front)
        flare(x, y, gain * (front ? 1 : 0.73), j === 0 ? 1.26 : 0.86)
    })
  }
  orbit(false)
  // Layer a moving softbox, the triangular shell and grazing rim light.
  const R = radius
  const base = stops(
    ctx.createRadialGradient(lx * R * 0.59, ly * R * 0.59, 0, 0, 0, R),
    [
      [0, '#3e3e3e'],
      [0.46, '#242424'],
      [0.8, '#111111'],
      [0.96, '#1d1d1d'],
      [1, '#555555'],
    ],
  )
  disk(0, 0, R, base, opacity)
  const shade = stops(
    ctx.createLinearGradient(lx * R, ly * R, -lx * R, -ly * R),
    [
      [0, '#f2f2f2'],
      [0.024, '#a7a7a7'],
      [0.098, '#575757'],
      [0.32, '#24242488'],
      [0.6, '#0d0d0dbb'],
      [0.92, '#0c0c0c'],
      [1, '#282828'],
    ],
  )
  disk(0, 0, R, shade, planet)
  const turn = rotation(
    0.24 + t * 0.56 - 0.62 * drift,
    0.22 + 0.12 * t,
    t * 0.14,
  )
  const points = mesh.verts.map((p) => turn(p).map((v) => v * R * 1.014))
  const intensity = planet * (1 - smooth(0.7, 1.9, t) * 0.65)
  for (const [a, b, c] of mesh.faces) {
    const u = points[a],
      v = points[b],
      w = points[c]
    if (u[2] + v[2] + w[2] < 0) continue
    const lum = clamp(((u[0] * lx + u[1] * ly) / R) * 0.45 + 0.55)
    poly(
      [u, v, w],
      a % 2 ? '#d3d3d3' : '#0a0a0a',
      (intensity * (0.025 + 0.09 * lum) * (b % 7)) / 6,
    )
  }
  for (const [a, b] of mesh.edges) {
    const [x, y, z] = points[a],
      q = points[b]
    if (z + q[2] < 0) continue
    const lit = clamp(((x * lx + y * ly) / R) * 0.5 + 0.5)
    line(x, y, q[0], q[1], 0.96, '#d6d6d6', intensity * (0.12 + 0.34 * lit))
  }
  points.forEach(([x, y, z], i) => {
    if (z < 0) return
    if (i % 17 === 2) flare(x, y, intensity * (0.6 + 0.4 * sin(4 * t + i)), 0.9)
    else disk(x, y, 1.42, '#ededed', intensity * (i % 3 === 0 ? 0.9 : 0.48))
  })
  const edge = stops(
    ctx.createLinearGradient(lx * R, ly * R, -lx * R, -ly * R),
    [
      [0, '#f9f9f9'],
      [0.3, '#bfbfbf80'],
      [0.7, '#75757522'],
      [1, '#bfbfbf90'],
    ],
  )
  ctx.globalAlpha = planet
  ctx.lineWidth = 1.6
  ctx.strokeStyle = edge
  ctx.beginPath()
  ctx.arc(0, 0, R, 0, tau)
  ctx.stroke()
  flare(lx * R, ly * R, planet, 1.85)
  orbit(true)
  halo(0, 0, R * 1.32, '#101010', 0.74 * settle * opacity)
  // Extruded letters. Front faces, visible side quads and glancing highlights.
  function letter(coords, isT) {
    const sign = isT ? 1 : -1
    const u = smooth(isT ? 0.68 : 0.54, isT ? 1.86 : 1.75, t)
    const appear = smooth(0, 0.5, u) * opacity
    if (appear < 0.001) return
    const h = (1 - u) ** 2
    const rot = rotation(
      sign * (1.34 * h + 0.12 * (1 - u)) +
        0.09 * sin(2.12 * t) * sin(PI * smooth(1.35, 2.95, t)),
      sign * 0.52 * h - 0.06 * (1 - u),
      sign * 0.34 * h,
    )
    const k = 3.53 + 1.3 * h + exit * 1.35
    const layer = (depth) =>
      coords.map(([x, y]) => {
        const p = rot([(x - 32) * k, (y - 30) * k, depth * k])
        return [p[0] + sign * h * 141, p[1] - sign * h * 58, p[2]]
      })
    const face = layer(0),
      back = layer(-7)
    const top = isT ? '#eaeaea' : '#ffffff'
    const side = stops(ctx.createLinearGradient(-90, -120, 70, 130), [
      [0, '#262626'],
      [0.24, '#8a8a8a'],
      [0.37, '#323232'],
      [0.63, '#141414'],
      [0.91, '#717171'],
      [1, '#212121'],
    ])
    for (let i = 0; i < face.length; i++) {
      const j = (i + 1) % face.length,
        a = face[i],
        b = face[j],
        c = back[i]
      if ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) >= 0)
        continue
      poly([a, b, back[j], c], side, appear)
      line(c[0], c[1], back[j][0], back[j][1], 0.9, '#c1c1c1', appear * 0.53)
    }
    const shine = -285 + 565 * smooth(1.15, 2.42, t)
    const front = stops(
      ctx.createLinearGradient(-120, -135, 80, 138),
      isT
        ? [
            [0, '#f6f6f6'],
            [0.28, '#d5d5d5'],
            [0.63, '#a2a2a2'],
            [1, '#777777'],
          ]
        : [
            [0, '#ffffff'],
            [0.33, '#f5f5f5'],
            [0.7, '#d5d5d5'],
            [1, '#ffffff'],
          ],
    )
    poly(face, front, appear)
    const gloss = stops(
      ctx.createLinearGradient(shine - 105, 52, shine + 105, -52),
      [
        [0, '#ffffff00'],
        [0.45, '#ffffff35'],
        [0.54, '#ffffffad'],
        [0.7, '#ffffff20'],
        [1, '#ffffff00'],
      ],
    )
    poly(face, gloss, appear)
    ctx.lineWidth = 1.6
    ctx.strokeStyle = top
    ctx.globalAlpha = appear * 0.78
    ctx.stroke()
  }
  letter(tee, true)
  letter(outline, false)
  ctx.restore()
  // The text stays separate from the model so that both translations fit.
  const textOpacity = 1 - smooth(2.94, 3.24, t)
  const baseY = 222
  function caption(value, fontSize, spacing, y, alpha, col, weight, limit) {
    if (alpha < 0.001) return
    ctx.save()
    ctx.font =
      weight + ' ' + fontSize + 'px "Geist Variable", Inter, Arial, sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'alphabetic'
    ctx.letterSpacing = spacing + 'px'
    const ratio = min(1, limit / ctx.measureText(value).width)
    ctx.scale(ratio, ratio)
    ctx.globalAlpha = alpha
    ctx.fillStyle = col
    ctx.fillText(value, 0, y / ratio)
    ctx.restore()
  }
  const main = smooth(1.18, 1.9, t),
    sub = smooth(1.51, 2.08, t)
  caption(
    name,
    104,
    -6,
    baseY + 35 * (1 - main) - exit * 12,
    main * textOpacity,
    '#f6f6f6',
    700,
    760,
  )
  caption(
    label.toUpperCase(),
    width < 1160 ? 23 : 19,
    width < 1160 ? 4.1 : 3.85,
    baseY + 60 + 21 * (1 - sub) - exit * 6,
    sub * textOpacity,
    '#bebebe',
    500,
    780,
  )
  const length = 109 * (1 - smooth(2.91, 3.25, t))
  if (length > 0.1) {
    const progress = smooth(0.94, 3.04, t)
    line(-length, baseY + 109, length, baseY + 109, 1.4, '#838383', sub * 0.46)
    line(
      -length,
      baseY + 109,
      length * (2 * progress - 1),
      baseY + 109,
      1.8,
      '#d6d6d6',
      sub * 0.94,
    )
  }
  ctx.globalAlpha = 1
}
// Both the React overlay and the standalone preview use this clock.
export function startIntro(canvas, name, label, onComplete) {
  const ctx = canvas.getContext('2d', { alpha: false })
  if (!ctx) {
    onComplete()
    return () => undefined
  }
  let frame = 0,
    stopped = false
  const resize = () => {
    const w = Math.max(1, canvas.clientWidth),
      h = Math.max(1, canvas.clientHeight)
    const density = Math.min(
      1.5,
      window.devicePixelRatio || 1,
      Math.sqrt(1500000 / (w * h)),
    )
    canvas.width = Math.max(1, Math.round(w * density))
    canvas.height = Math.max(1, Math.round(h * density))
  }
  const cancel = () => {
    stopped = true
    cancelAnimationFrame(frame)
    window.removeEventListener('resize', resize)
  }
  const finish = () => {
    if (stopped) return
    cancel()
    onComplete()
  }
  resize()
  window.addEventListener('resize', resize)
  const start = performance.now()
  const tick = (now) => {
    if (stopped) return
    const elapsed = Math.max(0, (now - start) / 1000)
    if (elapsed >= duration) {
      finish()
      return
    }
    try {
      paintIntro(ctx, elapsed, name, label)
      canvas.style.opacity = String(1 - smooth(3.21, duration, elapsed))
    } catch {
      finish()
      return
    }
    frame = requestAnimationFrame(tick)
  }
  tick(start)
  return cancel
}
