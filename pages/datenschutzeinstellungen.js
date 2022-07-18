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

const PrivacySettings = () => {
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

export default PrivacySettings;
