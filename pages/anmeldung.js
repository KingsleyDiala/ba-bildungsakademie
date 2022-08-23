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

const Anmeldung = () => {
  return (
    <>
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
    </>
  );
};

export default Anmeldung;
