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
  Header2,
} from "../src/components/sections/index";
import { Tooltip, ScrollToTopButton } from "../src/components/component/index";
import Meta from "../src/components/seo-Meta/seo-meta";
import { getPages } from "./api/services/index";

const Umschulung = ({ pages }) => {
  return (
    <>
      <Meta
        keywords={" 'umschulung' 'recyclage'  "}
        title={"Umschulung | BA Bildungsakademie"}
        description="Sie sind sich sicher, dass Sie sich beruflich neu orientieren, müssen, wissen aber nicht, für welchen Beruf Sie sich begeistern können?"
      />
      <Tooltip />
      <ScrollToTopButton />
      <MobileHeader />
      <Header2 />
      <TopBanner
        alt={pages[7].featuredImage[0].fileName}
        image={pages[7].featuredImage[0].url}
        text={pages[7].name}
      />
      <UmschulungSection content={pages[7]} />
      <ContactSection />
      <Newsletter />
      <TopFooter />
      <MiddleFooter />
      <BottomFooter />
    </>
  );
};

export default Umschulung;

// Fetch pages data
export const getStaticProps = async () => {
  const pages = (await getPages()) || [];

  return {
    props: pages,
    revalidate: 1,
  };
};
