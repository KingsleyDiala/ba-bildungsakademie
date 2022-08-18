import React from "react";
import {
  TopHeader,
  BottomHeader,
  TopFooter,
  MiddleFooter,
  BottomFooter,
  MobileHeader,
} from "../src/components/sections/index";
import { Tooltip, ScrollToTopButton } from "../src/components/component/index";
import { AnimatedOnScroll } from "react-animated-css-onscroll";

const PrivacySettings = () => {
  return (
    <>
      <AnimatedOnScroll
        animationIn="fadeIn"
        animationInDuration="1000"
        animationInDelay="100"
      >
        <MobileHeader />
        <Tooltip />
        <ScrollToTopButton />
        <TopHeader />
        <BottomHeader />
        <TopFooter />
        <MiddleFooter />
        <BottomFooter />
      </AnimatedOnScroll>
    </>
  );
};

export default PrivacySettings;
