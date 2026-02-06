import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './styles/avatar.css'

type AvatarState = 'idle' | 'working' | 'thinking' | 'sleeping' | 'alert'

interface AgentStatus {
  state: AvatarState
  lastHeartbeat: number
  currentTask?: string
}

const OPENCLAW_GATEWAY = 'http://localhost:18789'

async function fetchAgentStatus(): Promise<AgentStatus> {
  try {
    const response = await fetch(`${OPENCLAW_GATEWAY}/status`)
    if (response.ok) {
      const data = await response.json()
      // Map OpenClaw status to avatar state
      // This is a placeholder - actual mapping depends on OpenClaw API
      return {
        state: 'idle',
        lastHeartbeat: Date.now(),
        currentTask: data.currentTask
      }
    }
  } catch (error) {
    // Gateway not available - show sleeping
  }
  
  return { state: 'sleeping', lastHeartbeat: 0 }
}

function Avatar({ state }: { state: AvatarState }) {
  const stateConfig = {
    idle: {
      scale: [1, 1.05, 1],
      opacity: [0.9, 1, 0.9],
      transition: { duration: 3, repeat: Infinity }
    },
    working: {
      scale: [1, 1.1, 1],
      rotate: [0, 5, -5, 0],
      transition: { duration: 0.5, repeat: Infinity }
    },
    thinking: {
      scale: [1, 1.02, 1],
      opacity: [0.7, 1, 0.7],
      transition: { duration: 1.5, repeat: Infinity }
    },
    sleeping: {
      scale: 0.95,
      opacity: 0.5,
      transition: { duration: 2 }
    },
    alert: {
      scale: [1, 1.2, 1],
      transition: { duration: 0.3, repeat: 3 }
    }
  }

  return (
    <motion.div
      className="avatar-container"
      animate={stateConfig[state]}
      whileHover={{ scale: 1.15 }}
    >
      {/* Main avatar body - ethereal orb */}
      <div className={`avatar-body state-${state}`}>
        <div className="avatar-glow" />
        <div className="avatar-core" />
        
        {/* Eyes */}
        <div className="avatar-eyes">
          <div className={`eye left ${state === 'sleeping' ? 'closed' : ''}`} />
          <div className={`eye right ${state === 'sleeping' ? 'closed' : ''}`} />
        </div>
        
        {/* State indicators */}
        {state === 'working' && (
          <div className="sparkles">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="sparkle"
                animate={{
                  y: [-10, -30],
                  opacity: [1, 0],
                  scale: [1, 0.5]
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  delay: i * 0.2
                }}
              />
            ))}
          </div>
        )}
        
        {state === 'sleeping' && (
          <motion.div
            className="zzz"
            animate={{ y: [-5, -20], opacity: [1, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            zzz
          </motion.div>
        )}
        
        {state === 'thinking' && (
          <div className="thinking-dots">
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="dot"
                animate={{ y: [0, -5, 0] }}
                transition={{
                  duration: 0.6,
                  repeat: Infinity,
                  delay: i * 0.2
                }}
              />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default function App() {
  const [status, setStatus] = useState<AgentStatus>({
    state: 'idle',
    lastHeartbeat: Date.now()
  })

  useEffect(() => {
    // Poll for status every 30 seconds
    const pollStatus = async () => {
      const newStatus = await fetchAgentStatus()
      setStatus(newStatus)
    }
    
    pollStatus()
    const interval = setInterval(pollStatus, 30000)
    
    return () => clearInterval(interval)
  }, [])

  // Check for stale heartbeat (sleeping if no activity for 5 min)
  useEffect(() => {
    const checkSleeping = () => {
      const now = Date.now()
      const fiveMinutes = 5 * 60 * 1000
      
      if (now - status.lastHeartbeat > fiveMinutes) {
        setStatus(prev => ({ ...prev, state: 'sleeping' }))
      }
    }
    
    const interval = setInterval(checkSleeping, 60000)
    return () => clearInterval(interval)
  }, [status.lastHeartbeat])

  return (
    <div className="app">
      <AnimatePresence>
        <Avatar state={status.state} />
      </AnimatePresence>
    </div>
  )
}
