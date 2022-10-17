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

const BegleitungUndCoaching = ({ pages }) => {
  console.log(pages);
  return (
    <>
      <Meta
        keywords={" 'begleitung' 'acompany' 'arbeit'  "}
        title={"Begleitung & Coaching | BA Bildungsakademie"}
        description="Sie sind sich sicher, dass Sie sich beruflich neu orientieren, müssen, wissen aber nicht, für welchen Beruf Sie sich begeistern können?"
      />
      <Tooltip />
      <ScrollToTopButton />
      <MobileHeader />
      <TopHeader />
      <BottomHeader />
      <TopBanner
        alt={pages[10].featuredImage[0].fileName}
        image={pages[10].featuredImage[0].url}
        text={pages[10].name}
      />
      <UmschulungSection content={pages[10]} />
      <ContactSection />
      <Newsletter />
      <TopFooter />
      <MiddleFooter />
      <BottomFooter />
    </>
  );
};

export default BegleitungUndCoaching;

// Fetch pages data
export const getStaticProps = async () => {
  const pages = (await getPages()) || [];

  return {
    props: pages,
  };
};
