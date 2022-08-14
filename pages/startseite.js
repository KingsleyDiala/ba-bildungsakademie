import React from "react";
import {
  TopHeader,
  BottomHeader,
  Hero,
  CourseGrid,
  AboutSection,
  OurMethod,
  Benefits,
  Testimonial,
  ContactSection,
  CallToAction,
  CallToAction2,
  Newsletter,
  TopFooter,
  MiddleFooter,
  BottomFooter,
  MobileHeader,
  HeroMobile,
} from "../src/components/sections/index";
import { getCourses, getTestimonials } from "./api/services/index";
import {
  Tooltip,
  ScrollToTopButton,
  FloatingButtons,
} from "../src/components/component/index";
import { useRouter } from "next/router";

const Home = ({ courses, testimonies }) => {
  const router = useRouter();
  return (
    <>
      <Tooltip />
      <ScrollToTopButton />
      <MobileHeader />
      <TopHeader />
      <BottomHeader />
      <Hero />
      <HeroMobile />
      <CourseGrid courses={courses.courses} />
      <AboutSection />
      <OurMethod />
      <Benefits />
      <CallToAction2 />
      <Testimonial testimonies={testimonies.testimonies} />
      <ContactSection />
      <CallToAction />
      <Newsletter />
      <TopFooter />
      <MiddleFooter />
      <BottomFooter />
    </>
  );
};

export default Home;

export async function getStaticProps() {
  const courses = (await getCourses()) || [];
  const testimonies = (await getTestimonials()) || [];

  return {
    props: {
      courses: courses,
      testimonies: testimonies,
    },
    revalidate: 1,
  };
}
