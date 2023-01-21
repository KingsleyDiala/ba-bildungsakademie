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
  RelatedCourses,
  Header2,
} from "../src/components/sections/index";
import { Tooltip, ScrollToTopButton } from "../src/components/component/index";
import Meta from "../src/components/seo-Meta/seo-meta";
import { getPages, getRelatedCourse } from "./api/services/index";

const English = ({ pages, courses }) => {
  const courseArray = courses.categories[0].courses;
  const page = pages.pages;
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
      <Header2 />
      <TopBanner
        alt={page[4].featuredImage[0].fileName}
        image={page[4].featuredImage[0].url}
        text={page[4].name}
      />
      <EnglishSection content={page[4]} />
      <RelatedCourses
        relatedCourses={courseArray}
        title={"Unser Angebot an Englischkursen"}
      />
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
  const courses = (await getRelatedCourse("englisch")) || [];

  return {
    props: {
      pages: pages,
      courses: courses,
    },
    revalidate: 1,
  };
};
