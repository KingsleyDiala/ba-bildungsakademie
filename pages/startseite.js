import React from 'react'
import { TopHeader, BottomHeader, Hero, CourseGrid, AboutSection, OurMethod, Benefits, Testimonial, ContactSection, CallToAction, CallToAction2, Newsletter, TopFooter, MiddleFooter, BottomFooter, MobileHeader } from './components/sections/index';
import Tooltip from './components/component/Tooltip';

const Home = () => {
  return (
    <>
      <Tooltip />
      <MobileHeader />
      <TopHeader />
      <BottomHeader />
      <Hero />
      <CourseGrid />
      <AboutSection />
      <OurMethod />
      <Benefits />
      <CallToAction2 />
      <Testimonial />
      <ContactSection />
      <CallToAction />
      <Newsletter />
      <TopFooter />
      <MiddleFooter />
      <BottomFooter />
    </>
  )
}

export default Home;