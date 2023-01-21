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
  DeutschSection,
  RelatedCourses,
  Header2,
} from "../src/components/sections/index";
import { Tooltip, ScrollToTopButton } from "../src/components/component/index";
import { getPages, getRelatedCourse } from "./api/services/index";
import Meta from "../src/components/seo-Meta/seo-meta";

const Deutsch = ({ pages, courses }) => {
  const page = pages.pages;
  const courseArray = courses.categories[0].courses;
  return (
    <>
      <Meta
        keywords={"'Deutsch' 'german'"}
        title={"Deutsch | BA Bildungsakademie"}
        description="Die Maßnahme zielt darauf ab, berufsbezogene Kenntnisse der deutschen Sprache zu vermitteln, um die Möglichkeiten einer Arbeitsaufnahme zu verbessern bzw. die vorhandenen Sprachkompetenzen an die Anforderungen der jeweiligen Tätigkeit anzupassen. "
      />
      <Tooltip />
      <ScrollToTopButton />
      <MobileHeader />
      <Header2 />
      <TopBanner
        alt={page[5].featuredImage[0].fileName}
        image={page[5].featuredImage[1].url}
        text={page[5].name}
      />
      <DeutschSection content={page[5]} />
      <RelatedCourses
        relatedCourses={courseArray}
        title={"Unser Angebot an Deutschkursen"}
      />
      <ContactSection />
      <Newsletter />
      <TopFooter />
      <MiddleFooter />
      <BottomFooter />
    </>
  );
};

export default Deutsch;

// Fetch pages data
export const getStaticProps = async () => {
  const pages = (await getPages()) || [];
  const courses = (await getRelatedCourse("deutsch")) || [];

  return {
    props: {
      pages: pages,
      courses: courses,
    },
    revalidate: 1,
  };
};
