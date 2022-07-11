import React from 'react'
import { TopHeader, BottomHeader, TopBanner, Newsletter, TopFooter, MiddleFooter, BottomFooter, MobileHeader, ContactSection, UmschulungSection } from './components/sections/index';
import { Tooltip, ScrollToTopButton } from './components/component/index';
import { getPages } from './services';


const Umschulung = ({ pages }) => {
  return (
    <>
      <Tooltip />
      <ScrollToTopButton />
      <MobileHeader />
      <TopHeader />
      <BottomHeader />
      <TopBanner alt={pages[7].featuredImage[0].fileName} image={pages[7].featuredImage[0].url} text={pages[7].name} />
      <UmschulungSection content={pages[7]} />
      <ContactSection />
      <Newsletter />
      <TopFooter />
      <MiddleFooter />
      <BottomFooter />
    </>
  )
}

export default Umschulung;



// Fetch pages data
export const getStaticProps = async () => {
  const pages = (await getPages()) || [];

  return {
    props: pages
  };
};