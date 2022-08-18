import React from "react";
import {
  TopHeader,
  BottomHeader,
  TopBanner,
  Newsletter,
  TopFooter,
  MiddleFooter,
  BottomFooter,
  ContactSection,
  MobileHeader,
  MapSection,
} from "../src/components/sections/index";
import { AnimatedOnScroll } from "react-animated-css-onscroll";
import { Tooltip, ScrollToTopButton } from "../src/components/component/index";

const Contact = () => {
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
          image={"/call-center.jpg"}
          alt={"woman calling at calling center"}
          text={"Kontakt"}
        />
        <MapSection />
        <ContactSection />
        <Newsletter />
        <TopFooter />
        <MiddleFooter />
        <BottomFooter />
      </AnimatedOnScroll>
    </>
  );
};

export default Contact;
