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
  Events,
  Header2,
  TeacherStudent,
  Categories
} from "../src/components/sections/index";
import {
  getCourses,
  getFeaturedCourses,
  getTestimonials,
  getEvents,
} from "./api/services/index";
import { Tooltip, ScrollToTopButton } from "../src/components/component/index";
import Meta from "../src/components/seo-Meta/seo-meta";

const Home = ({ courses, testimonies, featuredCourses, events }) => {
  return (
    <>
      <Meta
        title={"Startseite | BA Bildungsakademie"}
        description={
          "Die BA Bildungsakademie GmbH ist eine Einrichtung, die sich um die fachlichen und kommunikativen Belange von Privat- und Geschäftsleuten kümmert."
        }
        keywords="ba bildungsakademie education academy wieterbildung sprache deutsch deutschlernen german pflege fahrschule"
      />
      <Tooltip />
      <ScrollToTopButton />
      <Header2 />
      <MobileHeader />
      <HeroMobile />
      <BigHero />
      <FeaturedCourses courses={featuredCourses.courses} />
      <Categories />
      <CourseGrid2 courses={courses.courses} />
      <AboutSection />
      <OurMethod />
      <Benefits />
      <CallToAction2 />
      <Events
        btnText={"Alle Events anzeigen"}
        events={events.events}
        title={`Kommende Bildungsveranstaltungen`}
        itemNumber={4}
      />
      <Testimonial2 testimonies={testimonies.testimonies} />
      <ContactSection />
      <CallToAction />
      <TeacherStudent />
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
  const events = (await getEvents()) || [];

  return {
    props: {
      courses: courses,
      testimonies: testimonies,
      featuredCourses: featuredCourses,
      events: events,
    },
    revalidate: 1,
  };
}
