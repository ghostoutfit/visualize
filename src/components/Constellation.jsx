import { useState, useEffect, useRef } from 'react'
import InfoPanel from './InfoPanel'
import './Constellation.css'

function Constellation({ data, onReset, sheetUrl }) {
  const canvasRef = useRef(null)
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })
  const [hoveredItem, setHoveredItem] = useState(null)
  const [nodes, setNodes] = useState({ aspirations: [], teachers: [] })

  useEffect(() => {
    const updateDimensions = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight
      })
    }

    updateDimensions()
    window.addEventListener('resize', updateDimensions)
    return () => window.removeEventListener('resize', updateDimensions)
  }, [])

  useEffect(() => {
    if (!dimensions.width || !dimensions.height) return

    // Calculate positions for aspiration nodes (in a circle)
    const centerX = dimensions.width / 2
    const centerY = dimensions.height / 2
    const radius = Math.min(dimensions.width, dimensions.height) * 0.3

    const aspirationNodes = data.aspirations.map((asp, i) => {
      const angle = (i / data.aspirations.length) * Math.PI * 2 - Math.PI / 2
      return {
        ...asp,
        x: centerX + Math.cos(angle) * radius,
        y: centerY + Math.sin(angle) * radius,
        radius: Math.max(30, Math.min(60, 20 + asp.count * 8)),
        type: 'aspiration'
      }
    })

    // Calculate positions for teacher nodes (near their selected aspirations)
    const teacherNodes = data.teachers.map((teacher, i) => {
      // Find positions of selected aspirations
      const selectedAspNodes = teacher.selections
        .map(sel => aspirationNodes.find(node => node.name === sel))
        .filter(Boolean)

      if (selectedAspNodes.length === 0) {
        return null
      }

      // Calculate average position of selected aspirations
      const avgX = selectedAspNodes.reduce((sum, node) => sum + node.x, 0) / selectedAspNodes.length
      const avgY = selectedAspNodes.reduce((sum, node) => sum + node.y, 0) / selectedAspNodes.length

      // Add some randomness to avoid overlap
      const angle = Math.random() * Math.PI * 2
      const distance = 60 + Math.random() * 40

      return {
        ...teacher,
        x: avgX + Math.cos(angle) * distance,
        y: avgY + Math.sin(angle) * distance,
        radius: 8,
        type: 'teacher'
      }
    }).filter(Boolean)

    setNodes({ aspirations: aspirationNodes, teachers: teacherNodes })
  }, [data, dimensions])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, dimensions.width, dimensions.height)

    // Draw connections
    nodes.teachers.forEach(teacher => {
      teacher.selections.forEach(selection => {
        const aspNode = nodes.aspirations.find(asp => asp.name === selection)
        if (aspNode) {
          const isHighlighted =
            hoveredItem?.type === 'teacher' && hoveredItem?.id === teacher.id ||
            hoveredItem?.type === 'aspiration' && hoveredItem?.name === selection

          ctx.beginPath()
          ctx.moveTo(teacher.x, teacher.y)
          ctx.lineTo(aspNode.x, aspNode.y)
          ctx.strokeStyle = isHighlighted
            ? 'rgba(102, 126, 234, 0.6)'
            : 'rgba(102, 126, 234, 0.1)'
          ctx.lineWidth = isHighlighted ? 2 : 1
          ctx.stroke()
        }
      })
    })

    // Draw aspiration nodes
    nodes.aspirations.forEach(node => {
      const isHovered = hoveredItem?.type === 'aspiration' && hoveredItem?.name === node.name
      const isConnected = hoveredItem?.type === 'teacher' &&
        hoveredItem?.selections?.includes(node.name)

      // Glow effect
      const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, node.radius * 1.5)
      if (isHovered || isConnected) {
        gradient.addColorStop(0, 'rgba(102, 126, 234, 0.8)')
        gradient.addColorStop(0.5, 'rgba(102, 126, 234, 0.4)')
        gradient.addColorStop(1, 'rgba(102, 126, 234, 0)')
      } else {
        gradient.addColorStop(0, 'rgba(102, 126, 234, 0.4)')
        gradient.addColorStop(0.5, 'rgba(102, 126, 234, 0.2)')
        gradient.addColorStop(1, 'rgba(102, 126, 234, 0)')
      }

      ctx.beginPath()
      ctx.arc(node.x, node.y, node.radius * 1.5, 0, Math.PI * 2)
      ctx.fillStyle = gradient
      ctx.fill()

      // Main node
      ctx.beginPath()
      ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2)
      ctx.fillStyle = isHovered || isConnected ? '#667eea' : '#4c5fd5'
      ctx.fill()

      // Label
      ctx.fillStyle = '#ffffff'
      ctx.font = 'bold 14px sans-serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(node.label, node.x, node.y)

      // Count
      ctx.font = '12px sans-serif'
      ctx.fillText(node.count, node.x, node.y + node.radius + 20)
    })

    // Draw teacher nodes
    nodes.teachers.forEach(node => {
      const isHovered = hoveredItem?.type === 'teacher' && hoveredItem?.id === node.id
      const isConnected = hoveredItem?.type === 'aspiration' &&
        node.selections.includes(hoveredItem?.name)

      ctx.beginPath()
      ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2)
      ctx.fillStyle = isHovered || isConnected ? '#f6ad55' : '#ed8936'
      ctx.fill()

      if (isHovered || isConnected) {
        ctx.strokeStyle = '#fbd38d'
        ctx.lineWidth = 2
        ctx.stroke()
      }
    })
  }, [nodes, hoveredItem, dimensions])

  const handleMouseMove = (e) => {
    const rect = canvasRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    // Check aspiration nodes
    for (const node of nodes.aspirations) {
      const dx = x - node.x
      const dy = y - node.y
      if (Math.sqrt(dx * dx + dy * dy) < node.radius) {
        setHoveredItem(node)
        return
      }
    }

    // Check teacher nodes
    for (const node of nodes.teachers) {
      const dx = x - node.x
      const dy = y - node.y
      if (Math.sqrt(dx * dx + dy * dy) < node.radius) {
        setHoveredItem(node)
        return
      }
    }

    setHoveredItem(null)
  }

  const handleCopyLink = () => {
    const url = new URL(window.location)
    url.searchParams.set('sheet', sheetUrl)
    navigator.clipboard.writeText(url.toString())
    alert('Link copied to clipboard!')
  }

  return (
    <div className="constellation">
      <canvas
        ref={canvasRef}
        width={dimensions.width}
        height={dimensions.height}
        onMouseMove={handleMouseMove}
        className="constellation-canvas"
      />

      <div className="controls">
        <button onClick={onReset} className="control-button">
          New Visualization
        </button>
        <button onClick={handleCopyLink} className="control-button">
          Copy Shareable Link
        </button>
      </div>

      <InfoPanel item={hoveredItem} totalTeachers={data.totalTeachers} />
    </div>
  )
}

export default Constellation
