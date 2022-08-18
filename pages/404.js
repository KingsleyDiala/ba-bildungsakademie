import React from "react";
import {
  TopHeader,
  BottomHeader,
  TopFooter,
  MiddleFooter,
  BottomFooter,
  FourSection,
  MobileHeader,
} from "../src/components/sections/index";
import { AnimatedOnScroll } from "react-animated-css-onscroll";

const Four = () => {
  return (
    <>
      <AnimatedOnScroll
        animationIn="fadeIn"
        animationInDuration="1000"
        animationInDelay="100"
      >
        <TopHeader />
        <MobileHeader />
        <BottomHeader />
        <FourSection />
        <TopFooter />
        <MiddleFooter />
        <BottomFooter />
      </AnimatedOnScroll>
    </>
  );
};

export default Four;
