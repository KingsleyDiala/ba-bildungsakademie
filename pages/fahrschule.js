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
  UmschulungSection,
  Header2,
} from "../src/components/sections/index";
import { Tooltip, ScrollToTopButton } from "../src/components/component/index";
import { getPages, getRelatedCourse } from "./api/services/index";
import Meta from "../src/components/seo-Meta/seo-meta";

const Fahrschule = ({ pages, courses }) => {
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
        alt={page[12].featuredImage[0].fileName}
        image={page[12].featuredImage[0].url}
        text={page[12].name}
      />
      <UmschulungSection content={page[12]} />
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

export default Fahrschule;

// Fetch pages data
export const getStaticProps = async () => {
  const pages = (await getPages()) || [];
  const courses = (await getRelatedCourse("fahrschule")) || [];

  return {
    props: {
      pages: pages,
      courses: courses,
    },
    revalidate: 1,
  };
};
