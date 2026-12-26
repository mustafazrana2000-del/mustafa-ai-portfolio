import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

gsap.registerPlugin(ScrollTrigger)

function setProgress(value: number) {
  document.documentElement.style.setProperty(
    '--scroll-progress',
    String(Math.min(1, Math.max(0, value))),
  )
}

function readProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight
  setProgress(max > 0 ? window.scrollY / max : 0)
}

export function startMotion(): () => void {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  readProgress()

  if (reduce) {
    document.documentElement.classList.add('reduce-motion')
    const onScroll = () => readProgress()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      document.documentElement.classList.remove('reduce-motion')
    }
  }

  document.documentElement.classList.add('has-motion')

  const lenis = new Lenis({
    duration: 1.05,
    smoothWheel: true,
    touchMultiplier: 1.1,
  })

  lenis.on('scroll', ({ progress }: { progress: number }) => {
    setProgress(progress)
    ScrollTrigger.update()
  })

  const ticker = (time: number) => {
    lenis.raf(time * 1000)
  }
  gsap.ticker.add(ticker)
  gsap.ticker.lagSmoothing(0)

  const ctx = gsap.context(() => {
    gsap.from('.hero-copy > *', {
      y: 26,
      duration: 0.9,
      stagger: 0.08,
      ease: 'power3.out',
    })

    gsap.from('.hero-showcase', {
      y: 36,
      duration: 1.05,
      delay: 0.12,
      ease: 'power3.out',
    })

    gsap.utils.toArray<HTMLElement>('.reveal').forEach((el) => {
      gsap.from(el, {
        y: 28,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true,
        },
      })
    })

    gsap.utils.toArray<HTMLElement>('.hero-layer').forEach((el, index) => {
      gsap.to(el, {
        '--sy': `${(index - 1) * 16}px`,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    })

    gsap.utils.toArray<HTMLElement>('.parallax-media').forEach((el) => {
      gsap.fromTo(
        el,
        { yPercent: -5 },
        {
          yPercent: 5,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      )
    })
  })

  const showcase = document.querySelector('.hero-showcase')
  const layers = showcase
    ? Array.from(showcase.querySelectorAll<HTMLElement>('.hero-layer'))
    : []

  const onPointerMove = (event: Event) => {
    if (!(event instanceof PointerEvent) || !(showcase instanceof HTMLElement)) return
    const rect = showcase.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    layers.forEach((layer) => {
      const depth = Number(layer.dataset.depth || 12)
      layer.style.setProperty('--px', `${x * depth}px`)
      layer.style.setProperty('--py', `${y * depth}px`)
    })
  }

  const onPointerLeave = () => {
    layers.forEach((layer) => {
      layer.style.setProperty('--px', '0px')
      layer.style.setProperty('--py', '0px')
    })
  }

  showcase?.addEventListener('pointermove', onPointerMove)
  showcase?.addEventListener('pointerleave', onPointerLeave)

  const onAnchorClick = (event: MouseEvent) => {
    const target = event.target
    if (!(target instanceof Element)) return
    const link = target.closest('a[href^="#"]')
    if (!(link instanceof HTMLAnchorElement)) return
    const id = link.getAttribute('href')
    if (!id || id === '#') return
    const section = document.querySelector(id)
    if (!(section instanceof HTMLElement)) return
    event.preventDefault()
    const header = document.querySelector('.site-header')
    const offset = header instanceof HTMLElement ? -(header.offsetHeight + 12) : -84
    lenis.scrollTo(section, { offset })
  }

  document.addEventListener('click', onAnchorClick)

  return () => {
    document.removeEventListener('click', onAnchorClick)
    showcase?.removeEventListener('pointermove', onPointerMove)
    showcase?.removeEventListener('pointerleave', onPointerLeave)
    ctx.revert()
    gsap.ticker.remove(ticker)
    lenis.destroy()
    document.documentElement.classList.remove('has-motion')
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
  }
}
