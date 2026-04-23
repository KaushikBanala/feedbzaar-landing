import Hero from './components/Hero'
import About from './components/About'
import Products from './components/Products'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-lime-50 via-yellow-50/70 to-white text-slate-900">
      <header className="sticky top-0 z-50 border-b border-lime-100/80 bg-white/90 backdrop-blur-xl">
        <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <a href="#hero" className="text-xl font-black tracking-tight text-lime-900">
            Feed<span className="text-yellow-600">Bazaar</span>
          </a>
          <div className="hidden items-center gap-5 text-sm font-medium text-slate-700 sm:flex sm:gap-8">
            <a href="#about" className="transition-colors hover:text-lime-700">
              About
            </a>
            <a href="#products" className="transition-colors hover:text-lime-700">
              Products
            </a>
            <a href="#contact" className="transition-colors hover:text-lime-700">
              Contact
            </a>
          </div>
          <a
            href="#contact"
            className="rounded-full bg-lime-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-lime-800"
          >
            Enquire Now
          </a>
        </nav>
      </header>

      <main>
        <Hero />
        <About />
        <Products />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}

export default App
