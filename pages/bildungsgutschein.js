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
  BildungsgutscheinSection,
} from "../src/components/sections/index";
import { Tooltip, ScrollToTopButton } from "../src/components/component/index";
import { getPages } from "./api/services/index";
import { AnimatedOnScroll } from "react-animated-css-onscroll";

const Bildungsgutschein = ({ pages }) => {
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
          alt={pages[2].featuredImage[0].fileName}
          image={pages[2].featuredImage[0].url}
          text={pages[2].name}
        />
        <BildungsgutscheinSection content={pages[2]} />
        <ContactSection />
        <Newsletter />
        <TopFooter />
        <MiddleFooter />
        <BottomFooter />
      </AnimatedOnScroll>
    </>
  );
};

export default Bildungsgutschein;

// Fetch pages data
export const getStaticProps = async () => {
  const pages = (await getPages()) || [];

  return {
    props: pages,
  };
};
