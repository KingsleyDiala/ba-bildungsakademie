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
  Header2,
} from "../src/components/sections/index";
import { Tooltip, ScrollToTopButton } from "../src/components/component/index";
import Meta from "../src/components/seo-Meta/seo-meta";
import { getPage } from "./api/services";

const PrivacyPolicy = ({ page }) => {
  const content = page.pages[0];

  return (
    <>
      <Meta
        keywords={"'datenschutz' 'privacy' 'privacy policy' 'daten'"}
        title={"Datenschutz | BA Bildungsakademie"}
        description="Datenschutz"
      />
      <MobileHeader />
      <Tooltip />
      <ScrollToTopButton />
      <Header2 />
      <TopBanner
        alt={content.featuredImage[0].fileName}
        image={content.featuredImage[0].url}
        text={"Datenschutz"}
      />
      <DatenschutzSection content={content} />
      <TopFooter />
      <MiddleFooter />
      <BottomFooter />
    </>
  );
};

export default PrivacyPolicy;

// Fetch Data from api
export const getStaticProps = async () => {
  const page = (await getPage("datenschutz")) || [];

  return {
    props: { page },
    revalidate: 1,
  };
};
