import { useEffect, useRef, useState } from 'react'
import styles from './Contact.module.css'

const Contact = () => {
  const sectionRef = useRef(null)
  const [bootLines, setBootLines] = useState([])
  const [cursorVisible, setCursorVisible] = useState(true)
  const [ping, setPing] = useState(12)
  const [nodes, setNodes] = useState(12)
  const particlesRef = useRef(null)

  // Terminal boot sequence
  useEffect(() => {
    const lines = [
      { text: '> 正在初始化安全通道...', delay: 0 },
      { text: '> 加密: AES-256 [OK]', delay: 400 },
      { text: '> 握手: TLS_1.3 [OK]', delay: 700 },
      { text: '> 路由: ONION_LAYER_7 [OK]', delay: 1000 },
      { text: '> 连接: 已建立', delay: 1400 },
      { text: '> 等待传输..._', delay: 1800, cursor: true },
    ]

    const timers = []
    lines.forEach((line, i) => {
      const t = setTimeout(() => {
        setBootLines(prev => [...prev, { ...line, index: i }])
      }, line.delay)
      timers.push(t)
    })

    return () => timers.forEach(clearTimeout)
  }, [])

  // Blinking cursor
  useEffect(() => {
    const interval = setInterval(() => {
      setCursorVisible(v => !v)
    }, 530)
    return () => clearInterval(interval)
  }, [])

  // Fluctuating stats
  useEffect(() => {
    const interval = setInterval(() => {
      setPing(Math.floor(Math.random() * 8) + 8)
      setNodes(Math.floor(Math.random() * 6) + 10)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  // Floating hex particles
  useEffect(() => {
    if (!particlesRef.current) return
    const container = particlesRef.current
    const hexChars = '0123456789ABCDEF'
    const fragment = document.createDocumentFragment()

    for (let i = 0; i < 40; i++) {
      const span = document.createElement('span')
      span.className = styles.hexParticle
      const isBinary = Math.random() > 0.5
      let text = ''
      if (isBinary) {
        text = Math.random() > 0.5 ? '1' : '0'
      } else {
        text = hexChars[Math.floor(Math.random() * 16)] + hexChars[Math.floor(Math.random() * 16)]
      }
      span.textContent = text
      span.style.left = Math.random() * 100 + '%'
      span.style.top = Math.random() * 100 + '%'
      span.style.animationDelay = Math.random() * 8 + 's'
      span.style.animationDuration = (6 + Math.random() * 8) + 's'
      span.style.opacity = (Math.random() * 0.3 + 0.05).toString()
      const colors = ['#00f0ff', '#aaff88', '#ff3366']
      span.style.color = colors[Math.floor(Math.random() * colors.length)]
      fragment.appendChild(span)
    }
    container.appendChild(fragment)

    return () => {
      if (container) container.innerHTML = ''
    }
  }, [])

  const socialLinks = [
    { label: '电话：188-2517-8395', href: 'tel:188-2517-8395', tag: '[T]' },
    { label: '微信：CalvinKwok003', href: '#', tag: '[W]' },
    { label: '小红书：CalvinKwok', href: '#', tag: '[R]' },
  ]

  // Build system info box with Unicode box-drawing characters
  const tl = String.fromCharCode(0x2554)
  const tr = String.fromCharCode(0x2557)
  const bl = String.fromCharCode(0x255A)
  const br = String.fromCharCode(0x255D)
  const h = String.fromCharCode(0x2550)
  const v = String.fromCharCode(0x2551)
  const hz = h.repeat(24)
  const sysBoxContent = [
    tl + hz + tr,
    v + ' 系统: 在线            ' + v,
    v + ' 延迟: ' + String(ping).padStart(2, '0') + 'ms           ' + v,
    v + ' 加密: 是              ' + v,
    v + ' 节点: ' + String(nodes).padStart(2, '0') + ' 活跃         ' + v,
    bl + hz + br,
  ].join('\n')

  return (
    <section id="contact" className={styles.contact} ref={sectionRef}>
      {/* Background layers */}
      <div className={styles.bgGrid}></div>
      <div className={styles.bgGlow}></div>
      <div className={styles.scanlines}></div>
      <div className={styles.hexParticles} ref={particlesRef}></div>

      {/* Corner brackets */}
      <div className={styles.cornerTL}></div>
      <div className={styles.cornerTR}></div>
      <div className={styles.cornerBL}></div>
      <div className={styles.cornerBR}></div>

      {/* Large watermark */}
      <div className={styles.watermark}>04</div>

      {/* Terminal chrome bar */}
      <div className={styles.terminalChrome}>
        <div className={styles.chromeDots}>
          <span className={styles.dotRed}></span>
          <span className={styles.dotYellow}></span>
          <span className={styles.dotGreen}></span>
        </div>
        <div className={styles.chromeTitle}>root@calvinkwok:~/contact</div>
        <div className={styles.chromeSpacer}></div>
      </div>

      {/* Left terminal boot sequence */}
      <div className={styles.terminalPanel}>
        <div className={styles.terminalHeader}>{'// 启动序列日志'}</div>
        <div className={styles.terminalBody}>
          {bootLines.map((line, i) => (
            <div key={i} className={styles.bootLine} style={{ animationDelay: `${i * 0.05}s` }}>
              <span className={line.text.includes('[OK]') || line.text.includes('已建立') ? styles.bootOk : styles.bootText}>
                {line.text.replace('_', '')}
              </span>
              {line.cursor && (
                <span className={cursorVisible ? styles.cursor : styles.cursorHidden}>{'_'}</span>
              )}
            </div>
          ))}
          {bootLines.length === 6 && (
            <div className={styles.bootLine}>
              <span className={styles.cursor}>{'>'}<span className={cursorVisible ? styles.cursor : styles.cursorHidden}>{'_'}</span></span>
            </div>
          )}
        </div>
      </div>

      {/* Right system info panel */}
      <div className={styles.sysPanel}>
        <pre className={styles.sysBox}>{sysBoxContent}</pre>
        <div className={styles.sysCoords}>
          <div>纬度: <span className={styles.sysVal}>22.3193N</span></div>
          <div>经度: <span className={styles.sysVal}>114.1694E</span></div>
          <div>时区: <span className={styles.sysVal}>HKT+0800</span></div>
          <div>在线率: <span className={styles.sysVal}>99.97%</span></div>
        </div>
      </div>

      {/* Center content */}
      <div className={styles.content}>
        <div className={styles.label}>
          <span className={styles.labelBracket}>{'['}</span>
          04 // 通信频道
          <span className={styles.labelBracket}>{']'}</span>
        </div>

        <h2 className={styles.title}>
          <span className={styles.titleLine}>一起</span>
          <span className={styles.titleLineAccent}>创造</span>
          <span className={styles.titleLine}>未来</span>
        </h2>

        <p className={styles.subtitle}>
          <span className={styles.comment}>{'// '}</span>
          准备好合作了吗？通过以下方式发送你的消息。
        </p>

        <a href="mailto:wolfgjh@163.com" className={styles.emailLink}>
          <span className={styles.prompt}>{'\u2192 '}</span>
          <span className={styles.cmd}>{'wolfgjh@163.com'}</span>
          <span className={styles.transmitArrow}>{' \u2192 发送'}</span>
        </a>

        <div className={styles.socialLinks}>
          {socialLinks.map((link, i) => (
            <a key={i} href={link.href} className={styles.socialLink} aria-label={link.label}>
              <span className={styles.socialTag}>{link.tag}</span>
              <span className={styles.socialLabel}>{link.label}</span>
            </a>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className={styles.footer}>
        <p className={styles.copyright}>
          <span className={styles.commentSlash}>{'// '}</span>
          {'\u00A9 2026 CALVINKWOK \u2014 版权所有'}
        </p>
        <a href="#hero" className={styles.backToTop}>
          <span className={styles.bracket}>{'['}</span>
          <span className={styles.arrowUp}>{'\u2191'}</span>
          <span>{'] 返回顶部'}</span>
        </a>
      </div>
    </section>
  )
}

export default Contact
