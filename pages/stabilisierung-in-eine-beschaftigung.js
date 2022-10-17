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
  UmschulungSection,
} from "../src/components/sections/index";
import { Tooltip, ScrollToTopButton } from "../src/components/component/index";
import Meta from "../src/components/seo-Meta/seo-meta";
import { getPages } from "./api/services/index";

const StabilisierungInEineBeschaftigung = ({ pages }) => {
  console.log(pages);
  return (
    <>
      <Meta
        keywords={
          " 'Stabilisierung In Eine Beschaftigung' 'Beschaftigung' 'arbeit' 'Stabilisierung'  "
        }
        title={"Stabilisierung in eine Beschaftigung | BA Bildungsakademie"}
        description="Diese Stabilisierungsmaßnahme unterstützt Menschen beim Eintritt ins Berufsleben und dabei dauerhaft erfolgreich ihrer Arbeit nachzugehen."
      />
      <Tooltip />
      <ScrollToTopButton />
      <MobileHeader />
      <TopHeader />
      <BottomHeader />
      <TopBanner
        alt={pages[11].featuredImage[0].fileName}
        image={pages[11].featuredImage[0].url}
        text={pages[11].name}
      />
      <UmschulungSection content={pages[11]} />
      <ContactSection />
      <Newsletter />
      <TopFooter />
      <MiddleFooter />
      <BottomFooter />
    </>
  );
};

export default StabilisierungInEineBeschaftigung;

// Fetch pages data
export const getStaticProps = async () => {
  const pages = (await getPages()) || [];

  return {
    props: pages,
  };
};
