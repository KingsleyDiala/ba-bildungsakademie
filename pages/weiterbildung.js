import React from "react";
import {
  TopHeader,
  BottomHeader,
  TopBanner,
  Newsletter,
  TopFooter,
  MiddleFooter,
  BottomFooter,
  MobileHeader,
  ContactSection,
  WeiterbildungSection,
} from "../src/components/sections/index";
import { Tooltip, ScrollToTopButton } from "../src/components/component/index";
import { getPages } from "./api/services/index";

const Weiterbildung = ({ pages }) => {
  return (
    <>
      <Tooltip />
      <ScrollToTopButton />
      <MobileHeader />
      <TopHeader />
      <BottomHeader />
      <TopBanner
        alt={pages[6].featuredImage[0].fileName}
        image={pages[6].featuredImage[0].url}
        text={pages[6].name}
      />
      <WeiterbildungSection content={pages[6]} />
      <ContactSection />
      <Newsletter />
      <TopFooter />
      <MiddleFooter />
      <BottomFooter />
    </>
  );
};

export default Weiterbildung;

// Fetch pages data
export const getStaticProps = async () => {
  const pages = (await getPages()) || [];

  return {
    props: pages,
  };
};
