import React from 'react'
import { TopHeader, BottomHeader, TopBanner, Newsletter, TopFooter, MiddleFooter, BottomFooter, ContactSection, MobileHeader, MapSection } from './components/sections/index';

const Contact = () => {
  console.log(testimonies.testimonies[1].content.raw.children[0].children[0].text);
  return (
    <>
      <TopHeader />
      <BottomHeader />
      <MobileHeader />
      <TopBanner image={'/call-center.jpg'} alt={'woman calling at calling center'} text={'Kontakt'} />
      <ContactSection />
      <MapSection />
      <Newsletter />
      <TopFooter />
      <MiddleFooter />
      <BottomFooter />
    </>
  )
}

export default Contact;



