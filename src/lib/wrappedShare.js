// Draws the Wrapped share card as a PNG and hands it to the share sheet. Book
// covers are left out: their hosts don't allow cross-origin reads, and drawing
// one would make the canvas impossible to export.
const W = 1080
const H = 1350

function wrapText(ctx, text, width) {
  const lines = ['']
  for (const word of text.split(' ')) {
    const next = lines[lines.length - 1] ? `${lines[lines.length - 1]} ${word}` : word
    if (ctx.measureText(next).width > width && lines[lines.length - 1]) lines.push(word)
    else lines[lines.length - 1] = next
  }
  return lines
}

async function drawCard({ year, count, pages, avg, spines }, favorite) {
  const serif = s => `600 ${s}px "Playfair Display", Georgia, serif`
  const sans = s => `400 ${s}px "DM Sans", system-ui, sans-serif`
  await Promise.all([document.fonts.load(serif(80)), document.fonts.load(sans(36))]).catch(() => {})
  const canvas = Object.assign(document.createElement('canvas'), { width: W, height: H })
  const ctx = canvas.getContext('2d')
  const text = (s, x, y, font, colour = '#1C1917') => { ctx.font = font; ctx.fillStyle = colour; ctx.fillText(s, x, y) }

  ctx.fillStyle = '#FAF7F2'
  ctx.fillRect(0, 0, W, H)
  text(`My ${year}`, 80, 180, serif(112))
  text('in books', 80, 298, serif(112))

  const stats = [[String(count), 'books'], [pages.toLocaleString(), 'pages'], ...(avg != null ? [[avg.toFixed(1), 'avg rating']] : [])]
  stats.forEach(([n, label], i) => {
    const x = [80, 360, 760][i]
    text(n, x, 470, serif(104))
    text(label, x, 524, sans(36), '#57534E')
  })

  if (favorite) {
    text('Book of the year', 80, 650, sans(36), '#57534E')
    ctx.font = serif(60)
    const lines = wrapText(ctx, favorite.title, W - 160).slice(0, 2)
    lines.forEach((l, i) => text(l, 80, 724 + i * 68, serif(60)))
    text(favorite.book.author || '', 80, 724 + lines.length * 68 - 10, sans(38))
  }

  const shelf = H - 130
  const total = spines.reduce((t, s) => t + Math.max(100, s.pages), 0)
  const gap = 5
  const k = (W - 160 - gap * (spines.length - 1)) / total
  let x = 80
  for (const s of spines) {
    const w = Math.max(100, s.pages) * k
    const h = s.height * 1.75
    ctx.fillStyle = s.bg
    ctx.fillRect(x, shelf - h, w, h)
    ctx.strokeStyle = 'rgba(28,25,23,.2)'
    ctx.lineWidth = 2
    ctx.strokeRect(x + 1, shelf - h + 1, w - 2, h - 2)
    x += w + gap
  }
  ctx.fillStyle = '#B98B5A'
  ctx.fillRect(0, shelf, W, 22)
  text('Tracked in Kitab', 80, H - 46, sans(34), '#57534E')
  return new Promise((resolve, reject) => canvas.toBlob(b => (b ? resolve(b) : reject(new Error('Could not draw the card'))), 'image/png'))
}

/** Opens the share sheet with the card; saves it as a file where there is none. */
export async function shareWrapped(slide, favorite) {
  const name = `kitab-${slide.year}.png`
  const file = new File([await drawCard(slide, favorite)], name, { type: 'image/png' })
  if (navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file] }) } catch (e) { if (e.name !== 'AbortError') throw e }
    return
  }
  const url = URL.createObjectURL(file)
  Object.assign(document.createElement('a'), { href: url, download: name }).click()
  setTimeout(() => URL.revokeObjectURL(url), 10000)
}
