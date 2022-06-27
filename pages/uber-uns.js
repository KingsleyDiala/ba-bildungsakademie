import React from 'react'
import { TopHeader, BottomHeader, AboutSection, OurMethod, Benefits, Testimonial, Newsletter, TopFooter, MiddleFooter, BottomFooter, MobileHeader, Details, DetailBoxes } from './components/sections/index';
import Tooltip from './components/component/Tooltip';

const About = () => {
  return (
    <>
      <Tooltip />
      <TopHeader />
      <BottomHeader />
      <MobileHeader />
      <AboutSection />
      <Details />
      <DetailBoxes />
      <OurMethod />
      <TopFooter />
      <MiddleFooter />
      <BottomFooter />
    </>
  )
}

export default About;