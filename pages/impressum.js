import React from 'react'
import { TopHeader, BottomHeader, AboutSection, OurMethod, Benefits, Testimonial, Newsletter, TopFooter, MiddleFooter, BottomFooter, MobileHeader } from './components/sections/index';
import { Tooltip, ScrollToTopButton } from './components/component/index';

const Impressum = () => {
  return (
    <>
      <MobileHeader />
      <Tooltip />
      <ScrollToTopButton />
      <TopHeader />
      <BottomHeader />
      <TopFooter />
      <MiddleFooter />
      <BottomFooter />
    </>
  )
}

export default Impressum;