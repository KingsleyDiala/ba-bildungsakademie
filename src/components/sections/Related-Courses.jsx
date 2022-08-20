import React, { useEffect } from "react";
import styled from "styled-components";
import { CourseCard } from "../component";
import { AnimatePresence } from "framer-motion";
import { device } from "../../../public/breakpoints";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css/navigation";
import "swiper/css";
import "swiper/css/pagination";
// import required modules
import { Pagination, Navigation, FreeMode } from "swiper";
import { getRelatedCourse } from "../../../pages/api/services";

const RelatedCourses = ({ relatedCourses }) => {

  const swiper = {
    // Default parameters
    slidesPerView: 1,
    spaceBetween: 10,
    // Responsive breakpoints
    breakpoints: {
      // when window width is >= 320px
      320: {
        slidesPerView: 2,
        spaceBetween: 20,
      },
      // when window width is >= 480px
      500: {
        slidesPerView: 3,
        spaceBetween: 30,
      },
      // when window width is >= 640px
      640: {
        slidesPerView: 4,
        spaceBetween: 40,
      },
    },
  };

  return (
    <Section>
      <Container>
        <h4>Ähnliche Titel durchsuchen</h4>
        <Swiper
          breakpoints={{
            0: {
              slidesPerView: 1,
              spaceBetween: 10,
              slidesPerGroup: 1,
            },
            425: {
              slidesPerView: 1,
              spaceBetween: 10,
              slidesPerGroup: 1,
            },
            550: {
              slidesPerView: 2,
              spaceBetween: 20,
              slidesPerGroup: 1,
            },
            1000: {
              slidesPerView: 3,
              spaceBetween: 30,
              slidesPerGroup: 2,
            },
            1300: {
              slidesPerView: 4,
              spaceBetween: 40,
              slidesPerGroup: 2,
            },
          }}
          freeMode={true}
          pagination={{
            clickable: true,
          }}
          navigation={true}
          modules={[Pagination, Navigation, FreeMode]}
          className="mySwiper"
        >
          {relatedCourses.map((item, index) => (
            <SwiperSlide>
              <CourseCard
                key={index}
                title={item.courseHeading}
                image={item.featuredImage.url}
                category={item.categories[0].name}
                alt={item.featuredImage.fileName}
                index={index}
                slug={item.slug}
                id={item.id}
                categorySlug={item.categories[0].slug}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </Section>
  );
};

export default RelatedCourses;

// ====================== STYLED COMPONENTS ====================
const Section = styled.section`
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  top: 130px;
  height: fit-content;
  width: 100%;
`;
const Container = styled.div`
  width: 80%;
  max-width: 1232px;
  padding: 0px 0 100px 0;
  & h4 {
    margin: 0 0 3rem 0;
  }
  & .swiper {
    width: 100%;
    height: 100%;
    overflow-y: visible;
  }
  & .swiper-slide {
    text-align: center;
    font-size: 18px;
    background: #fff;

    /* Center slide text vertically */
    display: -webkit-box;
    display: -ms-flexbox;
    display: -webkit-flex;
    display: flex;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    -webkit-justify-content: center;
    justify-content: center;
    -webkit-box-align: center;
    -ms-flex-align: center;
    -webkit-align-items: center;
    align-items: center;
  }
  @media ${device.laptop} {
    width: 85%;
  }
  @media ${device.tablet} {
    width: 90%;
  }
  @media ${device.mobileS} {
    width: 90%;
  }
`;
