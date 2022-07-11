import React from 'react'
import { TopHeader, BottomHeader, Hero, CourseGrid, AboutSection, OurMethod, Benefits, Testimonial, ContactSection, CallToAction, CallToAction2, Newsletter, TopFooter, MiddleFooter, BottomFooter, MobileHeader } from './components/sections/index';
import { gql, GraphQLClient } from 'graphql-request';
import { getCourses, getTestimonials } from './services';
import { Tooltip, ScrollToTopButton, FloatingButtons } from './components/component/index';



const Home = ({ courses, testimonies }) => {

  return (
    <>
      <Tooltip />
      <ScrollToTopButton />
      <MobileHeader />
      <TopHeader />
      <BottomHeader />
      <Hero />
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
  )
}

export default Home;




export async function getStaticProps() {
  const courses = (await getCourses()) || [];
  const testimonies = (await getTestimonials()) || [];

  return {
    props: {
      courses: courses,
      testimonies: testimonies
    },
    revalidate: 1,
  }
}

