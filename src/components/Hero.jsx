import { motion } from 'framer-motion'
import { Image } from 'lucide-react'

function Hero() {
  const MotionDiv = motion.div
  const MotionP = motion.p
  const MotionA = motion.a

  return (
    <section id="hero" className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-20 bg-gradient-to-r from-lime-900 via-lime-800 to-yellow-700" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_25%,rgba(255,255,255,0.12),transparent_35%),radial-gradient(circle_at_80%_80%,rgba(253,224,71,0.18),transparent_32%)]" />
      <div className="absolute right-8 top-20 hidden h-32 w-32 rounded-full bg-yellow-300/20 blur-3xl sm:block" />

      <div className="mx-auto flex min-h-[74vh] w-full max-w-6xl items-center px-4 py-24 sm:px-6">
        <MotionDiv
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: 'easeOut' }}
          className="max-w-2xl"
        >
          <MotionP
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="mb-4 inline-flex rounded-full border border-lime-200/40 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-lime-100"
          >
            Premium Cattle Nutrition
          </MotionP>
          <h1 className="text-5xl font-black leading-[0.95] tracking-tight text-white sm:text-6xl md:text-7xl">
            FeedBazaar
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-lime-50 sm:text-xl">
            farmers loyal partner
          </p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-xl border border-lime-100/25 bg-white/10 px-4 py-2 text-sm text-lime-50">
            <Image className="h-4 w-4" />
            Hero background placeholder (asset pending)
          </div>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <MotionA
              href="#products"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.97 }}
              className="inline-block rounded-full bg-yellow-400 px-7 py-3 text-sm font-bold text-lime-900 shadow-lg shadow-yellow-500/30 transition-colors hover:bg-yellow-300"
            >
              Explore Feed Solutions
            </MotionA>
            <a
              href="#contact"
              className="inline-block rounded-full border border-lime-100/40 bg-white/10 px-7 py-3 text-sm font-semibold text-white hover:bg-white/15"
            >
              Speak to Team
            </a>
          </div>
        </MotionDiv>
      </div>
    </section>
  )
}

export default Hero
