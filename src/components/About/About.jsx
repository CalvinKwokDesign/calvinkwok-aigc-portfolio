import { useEffect, useRef, useState } from 'react'
import portrait from '../../assets/portrait.jpg'
import styles from './About.module.css'

const About = () => {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible)
          }
        })
      },
      { threshold: 0.1 }
    )

    const elements = sectionRef.current?.querySelectorAll('[data-fade]')
    elements?.forEach(el => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const stats = [
    { value: '0x64', label: '项目', sub: '100+', pct: 95 },
    { value: '0x08', label: '品牌', sub: '8+', pct: 65 },
    { value: '0x0A', label: '年经验', sub: '10+', pct: 70 },
    { value: '∞', label: '创造力', sub: '∞', pct: 100 },
  ]

  const timeoutsRef = useRef({})
  const [barWidths, setBarWidths] = useState(() => stats.map(s => s.pct))

  const animateBar = (index) => {
    if (timeoutsRef.current[index]) {
      clearTimeout(timeoutsRef.current[index])
    }
    setBarWidths(prev => {
      const next = [...prev]
      next[index] = 0
      return next
    })
    timeoutsRef.current[index] = setTimeout(() => {
      setBarWidths(prev => {
        const next = [...prev]
        next[index] = stats[index].pct
        return next
      })
    }, 30)
  }

  const skills = [
    'AI-Image', 'AI-Motion', 'Photoshop', 'Illustrator',
    'Cinema 4D', 'Seedance', 'Nano Banana', 'Seedream',
    'GPT-image'
  ]

  return (
    <section id="about" className={styles.about} ref={sectionRef}>
      {/* Background data streams */}
      <div className={styles.dataStream} aria-hidden="true">
        <div className={styles.streamColumn}>
          01001000 01100101 01101100 01101100 01101111
          01000001 01001001 01000111 01000011 00100000
          0x43 0x4B 0x57 0x4F 0x4B 00101101 00111111
          CALVIN.KWOK :: SYSTEM.ONLINE
        </div>
        <div className={styles.streamColumn}>
          78 65 78 74 2D 67 65 6E 00 6C 6F 61 64 2E 2E 2E
          41 49 20 43 72 65 61 74 69 76 65 20 53 75 69 74
          65 2F 2F 20 64 65 73 69 67 6E 20 62 79 20 43 4B
          0xDEAD 0xBEEF 0xCAFE 0xBABE
        </div>
      </div>

      {/* Watermark */}
      <div className={styles.watermark} aria-hidden="true">01</div>

      {/* Vertical side label */}
      <div className={styles.sideLabel} aria-hidden="true">关于数据</div>

      {/* Corner brackets */}
      <div className={styles.cornerTL} aria-hidden="true"></div>
      <div className={styles.cornerTR} aria-hidden="true"></div>
      <div className={styles.cornerBL} aria-hidden="true"></div>
      <div className={styles.cornerBR} aria-hidden="true"></div>

      <div className={styles.inner}>
        {/* Terminal header */}
        <div className={styles.termHeader} data-fade>
          <span className={styles.termPrompt}>$</span>
          <span className={styles.termCmd}>cat</span>
          <span className={styles.termPath}>~/portfolio/about.md</span>
          <span className={styles.termCursor}></span>
          <span className={styles.termStatus}>正在读取: about.md...</span>
        </div>

        {/* Section label */}
        <div className={styles.sectionLabel} data-fade>
          <span className={styles.lineNo}>001</span>
          <span className={styles.labelText}>{'// 关于CalvinKwok'}</span>
          <span className={styles.labelLine}></span>
        </div>

        <div className={styles.grid}>
          {/* Left: Avatar / ID Card */}
          <div className={styles.idCard} data-fade>
            <div className={styles.idCardChrome}>
              <span className={styles.chromeDot + ' ' + styles.dotRed}></span>
              <span className={styles.chromeDot + ' ' + styles.dotYellow}></span>
              <span className={styles.chromeDot + ' ' + styles.dotGreen}></span>
              <span className={styles.chromeTitle}>身份卡.hex</span>
            </div>

            <div className={styles.hexFrame}>
              {/* Hexagon drawn in CSS */}
              <div className={styles.hexagon}>
                <div className={styles.hexInner}>
                  <img src={portrait} alt="CalvinKwok" className={styles.portrait} />
                </div>
              </div>

              {/* Data readout around hex */}
              <div className={styles.hexDataTL}>
                <span className={styles.dataKey}>ID</span>
                <span className={styles.dataVal}>#0x0001</span>
              </div>
              <div className={styles.hexDataTR}>
                <span className={styles.dataKey}>状态</span>
                <span className={styles.dataVal + ' ' + styles.dataOnline}>在线</span>
              </div>
              <div className={styles.hexDataBL}>
                <span className={styles.dataKey}>位置</span>
                <span className={styles.dataVal}>广州/online</span>
              </div>
              <div className={styles.hexDataBR}>
                <span className={styles.dataKey}>运行时间</span>
                <span className={styles.dataVal}>SINCE 1992</span>
              </div>

              {/* Corner crosshairs */}
              <div className={styles.crosshair + ' ' + styles.chTL}></div>
              <div className={styles.crosshair + ' ' + styles.chTR}></div>
              <div className={styles.crosshair + ' ' + styles.chBL}></div>
              <div className={styles.crosshair + ' ' + styles.chBR}></div>
            </div>

            {/* Mini terminal log */}
            <div className={styles.idLog}>
              <div className={styles.logLine}><span className={styles.logTs}>[00:01]</span> 初始化 sys.designer.load()</div>
              <div className={styles.logLine}><span className={styles.logTs}>[00:02]</span> 加载 module.aigc ........ [OK]</div>
              <div className={styles.logLine}><span className={styles.logTs}>[00:03]</span> 加载 module.motion ....... [OK]</div>
              <div className={styles.logLine}><span className={styles.logTs}>[00:04]</span> 加载 module.brand ........ [OK]</div>
              <div className={styles.logLine}><span className={styles.logTs}>[00:05]</span> 网络连接 ............... <span className={styles.dataOnline}>[已连接]</span></div>
            </div>
          </div>

          {/* Right: Bio & Stats */}
          <div className={styles.content}>
            {/* Man-page style bio */}
            <div className={styles.manPage} data-fade>
              <div className={styles.manHeader}>
                <span className={styles.manSection}>名称</span>
              </div>
              <div className={styles.manLine}>
                <span className={styles.manKw}>CalvinKwok</span>
                <span className={styles.manSep}>—</span>
                <span>AIGC创意视觉设计师</span>
              </div>

              <div className={styles.manHeader}>
                <span className={styles.manSection}>概要</span>
              </div>
              <div className={styles.manLine}>
                <span className={styles.manKw}>CalvinKwok</span>
                <span className={styles.manFlag}>[--aigc]</span>
                <span className={styles.manFlag}>[--motion]</span>
                <span className={styles.manFlag}>[--brand]</span>
              </div>

              <div className={styles.manHeader}>
                <span className={styles.manSection}>描述</span>
              </div>
              <div className={styles.manBody}>
                <p className={styles.manP}>
                  <span className={styles.lineNoInline}>12</span>
                  你好，我是 <span className={styles.hlCyan}>CalvinKwok</span>，一名专注于
                  <span className={styles.hlPink}> AIGC </span>领域的创意视觉设计师。
                  热衷于探索人工智能技术与视觉设计的融合点，致力于将AI的无限可能
                  转化为触动人心的视觉作品。
                </p>
                <p className={styles.manP}>
                  <span className={styles.lineNoInline}>24</span>
                  在多年的AIGC创作实践中，服务过多家知名品牌，
                  涵盖品牌视觉、概念设计、动态视觉等领域。我相信
                  <span className={styles.hlPink}>AI是创意的延伸</span>，优秀的设计应当在美学与功能之间找到完美平衡。
                </p>
              </div>
            </div>

            {/* System metrics */}
            <div className={styles.metricsBlock} data-fade>
              <div className={styles.metricsHeader}>
                <span className={styles.metricsTitle}>[ 系统指标 ]</span>
                <span className={styles.metricsStatus}>实时</span>
              </div>
              <div className={styles.metricsGrid}>
                {stats.map((stat, i) => (
                  <div
                    key={i}
                    className={styles.metricItem}
                    onMouseEnter={() => animateBar(i)}
                  >
                    <div className={styles.metricTop}>
                      <span className={styles.metricLabel}>{stat.label}</span>
                      <span className={styles.metricHex}>{stat.value}</span>
                    </div>
                    <div className={styles.metricBar}>
                      <div
                        className={styles.metricFill}
                        style={{
                          width: barWidths[i] + '%',
                          transition: barWidths[i] === 0 ? 'none' : 'width 1.5s cubic-bezier(0.16, 1, 0.3, 1)',
                        }}
                      >
                        <span className={styles.metricVal}>{stat.sub}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills as code tags */}
            <div className={styles.skillsBlock} data-fade>
              <div className={styles.skillsHeader}>
                <span className={styles.lineNo}>048</span>
                <span className={styles.skillsLabel}>{'// 技能栈'}</span>
              </div>
              <div className={styles.skillsTags}>
                {skills.map((skill, i) => (
                  <span key={i} className={styles.skillTag}>
                    <span className={styles.tagBracket}>{'<'}</span>
                    {skill}
                    <span className={styles.tagBracket}>{' />'}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Social links */}
            <div className={styles.social} data-fade>
              <span className={styles.socialLabel}>{'// 联系方式'}</span>
              <div className={styles.socialLinks}>
                <a href="mailto:wolfgjh@163.com" className={styles.socialLink} aria-label="Email">
                  <span className={styles.socialIcon}>[@]</span>
                  <span className={styles.socialText}>邮箱：wolfgjh@163.com</span>
                </a>
                <a href="tel:18825178395" className={styles.socialLink} aria-label="Phone">
                  <span className={styles.socialIcon}>[Ph]</span>
                  <span className={styles.socialText}>电话：188-2517-8395</span>
                </a>
                <a href="#" className={styles.socialLink} aria-label="WeChat">
                  <span className={styles.socialIcon}>[Wx]</span>
                  <span className={styles.socialText}>微信：CalvinKwok003</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
