import { useState, useEffect, useRef, useCallback } from 'react'
import ParticleCanvas from '../ParticleCanvas/ParticleCanvas'
import styles from './Hero.module.css'

const Hero = () => {
  const [time, setTime] = useState(new Date())
  const mousePosRef = useRef({ x: 0, y: 0 })
  const mouseRafRef = useRef()

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  // Mouse tracking - throttled with RAF, no React state updates
  useEffect(() => {
    const coordsEl = document.querySelector(`.${styles.coords} pre`)
    let lastX = 0, lastY = 0

    const updateCoords = () => {
      if (coordsEl) {
        const x = String(lastX.toFixed(3)).padStart(7, '0')
        const y = String(lastY.toFixed(3)).padStart(7, '0')
        coordsEl.textContent = `
╔══════════════════════════╗
║ MOUSE.X: ${x}    ║
║ MOUSE.Y: ${y}    ║
║ DEPTH:   00.000          ║
╚══════════════════════════╝`
      }
      mouseRafRef.current = null
    }

    const handleMouseMove = (e) => {
      lastX = (e.clientX / window.innerWidth - 0.5) * 2
      lastY = (e.clientY / window.innerHeight - 0.5) * 2
      mousePosRef.current = { x: lastX, y: lastY }
      if (!mouseRafRef.current) {
        mouseRafRef.current = requestAnimationFrame(updateCoords)
      }
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      if (mouseRafRef.current) cancelAnimationFrame(mouseRafRef.current)
    }
  }, [])

  const formatTime = useCallback((d) => {
    return d.toLocaleTimeString('zh-CN', { hour12: false })
  }, [])

  const formatDate = useCallback((d) => {
    return d.toISOString().split('T')[0]
  }, [])

  return (
    <section id="hero" className={styles.hero}>
      <ParticleCanvas />

      {/* 噪点层 */}
      <div className={styles.noise}></div>

      {/* 顶部HUD状态栏 */}
      <div className={styles.hudTop}>
        <div className={styles.hudLeft}>
          <span className={styles.hudBracket}>[</span>
          <span className={styles.hudRec}>
            <span className={styles.recDot}></span>REC
          </span>
          <span className={styles.hudSep}>|</span>
          <span className={styles.hudItem}>系统状态: <em className={styles.hl}>运行中</em></span>
          <span className={styles.hudSep}>|</span>
          <span className={styles.hudItem}>节点: <em>HK-CK-0427</em></span>
          <span className={styles.hudBracket}>]</span>
        </div>
        <div className={styles.hudCenter}>
          <span className={styles.hudTime}>{formatTime(time)}</span>
          <span className={styles.hudSep}>::</span>
          <span className={styles.hudDate}>{formatDate(time)}</span>
        </div>
        <div className={styles.hudRight}>
          <span className={styles.hudBracket}>[</span>
          <span className={styles.hudItem}>LAT: 22.3193°N</span>
          <span className={styles.hudSep}>|</span>
          <span className={styles.hudItem}>LNG: 114.1694°E</span>
          <span className={styles.hudSep}>|</span>
          <span className={styles.hudItem}>FPS: 60</span>
          <span className={styles.hudBracket}>]</span>
        </div>
      </div>

      {/* 四角HUD装饰 */}
      <div className={styles.cornerTL}></div>
      <div className={styles.cornerTR}></div>
      <div className={styles.cornerBL}></div>
      <div className={styles.cornerBR}></div>

      {/* 左侧垂直数据流 */}
      <div className={styles.dataStreamLeft}>
        <div className={styles.dataLine}>01001000 01000101 01001100 01001100 01001111</div>
        <div className={styles.dataLine}>01010111 01001111 01010010 01001100 01000100</div>
        <div className={styles.dataLine}>AIGC::VISION::ENGINE v4.2.7</div>
        <div className={styles.dataLine}>RENDER_MODE: REALTIME</div>
        <div className={styles.dataLine}>NEURAL_NET: ACTIVE</div>
      </div>

      {/* 右侧垂直文字 */}
      <div className={styles.sideTextRight}>
        <span className={styles.sideTextInner}>
          创意编码者 × 视觉工程师 × AIGC艺术家
        </span>
      </div>

      {/* 中心内容 */}
      <div className={styles.content}>
        {/* 代码注释式标签 */}
        <div className={styles.codeTag}>
          <span className={styles.codeLineNum}>001</span>
          <span className={styles.codeComment}>{'// 正在初始化作品集序列...'}</span>
        </div>

        {/* ASCII装饰 */}
        <pre className={styles.asciiArt}>{`
   ╔══════════════════════════════════════════╗
   ║  >> 系统启动完成                         ║
   ║  >> 欢迎进入 CALVINKWOK.OS               ║
   ║  >> 创意视觉模块已加载                   ║
   ╚══════════════════════════════════════════╝
        `}</pre>

        <h1 className={styles.title} data-text="超越视觉">
          <span className={styles.titleLine}>
            超越
          </span>
          <span className={styles.titleLine}>
            视觉
          </span>
        </h1>

        {/* 打字机效果描述 */}
        <div className={styles.terminalBlock}>
          <span className={styles.termPrompt}>{'calvin@portfolio:~$'}</span>
          <span className={styles.termCmd}> cat profile.json</span>
          <div className={styles.termOutput}>
            <span className={styles.termBrace}>{'{'}</span>
            <div className={styles.termLine}>
              <span className={styles.termKey}>"name"</span>
              <span className={styles.termColon}>:</span>
              <span className={styles.termStr}>"CalvinKwok 郭建华"</span>
              <span className={styles.termComma}>,</span>
            </div>
            <div className={styles.termLine}>
              <span className={styles.termKey}>"role"</span>
              <span className={styles.termColon}>:</span>
              <span className={styles.termStr}>"AIGC创意视觉设计师"</span>
              <span className={styles.termComma}>,</span>
            </div>
            <div className={styles.termLine}>
              <span className={styles.termKey}>"focus"</span>
              <span className={styles.termColon}>:</span>
              <span className={styles.termStr}>"探索AI+创意+设计的融合"</span>
              <span className={styles.termComma}>,</span>
            </div>
            <div className={styles.termLine}>
              <span className={styles.termKey}>"status"</span>
              <span className={styles.termColon}>:</span>
              <span className={styles.termBool}>"开放合作"</span>
            </div>
            <span className={styles.termBrace}>{'}'}</span>
            <span className={styles.termCursor}></span>
          </div>
        </div>

        {/* CTA按钮组 */}
        <div className={styles.ctaGroup}>
          <a href="#work" className={styles.ctaPrimary}>
            <span className={styles.ctaBracket}>[</span>
            <span className={styles.ctaText}>查看作品</span>
            <span className={styles.ctaArrow}>→</span>
            <span className={styles.ctaBracket}>]</span>
          </a>
          <a href="#contact" className={styles.ctaSecondary}>
            <span className={styles.ctaBracket}>[</span>
            <span className={styles.ctaText}>发起联系</span>
            <span className={styles.ctaBracket}>]</span>
          </a>
        </div>

        {/* 底部状态 */}
        <div className={styles.statsRow}>
          <div className={styles.statItem}>
            <span className={styles.statVal}>100+</span>
            <span className={styles.statLabel}>项目</span>
          </div>
          <div className={styles.statDivider}></div>
          <div className={styles.statItem}>
            <span className={styles.statVal}>10Y+</span>
            <span className={styles.statLabel}>经验</span>
          </div>
          <div className={styles.statDivider}></div>
          <div className={styles.statItem}>
            <span className={styles.statVal}>∞</span>
            <span className={styles.statLabel}>创造力</span>
          </div>
        </div>
      </div>

      {/* 左下角坐标 */}
      <div className={styles.coords}>
        <pre>{`
╔══════════════════════════╗
║ MOUSE.X:  0.000         ║
║ MOUSE.Y:  0.000         ║
║ DEPTH:   00.000          ║
╚══════════════════════════╝
        `}</pre>
      </div>

      {/* 右下角版本信息 */}
      <div className={styles.version}>
        <div className={styles.versionLine}>{'// BUILD: PORTFOLIO_v3.0.0-geek'}</div>
        <div className={styles.versionLine}>{'// RENDER: WEBGL2_CANVAS_ENGINE'}</div>
        <div className={styles.versionLine}>{'// THEME: CYBER_DARK_v2'}</div>
      </div>

      {/* 滚动指示器 */}
      <div className={styles.scrollIndicator}>
        <span className={styles.scrollText}>向下滚动执行下一序列</span>
        <div className={styles.scrollTrack}>
          <div className={styles.scrollThumb}></div>
        </div>
        <span className={styles.scrollKey}>↓</span>
      </div>
    </section>
  )
}

export default Hero
