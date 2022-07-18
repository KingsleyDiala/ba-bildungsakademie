import React from "react";
import {
  TopHeader,
  BottomHeader,
  MobileHeader,
  TopFooter,
  MiddleFooter,
  BottomFooter,
} from "../src/components/sections/index";
import { Tooltip, ScrollToTopButton } from "../src/components/component/index";

const PrivacyPolicy = () => {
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

export default PrivacyPolicy;
