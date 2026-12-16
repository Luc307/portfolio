const email = 'kleinluc09@gmail.com'
const contacts = [
  ['Email', email, 'mailto:' + email],
  ['Discord', 'luc0823', ''],
  ['Roblox', '@MarieOAnna2', 'https://www.roblox.com/users/profile?username=MarieOAnna2'],
  ['GitHub', 'Luc307', 'https://github.com/Luc307']
]
for (const [label, value, url] of contacts) {
  if (!value) continue
  const row = document.createElement(url ? 'a' : 'button')
  row.textContent = label
  const detail = document.createElement('span')
  detail.textContent = value + (url ? ' ↗' : ' · Copy')
  if (url) row.href = url
  else row.onclick = async () => {
    try {
      await navigator.clipboard.writeText(value)
      detail.textContent = 'Copied'
      setTimeout(() => detail.textContent = value + ' · Copy', 1600)
    } catch { prompt('Copy Discord username', value) }
  }
  row.append(detail)
  document.querySelector('#links').append(row)
}

const blocks = document.querySelector('#blocks')
for (let z = -1; z <= 1; z++) {
  for (let x = -1; x <= 1; x++) {
    for (let y = -1; y <= 1; y++) {
      const tile = document.createElementNS(blocks.namespaceURI, 'use')
      const detached = z === 1 && x === -1 && y === 1
      const gap = detached ? 103 : 61
      tile.setAttribute('href', '#block')
      tile.setAttribute('x', (x-y)*gap)
      tile.setAttribute('y', (x+y)*31 - z*76 - 10 - (detached ? 46 : 0))
      tile.style.setProperty('--lift', -(detached ? 32 : 12 + z*10) + 'px')
      tile.style.animationDelay = '-2s'
      blocks.append(tile)
    }
  }
}
if (matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches) {
  document.addEventListener('pointermove', e => {
    const tilt = 12 * (e.clientX / innerWidth - .5)
    blocks.ownerSVGElement.style.transform = 'rotate(' + tilt + 'deg)'
  })
}

async function loadWork() {
  const gallery = document.querySelector('#gallery')
  try {
    const response = await fetch('clips.json', {cache:'no-store'})
    const names = await response.json()
    for (const name of names.length ? names : [null,null,null]) {
      const item = document.createElement('figure')
      if (name) {
        const video = document.createElement('video')
        const title = document.createElement('figcaption')
        title.textContent = name.replace(/\.[^.]+$/, '').replaceAll('_',' ')
        video.controls = video.playsInline = true
        video.preload = 'metadata'
        video.src = 'videos/' + encodeURIComponent(name) + '#t=0.1'
        video.setAttribute('aria-label',title.textContent)
        video.onplay = () => document.querySelectorAll('video').forEach(v => {
          if (v !== video) v.pause()
        })
        item.append(video,title)
      } else {
        item.className = 'empty'
        item.textContent = '0' + (gallery.children.length + 1) + ' / Preview coming soon'
      }
      gallery.append(item)
    }
  } catch { gallery.textContent = 'Previews unavailable. Please try again later.' }
}
loadWork()

