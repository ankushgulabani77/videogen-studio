import { AbsoluteFill, Sequence, useCurrentFrame, interpolate, useVideoConfig } from 'remotion'
import React from 'react'

const BackgroundPlateSequence: React.FC = () => {
  const { width, height } = useVideoConfig()
  const frame = useCurrentFrame()
  const totalFrames = 3600

  // Define Ken Burns parameters
  const svgWidth = 2000
  const svgHeight = 2000
  const panDX = 100 // Pan right in SVG units (move SVG left)
  const panDY = 50  // Pan down in SVG units (move SVG up)
  const zoomStart = 1
  const zoomEnd = 1.05

  let scale = 1
  let translateX = 0
  let translateY = 0

  if (frame < totalFrames / 2) {
    // First half: Pan only
    const progress = frame / (totalFrames / 2)
    translateX = interpolate(progress, [0, 1], [0, -panDX])
    translateY = interpolate(progress, [0, 1], [0, -panDY])
    scale = zoomStart
  } else {
    // Second half: Zoom only
    const progress = (frame - totalFrames / 2) / (totalFrames / 2)
    translateX = -panDX
    translateY = -panDY
    scale = interpolate(progress, [0, 1], [zoomStart, zoomEnd])
  }

  return (
    <AbsoluteFill>
      <div
        style={
          {
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            position: 'absolute',
            overflow: 'hidden',
            transformOrigin: 'center',
            transform: `translate(${translateX}px, ${translateY}px) scale(${scale})`,
          }
        }
      >
        <svg width={svgWidth} height={svgHeight} xmlns="http://www.w3.org/2000/svg">
          <rect width="100%" height="100%" fill="black" />
          <circle
            cx={svgWidth / 2}
            cy={svgHeight / 2}
            r={1}
            fill="white"
            fillOpacity={0.0001}
          />
        </svg>
      </div>
    </AbsoluteFill>
  )
}

export default BackgroundPlateSequence
