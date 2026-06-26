import { useEffect, useRef } from 'react'
import styles from './Services.module.css'

const Services = () => {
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

  const services = [
    {
      lineNo: '012',
      fnName: 'AI-Image',
      icon: '▣',
      status: '运行中',
      description: 'AI图像生成、编辑与增强服务。运用尖端图像生成模型打造高质量视觉作品，从概念到成品的一站式AI图像工作流。',
      params: ['--engine=seedream/banana/gpt-image', '--output=8k', '--format=jpg/png'],
    },
    {
      lineNo: '028',
      fnName: 'AI-Motion',
      icon: '▶',
      status: '运行中',
      description: 'AI驱动的动态视觉与动画创作服务。从视频生成到动态海报，打造引人入胜的运动影像内容。',
      params: ['--engine=seedance/kling', '--fps=60', '--format=mp4/webm'],
    },
    {
      lineNo: '045',
      fnName: 'AI-Music',
      icon: '♫',
      status: '运行中',
      description: 'AI音乐创作与音画融合服务。通过AI生成原创音乐、音效和AIMV作品，实现视觉与听觉的完美共鸣。',
      params: ['--engine=suno', '--genre=cinematic', '--sync=beat'],
    },
    {
      lineNo: '062',
      fnName: 'Vibe-Coding',
      icon: '<>',
      status: '运行中',
      description: '创意编程与交互相应式设计。用代码驱动视觉艺术，融合AI生成能力构建沉浸式数字体验与创新交互。',
      params: ['--stack=react/three', '--target=web', '--prototype=true'],
    },
  ]

  // TUI menu items
  const menuItems = [
    { key: '01', label: 'AI-Image', status: 'ON' },
    { key: '02', label: 'AI-Motion', status: 'ON' },
    { key: '03', label: 'AI-Music', status: 'ON' },
    { key: '04', label: 'Vibe-Coding', status: 'ON' },
  ]

  return (
    <section id="services" className={styles.services} ref={sectionRef}>
      {/* Watermark */}
      <div className={styles.watermark} aria-hidden="true">03</div>

      <div className={styles.inner}>
        {/* Terminal prompt header */}
        <div className={styles.termPrompt} data-fade>
          <span className={styles.promptUser}>guest@ck-portfolio</span>
          <span className={styles.promptSep}>:</span>
          <span className={styles.promptPath}>~/services</span>
          <span className={styles.promptSym}>$</span>
          <span className={styles.promptCmd}>service --list</span>
          <span className={styles.promptCursor}></span>
        </div>

        {/* Section label */}
        <div className={styles.sectionLabel} data-fade>
          <span className={styles.lineNo}>001</span>
          <span className={styles.labelText}>{'// 服务项目'}</span>
          <span className={styles.labelLine}></span>
        </div>

        {/* Two-column layout: TUI menu + code cards */}
        <div className={styles.layout}>
          {/* Left: TUI menu */}
          <div className={styles.tuiPanel} data-fade>
            <div className={styles.tuiHeader}>
              <span className={styles.tuiDots}>
                <span className={styles.tuiDot + ' ' + styles.dotRed}></span>
                <span className={styles.tuiDot + ' ' + styles.dotYellow}></span>
                <span className={styles.tuiDot + ' ' + styles.dotGreen}></span>
              </span>
              <span className={styles.tuiTitle}>services.tui</span>
              <span className={styles.tuiVer}>v1.0.3</span>
            </div>

            <div className={styles.tuiBody}>
              <div className={styles.tuiInfo}>
                <span className={styles.tuiInfoKey}>模块</span>
                <span className={styles.tuiInfoVal}>services.core</span>
              </div>
              <div className={styles.tuiInfo}>
                <span className={styles.tuiInfoKey}>已加载</span>
                <span className={styles.tuiInfoVal + ' ' + styles.tuiOk}>4/4 [OK]</span>
              </div>
              <div className={styles.tuiInfo}>
                <span className={styles.tuiInfoKey}>运行时长</span>
                <span className={styles.tuiInfoVal}>1095d 04h</span>
              </div>

              <div className={styles.tuiDivider}></div>

              <div className={styles.tuiMenuHeader}>
                <span className={styles.tuiColKey}>编号</span>
                <span className={styles.tuiColLabel}>服务</span>
                <span className={styles.tuiColStatus}>状态</span>
              </div>

              {menuItems.map((item, i) => (
                <div key={i} className={styles.tuiMenuItem}>
                  <span className={styles.tuiColKey}>[{item.key}]</span>
                  <span className={styles.tuiColLabel}>{item.label}</span>
                  <span className={`${styles.tuiColStatus} ${item.status === 'ON' ? styles.statusOn : styles.statusIdle}`}>
                    {item.status === 'ON' ? '● 运行中' : '○ 空闲'}
                  </span>
                </div>
              ))}

              <div className={styles.tuiDivider}></div>

              <div className={styles.tuiFooter}>
                <span className={styles.tuiHint}>
                  <span className={styles.tuiKeyHint}>[ENTER]</span> 选择
                </span>
                <span className={styles.tuiHint}>
                  <span className={styles.tuiKeyHint}>[ESC]</span> 返回
                </span>
                <span className={styles.tuiHint}>
                  <span className={styles.tuiKeyHint}>[?]</span> 帮助
                </span>
              </div>
            </div>
          </div>

          {/* Right: Service code cards */}
          <div className={styles.cardsCol}>
            <div className={styles.cardsHeader} data-fade>
              <h2 className={styles.title}>
                <span className={styles.titleComment}>{'// 功能列表'}</span>
                核心<br />服务<span className={styles.titleCursor}></span>
              </h2>
            </div>

            <div className={styles.cardsGrid}>
              {services.map((svc, i) => (
                <div
                  key={i}
                  className={styles.card}
                  data-fade
                  style={{ transitionDelay: `${i * 0.08}s` }}
                >
                  {/* Code block line number gutter */}
                  <div className={styles.cardGutter}>
                    <span className={styles.gutterLine}>{svc.lineNo}</span>
                  </div>

                  <div className={styles.cardContent}>
                    {/* Card header: icon + fn name + status */}
                    <div className={styles.cardHead}>
                      <div className={styles.cardIcon}>
                        <span>{svc.icon}</span>
                      </div>
                      <div className={styles.cardFn}>
                        <h3 className={styles.fnName}>
                          {svc.fnName}
                          <span className={styles.fnParen}>()</span>
                        </h3>
                        <span className={styles.fnStatus}>
                          <span className={styles.fnStatusDot}></span>
                          {'// ' + svc.status}
                        </span>
                      </div>
                    </div>

                    {/* Card body: description */}
                    <p className={styles.cardDesc}>
                      <span className={styles.descPrefix}>{'/* '}</span>
                      {svc.description}
                      <span className={styles.descPrefix}>{' */'}</span>
                    </p>

                    {/* Params as flags */}
                    <div className={styles.cardParams}>
                      {svc.params.map((p, pi) => (
                        <span key={pi} className={styles.param}>{p}</span>
                      ))}
                    </div>

                    {/* Hover prompt */}
                    <div className={styles.cardPrompt}>
                      <span className={styles.promptArrow}>{'>'}</span>
                      <span className={styles.promptText}>execute()</span>
                    </div>
                  </div>

                  {/* Cut corner top-right */}
                  <div className={styles.cardCut}></div>

                  {/* Left accent bar */}
                  <div className={styles.cardAccent}></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom terminal line */}
        <div className={styles.termFooter} data-fade>
          <span className={styles.termFooterPrompt}>$</span>
          <span className={styles.termFooterText}>echo "所有服务运行正常，随时可以开始合作。"</span>
          <span className={styles.termFooterOut}>{'=>'} 所有服务运行正常，随时可以开始合作。</span>
        </div>
      </div>
    </section>
  )
}

export default Services
