// The only client JavaScript on the site (~4 KB). Everything here is an interaction;
// layout, type and scroll effects are HTML and CSS.
import { slabSrcset } from '../lib/hero-images.js'

const root = document.documentElement
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches

// Weak devices skip the slab. A plain scroll is better than a janky one.
if (navigator.hardwareConcurrency <= 2 || (navigator.deviceMemory && navigator.deviceMemory <= 2)) root.classList.add('lite')

/* ---------------------------------------------------------------- slab */
const hero = document.querySelector('[data-hero]')
const slab = document.querySelector('[data-slab]')
const slabImg = document.querySelector('[data-slab-img]')

function loadSlab() {
  if (!slabImg || slabImg.dataset.loading) return
  slabImg.dataset.loading = '1'
  slabImg.sizes = '100vw'
  slabImg.srcset = slabSrcset('slate')
  slabImg.src = '/img/slab-slate-900.avif'
  slabImg.decode().then(() => slabImg.setAttribute('data-loaded', ''), () => {})
}

// The slab's texture is only requested once the visitor starts to scroll.
if (slab && !reduce && !root.classList.contains('lite')) {
  const start = () => loadSlab()
  addEventListener('scroll', start, { once: true, passive: true })
  if (scrollY > 0) start()

  // Fallback for browsers without scroll-driven animations: one rAF-throttled handler,
  // attached only while the hero is on screen, writing transforms only (no layout reads in the loop).
  if (!CSS.supports('animation-timeline: view()') && hero) {
    const scene = hero.querySelector('.scene')
    const dim = hero.querySelector('.dim')
    const slabBody = slab.querySelector('img')
    let h = innerHeight
    let ticking = false
    const smooth = (t) => t * t * (3 - 2 * t)
    const frame = () => {
      ticking = false
      const p = Math.min(1, Math.max(0, scrollY / h))
      let y = 0
      let v = 0
      if (p < 0.56) {
        const k = 1 - smooth(p / 0.56)
        y = 100 * k
        v = 19 * k
      } else if (p >= 0.62) y = -118 * smooth((p - 0.62) / 0.38)
      hero.style.opacity = p > 0.585 ? '0' : '1'
      slab.style.transform = `translateY(calc(${y}% + ${v}vh))`
      slabBody.style.transform = `translateY(${-7 + 14 * p}%)`
      const r = Math.min(1, p / 0.56)
      scene.style.transform = `scale(${1 - 0.06 * r}) translateY(${-3 * r}%)`
      dim.style.opacity = String(0.55 * Math.min(1, p / 0.52))
    }
    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(frame)
      }
    }
    addEventListener('resize', () => ((h = innerHeight), onScroll()), { passive: true })
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting) addEventListener('scroll', onScroll, { passive: true })
      else {
        removeEventListener('scroll', onScroll)
        slab.style.transform = scrollY > 10 ? 'translateY(-118%)' : 'translateY(calc(100% + 19vh))'
      }
      onScroll()
    }).observe(hero)
  }
}

/* ---------------------------------------------------------------- header */
const header = document.querySelector('[data-header]')
if (header && hero) {
  const sentinel = document.createElement('div')
  sentinel.style.cssText = 'position:absolute;top:0;left:0;height:72px;width:1px;pointer-events:none'
  hero.prepend(sentinel)
  new IntersectionObserver(([e]) => (header.dataset.solid = String(!e.isIntersecting))).observe(sentinel)
}

// Current section in the nav
const navLinks = new Map([...document.querySelectorAll('[data-nav]')].map((a) => [a.dataset.nav, a]))
if (navLinks.size) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        const a = navLinks.get(e.target.id)
        if (!a) return
        if (e.isIntersecting) {
          navLinks.forEach((l) => l.removeAttribute('aria-current'))
          a.setAttribute('aria-current', 'true')
        } else if (a.hasAttribute('aria-current')) a.removeAttribute('aria-current')
      })
    },
    { rootMargin: '-45% 0px -50% 0px' },
  )
  navLinks.forEach((_, id) => {
    const s = document.getElementById(id)
    if (s) io.observe(s)
  })
}

// Phone thumb CTA: visible once the hero button is gone, hidden again at the form
const thumb = document.querySelector('[data-thumb-cta]')
const heroCta = document.querySelector('[data-hero-cta]')
const contact = document.getElementById('contact')
if (thumb) {
  let heroGone = !heroCta
  let atForm = false
  const set = () => (thumb.dataset.show = String(heroGone && !atForm))
  if (heroCta) new IntersectionObserver(([e]) => ((heroGone = !e.isIntersecting && e.boundingClientRect.top < 0), set())).observe(heroCta)
  if (contact) new IntersectionObserver(([e]) => ((atForm = e.isIntersecting), set()), { rootMargin: '0px 0px -30% 0px' }).observe(contact)
  set()
}

/* ---------------------------------------------------------------- menu */
const menu = document.querySelector('[data-menu]')
if (menu) {
  document.querySelector('[data-menu-open]')?.addEventListener('click', () => menu.showModal())
  document.querySelector('[data-menu-close]')?.addEventListener('click', () => menu.close())
  menu.querySelectorAll('[data-menu-link]').forEach((a) => a.addEventListener('click', () => menu.close()))
  menu.addEventListener('click', (e) => e.target === menu && menu.close())
}

/* ---------------------------------------------------------------- work rail */
document.querySelectorAll('[data-rail]').forEach((wrap) => {
  const rail = wrap.querySelector('[data-rail-track]')
  const step = () => (rail.firstElementChild?.getBoundingClientRect().width || 300) + 24
  wrap.querySelector('[data-rail-prev]')?.addEventListener('click', () => rail.scrollBy({ left: -step(), behavior: reduce ? 'auto' : 'smooth' }))
  wrap.querySelector('[data-rail-next]')?.addEventListener('click', () => rail.scrollBy({ left: step(), behavior: reduce ? 'auto' : 'smooth' }))
})

/* ---------------------------------------------------------------- contact form */
const form = document.querySelector('[data-contact-form]')
// JavaScript validates inline; without it the browser's own required-field checks apply
if (form) form.noValidate = true
if (form) {
  const status = form.querySelector('[data-form-status]')
  const submit = form.querySelector('[type="submit"]')
  const rules = {
    name: (v) => (v.trim().length < 2 ? 'Please enter your name.' : ''),
    email: (v) => (!v.trim() ? 'Please enter your email so we can reply.' : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'That email address looks incomplete. Check it has an @ and a domain.'),
    phone: (v) => (v.trim() && v.replace(/\D/g, '').length < 10 ? 'Please enter a 10-digit phone number, or leave it blank.' : ''),
    service: (v) => (!v ? 'Please choose the service you need.' : ''),
    message: (v) => (v.trim().length < 10 ? 'Tell us a little about the project (a sentence or two is plenty).' : ''),
  }
  // The service choice is a radio group: its state lives on the fieldset, not on a single input.
  const target = (k) => (k === 'service' ? form.querySelector('.services') : form.elements[k])
  const show = (field, msg) => {
    const el = target(field)
    const err = form.querySelector(`#${field}-error`)
    el.setAttribute('aria-invalid', String(!!msg))
    if (err) err.textContent = msg
  }
  Object.keys(rules).forEach((k) => {
    const el = target(k)
    const val = () => form.elements[k].value
    if (k === 'service') return el.addEventListener('change', () => show(k, rules[k](val())))
    el.addEventListener('blur', () => val() && show(k, rules[k](val())))
    el.addEventListener('input', () => el.getAttribute('aria-invalid') === 'true' && show(k, rules[k](val())))
  })

  form.addEventListener('submit', async (e) => {
    e.preventDefault()
    let first = null
    Object.keys(rules).forEach((k) => {
      const msg = rules[k](form.elements[k].value)
      show(k, msg)
      if (msg && !first) first = k === 'service' ? form.querySelector('[name="service"]') : form.elements[k]
    })
    if (first) {
      status.dataset.state = 'error'
      status.textContent = 'Please fix the highlighted fields.'
      return first.focus()
    }
    if (form.elements.botcheck?.checked) return

    const key = form.dataset.key
    submit.setAttribute('aria-busy', 'true')
    submit.disabled = true
    status.dataset.state = 'sending'
    status.textContent = 'Sending your request…'
    try {
      if (!key) throw new Error('not-configured')
      const data = Object.fromEntries(new FormData(form))
      delete data.botcheck
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, access_key: key, subject: `New consultation request: ${data.service}`, from_name: 'August KC website' }),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok || json.success === false) throw new Error('send-failed')
      form.hidden = true
      const ok = document.querySelector('[data-form-success]')
      ok.hidden = false
      ok.querySelector('[data-success-name]').textContent = data.name.trim().split(/\s+/)[0]
      ok.focus()
    } catch (err) {
      status.dataset.state = 'error'
      status.textContent =
        err.message === 'not-configured'
          ? 'Online requests are not connected yet. Please call or email us and we will book you in.'
          : 'Your request did not go through. Check your connection and try again, or call or email us.'
    } finally {
      submit.removeAttribute('aria-busy')
      submit.disabled = false
    }
  })
}
