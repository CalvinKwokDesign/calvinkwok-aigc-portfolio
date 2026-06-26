import { useEffect, useRef, useState } from 'react'
import styles from './Work.module.css'
import project001 from '../../assets/project_001.png'
import project002 from '../../assets/project_002.jpg'
import project003 from '../../assets/project_003.jpg'
import project004 from '../../assets/project_004.jpg'
import project005 from '../../assets/project_005.jpg'
import project006 from '../../assets/project_006.jpg'
import project007 from '../../assets/project_007.jpg'
import project008 from '../../assets/project_008.jpg'
import project009 from '../../assets/project_009.jpg'
import project010 from '../../assets/project_010.jpg'
import project011 from '../../assets/project_011.jpg'
import project012 from '../../assets/project_012.jpg'
import project013 from '../../assets/project_013.jpg'
import project014 from '../../assets/project_014.png'

const Work = () => {
  const sectionRef = useRef(null)
  const [activeFilter, setActiveFilter] = useState('ALL')
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const videoRef = useRef(null)

  const openModal = (project) => {
    setSelectedProject(project)
    setCurrentImageIndex(0)
    setModalOpen(true)
    document.body.style.overflow = 'hidden'
  }

  const closeModal = () => {
    setModalOpen(false)
    setSelectedProject(null)
    document.body.style.overflow = ''
  }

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

  useEffect(() => {
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  const filters = [
    { key: 'ALL', label: '全部' },
    { key: 'AI_ART', label: 'AI视觉图像  AI-IMAGE' },
    { key: 'MOTION', label: 'AI视觉影像  AI-MOTION' },
    { key: 'AI_MUSIC', label: 'AI音乐影像  AI-MUSIC' },
  ]

  const projects = [
    {
      index: '001',
      filename: 'master_purple_gold.aigc',
      title: '非凡大师-腕上紫气金来',
      category: 'MOTION',
      categoryBadge: 'AIGC / 视觉影像 / ULTIMATE DESIGN',
      tags: ['Seedream', 'VEO 3.1'],
      description: '王者之气，惺惺相惜。当紫腕遇上金狮，这是一场王者之会。',
      status: '精选',
      image: project001,
      video: '/assets/videos/project_001.mp4',
      gradient: styles.grad1,
    },
    {
      index: '002',
      filename: 'no1_choice.aigc',
      title: 'No.1的选择 给唯一的你',
      category: 'MOTION',
      categoryBadge: 'AIGC / 视觉影像 / JungKwanJang',
      tags: ['Seedream', 'Kling 3.0'],
      description: '世界上好东西很多，但唯一只有一个。No.1的选择，送给唯一的你。',
      status: '精选',
      image: project002,
      video: '/assets/videos/project_002.mp4',
      gradient: styles.grad2,
    },
    {
      index: '003',
      filename: 'heavenly_ginseng.aigc',
      title: '天赐之参 礼遇贵人',
      category: 'MOTION',
      categoryBadge: 'AIGC / 视觉影像 / JungKwanJang',
      tags: ['Seedream', 'Seedance'],
      description: '自古尊天，万物仰止；正官庄天参 稀世臻礼。',
      status: '精选',
      image: project003,
      video: '/assets/videos/project_003.mp4',
      gradient: styles.grad3,
    },
    {
      index: '004',
      filename: 'zgz_mayear.aigc',
      title: '百年正官庄 马年祝成功',
      category: 'MOTION',
      categoryBadge: 'AIGC / 视觉影像 / JungKwanJang',
      tags: ['Seedream', 'Seedance'],
      description: '赠一参 立根本 祝成功 马年生肖限量版高丽参',
      status: '精选',
      image: project004,
      video: '/assets/videos/project_004.mp4',
      gradient: styles.grad4,
    },
    {
      index: '005',
      filename: 'boost_spirit.aigc',
      title: '提振精气神',
      category: 'MOTION',
      categoryBadge: 'AIGC / 视觉影像 / JungKwanJang',
      tags: ['Seedream', 'VEO 3.1'],
      description: '百年正官庄  提振精气神',
      status: '精选',
      image: project005,
      video: '/assets/videos/project_005.mp4',
      gradient: styles.grad5,
    },
    {
      index: '006',
      filename: 'right_gift.aigc',
      title: '送对的不送贵的',
      category: 'MOTION',
      categoryBadge: 'AIGC / 视觉影像 / JungKwanJang',
      tags: ['banana 2', 'Seedance 2.0'],
      description: '叁叁IP520轻松小剧场-送礼只选对的',
      status: '精选',
      image: project006,
      video: '/assets/videos/project_006.mp4',
      gradient: styles.grad6,
    },
    {
      index: '007',
      filename: 'byhealth_promo.aigc',
      title: '港版健力多AI推广图',
      category: 'AI_ART',
      categoryBadge: 'AIGC / 视觉图像 / BY-HEALTH',
      tags: ['Seedream', 'banana'],
      description: '健力多新一代2260',
      status: '精选',
      image: project007,
      images: [
        '/assets/images/project_007/02.png',
        '/assets/images/project_007/03.png',
        '/assets/images/project_007/04.png',
        '/assets/images/project_007/05.png',
        '/assets/images/project_007/06.jpg',
        '/assets/images/project_007/01.png',
      ],
      gradient: styles.grad7,
    },
    {
      index: '008',
      filename: 'antarctic_lake.aigc',
      title: '南极冰下湖合作推广图',
      category: 'AI_ART',
      categoryBadge: 'AIGC / 视觉图像 / BY-HEALTH',
      tags: ['Seedream'],
      description: '汤臣倍健 用科学 营养生命，助力中国南极科考生命探索',
      status: '精选',
      image: project008,
      images: [
        '/assets/images/project_008/01.jpg',
        '/assets/images/project_008/02.jpg',
        '/assets/images/project_008/03.jpg',
        '/assets/images/project_008/04.jpg',
        '/assets/images/project_008/05.jpg',
        '/assets/images/project_008/06.jpg',
      ],
      gradient: styles.grad8,
    },
    {
      index: '009',
      filename: 'hongsen_model.aigc',
      title: '红参元虚拟AI模特组图',
      category: 'AI_ART',
      categoryBadge: 'AIGC / 视觉图像 / JUNGKWANJANG',
      tags: ['Banana'],
      description: '时尚活力模特产品展示组图',
      status: '精选',
      image: project009,
      images: [
        '/assets/images/project_009/01.jpg',
        '/assets/images/project_009/02.jpg',
        '/assets/images/project_009/03.jpg',
        '/assets/images/project_009/04.jpg',
        '/assets/images/project_009/05.jpg',
        '/assets/images/project_009/06.jpg',
        '/assets/images/project_009/07.jpg',
        '/assets/images/project_009/08.jpg',
        '/assets/images/project_009/09.jpg',
      ],
      gradient: styles.grad9,
    },
    {
      index: '010',
      filename: 'meixin_taste.aigc',
      title: '美心味道 香港制造',
      category: 'AI_MUSIC',
      categoryBadge: 'AIGC / 音乐影像 / 数字藏品 / 美心月饼',
      tags: ['Seedream', 'Seedance', 'Suno'],
      description: '美心x鲸探发起的美心味道 香港制造数字藏品音乐影像作品打造',
      status: '精选',
      image: project010,
      video: '/assets/videos/project_007.mp4',
      gradient: styles.grad10,
    },
    {
      index: '011',
      filename: 'settle_sadness_aimv.aigc',
      title: '跟悲伤结了账AIMV',
      category: 'AI_MUSIC',
      categoryBadge: 'AIGC / 音乐影像 / MV',
      tags: ['Seedream', 'Seedance'],
      description: '我把思念跟回忆跟悲伤结了账，发现流泪和心碎不过是皮外伤',
      status: '精选',
      image: project011,
      video: '/assets/videos/project_008.mp4',
      gradient: styles.grad11,
    },
    {
      index: '012',
      filename: 'sad_fan_aimv.aigc',
      title: '悲画扇AIMV',
      category: 'AI_MUSIC',
      categoryBadge: 'AIGC / 音乐影像 / MV',
      tags: ['Seedream', 'Seedance'],
      description: '都走到陌路天边永不相见，何事秋风悲画扇',
      status: '精选',
      image: project012,
      video: '/assets/videos/project_009.mp4',
      gradient: styles.grad12,
    },
    {
      index: '013',
      filename: 'little_star.aigc',
      title: '小星星',
      category: 'MOTION',
      categoryBadge: 'AIGC / 视觉影像 / 微电影',
      tags: ['Banana', 'Seedance 2.0'],
      description: '我们好像都太习惯羡慕别人，向外寻光，好像却一直忘了自己也有光',
      status: '精选',
      image: project013,
      video: '/assets/videos/project_013.mp4',
      gradient: styles.grad13,
    },
    {
      index: '014',
      filename: 'trash_can.aigc',
      title: '垃圾桶',
      category: 'MOTION',
      categoryBadge: 'AIGC / 视觉影像 / 微电影',
      tags: ['Banana', 'Kling 3'],
      description: '当陪伴一再的缺失，小孩子只会对这个玩笑越来越疑惑 小孩子会问"我真的是从垃圾桶里捡来的？"',
      status: '精选',
      image: project014,
      video: '/assets/videos/project_014.mp4',
      gradient: styles.grad14,
    },
  ]

  const filteredProjects = activeFilter === 'ALL'
    ? projects
    : projects.filter(p => p.category === activeFilter)

  return (
    <section id="work" className={styles.work} ref={sectionRef}>
      {/* Watermark */}
      <div className={styles.watermark} aria-hidden="true">02</div>

      {/* Scanline overlay for this section */}
      <div className={styles.scanOverlay} aria-hidden="true"></div>

      <div className={styles.inner}>
        {/* Terminal status bar */}
        <div className={styles.termBar} data-fade>
          <div className={styles.termBarLeft}>
            <span className={styles.termBarDot + ' ' + styles.termDotRed}></span>
            <span className={styles.termBarDot + ' ' + styles.termDotYellow}></span>
            <span className={styles.termBarDot + ' ' + styles.termDotGreen}></span>
            <span className={styles.termBarFile}>~/portfolio/works/</span>
          </div>
          <div className={styles.termBarRight}>
            <span className={styles.termBarStat}>
              总计: <strong>{String(projects.length).padStart(2, '0')} 个项目</strong>
            </span>
            <span className={styles.termBarSep}>|</span>
            <span className={styles.termBarStat}>
              状态: <strong className={styles.statOk}>已同步</strong>
            </span>
          </div>
        </div>

        {/* Section label */}
        <div className={styles.sectionLabel} data-fade>
          <span className={styles.lineNo}>001</span>
          <span className={styles.labelText}>{'// 精选作品'}</span>
          <span className={styles.labelLine}></span>
        </div>

        {/* Header area */}
        <div className={styles.headerRow} data-fade>
          <div className={styles.headerTitle}>
            <h2 className={styles.title}>
              项目<span className={styles.titleAccent}>{'//'}</span>
              <br />作品
            </h2>
            <p className={styles.subtitle}>
              <span className={styles.subPrefix}>{'/* '}</span>
              AIGC相关的精选视觉设计作品集
              <span className={styles.subPrefix}>{' */'}</span>
            </p>
          </div>
        </div>

        {/* File tab filter bar */}
        <div className={styles.tabBar} data-fade>
          <div className={styles.tabTrack}>
            {filters.map(filter => (
              <button
                key={filter.key}
                className={`${styles.tab} ${activeFilter === filter.key ? styles.tabActive : ''}`}
                onClick={() => setActiveFilter(filter.key)}
              >
                <span className={styles.tabIcon}>{activeFilter === filter.key ? '>' : ' '}</span>
                <span className={styles.tabName}>{filter.label}</span>
              </button>
            ))}
          </div>
          <div className={styles.tabCounter}>
            <span className={styles.counterLabel}>显示:</span>
            <span className={styles.counterVal}>{String(filteredProjects.length).padStart(2, '0')}/{String(projects.length).padStart(2, '0')}</span>
          </div>
        </div>

        {/* Project grid */}
        <div className={styles.grid}>
          {filteredProjects.map((project, index) => (
            <div
              key={project.index}
              className={`${styles.card} fade-in visible`}
              data-fade
              style={{ transitionDelay: `${index * 0.08}s` }}
              role="button"
              tabIndex={0}
              onClick={() => openModal(project)}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(project) } }}
            >
              {/* Window chrome */}
              <div className={styles.cardChrome}>
                <div className={styles.chromeDots}>
                  <span className={styles.cDot + ' ' + styles.cRed}></span>
                  <span className={styles.cDot + ' ' + styles.cYellow}></span>
                  <span className={styles.cDot + ' ' + styles.cGreen}></span>
                </div>
                <div className={styles.chromeFile}>
                  <span className={styles.chromeIcon}>{'//'}</span>
                  {project.filename}
                </div>
                <div className={`${styles.chromeStatus} ${project.status === '精选' ? styles.statusFeatured : styles.statusCompleted}`}>
                  [{project.status}]
                </div>
              </div>

              {/* Image area */}
              <div
                className={`${styles.cardImage} ${project.gradient} ${project.image ? styles.hasImage : ''}`}
                style={project.image ? { backgroundImage: `url(${project.image})` } : {}}
              >
                <div className={styles.cardImageNoise}></div>
                <div className={styles.cardImageScan}></div>
                <div className={styles.cardGrid}></div>
              </div>

              {/* Content */}
              <div className={styles.cardBody}>
                <div className={styles.cardMeta}>
                  <span className={styles.lineNoSm}>{String(28 + index * 7).padStart(3, '0')}</span>
                  <span className={styles.cardCategory}>
                    <span className={styles.catBracket}>{'<'}</span>
                    {project.categoryBadge}
                    <span className={styles.catBracket}>{' />'}</span>
                  </span>
                </div>
                <h3 className={styles.cardTitle}>{project.title}</h3>
                <p className={styles.cardDesc}>
                  <span className={styles.commentPrefix}>{'// '}</span>
                  {project.description}
                </p>
                <div className={styles.cardTags}>
                  {project.tags.map((tag, ti) => (
                    <span key={ti} className={styles.codeTag}>
                      <span className={styles.codeTagBracket}>{'<'}</span>{tag}<span className={styles.codeTagBracket}>{' />'}</span>
                    </span>
                  ))}
                </div>
                <div className={styles.cardFooter}>
                  <span className={styles.cardPrompt}>
                    <span className={styles.promptSym}>{'>'}</span> 查看项目
                  </span>
                  <div className={styles.cardArrow}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7"></line>
                      <polyline points="7 7 17 7 17 17"></polyline>
                    </svg>
                  </div>
                </div>
              </div>

              {/* Hover glow border */}
              <div className={styles.cardGlow}></div>

              {/* Corner brackets */}
              <div className={styles.cardCorner + ' ' +styles.cTL}></div>
              <div className={styles.cardCorner + ' ' +styles.cTR}></div>
              <div className={styles.cardCorner + ' ' +styles.cBL}></div>
              <div className={styles.cardCorner + ' ' +styles.cBR}></div>
            </div>
          ))}
        </div>

        {/* Footer terminal line */}
        <div className={styles.loadingLine} data-fade>
          <span className={styles.loadPrompt}>$</span>
          <span className={styles.loadCmd}>ls -la ./works/ | wc -l</span>
          <span className={styles.loadResult}>{'=>'} {String(projects.length).padStart(2, '0')} 条记录</span>
          <span className={styles.termCursor}></span>
        </div>
      </div>

      {/* Project Modal */}
      {modalOpen && selectedProject && (
        <div className={styles.modalOverlay} onClick={closeModal}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <button className={styles.modalClose} onClick={closeModal} aria-label="关闭弹窗">×</button>
            <div className={styles.modalContent}>
              {selectedProject.video ? (
                <video
                  ref={videoRef}
                  className={styles.modalVideo}
                  src={selectedProject.video}
                  controls
                  autoPlay
                  muted
                  playsInline
                />
              ) : selectedProject.images && selectedProject.images.length > 0 ? (
                <div className={styles.modalImageGallery}>
                  <img
                    className={styles.modalGalleryImg}
                    src={selectedProject.images[currentImageIndex]}
                    alt={`${selectedProject.title} ${currentImageIndex + 1}`}
                  />
                  <button
                    className={styles.galleryArrow + ' ' + styles.galleryArrowLeft}
                    onClick={() => setCurrentImageIndex(prev => prev === 0 ? selectedProject.images.length - 1 : prev - 1)}
                    aria-label="上一张图片"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
                  </button>
                  <button
                    className={styles.galleryArrow + ' ' + styles.galleryArrowRight}
                    onClick={() => setCurrentImageIndex(prev => prev === selectedProject.images.length - 1 ? 0 : prev + 1)}
                    aria-label="下一张图片"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                  </button>
                  <div className={styles.galleryDots}>
                    {selectedProject.images.map((_, i) => (
                      <span
                        key={i}
                        className={styles.galleryDot + ' ' + (i === currentImageIndex ? styles.galleryDotActive : '')}
                        onClick={() => setCurrentImageIndex(i)}
                      />
                    ))}
                  </div>
                  <span className={styles.galleryCounter}>{currentImageIndex + 1} / {selectedProject.images.length}</span>
                </div>
              ) : (
                <div
                  className={styles.modalImage}
                  style={{ backgroundImage: `url(${selectedProject.image})` }}
                />
              )}
              <div className={styles.modalInfo}>
                <div className={styles.modalMeta}>
                  <span className={styles.modalIndex}>// 项目_{selectedProject.index}</span>
                  <span className={styles.modalCategory}>
                    <span className={styles.catBracket}>{'<'}</span>
                    {selectedProject.categoryBadge}
                    <span className={styles.catBracket}>{' />'}</span>
                  </span>
                </div>
                <h3 className={styles.modalTitle}>{selectedProject.title}</h3>
                <p className={styles.modalDesc}>
                  <span className={styles.commentPrefix}>{'// '}</span>
                  {selectedProject.description}
                </p>
                <div className={styles.modalTags}>
                  {selectedProject.tags.map((tag, ti) => (
                    <span key={ti} className={styles.codeTag}>
                      <span className={styles.codeTagBracket}>{'<'}</span>{tag}<span className={styles.codeTagBracket}>{' />'}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Work
