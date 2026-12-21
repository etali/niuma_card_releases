// 工作流负责嵌入、播放和全屏。没有可用的短片时仍能直接进入游戏。
const film = document.querySelector('#niuma-film')
if (film) {
  const player = film.querySelector('video')
  const duration = document.querySelector('.edition span')
  const scenes = document.querySelectorAll('button.scene')
  const title = document.querySelector('.title-art')
  const newTitle = title.alt
  const templateLabel = player.getAttribute('aria-label')

  function syncScenes() {
    for (const scene of scenes) {
      const { start, end } = scene.dataset
      const active = player.currentTime >= +start && player.currentTime < +end
      scene.classList.toggle('in-scene', !scene.hidden && active)
    }
  }

  function syncFilm() {
    const ready = !player.error && Number.isFinite(player.duration) && player.duration > 0
    duration.hidden = !ready
    if (ready) {
      const seconds = Math.round(player.duration)
      const pad = n => String(n).padStart(2, '0')
      duration.textContent = pad(Math.floor(seconds / 60)) + ':' + pad(seconds % 60)
    }
    // keep 可能仍在播放上一版。只给时间线吻合的短片提供回看。
    const matches = ready && Math.abs(player.duration - Number(duration.dataset.cut)) < 0.1
    if (matches) {
      // 发布模板沿用了首版片名。新片加载后同步播放器的无障碍名称。
      player.setAttribute('aria-label', `牛马动画短片《${newTitle}》`)
      player.setAttribute('aria-describedby', 'story')
    } else if (ready && Math.abs(player.duration - 30) < 0.1) {
      // 原版仍在播放时显示原来的标题图，不动播放器和附件链接。
      title.src = 'img/overtime.svg'
      title.alt = templateLabel
    }
    for (const scene of scenes) {
      scene.hidden = !matches || Number(scene.dataset.end) > player.duration
    }
    syncScenes()
  }

  for (const scene of scenes) {
    scene.addEventListener('click', () => {
      player.currentTime = +scene.dataset.start
      player.play().catch(() => {})
      film.scrollIntoView({ block: 'center' })
      film.querySelector('.play-film')?.focus({ preventScroll: true })
    })
  }
  for (const event of ['loadedmetadata', 'durationchange', 'error']) {
    player.addEventListener(event, syncFilm)
  }
  player.addEventListener('timeupdate', syncScenes)
  syncFilm()
}
