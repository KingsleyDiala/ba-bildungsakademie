import React from 'react'
import { TopHeader, BottomHeader, Newsletter, TopFooter, MiddleFooter, BottomFooter, MobileHeader } from './components/sections/index';
import { Tooltip, ScrollToTopButton, MegaMenu } from './components/component/index';

const Anmeldung = () => {
  return (
    <>
      <Tooltip />
      <ScrollToTopButton />
      <MobileHeader />
      <TopHeader />
      <BottomHeader />
      <MegaMenu />
      <Newsletter />
      <TopFooter />
      <MiddleFooter />
      <BottomFooter />
    </>
  )
}

export default Anmeldung;