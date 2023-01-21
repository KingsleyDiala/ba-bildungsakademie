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
  ConsultationSection,
  Header2,
} from "../src/components/sections/index";
import { Tooltip, ScrollToTopButton } from "../src/components/component/index";
import Meta from "../src/components/seo-Meta/seo-meta";
import { getPages } from "./api/services/index";

const Consultation = ({ pages }) => {
  console.log(pages[0]);
  return (
    <>
      <Meta
        keywords={"'beratung' 'kostenlos' 'consultation' 'free-consultation'"}
        title={"Arbeitsvermittlung | BA Bildungsakademie"}
        description="Wissen Sie, dass Sie die Beratung zu 100 % finanzieren können? Buchen Sie ein kostenloses Erstgespräch für weitere Informationen."
      />
      <Tooltip />
      <ScrollToTopButton />
      <MobileHeader />
      <Header2 />
      <TopBanner
        alt={pages[0].featuredImage[0].fileName}
        image={pages[0].featuredImage[0].url}
        text={pages[0].name}
      />
      <ConsultationSection content={pages[0]} />
      <ContactSection />
      <Newsletter />
      <TopFooter />
      <MiddleFooter />
      <BottomFooter />
    </>
  );
};

export default Consultation;

// Fetch pages data
export const getStaticProps = async () => {
  const pages = (await getPages()) || [];

  return {
    props: pages,
    revalidate: 1,
  };
};
