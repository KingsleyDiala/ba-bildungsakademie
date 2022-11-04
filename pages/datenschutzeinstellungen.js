import React from "react";
import {
  TopHeader,
  BottomHeader,
  TopFooter,
  MiddleFooter,
  BottomFooter,
  MobileHeader,
  Header2,
} from "../src/components/sections/index";
import { Tooltip, ScrollToTopButton } from "../src/components/component/index";

const PrivacySettings = () => {
  return (
    <>
      <MobileHeader />
      <Tooltip />
      <ScrollToTopButton />
      <Header2 />
      <TopFooter />
      <MiddleFooter />
      <BottomFooter />
    </>
  );
};

export default PrivacySettings;
