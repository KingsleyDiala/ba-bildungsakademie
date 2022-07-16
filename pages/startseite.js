import React from 'react'
import { TopHeader, BottomHeader, Hero, CourseGrid, AboutSection, OurMethod, Benefits, Testimonial, ContactSection, CallToAction, CallToAction2, Newsletter, TopFooter, MiddleFooter, BottomFooter, MobileHeader } from './components/sections/index';
import { getCourses, getTestimonials } from './services';
import { Tooltip, ScrollToTopButton, FloatingButtons } from './components/component/index';
import { useRouter } from 'next/router';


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

