"use client"

import { useEffect, useState } from "react"

interface Particle {
  id: number
  x: number
  y: number
  size: number
  duration: number
  delay: number
  opacity: number
}

export function AnimatedParticles() {
  const [particles, setParticles] = useState<Particle[]>([])

  useEffect(() => {
    // Generate random particles
    const generatedParticles: Particle[] = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 10 + 8,
      delay: Math.random() * 5,
      opacity: Math.random() * 0.6 + 0.2,
    }))
    setParticles(generatedParticles)
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full bg-primary"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            opacity: particle.opacity,
            animation: `float-particle ${particle.duration}s ease-in-out ${particle.delay}s infinite`,
            filter: "blur(0.5px)",
          }}
        />
      ))}

      {/* Connection lines between nearby particles */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0066ff" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#0066ff" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        {particles.map((particle1, idx1) =>
          particles
            .slice(idx1 + 1)
            .filter((particle2) => Math.hypot(particle2.x - particle1.x, particle2.y - particle1.y) < 25)
            .map((particle2, idx2) => (
              <line
                key={`${particle1.id}-${particle2.id}`}
                x1={`${particle1.x}%`}
                y1={`${particle1.y}%`}
                x2={`${particle2.x}%`}
                y2={`${particle2.y}%`}
                stroke="url(#lineGradient)"
                strokeWidth="0.5"
                opacity="0.4"
              />
            )),
        )}
      </svg>
    </div>
  )
}
