import React from "react";
import {
  TopHeader,
  BottomHeader,
  AboutSection,
  OurMethod,
  Benefits,
  Newsletter,
  TopFooter,
  MiddleFooter,
  BottomFooter,
  MobileHeader,
  Details,
  DetailBoxes,
  CallToAction2,
  Testimonial2,
  TopBanner,
  FeaturedCourses,
} from "../src/components/sections/index";
import { getFeaturedCourses, getTestimonials } from "./api/services/index";
import { Tooltip, ScrollToTopButton } from "../src/components/component/index";


const About = ({ testimonies, courses }) => {
  return (
    <>
      <Tooltip />
      <ScrollToTopButton />
      <TopHeader />
      <BottomHeader />
      <MobileHeader />
      <TopBanner
        image={"/about.jpg"}
        alt={"secretary in office"}
        text={"Über uns"}
      />
      <Details />
      <AboutSection />
      <DetailBoxes />
      <CallToAction2 />
      <FeaturedCourses courses={courses.courses} />
      <Benefits />
      <OurMethod />
      <Testimonial2 testimonies={testimonies.testimonies} />
      <Newsletter />
      <TopFooter />
      <MiddleFooter />
      <BottomFooter />    
      
    </>
  );
};

export default About;

// ==================== FETCH DATA FROM API =============

export const getStaticProps = async () => {
  const testimonies = (await getTestimonials()) || [];
  const featuredCourses = (await getFeaturedCourses()) || [];

  return {
    props: {
      testimonies: testimonies,
      courses: featuredCourses,
    },
  };
};
