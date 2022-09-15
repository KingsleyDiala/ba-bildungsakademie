import React from "react";
import {
  BigHero,
  CourseGrid2,
  AboutSection,
  OurMethod,
  Benefits,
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
import {
  getCourses,
  getFeaturedCourses,
  getTestimonials,
} from "./api/services/index";
import { Tooltip, ScrollToTopButton } from "../src/components/component/index";
import Head from "next/head";
import { useRouter } from "next/router";
import Meta from "../src/components/seo-Meta/seo-meta";

const Home = ({ courses, testimonies, featuredCourses }) => {
  const router = useRouter();
  return (
    <>
      <Meta
        title={"Startseite | BA Bildungsakademie"}
        description={'Die BA Bildungsakademie GmbH ist eine Einrichtung, die sich um die fachlichen und kommunikativen Belange von Privat- und Geschäftsleuten kümmert.'}
        keywords='ba bildungsakademie education academy wieterbildung sprache deutsch deutschlernen german pflege fahrschule'
      />
      <Tooltip />
      <ScrollToTopButton />
      <MobileHeader />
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
