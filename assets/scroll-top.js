/* The "Back to top" button, the same as in the Zimoka web app. Added by the script: no script, no button. */
(function () {
  'use strict'
  var SHOW_AFTER_PX = 480
  var RING_LENGTH = 2 * Math.PI * 24

  var button = document.createElement('button')
  button.type = 'button'
  button.className = 'scroll-top'
  button.setAttribute('aria-label', 'Scroll to top')
  button.title = 'Back to top'
  button.innerHTML =
    '<svg class="scroll-top-ring" viewBox="0 0 52 52" aria-hidden="true">' +
    '<circle class="scroll-top-track" cx="26" cy="26" r="24"/>' +
    '<circle class="scroll-top-progress" cx="26" cy="26" r="24" stroke-dasharray="' + RING_LENGTH + '"/></svg>' +
    '<svg class="scroll-top-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>'
  document.body.appendChild(button)
  var ring = button.querySelector('.scroll-top-progress')

  var ticking = false
  function update() {
    ticking = false
    var max = document.documentElement.scrollHeight - window.innerHeight
    var y = window.scrollY
    button.classList.toggle('is-visible', y > SHOW_AFTER_PX)
    ring.style.strokeDashoffset = RING_LENGTH * (1 - (max > 0 ? Math.min(1, y / max) : 0))
  }
  function onScroll() {
    if (ticking) return
    ticking = true
    requestAnimationFrame(update)
  }

  var frame = 0
  function stop() {
    cancelAnimationFrame(frame)
    window.removeEventListener('wheel', stop)
    window.removeEventListener('touchstart', stop)
    window.removeEventListener('keydown', stop)
  }
  // Eased scroll; the wheel, a touch or a key interrupts it. Kept short with reduced motion.
  button.addEventListener('click', function () {
    var start = window.scrollY
    if (start <= 0) return
    stop()
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    var duration = reduce ? 320 : Math.min(1100, Math.max(550, start * 0.35))
    var from = performance.now()
    function step(now) {
      var t = Math.max(0, Math.min(1, (now - from) / duration))
      var eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(2 - 2 * t, 3) / 2
      window.scrollTo({ top: Math.round(start * (1 - eased)), behavior: 'instant' })
      if (t < 1) frame = requestAnimationFrame(step)
      else stop()
    }
    window.addEventListener('wheel', stop, { passive: true })
    window.addEventListener('touchstart', stop, { passive: true })
    window.addEventListener('keydown', stop)
    frame = requestAnimationFrame(step)
  })

  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
  update()
})()
