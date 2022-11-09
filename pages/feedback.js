import React from "react";
import {
  TopHeader,
  BottomHeader,
  TopFooter,
  MiddleFooter,
  BottomFooter,
  MobileHeader,
  FeedbackHero,
  FeedbackSection,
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
      <FeedbackHero />
      <FeedbackSection />
      <TopFooter />
      <MiddleFooter />
      <BottomFooter />
    </>
  );
};

export default PrivacySettings;
