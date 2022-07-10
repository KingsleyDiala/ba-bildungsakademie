import React from 'react'
import { TopHeader, MobileHeader, BottomHeader, TopBanner, Newsletter, TopFooter, MiddleFooter, BottomFooter, FAQSection } from './components/sections/index';
import { getFaqs } from './services';

const Faq = ({ faqs }) => {
  return (
    <>
      <TopHeader />
      <BottomHeader />
      <MobileHeader />
      <TopBanner text={'FAQs'} image={'/assests/faq.jpg'} alt={'man and woman looking at a computer screen'} />
      <FAQSection faqs={faqs.faqs} />
      <Newsletter />
      <TopFooter />
      <MiddleFooter />
      <BottomFooter />
    </>
  )
}

export default Faq;





// ==================== FETCH DATA FROM API =============

export const getStaticProps = async () => {
  const faqs = (await getFaqs()) || [];

  return {
    props : {faqs}
  }
}