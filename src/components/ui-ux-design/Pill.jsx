/* Black rounded label that sits on the top-left of every tile. */
export default function Pill({ children }) {
  return (
    <span className="absolute left-[1vw] top-[1vw] 
    z-10 max-w-[90%] truncate rounded-full bg-ink
     px-[0.95vw] py-[0.42vw] text-[clamp(10px,0.88vw,14px)] 
     font-bold leading-none text-white max-md:left-3 
     max-md:top-3 max-md:px-3 max-md:py-1.5">
      {children}
    </span>
  )
}
