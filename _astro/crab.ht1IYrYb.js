// The office crab (an easter egg). Loaded on demand by the tiny key listener in layouts/Site.astro, only after the Konami code.
// Imported by URL, not bundled with the page, so it must stay self-contained: no imports, no root-absolute paths in here.
// The shell is the real USDS emblem, an <img> built from the deployment base the caller passes in ("" at a domain root).
const ID = 'usds-crab'

const LEGS = (side) =>
  [0, 1, 2]
    .map((i) => {
      const x = side * (14 + i * 7)
      return `<path d="M${50 + x * 0.55} 48 L${50 + x} 58 L${50 + x * 1.15} 68"/>`
    })
    .join('')

const crabSvg = `<svg viewBox="0 0 100 76" width="100" height="76" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <g class="crab-l1">${LEGS(-1)}</g><g class="crab-l2">${LEGS(1)}</g>
  <path d="M30 40 L16 24 M70 40 L84 24"/>
  <path d="M16 24 Q6 20 8 10 Q15 12 18 20 M16 24 Q10 30 4 24 Q8 18 14 20"/>
  <path d="M84 24 Q94 20 92 10 Q85 12 82 20 M84 24 Q90 30 96 24 Q92 18 86 20"/>
  <path d="M44 22 L43 14 M56 22 L57 14"/><circle cx="43" cy="12" r="2.4" fill="currentColor"/><circle cx="57" cy="12" r="2.4" fill="currentColor"/>
</svg>`

export default function crab(base) {
  if (typeof document === 'undefined' || document.getElementById(ID)) return
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches

  const el = document.createElement('div')
  el.id = ID
  el.setAttribute('aria-hidden', 'true')
  el.style.cssText = 'position:fixed;bottom:6px;left:0;width:100px;height:76px;z-index:2147483000;pointer-events:none;color:var(--ink,#001f3f);will-change:transform'
  el.innerHTML = crabSvg
  const style = document.createElement('style')
  style.textContent = `#${ID} svg{display:block;overflow:visible}#${ID} g{transform-box:fill-box;transform-origin:50% 0}`
  el.prepend(style)

  const shell = new Image()
  shell.alt = ''
  shell.setAttribute('aria-hidden', 'true')
  shell.decoding = 'async'
  shell.src = `${base}/brand/downloads/svg/usds-emblem.svg`
  shell.style.cssText = 'position:absolute;left:24px;top:20px;width:52px;height:auto;pointer-events:none'
  el.append(shell)

  const done = () => { clearTimeout(timer); el.remove() }
  const timer = setTimeout(done, still ? 3000 : 6000)
  document.body.append(el)

  if (still) {
    el.style.left = 'auto'
    el.style.right = '16px'
    el.animate([{ opacity: 1 }, { opacity: 1, offset: 0.8 }, { opacity: 0 }], { duration: 2400, fill: 'forwards' }).onfinish = done
    return
  }

  const w = innerWidth
  const walk = el.animate([{ transform: 'translateX(-120px)' }, { transform: `translateX(${w + 20}px)` }], { duration: 4000, easing: 'linear', fill: 'forwards' })
  walk.onfinish = done
  // Legs scuttle in two alternating sets; the whole crab bobs a little.
  for (const [cls, from] of [['.crab-l1', 8], ['.crab-l2', -8]]) {
    el.querySelector(cls).animate([{ transform: `rotate(${from}deg)` }, { transform: `rotate(${-from}deg)` }], { duration: 240, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' })
  }
  el.querySelector('svg').animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-3px)' }], { duration: 240, iterations: Infinity, direction: 'alternate' })
}
