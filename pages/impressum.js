import React from "react";
import {
  TopHeader,
  BottomHeader,
  AboutSection,
  OurMethod,
  Benefits,
  Testimonial,
  Newsletter,
  TopFooter,
  MiddleFooter,
  BottomFooter,
  MobileHeader,
} from "../src/components/sections/index";
import { Tooltip, ScrollToTopButton } from "../src/components/component/index";

const Impressum = () => {
  return (
    <>
      <MobileHeader />
      <Tooltip />
      <ScrollToTopButton />
      <TopHeader />
      <BottomHeader />
      <TopFooter />
      <MiddleFooter />
      <BottomFooter />
    </>
  );
};

export default Impressum;
