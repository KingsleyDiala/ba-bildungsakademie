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
  BildungsgutscheinSection,
  Header2,
} from "../src/components/sections/index";
import { Tooltip, ScrollToTopButton } from "../src/components/component/index";
import { getPages } from "./api/services/index";
import Meta from "../src/components/seo-Meta/seo-meta";

const Bildungsgutschein = ({ pages }) => {
  return (
    <>
      <Meta
        keywords={"'bildungsgutschein' 'voucher' 'education' 'bildung' "}
        title={"Arbeitsvermittlung | BA Bildungsakademie"}
        description="Wir stellen den Kontakt zwischen Ihnen als Bewerber/in und den Arbeitgeber/inEin Bildungsgutschein ist ein Gutschein, mit dem Weiterbildung, Umschulung und Ausbildung bezahlt werden. Mit diesem Gutschein kann man während der Ausbildungszeit eine kostenpflichtige Umschulung oder Teilqualifikation oder Weiterbildung besuchen."
      />
      <Tooltip />
      <ScrollToTopButton />
      <MobileHeader />
      <Header2 />
      <TopBanner
        alt={pages[2].featuredImage[0].fileName}
        image={pages[2].featuredImage[0].url}
        text={pages[2].name}
      />
      <BildungsgutscheinSection content={pages[2]} />
      <ContactSection />
      <Newsletter />
      <TopFooter />
      <MiddleFooter />
      <BottomFooter />
    </>
  );
};

export default Bildungsgutschein;

// Fetch pages data
export const getStaticProps = async () => {
  const pages = (await getPages()) || [];

  return {
    props: pages,
    revalidate: 1,
  };
};
