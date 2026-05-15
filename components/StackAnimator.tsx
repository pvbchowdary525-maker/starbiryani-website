'use client'

import { useEffect } from 'react'

export default function StackAnimator() {
  useEffect(() => {
    if (window.innerWidth < 768) return   // mobile: no animation

    const init = async () => {
      const { default: gsap }          = await import('gsap')
      const { default: ScrollTrigger } = await import('gsap/ScrollTrigger')
      gsap.registerPlugin(ScrollTrigger)

      // Find all stack cards in DOM order
      const cards = Array.from(
        document.querySelectorAll<HTMLElement>('.stack-card')
      )
      const inners = Array.from(
        document.querySelectorAll<HTMLElement>('[data-stack-inner]')
      )

      const triggers: ReturnType<typeof ScrollTrigger.create>[] = []

      cards.forEach((card, i) => {
        if (i === cards.length - 1) return   // last card: nothing to push it

        const nextCard  = cards[i + 1]
        const thisInner = inners[i]
        if (!nextCard || !thisInner) return

        // When the NEXT card enters the viewport bottom,
        // start shrinking/dimming the CURRENT card's inner div.
        // By the time the next card reaches top:0, current card
        // is at 96% scale, 20px corners, 82% brightness.
        const st = ScrollTrigger.create({
          trigger: nextCard,
          start: 'top bottom',
          end: 'top top',
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate(self) {
            const p = self.progress
            // ONLY compositor properties — zero reflow
            thisInner.style.transform    =
              `translateZ(0) scale(${1 - p * 0.04})`
            thisInner.style.borderRadius = `${p * 20}px`
            thisInner.style.filter       =
              `brightness(${1 - p * 0.18})`
          },
        })
        triggers.push(st)
      })

      return () => triggers.forEach(t => t.kill())
    }

    let cleanup: (() => void) | undefined
    init().then(fn => { cleanup = fn })
    return () => cleanup?.()
  }, [])

  return null
}
