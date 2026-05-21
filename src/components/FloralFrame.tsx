import { motion } from 'framer-motion'

export function FloralFrame() {
  return (
    <div className="floral-frame" aria-hidden="true">
      <motion.svg
        className="floral-frame__svg"
        viewBox="0 0 400 400"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
      >
        <defs>
          <pattern id="paisley" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="20" cy="20" r="3" fill="currentColor" opacity="0.15" />
            <path
              d="M20 8 Q28 20 20 32 Q12 20 20 8"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
              opacity="0.2"
            />
          </pattern>
        </defs>
        <rect width="400" height="400" fill="url(#paisley)" />
        {[0, 90, 180, 270].map((rot) => (
          <g key={rot} transform={`rotate(${rot} 200 200)`}>
            <path
              d="M200 20 C240 60 260 100 200 140 C140 100 160 60 200 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              opacity="0.35"
            />
            <circle cx="200" cy="30" r="6" fill="currentColor" opacity="0.25" />
            <circle cx="175" cy="55" r="4" fill="currentColor" opacity="0.2" />
            <circle cx="225" cy="55" r="4" fill="currentColor" opacity="0.2" />
          </g>
        ))}
      </motion.svg>
    </div>
  )
}
