import React from "react";
import {
  TopHeader,
  BottomHeader,
  TopBanner,
  TopFooter,
  MiddleFooter,
  BottomFooter,
  MobileHeader,
  ImpressumSection,
} from "../src/components/sections/index";
import { Tooltip, ScrollToTopButton } from "../src/components/component/index";
import { AnimatedOnScroll } from "react-animated-css-onscroll";

const Impressum = () => {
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
        <TopBanner
          alt={"picture of a contact icons"}
          text={"Impressum"}
          image={"/assets/impressum.jpg"}
        />
        <ImpressumSection />
        <TopFooter />
        <MiddleFooter />
        <BottomFooter />
      </AnimatedOnScroll>
    </>
  );
};

export default Impressum;
