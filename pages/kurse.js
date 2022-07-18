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
} from "../src/components/sections/index";
import { getCourses } from "./api/services/index";
import { Tooltip, ScrollToTopButton } from "../src/components/component/index";

const Courses = ({ courses }) => {
  return (
    <>
      <Tooltip />
      <ScrollToTopButton />
      <TopHeader />
      <BottomHeader />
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
  };
}
