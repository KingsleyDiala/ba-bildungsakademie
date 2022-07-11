import React from 'react'
import { Tooltip, ScrollToTopButton } from './components/component/index';
import { TopHeader, BottomHeader, Newsletter, TopFooter, MiddleFooter, BottomFooter, TopBanner, MobileHeader } from './components/sections/index';
import { getStaticProps } from './services';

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



export async function getStaticProps() {
  const courses = (await get)
}