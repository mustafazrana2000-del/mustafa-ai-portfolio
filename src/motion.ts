import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

export function startMotion(): () => void {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce) {
    document.documentElement.classList.add('reduce-motion')
    return () => {
      document.documentElement.classList.remove('reduce-motion')
    }
  }

  document.documentElement.classList.add('has-motion')

  const lenis = new Lenis({
    duration: 1.05,
    smoothWheel: true,
    touchMultiplier: 1.1,
  })

  lenis.on('scroll', ScrollTrigger.update)

  const ticker = (time: number) => {
    lenis.raf(time * 1000)
  }
  gsap.ticker.add(ticker)
  gsap.ticker.lagSmoothing(0)

  const ctx = gsap.context(() => {
    gsap.from('.hero-copy > *', {
      y: 22,
      duration: 0.85,
      stagger: 0.07,
      ease: 'power3.out',
    })

    gsap.utils.toArray<HTMLElement>('.reveal').forEach((el) => {
      gsap.from(el, {
        y: 28,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true,
        },
      })
    })

    gsap.utils.toArray<HTMLElement>('.work-card, .offer-card, .proof-item').forEach((el) => {
      gsap.from(el, {
        y: 22,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 92%',
          once: true,
        },
      })
    })
  })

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
    ctx.revert()
    gsap.ticker.remove(ticker)
    lenis.destroy()
    document.documentElement.classList.remove('has-motion')
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
  }
}
