import React from "react";
import {
  TopFooter,
  MiddleFooter,
  BottomFooter,
  FourSection,
  MobileHeader,
  Header2,
} from "../src/components/sections/index";
import Meta from "../src/components/seo-Meta/seo-meta";

const Four = () => {
  return (
    <>
      <Meta
        title={"404 Seite | BA Bildungsakademie"}
      />
      <Header2 />
      <MobileHeader />
      <FourSection />
      <TopFooter />
      <MiddleFooter />
      <BottomFooter />
    </>
  );
};

export default Four;
