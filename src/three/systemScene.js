import * as THREE from "three"

const C = {
  node: 0x16181c,
  edge: 0x5c5f66,
  edgeDim: 0x34373d,
  accent: 0x5eead4,
  text: 0xecebe8,
}

// Mounts the flow graph into `host`. Labels are HTML (crisp text), positioned from 3D each frame.
export function mountSystemScene(host, { nodes, edges, onSelect, reduceMotion }) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.domElement.className = "flow-canvas"
  host.appendChild(renderer.domElement)

  const labelLayer = document.createElement("div")
  labelLayer.className = "flow-labels"
  host.appendChild(labelLayer)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100)
  camera.position.set(0, 0.6, 19)

  const world = new THREE.Group()
  scene.add(world)

  // on narrow (portrait) screens, lay the chain out top-to-bottom instead of left-to-right
  const vertical = host.clientWidth < 640
  const place = ([x, y, z]) => (vertical ? [y * 1.5, -x * 0.95, z] : [x, y, z])

  // nodes
  const byId = new Map()
  const boxGeo = new THREE.BoxGeometry(1.5, 0.75, 0.75)
  const edgeGeo = new THREE.EdgesGeometry(boxGeo)
  for (const n of nodes) {
    const body = new THREE.Mesh(boxGeo, new THREE.MeshBasicMaterial({ color: C.node, transparent: true, opacity: 0.92 }))
    const outline = new THREE.LineSegments(edgeGeo, new THREE.LineBasicMaterial({ color: n.kind === "edge" ? C.edgeDim : C.edge }))
    const g = new THREE.Group()
    g.add(body, outline)
    g.position.set(...place(n.pos))
    body.userData.id = n.id
    world.add(g)

    const label = document.createElement("span")
    label.className = "flow-label"
    label.textContent = n.label
    labelLayer.appendChild(label)

    byId.set(n.id, { node: n, group: g, body, outline, label })
  }

  // edges as gentle arcs, each with a travelling packet
  const links = edges.map(([a, b, opt = {}]) => {
    const pa = byId.get(a).group.position
    const pb = byId.get(b).group.position
    const mid = pa.clone().add(pb).multiplyScalar(0.5)
    mid.z += 1.2
    const curve = new THREE.QuadraticBezierCurve3(pa.clone(), mid, pb.clone())
    const line = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(curve.getPoints(32)),
      opt.rpc
        ? new THREE.LineDashedMaterial({ color: C.edge, dashSize: 0.28, gapSize: 0.18 })
        : new THREE.LineBasicMaterial({ color: C.edgeDim }),
    )
    if (opt.rpc) line.computeLineDistances()
    world.add(line)
    const packet = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 12), new THREE.MeshBasicMaterial({ color: C.accent }))
    world.add(packet)
    let tag = null
    if (opt.rpc) {
      tag = document.createElement("span")
      tag.className = "flow-label flow-tag"
      tag.textContent = "RPC"
      labelLayer.appendChild(tag)
    }
    return { a, b, curve, line, packet, tag, rpc: !!opt.rpc, t: Math.random() }
  })

  // selection
  let selected = null
  const select = (id) => {
    selected = id
    for (const { node, outline, label } of byId.values()) {
      const on = node.id === id
      outline.material.color.setHex(on ? C.accent : node.kind === "edge" ? C.edgeDim : C.edge)
      label.classList.toggle("is-on", on)
    }
    for (const l of links) {
      const on = l.a === id || l.b === id
      l.line.material.color.setHex(on ? C.accent : l.rpc ? C.edge : C.edgeDim)
    }
  }

  // drag to rotate, click to select
  const HOME_YAW = vertical ? -0.22 : -0.32, HOME_PITCH = vertical ? 0.1 : 0.16
  let yaw = HOME_YAW, pitch = HOME_PITCH
  let dragging = false, moved = 0, lastX = 0, lastY = 0
  const ray = new THREE.Raycaster()
  const ndc = new THREE.Vector2()
  const bodies = [...byId.values()].map((v) => v.body)

  const pick = (e) => {
    const r = renderer.domElement.getBoundingClientRect()
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1)
    ray.setFromCamera(ndc, camera)
    return ray.intersectObjects(bodies)[0]?.object.userData.id
  }
  const onDown = (e) => {
    dragging = true
    moved = 0
    lastX = e.clientX
    lastY = e.clientY
    renderer.domElement.setPointerCapture(e.pointerId)
  }
  const onMove = (e) => {
    if (dragging) {
      const dx = e.clientX - lastX
      const dy = e.clientY - lastY
      moved += Math.abs(dx) + Math.abs(dy)
      yaw = Math.max(-1.1, Math.min(0.5, yaw + dx * 0.0035))
      pitch = Math.max(-0.35, Math.min(0.55, pitch + dy * 0.003))
      lastX = e.clientX
      lastY = e.clientY
    } else {
      renderer.domElement.style.cursor = pick(e) ? "pointer" : "grab"
    }
  }
  const onUp = (e) => {
    dragging = false
    if (moved < 6) {
      const id = pick(e)
      if (id) onSelect(id)
    }
  }
  renderer.domElement.addEventListener("pointerdown", onDown)
  renderer.domElement.addEventListener("pointermove", onMove)
  renderer.domElement.addEventListener("pointerup", onUp)
  renderer.domElement.style.touchAction = "pan-y"

  // size
  const xs = nodes.map((n) => place(n.pos)[0])
  const ys = nodes.map((n) => place(n.pos)[1])
  const spanX = Math.max(...xs) - Math.min(...xs)
  const spanY = Math.max(...ys) - Math.min(...ys)
  world.position.y = -(Math.max(...ys) + Math.min(...ys)) / 2 + 0.45 // leave room for the bottom label
  const resize = () => {
    const w = host.clientWidth
    const h = host.clientHeight
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    // back the camera off until the whole graph (plus label room) fits the width and height
    const halfW = (spanX / 2 + 1.4) * 1.15
    const halfH = spanY / 2 + 1.7
    const tanV = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
    camera.position.z = Math.max(halfH / tanV, halfW / (tanV * camera.aspect)) + 1
    camera.updateProjectionMatrix()
  }
  const ro = new ResizeObserver(resize)
  ro.observe(host)
  resize()

  // only render while visible
  let visible = true
  const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
  io.observe(host)

  const v = new THREE.Vector3()
  let raf = 0
  let last = performance.now()
  const tick = (now) => {
    raf = requestAnimationFrame(tick)
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    if (!visible || document.hidden) return

    // after a drag, ease back to the readable front view
    if (!dragging) {
      yaw += (HOME_YAW - yaw) * Math.min(1, dt * 0.8)
      pitch += (HOME_PITCH - pitch) * Math.min(1, dt * 0.8)
    }
    // a slow, bounded sway
    const sway = reduceMotion ? 0 : Math.sin(now / 5000) * 0.07
    world.rotation.set(pitch, yaw + sway, 0)

    for (const l of links) {
      if (!reduceMotion) l.t = (l.t + dt * 0.35) % 1
      l.packet.position.copy(l.curve.getPoint(reduceMotion ? 0.5 : l.t))
      const on = selected && (l.a === selected || l.b === selected)
      l.packet.scale.setScalar(on ? 1.6 : 1)
    }

    renderer.render(scene, camera)

    const w = host.clientWidth
    const h = host.clientHeight
    for (const l of links) {
      if (!l.tag) continue
      v.copy(l.curve.getPoint(0.5))
      world.localToWorld(v)
      v.project(camera)
      l.tag.style.transform = `translate(8px, -50%) translate(${(v.x * 0.5 + 0.5) * w}px, ${(-v.y * 0.5 + 0.5) * h}px)`
    }
    for (const { group, label } of byId.values()) {
      group.getWorldPosition(v)
      v.y -= 0.7
      v.project(camera)
      label.style.transform = `translate(-50%, 0) translate(${(v.x * 0.5 + 0.5) * w}px, ${(-v.y * 0.5 + 0.5) * h}px)`
    }
  }
  raf = requestAnimationFrame(tick)

  return {
    select,
    destroy() {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      renderer.domElement.removeEventListener("pointerdown", onDown)
      renderer.domElement.removeEventListener("pointermove", onMove)
      renderer.domElement.removeEventListener("pointerup", onUp)
      scene.traverse((o) => {
        o.geometry?.dispose?.()
        o.material?.dispose?.()
      })
      renderer.dispose()
      renderer.domElement.remove()
      labelLayer.remove()
    },
  }
}

export function hasWebGL() {
  try {
    const c = document.createElement("canvas")
    return !!(c.getContext("webgl2") || c.getContext("webgl"))
  } catch {
    return false
  }
}
