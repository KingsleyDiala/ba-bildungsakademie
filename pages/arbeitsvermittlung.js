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
  ArbeitsvermittlungSection,
  Header2,
} from "../src/components/sections/index";
import { Tooltip, ScrollToTopButton } from "../src/components/component/index";
import Meta from "../src/components/seo-Meta/seo-meta";
import { getPages } from "./api/services/index";

const Arbeitsvermittlung = ({ pages }) => {
  console.log(pages);

  return (
    <>
      <Meta
        keywords={"arbeitsvermittlung Job-seeker job-center job-mediator"}
        title={"Arbeitsvermittlung | BA Bildungsakademie"}
        description="Wir stellen den Kontakt zwischen Ihnen als Bewerber/in und den Arbeitgeber/innen her!"
      />
      <Tooltip />
      <ScrollToTopButton />
      <MobileHeader />
      <Header2 />
      <TopBanner
        alt={pages[1].featuredImage[0].fileName}
        image={pages[1].featuredImage[0].url}
        text={pages[1].name}
      />
      <ArbeitsvermittlungSection content={pages[1]} />
      <ContactSection />
      <Newsletter />
      <TopFooter />
      <MiddleFooter />
      <BottomFooter />
    </>
  );
};

export default Arbeitsvermittlung;

// Fetch pages data
export const getStaticProps = async () => {
  const pages = (await getPages()) || [];

  return {
    props: pages,
    revalidate: 1,
  };
};
