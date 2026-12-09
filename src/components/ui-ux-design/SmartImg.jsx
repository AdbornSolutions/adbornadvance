import { useState } from 'react'

/** <img> that shows a neat placeholder (with the expected file path) if the file is not there yet. */
export default function SmartImg({ src, alt = '', className = '', style, fit = 'cover', position = 'center', placeholder = '#e9e5dd' }) {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return (
      <div className={`flex items-center justify-center overflow-hidden p-2 text-center text-[10px] leading-tight text-black/45 ${className}`} style={{ background: placeholder, ...style }}>
        {src}
      </div>
    )
  }
  return <img src={src} alt={alt} loading="lazy" draggable={false} onError={() => setFailed(true)} className={className} style={{ objectFit: fit, objectPosition: position, ...style }} />
}
