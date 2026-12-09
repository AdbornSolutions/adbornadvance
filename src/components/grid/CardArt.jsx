
import LogoMark from '../LogoMark'

/*
 * Adborn card illustrations.
 * Normal state = filled artwork.
 * Hover state = white outline / alternate artwork.
 * Parent card uses the `group` class.
 */

function Network({ a }) {
  return (
    <div className="absolute inset-0">
      {/* Normal network illustration */}
      <div className="absolute inset-0 opacity-100 transition-opacity duration-500 ease-in-out group-hover:opacity-0">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute left-[13%] top-[38%] h-[48%] w-[76%] overflow-visible"
        >
          <path
            d="M0 0 L100 50 L0 100"
            fill="none"
            stroke={a[0]}
            strokeWidth="1.6"
            className="line"
          />
        </svg>

        {[
          ['13%', '38%'],
          ['89%', '62%'],
          ['13%', '86%'],
        ].map(([left, top], i) => (
          <span
            key={i}
            className="dot absolute h-[10px] w-[10px] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ left, top, background: a[1] }}
          />
        ))}
      </div>

      {/* Alternate hand-drawn network on hover */}
      <div className="absolute inset-0 opacity-0 transition-opacity duration-500 ease-in-out group-hover:opacity-100">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute left-[10%] top-[30%] h-[58%] w-[80%] overflow-visible"
          fill="none"
        >
          <path
            d="M8 18 C30 -2 62 2 70 24 C76 40 54 44 52 32 C50 20 78 22 84 40"
            stroke="#fff"
            strokeWidth="1.8"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M84 40 L76 38 M84 40 L86 31"
            stroke="#fff"
            strokeWidth="1.8"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M10 96 C12 70 40 62 66 70"
            stroke="#fff"
            strokeWidth="1.8"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M66 70 L58 76 M66 70 L60 62"
            stroke="#fff"
            strokeWidth="1.8"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {[
          ['10%', '40%', '2px'],
          ['10%', '90%', '2px'],
          ['90%', '57%', '999px'],
        ].map(([left, top, radius], i) => (
          <span
            key={i}
            className="absolute h-[9px] w-[9px] -translate-x-1/2 -translate-y-1/2 border-[1.5px] border-white"
            style={{ left, top, borderRadius: radius }}
          />
        ))}
      </div>
    </div>
  )
}

function Play({ a }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className="absolute bottom-[8%] right-[7%] aspect-square h-[38%] w-auto"
    >
      <path
        d="M22 10 L90 50 L22 90 Z"
        fill={a[0]}
        strokeLinejoin="round"
        className="solid"
      />
    </svg>
  )
}

function Mark({ a }) {
  return (
    <LogoMark
      fill={a[0]}
      solidClass="solid"
      className="absolute bottom-[9%] right-[9%] w-[34%]"
    />
  )
}

function Type({ a }) {
  return (
    <span
      className="glyph absolute bottom-[1%] right-[6%] font-bold leading-none"
      style={{
        color: a[0],
        fontSize: 'clamp(56px, 7.6vw, 132px)',
      }}
    >
      Aa
    </span>
  )
}

function Squares({ a }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className="absolute bottom-[3%] right-[9%] aspect-square w-[40%]"
    >
      <rect
        x="0"
        y="0"
        width="50"
        height="50"
        fill={a[0]}
        className="solid"
      />
      <circle
        cx="25"
        cy="25"
        r="14"
        fill={a[1]}
        className="solid"
      />
      <rect
        x="50"
        y="50"
        width="50"
        height="50"
        fill={a[0]}
        className="solid"
      />
      <circle
        cx="75"
        cy="75"
        r="14"
        fill={a[1]}
        className="solid"
      />
    </svg>
  )
}

function Image({ a }) {
  return (
    <svg
      viewBox="0 0 100 78"
      className="absolute bottom-[7%] right-[5%] w-[38%]"
    >
      <rect
        width="100"
        height="78"
        rx="2"
        fill={a[0]}
        className="solid"
      />
      <circle
        cx="35"
        cy="30"
        r="8"
        fill={a[1]}
        className="solid"
      />
      <path
        d="M0 62 C22 40 40 70 62 52 S90 40 100 46 V78 H0 Z"
        fill={a[1]}
        className="solid"
      />
    </svg>
  )
}

function Curve({ a }) {
  return (
    <>
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute left-[14%] top-[22%] h-[66%] w-[72%] overflow-visible"
      >
        <path
          d="M0 100 C55 100 45 0 100 0"
          fill="none"
          stroke={a[0]}
          strokeWidth="1.6"
          className="line"
        />
      </svg>

      {[
        ['14%', '88%'],
        ['86%', '22%'],
      ].map(([left, top], i) => (
        <span
          key={i}
          className="dot absolute h-[10px] w-[10px] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ left, top, background: a[1] }}
        />
      ))}
    </>
  )
}

function Spark({ a }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className="absolute bottom-[7%] left-[10%] aspect-square w-[44%]"
    >
      <path
        d="M50 4 C54 34 66 46 96 50 C66 54 54 66 50 96 C46 66 34 54 4 50 C34 46 46 34 50 4 Z"
        fill={a[0]}
        className="solid"
      />
    </svg>
  )
}

const ART = {
  network: Network,
  play: Play,
  mark: Mark,
  type: Type,
  squares: Squares,
  image: Image,
  curve: Curve,
  spark: Spark,
}

export default function CardArt({ name, colors }) {
  const Art = ART[name]
  return Art ? <Art a={colors} /> : null
}
