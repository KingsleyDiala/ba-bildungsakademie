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
  Header2,
} from "../src/components/sections/index";
import {
  Tooltip,
  ScrollToTopButton,
  GutscheinFormular,
} from "../src/components/component/index";
import Meta from "../src/components/seo-Meta/seo-meta";

const Anmeldung = () => {
  return (
    <>
      <Meta
        keywords={"anmeldung register"}
        title={"Anmeldung | BA Bildungsakademie"}
        description="Registrierungsseite"
      />
      <Tooltip />
      <ScrollToTopButton />
      <MobileHeader />
      <Header2 />
      <TopBanner
        alt={"man registering for a seminar course"}
        image={"/assets/registration.jpg"}
        text={"Vermittlungsgutschein"}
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
