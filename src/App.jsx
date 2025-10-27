import TopBar from "./components/Header/TopBar"
import Hero from "./components/Hero/Hero"
import About from "./components/About/About"
import WhatWeOffer from "./components/WhatWeOffer/WhatWeOffer"
import WhyChooseUs from "./components/WhyChooseUs/WhyChooseUs"
import ReserveTable from "./components/ReserveTable/ReserveTable"
import PopularDishes from "./components/PopularDishes/PopularDishes"
import Reviews from "./components/Reviews/Reviews"
import WatchOurReels from "./components/WatchOurReels/WatchOurReels"
import StayConnected from "./components/StayConnected/StayConnected"
import OurGallery from "./components/OurGallery/OurGallery"
import Footer from "./components/Footer/Footer"

const App = () => {
  return (
    <div>
      <TopBar />
      <Hero />
      <About />
      <WhatWeOffer />
      <WhyChooseUs />
      <ReserveTable />
      <PopularDishes />
      <Reviews />
      <WatchOurReels />
      <StayConnected />
      <OurGallery />
      <Footer />
    </div>
  )
}

export default App