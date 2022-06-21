import React from 'react'
import { Header, Hero, CourseGrid, About, OurMethod, Benefits, Testimonial, Contact, Newsletter, Footer } from './components/sections/index'

const Home = () => {
  return (
    <>
      <Header />
      <Hero />
      <CourseGrid />
      <About />
      <OurMethod />
      <Benefits />
      <Testimonial />
      <Contact />
      <Newsletter />
      <Footer />
    </>
  )
}

export default Home;