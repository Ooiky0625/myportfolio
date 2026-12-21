import * as THREE from "three"

// A tiny homage to Rhythm of Ages: blocks arrive on the beat, swipe through them in the arrow's direction.
const DIRS = {
  up: { angle: 0, v: [0, -1] },
  down: { angle: Math.PI, v: [0, 1] },
  left: { angle: Math.PI / 2, v: [-1, 0] },
  right: { angle: -Math.PI / 2, v: [1, 0] },
}
const COLORS = [0x5eead4, 0xfb7185]
const ROUND_SECONDS = 40
const BEAT = 0.6
const SPEED = 13

function arrowTexture() {
  const c = document.createElement("canvas")
  c.width = c.height = 128
  const g = c.getContext("2d")
  g.fillStyle = "#ffffff"
  g.beginPath()
  g.moveTo(64, 18)
  g.lineTo(108, 70)
  g.lineTo(80, 70)
  g.lineTo(80, 110)
  g.lineTo(48, 110)
  g.lineTo(48, 70)
  g.lineTo(20, 70)
  g.closePath()
  g.fill()
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

export function mountRhythmGame(host, { onStats, onEnd }) {
  const renderer = new THREE.WebGLRenderer({ antialias: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.setClearColor(0x0c0d0f)
  renderer.domElement.className = "game-canvas"
  host.appendChild(renderer.domElement)

  // swipe trail drawn on a 2D canvas over the scene
  const trail = document.createElement("canvas")
  trail.className = "game-trail"
  host.appendChild(trail)
  const tg = trail.getContext("2d")

  const scene = new THREE.Scene()
  scene.fog = new THREE.Fog(0x0c0d0f, 14, 34)
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100)
  camera.position.set(0, 1.4, 7)
  camera.lookAt(0, 0.6, -6)

  scene.add(new THREE.AmbientLight(0xffffff, 0.55))
  const key = new THREE.DirectionalLight(0xffffff, 1.4)
  key.position.set(3, 6, 6)
  scene.add(key)

  // track
  const grid = new THREE.GridHelper(60, 30, 0x2a2d33, 0x1a1c20)
  grid.position.set(0, -0.9, -20)
  scene.add(grid)

  const boxGeo = new THREE.BoxGeometry(1, 1, 1)
  const halfGeo = new THREE.BoxGeometry(1, 0.5, 1)
  const arrowGeo = new THREE.PlaneGeometry(0.62, 0.62)
  const arrowMat = new THREE.MeshBasicMaterial({ map: arrowTexture(), transparent: true })
  const mats = COLORS.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.35, metalness: 0.1, emissive: c, emissiveIntensity: 0.15 }))

  const blocks = []
  const shards = []
  let score = 0, combo = 0, best = 0, misses = 0
  let elapsed = 0, sinceBeat = BEAT, running = true

  const stats = () => onStats({ score, combo, misses, left: Math.max(0, Math.ceil(ROUND_SECONDS - elapsed)) })

  const spawn = () => {
    const lane = Math.random() < 0.5 ? -1.1 : 1.1
    const dirName = Object.keys(DIRS)[Math.floor(Math.random() * 4)]
    const color = lane < 0 ? 0 : 1
    const mesh = new THREE.Mesh(boxGeo, mats[color])
    const arrow = new THREE.Mesh(arrowGeo, arrowMat)
    arrow.position.z = 0.51
    arrow.rotation.z = DIRS[dirName].angle
    mesh.add(arrow)
    mesh.position.set(lane, 0.6 + (Math.random() < 0.3 ? 1.1 : 0), -32)
    scene.add(mesh)
    blocks.push({ mesh, dir: dirName, color })
  }

  // audio: a short click on each slice (the game is opened by a user action, so audio may start)
  let audio = null
  try { audio = new (window.AudioContext || window.webkitAudioContext)() } catch { /* no audio */ }
  const blip = (good) => {
    if (!audio) return
    const o = audio.createOscillator()
    const g = audio.createGain()
    o.frequency.value = good ? 660 + Math.min(combo, 10) * 30 : 160
    g.gain.setValueAtTime(0.08, audio.currentTime)
    g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.12)
    o.connect(g).connect(audio.destination)
    o.start()
    o.stop(audio.currentTime + 0.13)
  }

  const slice = (b, dx, dy) => {
    scene.remove(b.mesh)
    blocks.splice(blocks.indexOf(b), 1)
    combo += 1
    best = Math.max(best, combo)
    score += 10 * Math.min(1 + Math.floor(combo / 5), 4)
    blip(true)
    const n = new THREE.Vector3(-dy, -dx, 0).normalize()
    for (const s of [1, -1]) {
      const m = new THREE.Mesh(halfGeo, mats[b.color])
      m.position.copy(b.mesh.position).addScaledVector(n, 0.25 * s)
      m.rotation.z = Math.atan2(dy, dx)
      scene.add(m)
      shards.push({ m, vel: n.clone().multiplyScalar(3 * s).add(new THREE.Vector3(0, 1.5, SPEED * 0.4)), spin: (Math.random() - 0.5) * 8, life: 0.8 })
    }
    stats()
  }

  // pointer: a fast move across a block in its arrow direction slices it
  const ray = new THREE.Raycaster()
  const ndc = new THREE.Vector2()
  const points = []
  let lastP = null
  const onMove = (e) => {
    if (!running) return
    const r = renderer.domElement.getBoundingClientRect()
    const x = e.clientX - r.left
    const y = e.clientY - r.top
    points.push({ x, y, t: performance.now() })
    if (lastP) {
      const dx = x - lastP.x
      const dy = y - lastP.y
      const len = Math.hypot(dx, dy)
      if (len > 6) {
        ndc.set((x / r.width) * 2 - 1, -(y / r.height) * 2 + 1)
        ray.setFromCamera(ndc, camera)
        const hits = ray.intersectObjects(blocks.map((b) => b.mesh), false)
        for (const h of hits) {
          const b = blocks.find((bb) => bb.mesh === h.object)
          if (!b || b.mesh.position.z < -9) continue
          const [vx, vy] = DIRS[b.dir].v
          if ((dx * vx + dy * vy) / len > 0.55) slice(b, dx / len, dy / len)
        }
      }
    }
    lastP = { x, y }
  }
  const onLeave = () => (lastP = null)
  renderer.domElement.addEventListener("pointermove", onMove)
  renderer.domElement.addEventListener("pointerleave", onLeave)
  renderer.domElement.style.touchAction = "none"

  const resize = () => {
    const w = host.clientWidth
    const h = host.clientHeight
    renderer.setSize(w, h, false)
    trail.width = w * devicePixelRatio
    trail.height = h * devicePixelRatio
    tg.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0)
    camera.aspect = w / h
    camera.fov = w < 600 ? 70 : 55
    camera.updateProjectionMatrix()
  }
  const ro = new ResizeObserver(resize)
  ro.observe(host)
  resize()

  let raf = 0
  let last = performance.now()
  const tick = (now) => {
    raf = requestAnimationFrame(tick)
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now

    if (running) {
      elapsed += dt
      sinceBeat += dt
      if (sinceBeat >= BEAT && elapsed < ROUND_SECONDS - 2) {
        sinceBeat = 0
        spawn()
      }
      for (const b of [...blocks]) {
        b.mesh.position.z += SPEED * dt
        b.mesh.rotation.y = Math.sin(now / 300 + b.mesh.position.x) * 0.15
        if (b.mesh.position.z > 4) {
          scene.remove(b.mesh)
          blocks.splice(blocks.indexOf(b), 1)
          misses += 1
          combo = 0
          blip(false)
          stats()
        }
      }
      if (elapsed >= ROUND_SECONDS) {
        running = false
        onEnd({ score, best, misses })
      } else if (Math.ceil(ROUND_SECONDS - elapsed) !== Math.ceil(ROUND_SECONDS - elapsed + dt)) {
        stats()
      }
    }

    for (const s of [...shards]) {
      s.life -= dt
      s.vel.y -= 9 * dt
      s.m.position.addScaledVector(s.vel, dt)
      s.m.rotation.x += s.spin * dt
      if (s.life <= 0) {
        scene.remove(s.m)
        shards.splice(shards.indexOf(s), 1)
      }
    }

    renderer.render(scene, camera)

    // fading swipe trail
    const w = host.clientWidth
    const h = host.clientHeight
    tg.clearRect(0, 0, w, h)
    while (points.length && now - points[0].t > 140) points.shift()
    if (points.length > 1) {
      tg.lineCap = "round"
      for (let i = 1; i < points.length; i++) {
        const a = 1 - (now - points[i].t) / 140
        tg.strokeStyle = `rgba(236, 235, 232, ${a * 0.8})`
        tg.lineWidth = 2 + a * 4
        tg.beginPath()
        tg.moveTo(points[i - 1].x, points[i - 1].y)
        tg.lineTo(points[i].x, points[i].y)
        tg.stroke()
      }
    }
  }
  raf = requestAnimationFrame(tick)
  stats()

  return {
    destroy() {
      cancelAnimationFrame(raf)
      ro.disconnect()
      renderer.domElement.removeEventListener("pointermove", onMove)
      renderer.domElement.removeEventListener("pointerleave", onLeave)
      audio?.close?.()
      scene.traverse((o) => {
        o.geometry?.dispose?.()
        if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose())
        else o.material?.dispose?.()
      })
      arrowMat.map?.dispose()
      renderer.dispose()
      renderer.domElement.remove()
      trail.remove()
    },
  }
}
