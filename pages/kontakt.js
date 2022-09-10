import React, { useState } from "react";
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
import {
  Tooltip,
  ScrollToTopButton,
} from "../src/components/component/index";

const Contact = () => {

  return (
    <>
      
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
    </>
  );
};

export default Contact;
