import React from "react";
import {
  TopHeader,
  BottomHeader,
  MobileHeader,
  TopFooter,
  TopBanner,
  MiddleFooter,
  BottomFooter,
  DatenschutzSection,
} from "../src/components/sections/index";
import { Tooltip, ScrollToTopButton } from "../src/components/component/index";
import { getPage } from "./api/services";
import { AnimatedOnScroll } from "react-animated-css-onscroll";

const PrivacyPolicy = ({ page }) => {
  const content = page.pages[0];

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
          alt={content.featuredImage[0].fileName}
          image={content.featuredImage[0].url}
          text={"Datenschutz"}
        />
        <DatenschutzSection content={content} />
        <TopFooter />
        <MiddleFooter />
        <BottomFooter />
      </AnimatedOnScroll>
    </>
  );
};

export default PrivacyPolicy;

// Fetch Data from api
export const getStaticProps = async () => {
  const page = (await getPage("datenschutz")) || [];

  return {
    props: { page },
  };
};
