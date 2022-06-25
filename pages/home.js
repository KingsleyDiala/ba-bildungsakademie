import React from 'react'
import { TopHeader, BottomHeader, Hero, CourseGrid, About, OurMethod, Benefits, Testimonial, Contact, CallToAction, Newsletter, TopFooter, MiddleFooter, BottomFooter } from './components/sections/index';

const Home = () => {
  return (
    <>
      <TopHeader />
      <BottomHeader />
      <Hero />
      <CourseGrid />
      <About />
      <OurMethod />
      <Benefits />
      <Testimonial />
      <Contact />
      <CallToAction />
      <Newsletter />
      <TopFooter />
      <MiddleFooter />
      <BottomFooter />
    </>
  )
}

export default Home;