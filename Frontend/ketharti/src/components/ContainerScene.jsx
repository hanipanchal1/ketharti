import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { MARK_TILES, MARK_CENTER } from '../data/mark.js'
import { img } from '../data/site.js'

const clamp = (v) => Math.min(Math.max(v, 0), 1)
const ease = (v) => { const t = clamp(v); return t * t * (3 - 2 * t) }
const span = (p, a, b) => ease((p - a) / (b - a))

const L = 150, H = 62, W = 60 // container length, height, width

export default function ContainerScene({ progress }) {
  const host = useRef()

  useEffect(() => {
    const el = host.current
    if (!el) return
    let mounted = true, cleanup = () => {}

    // Defer WebGL setup & texture uploads until the container section nears the viewport.
    const boot = () => {
      if (!mounted) return
      let gl
      try { gl = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' }) } catch { return }
      gl.setPixelRatio(Math.min(devicePixelRatio, 1.5))
      gl.shadowMap.enabled = true
      gl.shadowMap.type = THREE.PCFShadowMap
      gl.toneMapping = THREE.ACESFilmicToneMapping
      el.appendChild(gl.domElement)
      const scene = new THREE.Scene()
      const cam = new THREE.PerspectiveCamera(28, 1, 1, 3000)
      const pmrem = new THREE.PMREMGenerator(gl)
      const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04)
      scene.environment = envRT.texture
      scene.environmentIntensity = 0.55
      const sun = new THREE.DirectionalLight(0xfff0d0, 2.1)
      sun.position.set(90, 220, 150)
      sun.castShadow = true
      sun.shadow.mapSize.set(1024, 1024)
      Object.assign(sun.shadow.camera, { left: -200, right: 200, top: 200, bottom: -200, far: 600 })
      sun.shadow.radius = 3
      scene.add(sun, new THREE.HemisphereLight(0x8fa8ff, 0x1a1206, 0.7))

    const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.75, ...o })
    const steel = std(0x15398f, { metalness: 0.55, roughness: 0.45 })
    const steelDark = std(0x0b215c, { metalness: 0.5, roughness: 0.55 })
    const gold = std(0xe0ad4e, { metalness: 1, roughness: 0.3 })
    const loader = new THREE.TextureLoader()
    const tex = (name, rx = 1, ry = 1) => {
      const t = loader.load(img(name))
      t.colorSpace = THREE.SRGBColorSpace
      t.wrapS = t.wrapT = THREE.RepeatWrapping
      t.repeat.set(rx, ry)
      return t
    }
    const mesh = (geo, mat, parent, x = 0, y = 0, z = 0) => {
      const m = new THREE.Mesh(geo, mat)
      m.position.set(x, y, z)
      m.castShadow = m.receiveShadow = true
      parent.add(m)
      return m
    }
    const box = (w, h, d) => new THREE.BoxGeometry(w, h, d)

    // ---------- container ----------
    const container = new THREE.Group()
    scene.add(container)
    const shell = new THREE.Group()
    container.add(shell)
    const wall = (length, parent) => {
      const g = new THREE.Group()
      parent.add(g)
      mesh(box(length, H, 1.4), steel, g, 0, H / 2, 0)
      for (let x = -length / 2 + 5; x < length / 2 - 3; x += 9) mesh(box(4.2, H - 5, 2.8), steel, g, x, H / 2, 0)
      return g
    }
    mesh(box(L, 3, W), steelDark, shell, 0, -1.5, 0)
    wall(L, shell).position.z = -W / 2
    const end = wall(W, shell)
    end.rotation.y = Math.PI / 2
    end.position.x = -L / 2
    // near wall and roof arrive at shipment
    const front = wall(L, container)
    front.position.z = W / 2
    const roof = mesh(box(L, 1.6, W), steelDark, container, 0, H, 0)
    // frame
    const edges = []
    for (const y of [0, H]) for (const z of [-W / 2, W / 2]) edges.push([L + 3, 3, 3, 0, y, z])
    for (const x of [-L / 2, L / 2]) {
      for (const z of [-W / 2, W / 2]) edges.push([3.4, H + 3, 3.4, x, H / 2, z])
      for (const y of [0, H]) edges.push([3, 3, W, x, y, 0])
    }
    edges.forEach(([w, h, d, x, y, z]) => mesh(box(w, h, d), gold, shell, x, y, z))

    const doors = [-1, 1].map((side) => {
      const hinge = new THREE.Group()
      hinge.position.set(L / 2 + 1.5, 0, side * (W / 2 - 1.5))
      container.add(hinge)
      const leafW = W / 2 - 1.8
      const leaf = mesh(box(1.6, H - 3.6, leafW), steel, hinge, 0, H / 2, (-side * leafW) / 2)
      for (const z of [-6, 6]) mesh(box(1.1, H - 8, 1.1), gold, leaf, 1.4, 0, z)
      return { hinge, side }
    })

    // the logo, stamped on the side as a seal
    const seal = new THREE.Group()
    const [cx, cy] = MARK_CENTER
    const svg = new SVGLoader()
    MARK_TILES.forEach((t) => {
      const path = svg.parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${t.d}"/></svg>`).paths[0]
      const geo = new THREE.ExtrudeGeometry(path.toShapes(), { depth: 14, bevelThickness: 3, bevelSize: 1.5, bevelSegments: 2 })
      geo.scale(1, -1, -1)
      geo.translate(-cx, cy, 14)
      seal.add(new THREE.Mesh(geo, gold))
    })
    container.add(seal)

    // ---------- cargo ----------
    const jute = std(0xffffff, { map: tex('jute') })
    const card = std(0xb88a56)
    const tape = std(0xe0ad4e, { metalness: 0.6, roughness: 0.4 })
    const basket = std(0xffffff, { map: tex('basket') })
    const weave = std(0xffffff, { map: tex('bamboo', 3, 1) })
    const leaf = std(0xffffff, { map: tex('areca') })
    const spice = std(0xffffff, { map: tex('turmeric') })
    const grain = std(0xffffff, { map: tex('wheat') })
    const makers = [
      (g) => { // sack
        mesh(new RoundedBoxGeometry(22, 20, 17, 4, 6), jute, g, 0, 10, 0)
        mesh(new THREE.CylinderGeometry(3, 5.5, 5, 12), jute, g, 0, 22, 0)
        mesh(new THREE.TorusGeometry(3.6, 0.8, 8, 18), tape, g, 0, 21, 0).rotation.x = Math.PI / 2
      },
      (g) => { // carton
        mesh(new RoundedBoxGeometry(22, 18, 20, 2, 1), card, g, 0, 9, 0)
        mesh(box(4, 0.4, 20.2), tape, g, 0, 18.2, 0)
      },
      (g) => { // basket
        mesh(new THREE.CylinderGeometry(12, 9, 14, 28, 1, true), weave, g, 0, 7, 0).material.side = THREE.DoubleSide
        mesh(new THREE.CircleGeometry(11.6, 28), basket, g, 0, 13, 0).rotation.x = -Math.PI / 2
        mesh(new THREE.TorusGeometry(12, 1.2, 8, 32), card, g, 0, 14, 0).rotation.x = Math.PI / 2
      },
      (g) => { // spice drum
        mesh(new THREE.CylinderGeometry(9.5, 9.5, 20, 28), card, g, 0, 10, 0)
        mesh(new THREE.CircleGeometry(8.6, 28), spice, g, 0, 20.15, 0).rotation.x = -Math.PI / 2
        mesh(new THREE.TorusGeometry(9.5, 0.9, 8, 32), tape, g, 0, 20, 0).rotation.x = Math.PI / 2
      },
      (g) => { // leaf plates
        for (let i = 0; i < 6; i++) mesh(new THREE.CylinderGeometry(11, 9.6, 1.7, 28), leaf, g, 0, 1 + i * 2.5, 0)
      },
      (g) => { // grain crate
        mesh(box(22, 12, 19), card, g, 0, 6, 0)
        mesh(box(19, 1, 16), grain, g, 0, 12.4, 0)
      },
    ]
    const cargo = []
    for (let i = 0; i < 18; i++) {
      const g = new THREE.Group()
      makers[i % 6](g)
      scene.add(g)
      const col = i % 6, row = Math.floor(i / 6)
      cargo.push({
        g,
        staged: new THREE.Vector3(-65 + col * 26 + (row % 2) * 6, -3, 52 + row * 25),
        // loaded: far end fills first
        loaded: new THREE.Vector3(-60 + col * 23.5, 0, -17 + row * 17),
        turn: Math.sin(i * 7.7) * 0.35,
      })
    }

    // sample on a plinth
    const sample = new THREE.Group()
    mesh(new THREE.CylinderGeometry(17, 20, 6, 40), gold, sample, 0, 0, 0)
    const sampleItem = new THREE.Group()
    makers[2](sampleItem)
    sampleItem.position.y = 5
    sample.add(sampleItem)
    scene.add(sample)

    // inspection light
    const scan = new THREE.Group()
    const sheet = new THREE.Mesh(new THREE.PlaneGeometry(80, 46), new THREE.MeshBasicMaterial({ color: 0xffd477, transparent: true, opacity: 0.34, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false }))
    sheet.rotation.y = Math.PI / 2
    sheet.position.set(0, 20, 77)
    scan.add(sheet)
    const line = new THREE.Mesh(box(1, 1, 80), new THREE.MeshBasicMaterial({ color: 0xffe9b0 }))
    line.position.set(0, -2, 77)
    scan.add(line)
    scene.add(scan)

    const ground = new THREE.Mesh(new THREE.PlaneGeometry(2000, 2000), new THREE.ShadowMaterial({ opacity: 0.38 }))
    ground.rotation.x = -Math.PI / 2
    ground.position.y = -3.2
    ground.receiveShadow = true
    scene.add(ground)
    const grid = new THREE.GridHelper(900, 45, 0x2c4fb0, 0x142f80)
    grid.position.y = -3.4
    grid.material.transparent = true
    grid.material.opacity = 0.35
    scene.add(grid)

    // camera per stage: [azimuth, elevation, distance, target x, target z]
    const shots = [
      [0.55, 0.36, 430, 0, 0], [0.3, 0.3, 330, 30, 35], [0.2, 0.52, 440, 0, 32],
      [-0.28, 0.42, 410, 0, 45], [0.62, 0.38, 470, 6, 16], [0.2, 0.17, 400, 0, 0],
    ]

    let aspect = 1, wide = true
    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight
      if (!w || !h) return
      gl.setSize(w, h)
      aspect = w / h
      wide = w >= 900
      cam.aspect = aspect
      // keep the scene clear of the text: right side on desktop, upper part on phones
      if (wide) cam.setViewOffset(w, h, -w * 0.19, 0, w, h)
      else cam.setViewOffset(w, h, 0, h * 0.13, w, h)
      cam.updateProjectionMatrix()
    }
    const ro = new ResizeObserver(resize)
    ro.observe(el)
    resize()

    let p = progress.current, t = 0, last = 0
    // Pre-compile shaders offscreen before the scroll-linked animation begins.
    gl.render(scene, cam)
    const draw = (now) => {
      if (!last) last = now
      const dt = Math.min(Math.max((now - last) / 1000, 0), 0.05)
      last = now
      t += dt
      p += (progress.current - p) * (1 - Math.exp(-9 * dt))

      // camera
      const f = clamp(p) * 5, i = Math.min(Math.floor(f), 4), k = ease(f - i)
      const [az, elv, dist, tx, tz] = shots[i].map((v, n) => v + (shots[i + 1][n] - v) * k)
      const d = dist * (wide ? Math.max(1, 1.55 / aspect) : Math.max(1, 0.92 / aspect))
      cam.position.set(tx + Math.sin(az) * Math.cos(elv) * d, 18 + Math.sin(elv) * d, tz + Math.cos(az) * Math.cos(elv) * d)
      cam.lookAt(tx, 20, tz)

      // 1 enquiry: the container is drawn up from the floor
      const build = 0.25 + 0.75 * span(p, 0, 0.14)
      shell.scale.y = build
      doors.forEach(({ hinge, side }) => {
        hinge.scale.y = build
        hinge.rotation.y = -side * 2.05 * (1 - span(p, 0.85, 0.90))
      })

      // 2 sample
      const show = span(p, 0.19, 0.26) * (1 - span(p, 0.38, 0.43))
      sample.visible = show > 0.01
      sample.position.set(55, 2 + Math.sin(t * 1.6) * 1.5, 66)
      sample.scale.setScalar(show * 1.35)
      sampleItem.rotation.y = t * 0.8

      // 3 production, then 5 loading
      cargo.forEach((c, n) => {
        const made = span(p, 0.4 + n * 0.007, 0.46 + n * 0.007)
        const load = span(p, 0.78 + n * 0.0035, 0.83 + n * 0.0035)
        c.g.visible = made > 0.01
        c.g.position.lerpVectors(c.staged, c.loaded, load)
        c.g.position.y += (1 - made) * 70 + Math.sin(Math.PI * load) * 34
        c.g.scale.setScalar(made * (1 - load * 0.08))
        c.g.rotation.y = c.turn * (1 - load)
      })

      // 4 inspection
      const sweep = clamp((p - 0.61) / 0.16)
      scan.visible = sweep > 0 && sweep < 1
      scan.position.x = -85 + sweep * 170

      // 5 shipment: close, seal, move off
      const close = span(p, 0.89, 0.93)
      front.visible = roof.visible = close > 0.01
      front.position.y = (1 - close) * 90
      roof.position.y = H + (1 - close) * 110
      const stamp = span(p, 0.93, 0.965)
      seal.visible = stamp > 0.01
      seal.position.set(0, H / 2, W / 2 + 3 + (1 - stamp) * 120)
      seal.scale.setScalar(0.15 + (1 - stamp) * 0.12)
      seal.rotation.z = (1 - stamp) * -2.4
      const leave = span(p, 0.985, 1) * 26
      container.position.x = leave
      if (p > 0.9) cargo.forEach((c) => { c.g.position.x += leave; c.g.visible = close < 0.99 })

      gl.render(scene, cam)
    }
      const io = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) last = 0
        gl.setAnimationLoop(e.isIntersecting ? draw : null)
      })
      io.observe(el)

      cleanup = () => {
        gl.setAnimationLoop(null); io.disconnect(); ro.disconnect()
        scene.traverse((o) => { o.geometry?.dispose(); if (o.material) { o.material.map?.dispose(); o.material.dispose() } })
        envRT.dispose(); pmrem.dispose(); gl.dispose(); gl.forceContextLoss(); gl.domElement.remove()
      }
    }

    const lazyIo = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { lazyIo.disconnect(); boot() }
    }, { rootMargin: '500px 0px' })
    lazyIo.observe(el)

    return () => { mounted = false; lazyIo.disconnect(); cleanup() }
  }, [progress])

  return <div className="cs-stage" ref={host} role="img" aria-label="A shipping container being loaded and sealed" />
}
