import React from 'react'
import { TopHeader, BottomHeader, TopBanner, Newsletter, TopFooter, MiddleFooter, BottomFooter } from './components/sections/index';

const Consultation = () => {
  return (
    <>
      <TopHeader />
      <BottomHeader />
      <TopBanner text={'Beratung'} />
      <Newsletter />
      <TopFooter />
      <MiddleFooter />
      <BottomFooter />
    </>
  )
}

export default Consultation;