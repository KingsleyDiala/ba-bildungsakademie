import React from 'react'
import { Tooltip, ScrollToTopButton } from './components/component/index';
import { TopHeader, BottomHeader, Newsletter, TopFooter, MiddleFooter, BottomFooter, TopBanner, MobileHeader } from './components/sections/index';

const Course = () => {
  return (
    <>
      <Tooltip />
      <ScrollToTopButton />
      <MobileHeader />
      <TopHeader />
      <BottomHeader />
      <TopBanner />
      <Newsletter />
      <TopFooter />
      <MiddleFooter />
      <BottomFooter />
    </>
  )
}

export default Course;