export async function exportStill(stage: HTMLElement, name = 'running-infographic.png') {
  const svgEl = stage.querySelector('svg')
  if (!svgEl) return { success: false, reason: 'No SVG found in stage.' }

  const vb = (svgEl as SVGSVGElement).viewBox.baseVal
  const width = vb.width || svgEl.getBoundingClientRect().width
  const height = vb.height || svgEl.getBoundingClientRect().height

  // Clone so we can inject explicit dimensions without mutating the live DOM.
  const clone = svgEl.cloneNode(true) as SVGSVGElement
  clone.setAttribute('width', String(width))
  clone.setAttribute('height', String(height))
  const svgStr = new XMLSerializer().serializeToString(clone)
  const dataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgStr)}`

  const img = new Image()
  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve()
    img.onerror = reject
    img.src = dataUrl
  })

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')!
  ctx.drawImage(img, 0, 0)

  const pngUrl = canvas.toDataURL('image/png')
  const anchor = document.createElement('a')
  anchor.href = pngUrl
  anchor.download = name
  anchor.click()

  return { success: true }
}
