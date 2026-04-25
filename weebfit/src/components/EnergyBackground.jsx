import { useEffect, useRef } from 'react'

export default function EnergyBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animId
    let t = 0

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const draw = () => {
      const w = canvas.width
      const h = canvas.height

      ctx.clearRect(0, 0, w, h)

      ctx.save()
      ctx.translate(w / 2, h / 2)
      ctx.rotate(t * 0.002)

      ctx.strokeStyle = 'rgba(244, 117, 33, 0.07)'
      ctx.lineWidth = 0.5

      const sz = 40
      const ext = Math.max(w, h) * 1.5

      for (let x = -ext; x < ext; x += sz) {
        ctx.beginPath()
        ctx.moveTo(x, -ext)
        ctx.lineTo(x, ext)
        ctx.stroke()
      }

      for (let y = -ext; y < ext; y += sz) {
        ctx.beginPath()
        ctx.moveTo(-ext, y)
        ctx.lineTo(ext, y)
        ctx.stroke()
      }

      ctx.restore()

      t++
      animId = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  )
}