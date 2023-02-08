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
  Header2,
} from "../src/components/sections/index";
import { getFeaturedCourses, getTestimonials } from "./api/services/index";
import Meta from "../src/components/seo-Meta/seo-meta";
import { Tooltip, ScrollToTopButton } from "../src/components/component/index";

const About = ({ testimonies, courses }) => {
  return (
    <>
      <Meta
        keywords={
          " 'uber uns' 'unsere geschichte' 'uber' 'uns' 'about' 'about us' "
        }
        title={"Über uns | BA Bildungsakademie"}
        description="Eine Nachricht senden
                    Für weitere FDie BA Bildungsakademie hat Ausbilder in ganz Deutschland. Unser Netzwerk an kompetenten Sprachtrainern macht uns zu einem starker und bundesweiter Partner für Sie. Unser Ziel ist es, Ihnen die Ihnen die Weiterbildung in Ihrem Unternehmen so einfach wie möglich zu machen und Sie wie Sie Ihre Sprachkenntnisse am besten verbessern können."
      />
      <Tooltip />
      <ScrollToTopButton />
      <Header2 />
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

export const getServerSideProps = async () => {
  const testimonies = (await getTestimonials()) || [];
  const featuredCourses = (await getFeaturedCourses()) || [];

  return {
    props: {
      testimonies: testimonies,
      courses: featuredCourses,
    },
    revalidate: 1,
  };
};
