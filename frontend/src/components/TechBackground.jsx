import { useEffect, useState } from 'react'

const TechBackground = () => {
  const [matrixChars, setMatrixChars] = useState([])

  useEffect(() => {
    // Generate matrix rain characters
    const chars = []
    const characters = '01ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz1234567890'
    
    for (let i = 0; i < 50; i++) {
      chars.push({
        id: i,
        char: characters[Math.floor(Math.random() * characters.length)],
        left: Math.random() * 100,
        delay: Math.random() * 15,
        duration: 15 + Math.random() * 10
      })
    }
    setMatrixChars(chars)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {/* Base tech grid background */}
      <div className="tech-bg w-full h-full">
        
        {/* Matrix rain effect */}
        <div className="matrix-rain">
          {matrixChars.map((item) => (
            <div
              key={item.id}
              className="matrix-drop"
              style={{
                left: `${item.left}%`,
                animationDelay: `${item.delay}s`,
                animationDuration: `${item.duration}s`
              }}
            >
              {item.char}
            </div>
          ))}
        </div>

        {/* Scanning lines */}
        <div className="scan-line"></div>
        
        {/* Floating particles */}
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-cyber-blue rounded-full animate-float opacity-60"></div>
        <div className="absolute top-3/4 right-1/4 w-3 h-3 bg-cyber-green rounded-full animate-float opacity-40" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-3/4 w-1 h-1 bg-cyber-purple rounded-full animate-float opacity-80" style={{animationDelay: '4s'}}></div>
        
        {/* Pulsing nodes */}
        <div className="absolute top-20 right-20 w-4 h-4 bg-cyber-blue rounded-full animate-pulse-glow"></div>
        <div className="absolute bottom-32 left-16 w-3 h-3 bg-cyber-green rounded-full animate-pulse-glow" style={{animationDelay: '1s'}}></div>
        
        {/* Tech circuits */}
        <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 1000 1000">
          <path 
            d="M100 100 L900 100 L900 200 L700 200 L700 400 L500 400 L500 600 L300 600 L300 800 L900 800" 
            stroke="#00D4FF" 
            strokeWidth="1" 
            fill="none"
            className="animate-pulse"
          />
          <path 
            d="M200 150 L800 150 L800 300 L600 300 L600 500 L400 500 L400 700 L200 700 Z" 
            stroke="#00FFD1" 
            strokeWidth="1" 
            fill="none"
            className="animate-pulse"
            style={{animationDelay: '2s'}}
          />
          <circle cx="500" cy="200" r="5" fill="#00D4FF" className="animate-pulse-glow" />
          <circle cx="300" cy="400" r="3" fill="#00FFD1" className="animate-pulse-glow" style={{animationDelay: '1s'}} />
          <circle cx="700" cy="600" r="4" fill="#8B5CF6" className="animate-pulse-glow" style={{animationDelay: '3s'}} />
        </svg>
      </div>
    </div>
  )
}

export default TechBackground