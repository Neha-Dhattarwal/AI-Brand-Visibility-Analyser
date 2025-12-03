'use client'

import { useEffect, useRef } from 'react'

export default function Animated3DBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let animationFrameId
    let particles = []
    const particleCount = 50

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    // Particle class
    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.z = Math.random() * 1000
        this.size = Math.random() * 2 + 1
        this.speed = Math.random() * 0.5 + 0.2
        this.color = `rgba(59, 130, 246, ${Math.random() * 0.3 + 0.1})`
      }

      update() {
        this.z -= this.speed
        if (this.z <= 0) {
          this.z = 1000
          this.x = Math.random() * canvas.width
          this.y = Math.random() * canvas.height
        }
      }

      draw() {
        const scale = 1000 / (1000 - this.z)
        const x = (this.x - canvas.width / 2) * scale + canvas.width / 2
        const y = (this.y - canvas.height / 2) * scale + canvas.height / 2
        const size = this.size * scale

        ctx.beginPath()
        ctx.arc(x, y, size, 0, Math.PI * 2)
        ctx.fillStyle = this.color
        ctx.fill()
      }
    }

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle())
    }

    // Animation loop
    const animate = () => {
      ctx.fillStyle = 'rgba(13, 17, 23, 0.3)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      particles.forEach((particle) => {
        particle.update()
        particle.draw()
      })

      // Draw connections
      particles.forEach((p1, i) => {
        particles.slice(i + 1).forEach((p2) => {
          const dx = p1.x - p2.x
          const dy = p1.y - p2.y
          const dz = Math.abs(p1.z - p2.z)
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 150 && dz < 200) {
            const scale1 = 1000 / (1000 - p1.z)
            const scale2 = 1000 / (1000 - p2.z)
            const x1 = (p1.x - canvas.width / 2) * scale1 + canvas.width / 2
            const y1 = (p1.y - canvas.height / 2) * scale1 + canvas.height / 2
            const x2 = (p2.x - canvas.width / 2) * scale2 + canvas.width / 2
            const y2 = (p2.y - canvas.height / 2) * scale2 + canvas.height / 2

            ctx.beginPath()
            ctx.moveTo(x1, y1)
            ctx.lineTo(x2, y2)
            ctx.strokeStyle = `rgba(59, 130, 246, ${0.05 * (1 - distance / 150)})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        })
      })

      animationFrameId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  )
}

