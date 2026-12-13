// 只从发布脚本提供的入口中选择。iPad 的桌面站点模式也会报告 Macintosh。
const ua = navigator.userAgent
const ios = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1)
const preferred = ios ? '[data-platform="ios"]'
  : /Android/i.test(ua) ? '[data-asset="niuma.apk"]'
  : /Windows/i.test(ua) ? '[data-asset="niuma.zip"]'
  : /Macintosh/i.test(ua) ? '[data-asset="niuma.dmg"]' : '[href="./play/"]'

for (const group of document.querySelectorAll('.dl')) {
  const web = group.querySelector('[href="./play/"]')
  const main = group.querySelector(preferred) || web || group.querySelector('a[href]')
  if (!main) continue
  const primary = document.createElement('div')
  primary.className = 'primary'
  primary.append(main)
  if (web && web !== main) primary.append(web)
  group.prepend(primary)
  for (const link of group.querySelectorAll('[data-version]')) {
    link.title = link.dataset.version
  }
}

const decks = [
  ['打工人', [
    ['employee','员工','把他放到工作上就开工。单独给他一杯咖啡，他会变成卷王。'],
    ['grinder','卷王','再喝一杯咖啡，卷王就能升成肝帝。'],
    ['workaholic','肝帝','眼袋越来越重。再来一杯咖啡，就能升到顶。'],
    ['work_emperor','打工皇帝','已经升到最高级。现在可以放心把工作交给他了。'],
    ['leader','领导','他能主持开会，也能带队甩锅和摸鱼。'],
    ['boss','老板','给老板一摞金钱，他会一批批招来新员工。']
  ]],
  ['开工', [
    ['work','工作','清掉工作就能赚钱。谁先清空自己的待办，谁先下班。'],
    ['coffee','咖啡','把咖啡和人员单独叠在一起，等他喝完就升级。'],
    ['money','金钱','买牌、招人、付外包费，都得靠这摞钱。'],
    ['overtime','加班','叠到正在工作或造芯片的牌摞上，限时加速。'],
    ['slack','摸鱼','安排人去摸鱼，产出咖啡，还能顺手攒数据。'],
    ['corporate_culture','企业文化','把它交给领导，就会源源不断地产出加班牌。']
  ]],
  ['较量', [
    ['transfer','甩锅','跟人员、工作叠在一起，定时把活儿甩给对手。甩出去的工作不赚钱。'],
    ['meeting','开会','安排主持人，把对方的人叫来开会。会议结束后要等一会儿才能再开。'],
    ['hr','HR','带上钱去对方的牌摞挖人。身价高的人优先。'],
    ['strike','罢工','把这张牌拖到对方正在运转的一摞上，让那一摞的人暂时停工。'],
    ['union','工会','护住这一摞，免受罢工影响。不过加班也会被弹走。'],
    ['hacker','黑客','拖到对方的 AI 上，被盯住的那张 AI 就干不了活。']
  ]],
  ['周转', [
    ['loan','借钱','买下就拿到一笔钱，这张牌随即变成还钱牌。'],
    ['debt','还钱','倒计时一到，桌上和新进账的钱会优先用来还债。'],
    ['outsource','外包','和金钱、工作叠在一起，花钱让外包替你清活儿。'],
    ['scientist','科学家','配合克隆舱复制人手。科学家和老板不能被复制。'],
    ['clone','克隆','把科学家和需要复制的人放进来，等新同事出舱。'],
    ['chip_factory','芯片工厂','派人进厂造 GPU。能干活的人，造芯片也快。']
  ]],
  ['科技', [
    ['ai','AI','放到没有人手的工作上，自己清活，也能赚钱。'],
    ['gpu','GPU','和 AI 叠在一起，显卡越多，AI 清工作越快。'],
    ['data','数据','摸鱼也能攒数据。攒够一批就交给大模型。'],
    ['large_model','大模型','把一摞数据喂给大模型，等训练完成就能换出 AI。'],
    ['zion','锡安','派人来这里，定时产出 EMP 炸弹。'],
    ['emp','EMP炸弹','长按引爆。电磁波扫到和 GPU 同摞的 AI 才会让它停电。']
  ]]
]
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
const groups = document.getElementById('groups')
const hand = document.getElementById('hand')
const nameField = document.getElementById('card-name')
const description = document.getElementById('description')

function select(container, active) {
  for (const button of container.children) {
    button.setAttribute('aria-pressed', String(button === active))
  }
}

function showDeck(group, cards) {
  select(groups, group)
  hand.replaceChildren()
  for (const [id, name, detail] of cards) {
    const button = document.createElement('button')
    const img = new Image(246, 326)
    img.alt = name
    img.loading = 'lazy'
    const base = 'img/cards/' + id
    img.src = base + '.webp'
    button.append(img)
    button.addEventListener('click', event => {
      select(hand, button)
      // 仅为主动点选的牌加载一轮动作，默认选中和减少动态效果时保留静帧。
      if (event.isTrusted && !reducedMotion.matches) {
        const previous = hand.querySelector('img[src$="-play.webp"]')
        if (previous) previous.src = previous.src.replace('-play.webp', '.webp')
        img.src = base + '-play.webp'
      }
      nameField.textContent = name
      description.textContent = detail
    })
    hand.append(button)
  }
  hand.firstElementChild.click()
}
for (const [label, cards] of decks) {
  const group = document.createElement('button')
  group.textContent = label
  group.addEventListener('click', () => showDeck(group, cards))
  groups.append(group)
}
groups.firstElementChild.click()

// 只自动播放进入视口的无声录像。主动暂停后，滚动不会重新开启。
if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver(entries => {
    for (const { target: video, intersectionRatio } of entries) {
      if (intersectionRatio >= .35) {
        video.play().catch(() => {})
      } else {
        video.pause()
      }
    }
  }, { threshold: .35 })
  for (const video of document.querySelectorAll('video')) {
    video.addEventListener('pause', () => {
      const rect = video.getBoundingClientRect()
      if (rect.bottom > rect.height * .35 && rect.top < innerHeight - rect.height * .35) observer.unobserve(video)
    })
    observer.observe(video)
  }
}
