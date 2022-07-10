import React from 'react'
import { TopHeader, BottomHeader, AboutSection, OurMethod, Benefits, Newsletter, TopFooter, MiddleFooter, BottomFooter, MobileHeader, Details, DetailBoxes, CallToAction2, Testimonial, TopBanner } from './components/sections/index';
import Tooltip from './components/component/Tooltip';
import { getTestimonials } from './services';

const About = ({ testimonies }) => {
  return (
    <>
      <Tooltip />
      <TopHeader />
      <BottomHeader />
      <MobileHeader />
      <TopBanner image={'/about.jpg'} alt={'secretary in office'} text={'Über uns'} />
      <AboutSection />
      <Details />
      <DetailBoxes />
      <CallToAction2 />
      <Benefits />
      <OurMethod />
      <Testimonial testimonies={testimonies.testimonies}  />
      <Newsletter />
      <TopFooter />
      <MiddleFooter />
      <BottomFooter />
    </>
  )
}

export default About;



// ==================== FETCH DATA FROM API =============

export const getStaticProps = async () => {
  const testimonies = (await getTestimonials()) || [];

  return {
    props : {testimonies}
  }
}