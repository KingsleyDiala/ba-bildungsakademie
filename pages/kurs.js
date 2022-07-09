import React from 'react'
import { TopHeader, BottomHeader, Newsletter, TopFooter, MiddleFooter, BottomFooter, TopBanner } from './components/sections/index';
import { getStaticProps } from './services';

const Course = () => {
  return (
    <>
      <TopHeader />
      <BottomHeader />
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