import React from "react";
import {
  TopHeader,
  MobileHeader,
  BottomHeader,
  TopBanner,
  Newsletter,
  TopFooter,
  MiddleFooter,
  BottomFooter,
  FAQSection,
} from "../src/components/sections/index";
import { getFaqs } from "./api/services/index";
import { Tooltip, ScrollToTopButton } from "../src/components/component/index";
import { AnimatedOnScroll } from "react-animated-css-onscroll";

const Faq = ({ faqs }) => {
  return (
    <>
      <AnimatedOnScroll
        animationIn="fadeIn"
        animationInDuration="1000"
        animationInDelay="100"
      >
        <Tooltip />
        <ScrollToTopButton />
        <TopHeader />
        <BottomHeader />
        <MobileHeader />
        <TopBanner
          text={"FAQs"}
          image={"/assets/faq.jpg"}
          alt={"man and woman looking at a computer screen"}
        />
        <FAQSection faqs={faqs.faqs} />
        <Newsletter />
        <TopFooter />
        <MiddleFooter />
        <BottomFooter />
      </AnimatedOnScroll>
    </>
  );
};

export default Faq;

// ==================== FETCH DATA FROM API =============

export const getStaticProps = async () => {
  const faqs = (await getFaqs()) || [];

  return {
    props: { faqs },
  };
};
