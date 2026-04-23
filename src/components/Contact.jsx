import { motion } from 'framer-motion'
import { CirclePlay, Camera, MapPin, Phone } from 'lucide-react'

function Contact() {
  const MotionDiv = motion.div
  const MotionA = motion.a

  return (
    <section id="contact" className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
      <MotionDiv
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
        className="rounded-3xl bg-white p-6 shadow-xl shadow-lime-100 ring-1 ring-lime-100 md:p-10"
      >
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-lime-700">
              Get in touch
            </p>
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Contact FeedBazaar</h2>
            <p className="mt-4 text-slate-700">
              Reach out for premium cattle feed recommendations, wholesale pricing, and seasonal
              supply planning.
            </p>

            <div className="mt-6 space-y-4 rounded-2xl bg-lime-50/60 p-4 text-slate-800 ring-1 ring-lime-100">
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 text-lime-700" />
                <p className="font-medium">+91 98765 43210</p>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-lime-700" />
                <p className="font-medium">Hyderabad, Telangana, India</p>
              </div>
            </div>

            <MotionA
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="mt-7 inline-flex rounded-full bg-lime-700 px-6 py-3 font-semibold text-white shadow-md shadow-lime-300 transition-colors hover:bg-lime-800"
            >
              Message us on WhatsApp
            </MotionA>

            <div className="mt-10">
              <p className="text-sm font-semibold uppercase tracking-wide text-slate-600">
                Follow us on social for updates
              </p>
              <div className="mt-4 flex items-center gap-4">
                <MotionA
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.12, y: -2 }}
                  className="rounded-full bg-lime-50 p-3 text-lime-700 ring-1 ring-lime-200"
                  aria-label="Instagram"
                >
                  <Camera className="h-5 w-5" />
                </MotionA>
                <MotionA
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.12, y: -2 }}
                  className="rounded-full bg-yellow-50 p-3 text-yellow-700 ring-1 ring-yellow-200"
                  aria-label="YouTube"
                >
                  <CirclePlay className="h-5 w-5" />
                </MotionA>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl shadow-md shadow-lime-100 ring-1 ring-lime-100">
            <iframe
              title="FeedBazaar location map"
              src="https://maps.google.com/maps?q=Hyderabad%2C%20Telangana%2C%20India&z=12&output=embed"
              width="100%"
              height="100%"
              className="min-h-[340px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </MotionDiv>
    </section>
  )
}

export default Contact
