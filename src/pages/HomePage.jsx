import Nav from '../components/Nav'
import HeroSection from '../components/HeroSection'
import GallerySection from '../components/GallerySection'
import WrappedSection from '../components/WrappedSection'
import RSVPSection from '../components/RSVPSection'
import GiftSection from '../components/GiftSection'
import Footer from '../components/Footer'

export default function HomePage() {
  return (
    <div className="heritage-home min-h-screen bg-teal-950">
      <Nav />
      <main>
        <HeroSection />
        <GallerySection />
        <WrappedSection />
        <RSVPSection />
        <GiftSection />
      </main>
      <Footer />
    </div>
  )
}
