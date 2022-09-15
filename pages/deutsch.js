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
  DeutschSection,
} from "../src/components/sections/index";
import { Tooltip, ScrollToTopButton } from "../src/components/component/index";
import { getPages } from "./api/services/index";
import Meta from "../src/components/seo-Meta/seo-meta";

const Deutsch = ({ pages }) => {
  return (
    <>
      <Meta
        keywords={"'Deutsch' 'german'"}
        title={"Deutsch | BA Bildungsakademie"}
        description="Die Maßnahme zielt darauf ab, berufsbezogene Kenntnisse der deutschen Sprache zu vermitteln, um die Möglichkeiten einer Arbeitsaufnahme zu verbessern bzw. die vorhandenen Sprachkompetenzen an die Anforderungen der jeweiligen Tätigkeit anzupassen. "
      />
      <Tooltip />
      <ScrollToTopButton />
      <MobileHeader />
      <TopHeader />
      <BottomHeader />
      <TopBanner
        alt={pages[5].featuredImage[0].fileName}
        image={pages[5].featuredImage[1].url}
        text={pages[5].name}
      />
      <DeutschSection content={pages[5]} />
      <ContactSection />
      <Newsletter />
      <TopFooter />
      <MiddleFooter />
      <BottomFooter />
    </>
  );
};

export default Deutsch;

// Fetch pages data
export const getStaticProps = async () => {
  const pages = (await getPages()) || [];

  return {
    props: pages,
  };
};
