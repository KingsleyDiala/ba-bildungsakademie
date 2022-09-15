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
  EnglishSection,
} from "../src/components/sections/index";
import { Tooltip, ScrollToTopButton } from "../src/components/component/index";
import Meta from "../src/components/seo-Meta/seo-meta";
import { getPages } from "./api/services/index";

const English = ({ pages }) => {
  return (
    <>
      <Meta
        keywords={"'English' 'englisch'"}
        title={"Englisch Privat & Beruf | BA Bildungsakademie"}
        description="Immer mehr Menschen benötigen Englischkenntnisse im Arbeitsbereich, als auch im Privatbereich. Wir die BA Bildungsakademie können Ihnen dabei helfen. Gemeinsam mit Ihnen stellen wir Ihren Bildungsstand fest und setzen da an wo es nötig ist. Indivudelles Lernen ist unser Art und Weise eine Fremdsprache zu vermitteln."
      />
      <Tooltip />
      <ScrollToTopButton />
      <MobileHeader />
      <TopHeader />
      <BottomHeader />
      <TopBanner
        alt={pages[4].featuredImage[0].fileName}
        image={pages[4].featuredImage[0].url}
        text={pages[4].name}
      />
      <EnglishSection content={pages[4]} />
      <ContactSection />
      <Newsletter />
      <TopFooter />
      <MiddleFooter />
      <BottomFooter />
    </>
  );
};

export default English;

// Fetch pages data
export const getStaticProps = async () => {
  const pages = (await getPages()) || [];

  return {
    props: pages,
  };
};
