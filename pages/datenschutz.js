import React from 'react'
import { TopHeader, BottomHeader, MobileHeader, TopFooter, MiddleFooter, BottomFooter } from './components/sections/index';
import { Tooltip, ScrollToTopButton } from './components/component/index';

const PrivacyPolicy = () => {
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

export default PrivacyPolicy;