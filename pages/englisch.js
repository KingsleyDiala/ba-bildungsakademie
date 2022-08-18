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
  EnglishSection,
} from "../src/components/sections/index";
import { Tooltip, ScrollToTopButton } from "../src/components/component/index";
import { getPages } from "./api/services/index";
import { AnimatedOnScroll } from "react-animated-css-onscroll";

const English = ({ pages }) => {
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
          alt={pages[4].featuredImage[0].fileName}
          image={pages[4].featuredImage[0].url}
          text={pages[4].name}
        />
        <EnglishSection content={pages[4]} />
        <ContactSection />
        <Newsletter />
        <TopFooter />
        <MiddleFooter />
        <BottomFooter />
      </AnimatedOnScroll>
    </>
  );
};

export default English;

// Fetch pages data
export const getStaticProps = async () => {
  const pages = (await getPages()) || [];

  return {
    props: pages,
  };
};
