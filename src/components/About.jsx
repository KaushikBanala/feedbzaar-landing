import { motion } from 'framer-motion'
import { CheckCircle2, Image } from 'lucide-react'

function About() {
  const MotionDiv = motion.div

  return (
    <section id="about" className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
      <div className="grid items-center gap-10 rounded-3xl bg-white p-6 shadow-xl shadow-lime-100/80 ring-1 ring-lime-100 md:grid-cols-2 md:p-10">
        <MotionDiv
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7 }}
          className="overflow-hidden rounded-2xl"
        >
          <MotionDiv
            className="flex min-h-[260px] w-full items-center justify-center rounded-2xl bg-gradient-to-br from-lime-100 to-yellow-100 p-6 text-center"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="space-y-3 text-lime-900">
              <Image className="mx-auto h-9 w-9" />
              <p className="text-sm font-semibold">Cow and calf image placeholder</p>
              <p className="text-xs text-lime-700">Final asset will be added here</p>
            </div>
          </MotionDiv>
        </MotionDiv>

        <MotionDiv
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.14em] text-lime-700">
            About FeedBazaar
          </p>
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Restoring the Cattle Feed
          </h2>
          <p className="mt-4 text-lg text-slate-700">
            Transforming Quality, Sustainability, and Farmer Success
          </p>
          <div className="mt-6 rounded-2xl bg-lime-50 p-5 ring-1 ring-lime-100">
            <h3 className="text-sm font-bold uppercase tracking-wide text-lime-800">Our Mission</h3>
            <p className="mt-2 leading-relaxed text-slate-700">
              We deliver nutrient-rich feed solutions that improve herd health, support farmer
              growth, and promote sustainable livestock practices for long-term rural prosperity.
            </p>
            <div className="mt-4 space-y-2 text-sm text-slate-700">
              <p className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-lime-700" />
                Consistent feed quality standards
              </p>
              <p className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-lime-700" />
                Farmer-first advisory approach
              </p>
            </div>
          </div>
        </MotionDiv>
      </div>
    </section>
  )
}

export default About
