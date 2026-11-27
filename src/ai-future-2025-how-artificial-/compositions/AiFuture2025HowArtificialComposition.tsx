import React from 'react'
import { Composition, Sequence, useCurrentFrame, interpolate, useVideoConfig } from 'remotion'
import BackgroundPlateSequence from '../assets/BackgroundPlateSequence'

// Scene content layer
const SceneContent: React.FC = () => {
  const frame = useCurrentFrame()
  const totalFrames = 3600
  const beatDurationFrames = totalFrames / 9
  const beatIndex = Math.floor(frame / beatDurationFrames)
  
  const hooks = [
    "By 2025, your doctor will be an AI. Your car will drive itself. Your job? It might not exist. The AI revolution isn't coming — it's HERE.",
    "97 million NEW jobs. 85 million GONE. The greatest workforce transformation in human history happens in the next 18 months.",
    "What if I told you AI just discovered a cancer cure in 48 hours that would have taken humans 10 years? This isn't sci-fi. This is 2025."
  ]
  const keyFacts = [
    "Global AI market projected to reach $1.8 trillion by 2030, growing at 37% CAGR",
    "Healthcare AI diagnostics achieving 99% accuracy in radiology and pathology",
    "Autonomous vehicles expected to reduce traffic accidents by 90% by 2025",
    "Generative AI creating 97 million new jobs while displacing 85 million by 2025",
    "AI-powered drug discovery reducing development time from 10 years to 2 years",
    "Multimodal AI models (GPT-5, Gemini 2) processing text, image, audio, video simultaneously"
  ]
  const allTexts = [...hooks, ...keyFacts]
  const currentText = allTexts[beatIndex] || ''
  
  const fadeDurationFrames = 0.5 * 60 // 0.5 seconds
  const frameInBeat = frame % beatDurationFrames
  let opacity = 1
  
  if (frameInBeat < fadeDurationFrames) {
    opacity = interpolate(frameInBeat, [0, fadeDurationFrames], [0, 1])
  } else if (frameInBeat > beatDurationFrames - fadeDurationFrames) {
    opacity = interpolate(frameInBeat, [beatDurationFrames - fadeDurationFrames, beatDurationFrames], [1, 0])
  }
  
  return (
    <div
      style={
        {
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          position: 'absolute',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontSize: 24,
          fontWeight: 600,
          textAlign: 'center',
          padding: '0 40px',
          opacity,
          pointerEvents: 'none',
        }
      }
    >
      <div>{currentText}</div>
    </div>
  )
}

// Flash wipe transitions layer
const Transitions: React.FC = () => {
  const frame = useCurrentFrame()
  const { width } = useVideoConfig()
  const totalFrames = 3600
  const beatDurationFrames = totalFrames / 9
  const transitionDurationFrames = 5 // 5 frames
  
  let opacity = 0
  let transitionWidth = 0
  
  for (let i = 1; i < 9; i++) {
    const boundary = i * beatDurationFrames
    const start = boundary - Math.floor(transitionDurationFrames / 2)
    const end = boundary + Math.ceil(transitionDurationFrames / 2)
    
    if (frame >= start && frame <= end) {
      const progress = (frame - start) / transitionDurationFrames
      opacity = interpolate(progress, [0, 1], [0, 1])
      transitionWidth = interpolate(progress, [0, 1], [0, width])
      break
    }
  }
  
  return (
    <div
      style={
        {
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          position: 'absolute',
          pointerEvents: 'none',
        }
      }
    >
      <div
        style={
          {
            position: 'absolute',
            top: 0,
            left: 0,
            width: `${transitionWidth}px`,
            height: '100%',
            backgroundColor: 'white',
            opacity,
          }
        }
      />
    </div>
  )
}

// Caption layer
const CaptionLayer: React.FC<{ transcript: any }> = ({ transcript }) => {
  const frame = useCurrentFrame()
  const fps = 60
  const currentTime = frame / fps
  const beatDuration = 60 / 9
  
  let currentWord = ''
  
  for (const beat of transcript.beats) {
    if (currentTime >= beat.startTime && currentTime < beat.endTime) {
      const timeInBeat = currentTime - beat.startTime
      const wordDuration = beatDuration / beat.words.length
      const wordIndex = Math.floor(timeInBeat / wordDuration)
      currentWord = beat.words[wordIndex] || ''
      break
    }
  }
  
  return (
    <div
      style={
        {
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          color: 'white',
          fontSize: 32,
          fontWeight: 500,
          textAlign: 'center',
          pointerEvents: 'none',
        }
      }
    >
      <div>{currentWord}</div>
    </div>
  )
}

// Safe area overlay
const SafeAreaOverlay: React.FC = () => {
  return (
    <div
      style={
        {
          position: 'absolute',
          top: 20,
          right: 20,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          pointerEvents: 'none',
        }
      }
    >
      <div style={{ fontSize: 16, color: '#ffffff80' }}>AI Future 2025</div>
    </div>
  )
}

// Master composition
export const AiFuture2025HowArtificialComposition: React.FC = () => {
  const transcript = require('../assets/transcript.json').default
  
  return (
    <>
      <BackgroundPlateSequence />
      <SceneContent />
      <Transitions />
      <CaptionLayer transcript={transcript} />
      <SafeAreaOverlay />
    </>
  )
}

