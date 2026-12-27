// Android 上顶层导航到 github.com 可能先唤起 GitHub 应用。
// 保留正式附件的 href 和用户点击，由浏览器处理重定向、下载确认及保存。
if (navigator.userAgentData?.platform === 'Android' || /Android/i.test(navigator.userAgent)) {
  const links = document.querySelectorAll('a.apk-download[href]')
  if (links.length) {
    const frame = document.createElement('iframe')
    frame.hidden = true
    frame.name = 'old-cards-apk'
    frame.title = '安卓版下载'
    frame.setAttribute('sandbox', 'allow-downloads')
    document.body.append(frame)

    const help = document.createElement('div')
    help.className = 'apk-help'
    const status = document.createElement('span')
    status.setAttribute('role', 'status')
    const copy = document.createElement('button')
    copy.type = 'button'
    copy.textContent = '复制链接'
    help.append(status, copy)
    let url
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(url)
        status.textContent = '链接已复制，可粘贴到浏览器地址栏下载。'
      } catch {
        status.textContent = '请长按「安卓版下载」，选择复制链接。'
      }
      copy.hidden = true
    })

    for (const link of links) {
      link.target = frame.name
      link.addEventListener('click', event => {
        if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
        url = link.href
        link.closest('.actions').after(help)
        copy.hidden = false
        status.textContent = '请留意浏览器的下载提示。若无提示，可'
      })
    }
  }
}
