import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Events from './components/Events'
import Gallery from './components/Gallery'
import WhyUs from './components/WhyUs'
import Packages from './components/Packages'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import EnquiryForm from './components/EnquiryForm'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import './App.css'

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Events />
      <Gallery />
      <WhyUs />
      <Packages />
      <Testimonials />
      <FAQ />
      <EnquiryForm />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export default App
