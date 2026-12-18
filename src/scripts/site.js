// The only client JavaScript on the site (~4 KB). Everything here is an interaction;
// layout, type and the reveal-on-scroll effects are HTML and CSS.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches

const hero = document.querySelector('[data-hero]')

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
