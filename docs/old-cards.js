// Keep the versioned URLs from the release manifest when opening the large image.
const reel = document.querySelector('.recording video')
const motion = matchMedia('(prefers-reduced-motion: reduce)')
const viewer = document.getElementById('viewer')
let inView = false
let pausedByUser = false
let autoPaused = false

function syncMovie() {
  if (!inView || document.hidden || viewer.open) {
    if (!reel.paused) {
      autoPaused = true
      reel.pause()
    }
  } else if (!pausedByUser && !motion.matches && !navigator.connection?.saveData && reel.muted) {
    reel.play().catch(() => {})
  }
}

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(([entry]) => {
    inView = entry.intersectionRatio >= .42
    syncMovie()
  }, { threshold: [0, .42] })
  observer.observe(reel)
  reel.addEventListener('pause', () => {
    if (!autoPaused) pausedByUser = true
    autoPaused = false
  })
  reel.addEventListener('play', () => { pausedByUser = false })
  document.addEventListener('visibilitychange', syncMovie)
}

if (viewer.showModal) {
  const photo = viewer.querySelector('img')
  const position = viewer.querySelector('.viewer-bar span')
  const title = viewer.querySelector('#name')
  const story = viewer.querySelector('#story')
  const savePhoto = viewer.querySelector('.save-photo')
  const shortFilm = document.querySelector('#media video')
  let slides
  let index = 0
  function change(step) {
    index = (index + step + slides.length) % slides.length
    const slide = slides[index]
    photo.src = slide.href
    photo.alt = slide.querySelector('img').alt
    title.textContent = slide.dataset.title || photo.alt
    story.textContent = slide.dataset.story || ''
    savePhoto.hidden = !slide.closest('.gallery')
    if (savePhoto.hidden) savePhoto.removeAttribute('href')
    else savePhoto.href = slide.href
    position.textContent = (index + 1) + ' / ' + slides.length
    viewer.scrollTop = 0
  }
  for (const group of document.querySelectorAll('#shots, .portraits, .gallery')) {
    const links = [...group.querySelectorAll('a')]
    links.forEach((link, i) => {
      link.setAttribute('aria-haspopup', 'dialog')
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
        event.preventDefault()
        slides = links
        index = i
        change(0)
        shortFilm.pause()
        viewer.showModal()
        syncMovie()
      })
    })
  }
  viewer.querySelector('.close').addEventListener('click', () => viewer.close())
  viewer.addEventListener('close', syncMovie)
  for (const button of viewer.querySelectorAll('[data-step]')) {
    button.addEventListener('click', () => change(Number(button.dataset.step)))
  }
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault()
      change(event.key === 'ArrowRight' ? 1 : -1)
    }
  })
  viewer.addEventListener('click', event => {
    if (event.target !== viewer) return
    const box = viewer.getBoundingClientRect()
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) viewer.close()
  })
  let start
  photo.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null
  }, { passive: true })
  photo.addEventListener('touchend', event => {
    if (!start) return
    const end = event.changedTouches[0]
    const dx = end.clientX - start.clientX
    const dy = end.clientY - start.clientY
    if (Math.abs(dx) > 44 && Math.abs(dx) > 1.5 * Math.abs(dy)) change(dx < 0 ? 1 : -1)
    start = null
  })
}

// Let the four sample cards catch the light without intercepting touch scrolling.
if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
  for (const card of document.querySelectorAll('.print')) {
    card.addEventListener('pointermove', event => {
      if (motion.matches) return
      const box = card.getBoundingClientRect()
      const x = (event.clientX - box.left) / box.width
      const y = (event.clientY - box.top) / box.height
      card.style.setProperty('--x', x * 100 + '%')
      card.style.setProperty('--y', y * 100 + '%')
      card.style.setProperty('--rx', (0.5 - y) * 12 + 'deg')
      card.style.setProperty('--ry', (x - 0.5) * 14 + 'deg')
      card.style.setProperty('--shine', 1)
    })
    card.addEventListener('pointerleave', () => card.removeAttribute('style'))
  }
}

for (const link of document.querySelectorAll('a[data-version]')) link.title = link.dataset.version
