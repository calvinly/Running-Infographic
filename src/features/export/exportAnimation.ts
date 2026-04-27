const CAPTURE_MS = 3500

export async function exportAnimation(stage: HTMLElement, name = 'running-infographic.webm') {
  const svgEl = stage.querySelector('svg')
  if (!svgEl) return { success: false, reason: 'No SVG found in stage.' }
  if (!('MediaRecorder' in window)) return { success: false, reason: 'MediaRecorder not supported.' }

  const vb = (svgEl as SVGSVGElement).viewBox.baseVal
  const width = vb.width || svgEl.getBoundingClientRect().width
  const height = vb.height || svgEl.getBoundingClientRect().height

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')!

  const stream = canvas.captureStream(30)
  const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
    ? 'video/webm;codecs=vp9'
    : 'video/webm'
  const recorder = new MediaRecorder(stream, { mimeType })
  const chunks: Blob[] = []
  recorder.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data) }

  const start = performance.now()

  await new Promise<void>((resolve) => {
    recorder.onstop = () => resolve()
    recorder.start()

    // Each tick serializes the current live SVG state to canvas; the canvas
    // stream feeds MediaRecorder so we capture the real running animation.
    const tick = () => {
      const clone = svgEl.cloneNode(true) as SVGSVGElement
      clone.setAttribute('width', String(width))
      clone.setAttribute('height', String(height))
      const svgStr = new XMLSerializer().serializeToString(clone)
      const dataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgStr)}`
      const img = new Image()
      img.onload = () => {
        ctx.clearRect(0, 0, width, height)
        ctx.drawImage(img, 0, 0)
        if (performance.now() - start < CAPTURE_MS) {
          requestAnimationFrame(tick)
        } else {
          recorder.stop()
        }
      }
      img.src = dataUrl
    }
    requestAnimationFrame(tick)
  })

  const blob = new Blob(chunks, { type: 'video/webm' })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = name
  anchor.click()
  setTimeout(() => URL.revokeObjectURL(url), 2000)

  return { success: true }
}
