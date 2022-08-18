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
} from "../src/components/sections/index";
import { Tooltip, ScrollToTopButton } from "../src/components/component/index";
import { getPages } from "./api/services/index";
import { AnimatedOnScroll } from "react-animated-css-onscroll";

const Consultation = ({ pages }) => {
  console.log(pages[0]);
  return (
    <>
      <AnimatedOnScroll
        animationIn="fadeIn"
        animationInDuration="1000"
        animationInDelay="100"
      >
        <Tooltip />
        <ScrollToTopButton />
        <MobileHeader />
        <TopHeader />
        <BottomHeader />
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
      </AnimatedOnScroll>
    </>
  );
};

export default Consultation;

// Fetch pages data
export const getStaticProps = async () => {
  const pages = (await getPages()) || [];

  return {
    props: pages,
  };
};
