import React from 'react'
import { TopHeader, BottomHeader, TopFooter, MiddleFooter, BottomFooter, MobileHeader } from './components/sections/index';
import { Tooltip, ScrollToTopButton } from './components/component/index';

const PrivacySettings = () => {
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

export default PrivacySettings;