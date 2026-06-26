import { useEffect, useRef } from 'react'
import styles from './ParticleCanvas.module.css'

const ParticleCanvas = () => {
  const canvasRef = useRef(null)
  const animRef = useRef(null)
  const mouseRef = useRef({ x: -9999, y: -9999, active: false })

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let W = window.innerWidth
    let H = window.innerHeight
    const dpr = Math.min(window.devicePixelRatio, 2)
    canvas.width = W * dpr
    canvas.height = H * dpr
    ctx.scale(dpr, dpr)

    const cx = W / 2
    const cy = H / 2
    // Bigger, much rounder eye matching reference icon
    const eyeW = Math.min(W, H) * 0.72
    const eyeH = eyeW * 0.44
    const irisR = eyeW * 0.32

    // ---- Rounded eye outline with 0/1 bits ----
    const outlineBits = []
    const outlineCount = 180
    for (let i = 0; i < outlineCount; i++) {
      const t = (i / outlineCount) * Math.PI * 2
      // Much rounder: gently curved sides, full oval shape
      const sharpness = 0.25
      const xFactor = 1 - sharpness * Math.abs(Math.sin(t))
      const bx = cx + eyeW * 0.5 * Math.cos(t) * xFactor
      const by = cy + eyeH * 0.5 * Math.sin(t)
      outlineBits.push({
        x: bx, y: by, baseX: bx, baseY: by,
        bit: Math.random() > 0.5 ? '1' : '0',
        size: 12 + Math.random() * 7,
        phase: Math.random() * Math.PI * 2,
        speed: 0.4 + Math.random() * 0.5,
        alpha: 0.28 + Math.random() * 0.3,
      })
    }

    // ---- Iris ring (large circle, matching reference) ----
    const irisBits = []
    const irisCount = 110
    for (let i = 0; i < irisCount; i++) {
      const a = (i / irisCount) * Math.PI * 2
      const r = irisR * (0.88 + Math.random() * 0.12)
      irisBits.push({
        angle: a, radius: r,
        bit: Math.random() > 0.5 ? '1' : '0',
        size: 14 + Math.random() * 9,
        phase: Math.random() * Math.PI * 2,
        speed: 0.25 + Math.random() * 0.35,
        alpha: 0.38 + Math.random() * 0.4,
        hue: Math.random() < 0.08 ? 340 : 185,
      })
    }

    // ---- Inner iris ring (concentric) ----
    const innerIrisBits = []
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * Math.PI * 2
      const r = irisR * (0.55 + Math.random() * 0.15)
      innerIrisBits.push({
        angle: a, radius: r,
        bit: Math.random() > 0.5 ? '1' : '0',
        size: 11 + Math.random() * 6,
        phase: Math.random() * Math.PI * 2,
        speed: 0.2 + Math.random() * 0.3,
        alpha: 0.32 + Math.random() * 0.35,
      })
    }

    // ---- Pupil (solid dark center with bright bits) ----
    const pupilBits = []
    for (let i = 0; i < 28; i++) {
      const a = Math.random() * Math.PI * 2
      const r = irisR * 0.24 * Math.random()
      pupilBits.push({
        angle: a, radius: r,
        bit: Math.random() > 0.5 ? '1' : '0',
        size: 18 + Math.random() * 12,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.5 + Math.random() * 0.5,
      })
    }

    // ---- Radiating rays above/below eye (matching reference) ----
    const rays = []
    // Top rays (longer for bigger eye)
    for (let i = 0; i < 9; i++) {
      const t = -0.85 + (i / 8) * 1.7
      const startR = eyeH * 0.55
      const endR = eyeH * 1.5
      const count = 5 + Math.floor(Math.random() * 4)
      for (let j = 0; j < count; j++) {
        const r = startR + (endR - startR) * (j / count)
        rays.push({
          x: cx + Math.sin(t) * r,
          y: cy - Math.cos(t) * r * 0.35,
          bit: Math.random() > 0.5 ? '1' : '0',
          size: 9 + Math.random() * 5,
          alpha: 0.15 + Math.random() * 0.22,
          phase: Math.random() * Math.PI * 2,
        })
      }
    }
    // Bottom rays
    for (let i = 0; i < 9; i++) {
      const t = -0.85 + (i / 8) * 1.7
      const startR = eyeH * 0.55
      const endR = eyeH * 1.5
      const count = 5 + Math.floor(Math.random() * 4)
      for (let j = 0; j < count; j++) {
        const r = startR + (endR - startR) * (j / count)
        rays.push({
          x: cx + Math.sin(t) * r,
          y: cy + Math.cos(t) * r * 0.35,
          bit: Math.random() > 0.5 ? '1' : '0',
          size: 9 + Math.random() * 5,
          alpha: 0.15 + Math.random() * 0.22,
          phase: Math.random() * Math.PI * 2,
        })
      }
    }

    // ---- Data stream bits ----
    const dataBits = []
    for (let i = 0; i < 35; i++) {
      const side = Math.floor(Math.random() * 4)
      let x, y, vx, vy
      const speed = 0.4 + Math.random() * 0.6
      if (side === 0) { x = Math.random() * W; y = -30; vx = (cx - x) * 0.0008; vy = speed; }
      else if (side === 1) { x = W + 30; y = Math.random() * H; vx = -speed; vy = (cy - y) * 0.0008; }
      else if (side === 2) { x = Math.random() * W; y = H + 30; vx = (cx - x) * 0.0008; vy = -speed; }
      else { x = -30; y = Math.random() * H; vx = speed; vy = (cy - y) * 0.0008; }
      dataBits.push({
        x, y, vx, vy,
        bit: Math.random() > 0.5 ? '1' : '0',
        size: 10 + Math.random() * 8,
        alpha: 0.12 + Math.random() * 0.18,
        hue: Math.random() < 0.1 ? 340 : 180,
      })
    }

    // ---- Floating binary strings ----
    const floatStrings = []
    for (let i = 0; i < 10; i++) {
      const angle = Math.random() * Math.PI * 2
      const dist = eyeW * (0.7 + Math.random() * 0.9)
      let str = ''
      const len = 4 + Math.floor(Math.random() * 5)
      for (let j = 0; j < len; j++) str += Math.random() > 0.5 ? '1' : '0'
      floatStrings.push({
        x: cx + Math.cos(angle) * dist,
        y: cy + Math.sin(angle) * dist * 0.5,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        str,
        size: 8 + Math.random() * 4,
        alpha: 0.05 + Math.random() * 0.08,
        phase: Math.random() * Math.PI * 2,
      })
    }

    // Pre-cache outline connections
    const outlineConnections = []
    for (let i = 0; i < outlineBits.length; i++) {
      for (let j = i + 1; j < outlineBits.length; j++) {
        const dx = outlineBits[i].baseX - outlineBits[j].baseX
        const dy = outlineBits[i].baseY - outlineBits[j].baseY
        if (dx * dx + dy * dy < 2500) {
          outlineConnections.push([i, j])
        }
      }
    }

    let scanY = 0
    let time = 0

    const draw = () => {
      time += 0.016
      ctx.clearRect(0, 0, W, H)

      const mx = mouseRef.current.active ? (mouseRef.current.x - cx) / W * 12 : 0
      const my = mouseRef.current.active ? (mouseRef.current.y - cy) / H * 8 : 0

      // Central dark vignette - stronger for bigger eye so text stays readable
      const vGrad = ctx.createRadialGradient(cx, cy, eyeW * 0.15, cx, cy, eyeW * 1.1)
      vGrad.addColorStop(0, 'rgba(6,6,8,0.78)')
      vGrad.addColorStop(0.35, 'rgba(6,6,8,0.35)')
      vGrad.addColorStop(1, 'rgba(6,6,8,0)')
      ctx.fillStyle = vGrad
      ctx.fillRect(0, 0, W, H)

      ctx.font = 'bold 12px "JetBrains Mono", "Fira Code", monospace'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'

      // ---- Radiating rays (draw first, behind eye) ----
      for (let i = 0; i < rays.length; i++) {
        const p = rays[i]
        const pulse = 0.5 + 0.5 * Math.sin(time * 2 + p.phase)
        ctx.font = `bold ${p.size}px "JetBrains Mono", monospace`
        ctx.fillStyle = `rgba(0,180,200,${p.alpha * pulse * 0.5})`
        ctx.fillText(p.bit, p.x, p.y)
      }

      // ---- Eye silhouette fill ----
      ctx.fillStyle = 'rgba(4,6,10,0.5)'
      ctx.beginPath()
      for (let i = 0; i <= outlineBits.length; i++) {
        const p = outlineBits[i % outlineBits.length]
        const px = p.baseX + mx * 0.15 + Math.sin(time * p.speed + p.phase) * 0.8
        const py = p.baseY + my * 0.15 + Math.cos(time * p.speed + p.phase) * 0.8
        if (i === 0) ctx.moveTo(px, py)
        else ctx.lineTo(px, py)
      }
      ctx.closePath()
      ctx.fill()

      // ---- Outline connection lines ----
      ctx.lineWidth = 0.5
      for (let i = 0; i < outlineConnections.length; i++) {
        const [a, b] = outlineConnections[i]
        const pa = outlineBits[a]
        const pb = outlineBits[b]
        const ax = pa.baseX + mx * 0.15 + Math.sin(time * pa.speed + pa.phase) * 0.8
        const ay = pa.baseY + my * 0.15 + Math.cos(time * pa.speed + pa.phase) * 0.8
        const bx = pb.baseX + mx * 0.15 + Math.sin(time * pb.speed + pb.phase) * 0.8
        const by = pb.baseY + my * 0.15 + Math.cos(time * pb.speed + pb.phase) * 0.8
        const alpha = (pa.alpha + pb.alpha) * 0.5 * 0.3
        ctx.strokeStyle = `rgba(0,180,200,${alpha})`
        ctx.beginPath()
        ctx.moveTo(ax, ay)
        ctx.lineTo(bx, by)
        ctx.stroke()
      }

      // ---- Outline 0/1 bits ----
      for (let i = 0; i < outlineBits.length; i++) {
        const p = outlineBits[i]
        const px = p.baseX + mx * 0.15 + Math.sin(time * p.speed + p.phase) * 0.8
        const py = p.baseY + my * 0.15 + Math.cos(time * p.speed + p.phase) * 0.8
        const pulse = 0.7 + 0.3 * Math.sin(time * 2 + p.phase)
        ctx.font = `bold ${p.size}px "JetBrains Mono", monospace`
        ctx.fillStyle = `rgba(0,200,220,${p.alpha * pulse * 0.8})`
        ctx.fillText(p.bit, px, py)
      }

      // ---- Iris ring (rotating 0/1) ----
      const irisRot = time * 0.1
      for (let i = 0; i < irisBits.length; i++) {
        const p = irisBits[i]
        const a = p.angle + irisRot
        const r = p.radius + Math.sin(time * p.speed + p.phase) * 1.5
        const px = cx + mx * 0.3 + Math.cos(a) * r
        const py = cy + my * 0.3 + Math.sin(a) * r
        const pulse = 0.6 + 0.4 * Math.sin(time * 2.5 + p.phase)
        const hue = p.hue
        const sat = hue === 340 ? 80 : 100
        const light = hue === 340 ? 65 : 55
        ctx.font = `bold ${p.size}px "JetBrains Mono", monospace`
        ctx.fillStyle = `hsla(${hue},${sat}%,${light}%,${p.alpha * pulse * 0.8})`
        ctx.fillText(p.bit, px, py)
      }

      // Iris ring line
      ctx.strokeStyle = `rgba(0,160,180,${0.12 + Math.sin(time) * 0.05})`
      ctx.lineWidth = 1
      ctx.beginPath()
      for (let i = 0; i <= irisBits.length; i++) {
        const p = irisBits[i % irisBits.length]
        const a = p.angle + irisRot
        const r = p.radius
        const px = cx + mx * 0.3 + Math.cos(a) * r
        const py = cy + my * 0.3 + Math.sin(a) * r
        if (i === 0) ctx.moveTo(px, py)
        else ctx.lineTo(px, py)
      }
      ctx.closePath()
      ctx.stroke()

      // ---- Inner iris ----
      const innerRot = -time * 0.06
      for (let i = 0; i < innerIrisBits.length; i++) {
        const p = innerIrisBits[i]
        const a = p.angle + innerRot
        const r = p.radius + Math.sin(time * p.speed + p.phase) * 1
        const px = cx + mx * 0.35 + Math.cos(a) * r
        const py = cy + my * 0.35 + Math.sin(a) * r
        const pulse = 0.5 + 0.5 * Math.sin(time * 3 + p.phase)
        ctx.font = `bold ${p.size}px "JetBrains Mono", monospace`
        ctx.fillStyle = `rgba(0,190,210,${p.alpha * pulse * 0.7})`
        ctx.fillText(p.bit, px, py)
      }

      // ---- Pupil dark base ----
      const pupilR = irisR * 0.35
      const breathe = 1 + Math.sin(time * 1.2) * 0.02
      const pr = pupilR * breathe
      ctx.fillStyle = 'rgba(2,4,8,0.92)'
      ctx.beginPath()
      ctx.arc(cx + mx * 0.4, cy + my * 0.4, pr, 0, Math.PI * 2)
      ctx.fill()

      // Pupil rim
      ctx.strokeStyle = `rgba(0,140,160,${0.25 + Math.sin(time * 2) * 0.08})`
      ctx.lineWidth = 1.5
      ctx.beginPath()
      ctx.arc(cx + mx * 0.4, cy + my * 0.4, pr, 0, Math.PI * 2)
      ctx.stroke()

      // ---- Pupil 0/1 bits ----
      for (let i = 0; i < pupilBits.length; i++) {
        const p = pupilBits[i]
        const a = p.angle + time * 0.03
        const r = p.radius * breathe
        const px = cx + mx * 0.4 + Math.cos(a) * r
        const py = cy + my * 0.4 + Math.sin(a) * r
        const pulse = 0.4 + 0.6 * Math.sin(time * 2.5 + p.phase)
        ctx.font = `bold ${p.size}px "JetBrains Mono", monospace`
        ctx.fillStyle = `rgba(0,230,255,${p.alpha * pulse * 0.6})`
        ctx.fillText(p.bit, px, py)
      }

      // Center glow
      const coreGrad = ctx.createRadialGradient(
        cx + mx * 0.4, cy + my * 0.4, 0,
        cx + mx * 0.4, cy + my * 0.4, pr * 0.5
      )
      coreGrad.addColorStop(0, `rgba(0,210,230,${0.12 + Math.sin(time * 2.5) * 0.05})`)
      coreGrad.addColorStop(1, 'rgba(0,210,230,0)')
      ctx.fillStyle = coreGrad
      ctx.beginPath()
      ctx.arc(cx + mx * 0.4, cy + my * 0.4, pr * 0.5, 0, Math.PI * 2)
      ctx.fill()

      // ---- Data stream ----
      for (let i = 0; i < dataBits.length; i++) {
        const p = dataBits[i]
        p.x += p.vx
        p.y += p.vy
        const dx = p.x - cx
        const dy = p.y - cy
        if (dx * dx + dy * dy < irisR * irisR * 0.35 ||
            p.x < -40 || p.x > W + 40 || p.y < -40 || p.y > H + 40) {
          const side = Math.floor(Math.random() * 4)
          const speed = 0.4 + Math.random() * 0.6
          if (side === 0) { p.x = Math.random() * W; p.y = -30; p.vx = (cx - p.x) * 0.0008; p.vy = speed; }
          else if (side === 1) { p.x = W + 30; p.y = Math.random() * H; p.vx = -speed; p.vy = (cy - p.y) * 0.0008; }
          else if (side === 2) { p.x = Math.random() * W; p.y = H + 30; p.vx = (cx - p.x) * 0.0008; p.vy = -speed; }
          else { p.x = -30; p.y = Math.random() * H; p.vx = speed; p.vy = (cy - p.y) * 0.0008; }
        }
        const hue = p.hue === 340 ? 340 : 180 + Math.sin(time + i) * 12
        ctx.font = `bold ${p.size}px "JetBrains Mono", monospace`
        ctx.fillStyle = `hsla(${hue},80%,60%,${p.alpha})`
        ctx.fillText(p.bit, p.x, p.y)
        ctx.strokeStyle = `hsla(${hue},80%,60%,${p.alpha * 0.25})`
        ctx.lineWidth = 0.5
        ctx.beginPath()
        ctx.moveTo(p.x, p.y)
        ctx.lineTo(p.x - p.vx * 8, p.y - p.vy * 8)
        ctx.stroke()
      }

      // ---- Floating strings ----
      for (let i = 0; i < floatStrings.length; i++) {
        const p = floatStrings[i]
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > W) p.vx *= -1
        if (p.y < 0 || p.y > H) p.vy *= -1
        const blink = 0.4 + 0.6 * Math.sin(time * 1.2 + p.phase)
        ctx.font = `${p.size}px "JetBrains Mono", monospace`
        ctx.fillStyle = `rgba(0,170,190,${p.alpha * blink})`
        ctx.fillText(p.str, p.x, p.y)
      }

      // ---- Scan line ----
      scanY = (scanY + 1.2) % (H + 120)
      const sy = scanY - 60
      ctx.strokeStyle = 'rgba(0,200,220,0.05)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(0, sy)
      ctx.lineTo(W, sy)
      ctx.stroke()

      // ---- HUD corners ----
      ctx.strokeStyle = 'rgba(0,200,220,0.12)'
      ctx.lineWidth = 1
      const cs = 35
      const mg = 45
      ctx.beginPath()
      ctx.moveTo(mg + cs, mg); ctx.lineTo(mg, mg); ctx.lineTo(mg, mg + cs)
      ctx.moveTo(W - mg - cs, mg); ctx.lineTo(W - mg, mg); ctx.lineTo(W - mg, mg + cs)
      ctx.moveTo(mg + cs, H - mg); ctx.lineTo(mg, H - mg); ctx.lineTo(mg, H - mg - cs)
      ctx.moveTo(W - mg - cs, H - mg); ctx.lineTo(W - mg, H - mg); ctx.lineTo(W - mg, H - mg - cs)
      ctx.stroke()

      ctx.font = '10px "JetBrains Mono", monospace'
      ctx.fillStyle = 'rgba(0,200,220,0.3)'
      ctx.textAlign = 'left'
      ctx.fillText('SYS.OCULAR_V4 // BINARY_MODE', mg, mg + cs + 16)
      ctx.textAlign = 'right'
      ctx.fillText('STATUS:LOCKED', W - mg, mg + cs + 16)

      animRef.current = requestAnimationFrame(draw)
    }

    const onMove = (e) => {
      mouseRef.current.x = e.clientX
      mouseRef.current.y = e.clientY
      mouseRef.current.active = true
    }
    const onLeave = () => { mouseRef.current.active = false }
    const onResize = () => {
      W = window.innerWidth
      H = window.innerHeight
      canvas.width = W * dpr
      canvas.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseleave', onLeave)
    window.addEventListener('resize', onResize)
    animRef.current = requestAnimationFrame(draw)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('resize', onResize)
      cancelAnimationFrame(animRef.current)
    }
  }, [])

  return (
    <>
      <canvas ref={canvasRef} className={styles.canvas} />
      <div className={styles.overlay} />
    </>
  )
}

export default ParticleCanvas
