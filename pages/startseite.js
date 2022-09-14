import React from "react";
import {
  TopHeader,
  BottomHeader,
  Hero,
  BigHero,
  CourseGrid,
  CourseGrid2,
  AboutSection,
  OurMethod,
  Benefits,
  Testimonial,
  Testimonial2,
  ContactSection,
  CallToAction,
  CallToAction2,
  FeaturedCourses,
  Newsletter,
  TopFooter,
  MiddleFooter,
  BottomFooter,
  MobileHeader,
  HeroMobile,
} from "../src/components/sections/index";
import { getCourses, getFeaturedCourses, getTestimonials } from "./api/services/index";
import {
  Tooltip,
  ScrollToTopButton,
} from "../src/components/component/index";
import Head from "next/head";
import { useRouter } from "next/router";

const Home = ({ courses, testimonies, featuredCourses }) => {
  const router = useRouter();
  return (
    <>
      <Head>
        <title>Startseite || BA Bildungsakademie</title>
        <link
          rel="stylesheet"
          type="text/css"
          charset="UTF-8"
          href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.6.0/slick.min.css"
        />
        <link
          rel="stylesheet"
          type="text/css"
          href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.6.0/slick-theme.min.css"
        />
      </Head>
      <Tooltip />
      <ScrollToTopButton />
      <MobileHeader />
      {/* <TopHeader />
      <BottomHeader /> */}
      <HeroMobile />
      <BigHero />
      <FeaturedCourses courses={featuredCourses.courses} />
      <CourseGrid2 courses={courses.courses} />
      <AboutSection />
      <OurMethod />
      <Benefits />
      <CallToAction2 />
      <Testimonial2 testimonies={testimonies.testimonies} />
      <ContactSection />
      {/* <CallToAction /> */}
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
  const featuredCourses = (await getFeaturedCourses()) || [];

  return {
    props: {
      courses: courses,
      testimonies: testimonies,
      featuredCourses: featuredCourses,
    },
    revalidate: 1,
  };
}
