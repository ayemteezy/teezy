const {
  Cam,
  clamp,
  facing,
  fit,
  open,
  prism,
  proj,
  rings,
  tdone,
  tset,
  tval,
  tween,
  mk,
  pointer,
  put,
  register,
  disposer,
  solid,
} = HL

const PAPER_W = 136,
  PAPER_H = 72
const BAR_X = [38, 72, 106],
  BAR_Y = 34,
  BAR_H = [14, 22, 30]
const BAR_W = 15,
  BAR_D = 13,
  BAR_LIFT = 18
const REST_ARCH = 10,
  HOVER_ARCH = 30,
  WAVE_STEPS = 28
const SEQUENCE_STEP = 450,
  MAX_INTENSITY = 1.35

function mount({ stage, svg, read }, value) {
  const bag = disposer()
  const C = Cam(45, 0.5, 1.55)
  fit(
    C,
    [
      [-7, -7, -3],
      [PAPER_W + 7, PAPER_H + 7, -3],
      [-7, PAPER_H + 7, -3],
      [PAPER_W + 7, -7, -3],
      [BAR_X[2] + BAR_W, BAR_Y + BAR_D, BAR_H[2] + BAR_LIFT * MAX_INTENSITY],
      [BAR_X[1] + BAR_W / 2, PAPER_H, HOVER_ARCH * MAX_INTENSITY],
    ],
    200,
    166,
  )
  const P = proj(C),
    front = facing(C)
  const g = mk('g', {}, svg)
  const [paper, paperCrease] = rings(-5, -5, PAPER_W + 5, PAPER_H + 5, 5, 1.8)
  put(solid(g), prism(P, front, paper, paperCrease, -3, 0))
  const wave = mk('path', { class: 'hi' }, g)

  const columns = BAR_X.map((x, i) => {
    const [ring, inner] = rings(x, BAR_Y, x + BAR_W, BAR_Y + BAR_D, 2.8, 1)
    return {
      i,
      x,
      ring,
      inner,
      lift: tween(0),
      shape: solid(g),
      drawn: NaN,
    }
  })
  const waveLift = tween(REST_ARCH)
  const waveCentre = tween(0.5)
  let intensity = value,
    hovered = false,
    sequenceStart = null,
    phase = -1,
    drawnWave = ''

  function drawColumn(column, now) {
    const lift = tval(column.lift, now)
    if (lift === column.drawn) return
    column.drawn = lift
    put(column.shape, prism(P, front, column.ring, column.inner, 0, BAR_H[column.i] + lift))
  }

  function drawWave(now) {
    const height = tval(waveLift, now)
    const centre = tval(waveCentre, now)
    const key = `${height}:${centre}`
    if (key === drawnWave) return
    drawnWave = key
    const points = []
    for (let i = 0; i <= WAVE_STEPS; i++) {
      const t = i / WAVE_STEPS
      const arch = Math.exp(-(((t - centre) / 0.28) ** 2))
      points.push(P(9 + t * (PAPER_W - 18), 8, 0.4 + height * arch))
    }
    wave.setAttribute('d', open(points))
  }

  const B = register(stage, (_dt, now) => {
    let moving = !tdone(waveLift, now) || !tdone(waveCentre, now)
    columns.forEach((column) => {
      if (!tdone(column.lift, now)) moving = true
      drawColumn(column, now)
    })
    if (hovered && sequenceStart !== null) {
      const nextPhase = Math.min(
        columns.length - 1,
        Math.floor((now - sequenceStart) / SEQUENCE_STEP),
      )
      if (nextPhase !== phase) {
        phase = nextPhase
        read.textContent = `W${phase + 1}`
      }
    }
    drawWave(now)
    return moving
  })
  bag.add(B.unregister)

  function setHovered(next) {
    if (next === hovered) return
    hovered = next
    const now = performance.now()
    if (hovered) {
      sequenceStart = now
      phase = 0
      read.textContent = 'W1'
      columns.forEach((column) => {
        tset(column.lift, BAR_LIFT * intensity, now, column.i * SEQUENCE_STEP)
      })
    } else {
      sequenceStart = null
      phase = -1
      read.textContent = 'rest'
      columns.forEach((column) => tset(column.lift, 0, now, 0))
    }
    tset(waveLift, (hovered ? HOVER_ARCH : REST_ARCH) * intensity, now, 0)
    tset(waveCentre, 0.5, now, 0)
    B.wake()
  }

  bag.add(
    pointer(stage, {
      move: () => setHovered(true),
      leave: () => setHovered(false),
    }),
  )
  bag.add(() => svg.replaceChildren())

  return {
    set: (next) => {
      intensity = clamp(next, 0.65, MAX_INTENSITY)
      const now = performance.now()
      columns.forEach((column) => {
        tset(
          column.lift,
          hovered ? BAR_LIFT * intensity : 0,
          now,
          hovered ? column.i * SEQUENCE_STEP : 0,
        )
      })
      tset(waveLift, (hovered ? HOVER_ARCH : REST_ARCH) * intensity, now, 0)
      B.wake()
    },
    destroy: bag.dispose,
  }
}

hairline({
  name: 'receipt',
  means: "Hover over the receipt to lift its three bars in sequence and arch the paper's wave.",
  rules: [1, 2, 3, 4, 5, 8, 9],
  range: [0.65, 1, 1.35],
  tour: [[132, 132], [200, 164], [268, 132], null],
  mount,
})
