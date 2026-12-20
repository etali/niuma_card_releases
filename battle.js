const viewer = document.querySelector('#viewer')
const video = document.querySelector('#play video')
const shots = [...document.querySelectorAll('.strip a')]

// Preserve the URLs fingerprinted by build-pages.py, including in the viewer.
if (viewer.showModal) {
  const photo = viewer.querySelector('img')
  const caption = viewer.querySelector('p')
  let index = 0
  function show(next) {
    index = (next + shots.length) % shots.length
    const shot = shots[index]
    photo.src = shot.href
    photo.alt = shot.querySelector('img').alt
    caption.textContent = (index + 1) + ' / ' + shots.length + '　' + shot.querySelector('span').textContent
  }
  shots.forEach((shot, i) => {
    shot.setAttribute('aria-haspopup', 'dialog')
    shot.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      show(i)
      viewer.showModal()
    })
  })
  viewer.querySelector('#close').addEventListener('click', () => viewer.close())
  for (const button of viewer.querySelectorAll('[data-step]')) {
    button.addEventListener('click', () => show(index + Number(button.dataset.step)))
  }
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault()
      show(index + (event.key === 'ArrowRight' ? 1 : -1))
    }
  })
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close()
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
    if (Math.abs(dx) > 44 && Math.abs(dx) > 1.5 * Math.abs(dy)) show(index + (dx < 0 ? 1 : -1))
    start = null
  })
}

// Respect a manual pause when the user scrolls away and back again.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData) {
  // Wait until the action in the middle of the portrait frame is on screen.
  const threshold = .5
  let visible = false
  let pausedByViewer = false
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= threshold
    if (!visible) video.pause()
    else if (!pausedByViewer) video.play().catch(() => {})
  }, { threshold })
  video.addEventListener('pause', () => {
    if (visible) pausedByViewer = true
  })
  video.addEventListener('play', () => { pausedByViewer = false })
  observer.observe(video)
}

for (const download of document.querySelectorAll('.download')) {
  const links = download.querySelectorAll('[data-version]')
  if (!links.length) continue
  const versions = new Set([...links].map(link => link.dataset.version.replace(/^niuma-battle-/, '')))
  if (versions.size === 1) {
    download.querySelector('.version').textContent = '下载版 ' + [...versions][0] + ' · '
  } else {
    download.querySelector('.version').textContent = ''
    for (const link of links) link.append(' ' + link.dataset.version.replace(/^niuma-battle-/, ''))
  }
}
