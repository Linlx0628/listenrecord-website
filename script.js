// ── Scroll Reveal ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('revealed'), i * 80)
      observer.unobserve(entry.target)
    }
  })
}, { threshold: 0.15 })

document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el))

// ── Nav scroll effect ──
const nav = document.querySelector('.nav')
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40)
}, { passive: true })

// ── Hero wave canvas ──
const canvas = document.getElementById('waveCanvas')
if (canvas) {
  const ctx = canvas.getContext('2d')
  let w, h

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect()
    w = canvas.width = rect.width * devicePixelRatio
    h = canvas.height = rect.height * devicePixelRatio
    canvas.style.width = rect.width + 'px'
    canvas.style.height = rect.height + 'px'
    ctx.scale(devicePixelRatio, devicePixelRatio)
  }

  resize()
  window.addEventListener('resize', resize)

  let t = 0
  function drawWave() {
    ctx.clearRect(0, 0, w / devicePixelRatio, h / devicePixelRatio)
    const cw = w / devicePixelRatio
    const ch = h / devicePixelRatio

    for (let layer = 0; layer < 3; layer++) {
      ctx.beginPath()
      const amp = 8 + layer * 6
      const freq = 0.008 - layer * 0.001
      const yBase = ch * 0.5

      for (let x = 0; x <= cw; x++) {
        const y = yBase + Math.sin(x * freq + t + layer * 1.2) * amp
                          + Math.sin(x * freq * 2.3 + t * 0.7 + layer) * amp * 0.4
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
      }

      ctx.strokeStyle = `rgba(200, 149, 108, ${0.3 - layer * 0.08})`
      ctx.lineWidth = 1.5
      ctx.stroke()
    }

    t += 0.02
    requestAnimationFrame(drawWave)
  }

  drawWave()
}

// ── Smooth scroll for anchor links ──
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'))
    if (target) {
      e.preventDefault()
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  })
})
