import React from 'react'
import { TopHeader, BottomHeader, TopBanner, Newsletter, TopFooter, MiddleFooter, BottomFooter, MobileHeader, ContactSection } from './components/sections/index';
import { Tooltip, ScrollToTopButton } from './components/component/index';

const Consultation = () => {
  return (
    <>
      <Tooltip />
      <ScrollToTopButton />
      <MobileHeader />
      <TopHeader />
      <BottomHeader />
      <TopBanner text={'Beratung'} />
      <ContactSection />
      <Newsletter />
      <TopFooter />
      <MiddleFooter />
      <BottomFooter />
    </>
  )
}

export default Consultation;