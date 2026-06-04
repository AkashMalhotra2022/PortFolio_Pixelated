// Pixel night/day sky with continuous motion:
//  - 3 parallax star layers scrolling horizontally (depth)
//  - a drifting band of pixel CLOUDS (seamless loop)
//  - a periodic shooting star (head + tail)
//  - a pixel SUN (day) or crescent MOON (night), bobbing
// Mouse parallax comes from the parent via CSS vars --px / --py.
// Motion is disabled under prefers-reduced-motion (global rule in index.css).

function StarLayer({ tile, dot, duration, scroll, opacity, parallax = 0 }) {
  return (
    <div
      className="absolute inset-0"
      style={{
        backgroundImage: `radial-gradient(${dot}px ${dot}px at ${tile / 2}px ${tile / 3}px, var(--star) 99%, transparent), radial-gradient(${dot}px ${dot}px at ${tile / 5}px ${tile / 1.4}px, var(--star) 99%, transparent)`,
        backgroundSize: `${tile}px ${tile}px`,
        opacity,
        '--scroll': `${scroll}px`,
        animation: `star-scroll ${duration}s linear infinite`,
        transform: `translate(calc(var(--px,0) * ${parallax}px), calc(var(--py,0) * ${parallax}px))`,
      }}
    />
  )
}

// Chunky pixel cloud built from unit rects.
function PixelCloud({ left, top, w, delay }) {
  return (
    <div
      className="absolute animate-floaty"
      style={{
        left,
        top,
        width: w,
        filter: 'drop-shadow(3px 4px 0 var(--cloud-shadow))',
        animationDelay: `${delay}s`,
      }}
    >
      <svg viewBox="0 0 28 16" width="100%" style={{ shapeRendering: 'crispEdges', display: 'block' }}>
        <g fill="var(--cloud)">
          <rect x="2" y="9" width="24" height="5" />
          <rect x="4" y="7" width="7" height="3" />
          <rect x="6" y="5" width="8" height="4" />
          <rect x="13" y="3" width="10" height="7" />
          <rect x="18" y="7" width="8" height="3" />
        </g>
        {/* top highlight edge */}
        <g fill="var(--cloud-edge)">
          <rect x="6" y="5" width="8" height="1" />
          <rect x="13" y="3" width="10" height="1" />
          <rect x="2" y="9" width="4" height="1" />
        </g>
      </svg>
    </div>
  )
}

function CloudSet() {
  return (
    <div className="relative h-full w-1/2 shrink-0">
      <PixelCloud left="8%" top="60%" w={150} delay={0} />
      <PixelCloud left="34%" top="22%" w={95} delay={1.2} />
      <PixelCloud left="56%" top="68%" w={170} delay={0.6} />
      <PixelCloud left="76%" top="34%" w={80} delay={2} />
      <PixelCloud left="44%" top="86%" w={70} delay={1.8} />
      <PixelCloud left="88%" top="58%" w={120} delay={1} />
    </div>
  )
}

// Filled pixel disk (rows of unit rects), optionally offset for carving.
const DISK = [
  [4, 4], [2, 8], [1, 10], [1, 10], [0, 12], [0, 12],
  [0, 12], [0, 12], [1, 10], [1, 10], [2, 8], [4, 4],
]
function Disk({ fill, dx = 0, dy = 0 }) {
  return (
    <g fill={fill}>
      {DISK.map(([s, l], y) => (
        <rect key={y} x={s + dx} y={y + dy} width={l} height={1} />
      ))}
    </g>
  )
}

function PixelSun() {
  const rays = [
    [5, -4], [5, 13], [-4, 5], [13, 5],
    [0, 0], [11, 0], [0, 11], [11, 11],
  ]
  return (
    <svg viewBox="-5 -5 22 22" width="100%" height="100%" style={{ shapeRendering: 'crispEdges' }}>
      <g style={{ transformOrigin: '6px 6px', animation: 'spin 28s linear infinite' }}>
        {rays.map(([x, y], i) => (
          <rect key={i} x={x} y={y} width="2" height="2" fill="#FFB13C" />
        ))}
      </g>
      <Disk fill="#FFCF4D" />
      <Disk fill="#FFE38A" dx={2} dy={2} />
    </svg>
  )
}

function PixelMoon() {
  return (
    <svg viewBox="-2 -2 16 16" width="100%" height="100%" style={{ shapeRendering: 'crispEdges' }}>
      <Disk fill="#E8EEF2" />
      {/* carve a crescent using the sky color */}
      <Disk fill="var(--sky-top)" dx={4} dy={-1} />
      {/* a couple of craters on the lit edge */}
      <rect x="2" y="4" width="2" height="2" fill="#c4ccd6" />
      <rect x="3" y="8" width="2" height="2" fill="#c4ccd6" />
    </svg>
  )
}

export default function SceneBackground({ theme = 'night' }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* sky gradient */}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(to bottom, var(--sky-top), var(--sky-bottom))' }}
      />
      {/* grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(var(--grid) 1px, transparent 1px), linear-gradient(90deg, var(--grid) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* parallax star layers (far → near). Dimmer in day. */}
      <StarLayer tile={170} dot={2} duration={240} scroll={-170} opacity={theme === 'day' ? 0.18 : 0.35} parallax={3} />
      <StarLayer tile={120} dot={2} duration={150} scroll={-120} opacity={theme === 'day' ? 0.3 : 0.6} parallax={6} />
      <StarLayer tile={90} dot={3} duration={90} scroll={-90} opacity={theme === 'day' ? 0.45 : 0.9} parallax={10} />

      {/* sun / moon */}
      <div
        className="absolute left-[10%] top-[12%] h-16 w-16 animate-floaty"
        style={{ transform: 'translate(calc(var(--px,0) * 0.5px), calc(var(--py,0) * 0.5px))' }}
      >
        {theme === 'day' ? <PixelSun /> : <PixelMoon />}
      </div>

      {/* shooting star: bright head + tapering tail */}
      <div
        className="absolute right-[22%] top-[10%]"
        style={{ animation: 'shoot 7s ease-in infinite', animationDelay: '2.5s' }}
      >
        <div className="relative">
          <div
            className="h-[3px] w-20"
            style={{ background: 'linear-gradient(90deg, transparent, var(--star))' }}
          />
          <div
            className="absolute right-0 top-1/2 h-[6px] w-[6px] -translate-y-1/2"
            style={{ background: 'var(--star)', boxShadow: '0 0 8px 1px var(--star)' }}
          />
        </div>
      </div>

      {/* drifting cloud band (two identical sets → seamless loop) */}
      <div className="absolute inset-0 flex" style={{ width: '200%', animation: 'drift-x 80s linear infinite' }}>
        <CloudSet />
        <CloudSet />
      </div>
    </div>
  )
}
