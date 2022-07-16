import React from 'react'
import { TopHeader, BottomHeader, TopBanner, Newsletter, TopFooter, MiddleFooter, BottomFooter, MobileHeader, ContactSection, ArbeitsvermittlungSection } from './components/sections/index';
import { Tooltip, ScrollToTopButton } from './components/component/index';
import { getPages, getCourses, getFaqs } from './services';


const Arbeitsvermittlung = ({ courses }) => {
  console.log(courses[0].slug);
  return (
    <>
      <Tooltip />
      <ScrollToTopButton />
      <MobileHeader />
      <TopHeader />
      <BottomHeader />
      {/* <TopBanner alt={pages[1].featuredImage[0].fileName} image={pages[1].featuredImage[0].url} text={pages[1].name} />
      <ArbeitsvermittlungSection content={pages[1]} /> */}
      <ContactSection />
      <Newsletter />
      <TopFooter />
      <MiddleFooter />
      <BottomFooter />
    </>
  )
}

export default Arbeitsvermittlung;



// Fetch pages data
export const getStaticProps = async () => {
  const courses = (await getCourses()) || [];

  return {
    props: courses
  };
};