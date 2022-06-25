import React from 'react'
import { TopHeader, BottomHeader, Hero, CourseGrid, AboutSection, OurMethod, Benefits, Testimonial, Contact, CallToAction, Newsletter, TopFooter, MiddleFooter, BottomFooter } from './components/sections/index';
import Tooltip from './components/component/Tooltip';

const Home = () => {
  return (
    <>
      <Tooltip />
      <TopHeader />
      <BottomHeader />
      <Hero />
      <CourseGrid />
      <AboutSection />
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