import { useState } from 'react'

/** <img> that shows a neat placeholder (with the expected path) until the real file is added. */
export default function SmartImg({ src, alt = '', className = '', fit = 'cover', position = 'top', placeholder = '#e4e6ea' }) {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return (
      <div className={`flex items-center justify-center p-2 text-center text-[10px] leading-tight text-black/45 ${className}`} style={{ background: placeholder }}>
        {src}
      </div>
    )
  }
  return <img src={src} alt={alt} loading="lazy" draggable={false} onError={() => setFailed(true)} className={className} style={{ objectFit: fit, objectPosition: position }} />
}
