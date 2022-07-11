import React from 'react'
import { TopHeader, BottomHeader, AboutSection, OurMethod, Benefits, Testimonial, Newsletter, TopFooter, MiddleFooter, BottomFooter, MobileHeader } from './components/sections/index';
import { Tooltip, ScrollToTopButton } from './components/component/index';

const Registration = () => {
  return (
    <>
      <Tooltip />
      <ScrollToTopButton />
      <MobileHeader />
      <TopHeader />
      <BottomHeader />
      <TopFooter />
      <MiddleFooter />
      <BottomFooter />
    </>
  )
}

export default Registration;