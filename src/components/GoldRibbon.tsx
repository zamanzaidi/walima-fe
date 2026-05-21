import { motion } from 'framer-motion'

export function GoldRibbon() {
  return (
    <motion.div
      className="gold-ribbon"
      aria-hidden="true"
      initial={{ scale: 0.6, opacity: 0, y: -20 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.svg
        viewBox="0 0 120 80"
        className="gold-ribbon__svg"
        animate={{ rotate: [0, 2, -2, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <defs>
          <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--gold-light)" />
            <stop offset="40%" stopColor="var(--gold-mid)" />
            <stop offset="70%" stopColor="var(--gold)" />
            <stop offset="100%" stopColor="var(--gold-dark)" />
          </linearGradient>
        </defs>
        <path
          d="M60 8 L75 25 L95 20 L85 40 L100 55 L75 50 L60 72 L45 50 L20 55 L35 40 L25 20 L45 25 Z"
          fill="url(#goldGrad)"
          stroke="var(--gold-dark)"
          strokeWidth="0.5"
        />
        <ellipse cx="60" cy="38" rx="8" ry="6" fill="var(--gold-accent)" opacity="0.6" />
      </motion.svg>
    </motion.div>
  )
}
