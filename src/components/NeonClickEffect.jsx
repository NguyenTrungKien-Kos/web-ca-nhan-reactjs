import { useState, useEffect, useRef } from 'react'

const NEON_COLORS = ['#cb41c6', '#b72cfd', '#e879f9', '#a855f7']
const ANIMATION_DURATION_MS = 650

function NeonClickEffect() {
  const [squares, setSquares] = useState([])
  const timeoutsRef = useRef([])
  const nextIdRef = useRef(0)

  useEffect(() => {
    const handleClick = (event) => {
      // Bỏ qua nếu hệ điều hành bật tùy chọn giảm chuyển động
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return
      }

      // Bỏ qua click kích hoạt bằng bàn phím (Enter/Space) có tọa độ (0, 0)
      if (event.detail === 0) {
        return
      }

      const count = Math.floor(Math.random() * 3) + 4 // 4 đến 6 ô vuông
      const newSquares = Array.from({ length: count }, () => {
        const size = Math.random() * 15 + 10 // 10px đến 25px
        const tx = Math.round((Math.random() - 0.5) * 120)
        const ty = Math.round((Math.random() - 0.5) * 120)
        const rot = Math.round((Math.random() - 0.5) * 360)
        const color =
          NEON_COLORS[Math.floor(Math.random() * NEON_COLORS.length)]

        nextIdRef.current += 1
        return {
          id: nextIdRef.current,
          left: event.clientX - size / 2,
          top: event.clientY - size / 2,
          size,
          tx,
          ty,
          rot,
          color,
        }
      })

      setSquares((prev) => [...prev, ...newSquares])

      const batchIds = new Set(newSquares.map((item) => item.id))
      const timerId = window.setTimeout(() => {
        setSquares((prev) => prev.filter((item) => !batchIds.has(item.id)))
        timeoutsRef.current = timeoutsRef.current.filter((id) => id !== timerId)
      }, ANIMATION_DURATION_MS)

      timeoutsRef.current.push(timerId)
    }

    document.addEventListener('click', handleClick)

    return () => {
      document.removeEventListener('click', handleClick)
      timeoutsRef.current.forEach((timerId) => window.clearTimeout(timerId))
      timeoutsRef.current = []
    }
  }, [])

  if (squares.length === 0) {
    return null
  }

  return (
    <div aria-hidden="true">
      {squares.map((sq) => (
        <span
          key={sq.id}
          className="neon-square"
          style={{
            left: `${sq.left}px`,
            top: `${sq.top}px`,
            width: `${sq.size}px`,
            height: `${sq.size}px`,
            color: sq.color,
            border: '2px solid currentColor',
            '--tx': `${sq.tx}px`,
            '--ty': `${sq.ty}px`,
            '--rot': `${sq.rot}deg`,
          }}
        />
      ))}
    </div>
  )
}

export default NeonClickEffect