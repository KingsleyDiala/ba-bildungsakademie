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
import { AnimatedOnScroll } from "react-animated-css-onscroll";


const Courses = ({ courses }) => {
  return (
    <>
      <AnimatedOnScroll
        animationIn="fadeIn"
        animationInDuration="1000"
        animationInDelay="100"
      >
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
      </AnimatedOnScroll>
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
