import React from "react";
import {
  TopHeader,
  BottomHeader,
  TopBanner,
  TopFooter,
  MiddleFooter,
  BottomFooter,
  MobileHeader,
  ImpressumSection,
} from "../src/components/sections/index";
import { Tooltip, ScrollToTopButton } from "../src/components/component/index";
import Meta from "../src/components/seo-Meta/seo-meta";

const Impressum = () => {
  return (
    <>
      <Meta
        keywords={" 'impressum' "}
        title={"Impressum | BA Bildungsakademie"}
        description="Impressum"
      />
      <MobileHeader />
      <Tooltip />
      <ScrollToTopButton />
      <TopHeader />
      <BottomHeader />
      <TopBanner
        alt={"picture of a contact icons"}
        text={"Impressum"}
        image={"/assets/impressum.jpg"}
      />
      <ImpressumSection />
      <TopFooter />
      <MiddleFooter />
      <BottomFooter />
    </>
  );
};

export default Impressum;
