import React from "react";
import {
  TopHeader,
  BottomHeader,
  TopBanner,
  Newsletter,
  TopFooter,
  MiddleFooter,
  BottomFooter,
  MobileHeader,
  ContactSection,
  ArbeitsvermittlungSection,
} from "../src/components/sections/index";
import { Tooltip, ScrollToTopButton } from "../src/components/component/index";
import { getPages } from "./api/services/index";
import { AnimatedOnScroll } from "react-animated-css-onscroll";

const Arbeitsvermittlung = ({ pages }) => {
  console.log(pages);

  return (
    <>
      <AnimatedOnScroll
        animationIn="fadeIn"
        animationInDuration="1000"
        animationInDelay="100"
      >
        <Tooltip />
        <ScrollToTopButton />
        <MobileHeader />
        <TopHeader />
        <BottomHeader />
        <TopBanner
          alt={pages[1].featuredImage[0].fileName}
          image={pages[1].featuredImage[0].url}
          text={pages[1].name}
        />
        <ArbeitsvermittlungSection content={pages[1]} />
        <ContactSection />
        <Newsletter />
        <TopFooter />
        <MiddleFooter />
        <BottomFooter />
      </AnimatedOnScroll>
    </>
  );
};

export default Arbeitsvermittlung;

// Fetch pages data
export const getStaticProps = async () => {
  const pages = (await getPages()) || [];

  return {
    props: pages,
  };
};
