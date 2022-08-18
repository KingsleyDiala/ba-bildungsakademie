import React from "react";
import {
  TopHeader,
  BottomHeader,
  Newsletter,
  TopFooter,
  MiddleFooter,
  BottomFooter,
  MobileHeader,
  TopBanner,
} from "../src/components/sections/index";
import {
  Tooltip,
  ScrollToTopButton,
  GutscheinFormular,
} from "../src/components/component/index";
import { AnimatedOnScroll } from "react-animated-css-onscroll";

const Anmeldung = () => {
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
          alt={"man registering for a seminar course"}
          image={"/assets/registration.jpg"}
          text={"Anmeldung"}
        />
        <GutscheinFormular />
        <Newsletter />
        <TopFooter />
        <MiddleFooter />
        <BottomFooter />
      </AnimatedOnScroll>
    </>
  );
};

export default Anmeldung;
