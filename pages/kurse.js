import React from "react";
import {
  TopHeader,
  BottomHeader,
  TopBanner,
  Newsletter,
  TopFooter,
  MiddleFooter,
  CourseCatalogue,
  BottomFooter,
  MobileHeader,
  Header2,
} from "../src/components/sections/index";
import { getCourses } from "./api/services/index";
import { Tooltip, ScrollToTopButton } from "../src/components/component/index";
import Meta from "../src/components/seo-Meta/seo-meta";

const Courses = ({ courses }) => {
  return (
    <>
      <Meta
        keywords={"kurse courses"}
        title={"Kurse | BA Bildungsakademie"}
        description="Kurse Seite"
      />
      <Tooltip />
      <ScrollToTopButton />
      <Header2 />
      <MobileHeader />
      <TopBanner
        image={"/courses.jpg"}
        text={"Alle Kurse"}
        alt={"woman siting in office with computer"}
      />
      <CourseCatalogue courses={courses} />
      <Newsletter />
      <TopFooter />
      <MiddleFooter />
      <BottomFooter />
    </>
  );
};

export default Courses;

export async function getStaticProps() {
  const courses = (await getCourses()) || [];

  return {
    props: courses,
    revalidate: 1,
  };
}
