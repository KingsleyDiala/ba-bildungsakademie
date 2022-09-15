import React, { useState } from "react";
import {
  TopHeader,
  BottomHeader,
  TopBanner,
  Newsletter,
  TopFooter,
  MiddleFooter,
  BottomFooter,
  ContactSection,
  MobileHeader,
  MapSection,
} from "../src/components/sections/index";
import { Tooltip, ScrollToTopButton } from "../src/components/component/index";
import Meta from "../src/components/seo-Meta/seo-meta";

const Contact = () => {
  return (
    <>
      <Meta
        keywords={
          " 'kontakt' 'contact' 'contact us' 'kontaktiere uns''call' 'anruf' "
        }
        title={"Kontakt | BA Bildungsakademie"}
        description="Eine Nachricht senden
                    Für weitere Fragen, kontaktieren Sie uns."
      />
      <Tooltip />
      <ScrollToTopButton />
      <TopHeader />
      <BottomHeader />
      <MobileHeader />
      <TopBanner
        image={"/call-center.jpg"}
        alt={"woman calling at calling center"}
        text={"Kontakt"}
      />
      <MapSection />
      <ContactSection />
      <Newsletter />
      <TopFooter />
      <MiddleFooter />
      <BottomFooter />
    </>
  );
};

export default Contact;
