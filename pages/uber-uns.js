import React from 'react'
import { TopHeader, BottomHeader, AboutSection, OurMethod, Benefits, Newsletter, TopFooter, MiddleFooter, BottomFooter, MobileHeader, Details, DetailBoxes, CallToAction2 } from './components/sections/index';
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
      <CallToAction2 />
      <OurMethod />
      <TopFooter />
      <MiddleFooter />
      <BottomFooter />
    </>
  )
}

export default About;