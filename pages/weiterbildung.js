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
  Header2,
} from "../src/components/sections/index";
import { Tooltip, ScrollToTopButton } from "../src/components/component/index";
import { getPages } from "./api/services/index";
import Meta from "../src/components/seo-Meta/seo-meta";

const Weiterbildung = ({ pages }) => {
  return (
    <>
      <Meta
        keywords={" 'weiterbilung' 'formation continue'  "}
        title={"Weiterbildung | BA Bildungsakademie"}
        description="Die BA Bildungsakademie GmbH bietet zertifizierte Weiterbildungen an. Die Inhalte unserer Kurse sind eng auf die Anforderungen der IHK und der Handwerkskammern abgestimmt, was es uns ermöglicht, präzise Prüfungsvorbereitungen in den Kursen zu garantieren."
      />
      <Tooltip />
      <ScrollToTopButton />
      <MobileHeader />
      <Header2 />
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
    revalidate: 1,
  };
};
