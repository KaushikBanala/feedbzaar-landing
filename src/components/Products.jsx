import { motion } from 'framer-motion'
import { Activity, ArrowRight, Droplets, Leaf, ShieldCheck, Wheat } from 'lucide-react'

const products = [
  {
    name: 'FB-24% Premium Cattle Feed',
    description:
      'Balanced protein-rich formulation designed for better digestion, improved milk yield, and strong immunity.',
    features: [
      { icon: Leaf, label: 'Natural Ingredients' },
      { icon: ShieldCheck, label: 'Quality Assured' },
      { icon: Droplets, label: 'Hydration Support' },
      { icon: Activity, label: 'Performance Nutrition' },
      { icon: Wheat, label: 'Fiber Balanced' },
    ],
  },
]

function Products() {
  const MotionDiv = motion.div
  const MotionArticle = motion.article

  return (
    <section id="products" className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
      <MotionDiv
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-center text-sm font-semibold uppercase tracking-[0.12em] text-lime-700">
          Product Portfolio
        </p>
        <h2 className="mt-2 text-center text-3xl font-bold text-slate-900 sm:text-4xl">
          Feed Solutions at Feed Bazaar
        </h2>
      </MotionDiv>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {products.map((product) => (
          <MotionArticle
            key={product.name}
            whileHover={{ scale: 1.03 }}
            transition={{ type: 'spring', stiffness: 220, damping: 18 }}
            className="rounded-3xl bg-white p-7 shadow-lg shadow-lime-100 ring-1 ring-lime-100"
          >
            <h3 className="text-2xl font-bold text-lime-900">{product.name}</h3>
            <p className="mt-4 text-slate-700">{product.description}</p>
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {product.features.map((feature) => (
                <div
                  key={feature.label}
                  className="flex items-center gap-3 rounded-xl bg-lime-50 px-4 py-3 text-sm font-semibold text-lime-900"
                >
                  <feature.icon className="h-4 w-4 text-lime-700" />
                  <span>{feature.label}</span>
                </div>
              ))}
            </div>
            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-lime-800 hover:text-lime-900"
            >
              Request pricing
              <ArrowRight className="h-4 w-4" />
            </a>
          </MotionArticle>
        ))}
      </div>
    </section>
  )
}

export default Products
