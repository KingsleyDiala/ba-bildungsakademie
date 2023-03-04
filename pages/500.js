import React from "react";
import {
  TopFooter,
  MiddleFooter,
  BottomFooter,
  FiveSection,
  MobileHeader,
  Header2,
} from "../src/components/sections/index";
import Meta from "../src/components/seo-Meta/seo-meta";

const Four = () => {
  return (
    <>
      <Meta title={"500 Seite | BA Bildungsakademie"} />
      <Header2 />
      <MobileHeader />
      <FiveSection />
      <TopFooter />
      <MiddleFooter />
      <BottomFooter />
    </>
  );
};

export default Four;
