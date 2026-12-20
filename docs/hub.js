// 时间点采用《你替我加班》的剪辑时间，播放器和自动播放仍由发布模板管理。
const player = document.querySelector('#niuma-film video')
if (player) {
  const scenes = document.querySelectorAll('button.scene')
  function syncScenes() {
    for (const scene of scenes) {
      const { start, end } = scene.dataset
      scene.hidden = !!player.error || !(player.duration >= +end)
      scene.classList.toggle('in-scene', player.currentTime >= +start && player.currentTime < +end)
    }
  }
  for (const scene of scenes) {
    scene.addEventListener('click', () => {
      player.currentTime = +scene.dataset.start
      // 保持观众当前的静音设置。播放被拦截时仍可用播放器手动继续。
      player.play().catch(() => {})
      player.closest('header').scrollIntoView({ block: 'center' })
      document.querySelector('#niuma-film .play-film')?.focus({ preventScroll: true })
    })
  }
  for (const event of ['durationchange', 'timeupdate', 'error']) {
    player.addEventListener(event, syncScenes)
  }
  syncScenes()
}
