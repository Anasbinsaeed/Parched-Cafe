import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import CredibilityStrip from './components/CredibilityStrip'
import About from './components/About'
import Menu from './components/Menu'
import Experience from './components/Experience'
import Reviews from './components/Reviews'
import Pricing from './components/Pricing'
import Visit from './components/Visit'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <CredibilityStrip />
      <About />
      <Menu />
      <Experience />
      <Reviews />
      <Pricing />
      <Visit />
      <Footer />
      <WhatsAppButton />
    </>
  )
}
