import React from "react";
import {
  TopHeader,
  MobileHeader,
  BottomHeader,
  TopBanner,
  Newsletter,
  TopFooter,
  MiddleFooter,
  BottomFooter,
  FAQSection,
} from "../src/components/sections/index";
import { getFaqs } from "./api/services/index";
import { Tooltip, ScrollToTopButton } from "../src/components/component/index";
import Meta from "../src/components/seo-Meta/seo-meta";

const Faq = ({ faqs }) => {
  return (
    <>
      <Meta
        keywords={"'faq' 'faqs' 'q&a' 'frage' 'fragen' 'questions' 'question "}
        title={"FAQs | BA Bildungsakademie"}
        description="Einige der am häufigsten gestellten Fragen."
      />
      <Tooltip />
      <ScrollToTopButton />
      <TopHeader />
      <BottomHeader />
      <MobileHeader />
      <TopBanner
        text={"FAQs"}
        image={"/assets/faq.jpg"}
        alt={"man and woman looking at a computer screen"}
      />
      <FAQSection faqs={faqs.faqs} />
      <Newsletter />
      <TopFooter />
      <MiddleFooter />
      <BottomFooter />
    </>
  );
};

export default Faq;

// ==================== FETCH DATA FROM API =============

export const getStaticProps = async () => {
  const faqs = (await getFaqs()) || [];

  return {
    props: { faqs },
  };
};
