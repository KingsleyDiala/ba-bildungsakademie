import React from 'react'
import { TopHeader, BottomHeader, TopBanner,  Newsletter, TopFooter, MiddleFooter, CourseCatalogue, BottomFooter } from './components/sections/index';

const Courses = () => {
  return (
    <>
      <TopHeader />
      <BottomHeader />
      <TopBanner image={'/courses.jpg'} text={'Alle Kurse'} alt={'woman siting in office with computer'} />
      <CourseCatalogue />
      <Newsletter />
      <TopFooter />
      <MiddleFooter />
      <BottomFooter />
    </>
  )
}

export default Courses;