import React from "react";
import styled from "styled-components";
import BtnContained from "./Btn_Contained";
import CourseCard from "../component/Course-Card";
import course from "../../../public/course.jpg";

// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/grid";
import "swiper/css/pagination";

// import required modules
import {
  Grid,
  Pagination,
  Navigation,
  Mousewheel,
  Keyboard,
  Autoplay,
} from "swiper";
import { device } from "../../../public/breakpoints";

const CourseGrid = ({ courses }) => {
  return (
    <CoursesContainer>
      <Container>
        <TopContainer>
          <h3> Stöbern Sie in den Top-Kursen </h3>
          <p> Unser Kursangebot </p>
        </TopContainer>

        <MiddleContainer>
          <Swiper
            autoplay={{
              delay: 3000,
              disableOnInteraction: true,
            }}
            keyboard={true}
            navigation={true}
            pagination={{
              clickable: true,
            }}
            modules={[
              Grid,
              Pagination,
              Navigation,
              Mousewheel,
              Keyboard,
              Autoplay,
            ]}
            slidesPerView={1}
            spaceBetween={30}
            grid={{ rows: 2 }}
            slidesPerGroup={1}
            breakpoints={{
              1400: {
                slidesPerView: 4,
                navigation: true,
              },
              768: {
                slidesPerView: 3,
              },
              300: {
                slidesPerView: 1,
                navigation: false,
                spaceBetween: 10,
              },
            }}
            className="mySwiper"
          >
            {courses.map((item, index) => (
              <SwiperSlide
                style={{ width: "auto", height: "auto" }}
                key={index}
              >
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
                  excerpt={item.excerpt}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </MiddleContainer>

        <BottomContainer>
          <BtnContained link={"/kurse"} text={"Alle Kurse ansehen"} />
        </BottomContainer>
      </Container>
    </CoursesContainer>
  );
};

export default CourseGrid;

// ==================== STYLED COMPONENTS =================
const CoursesContainer = styled.section`
  top: 130px;
  position: relative;
  height: fit-content;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  @media ${device.tablet} {
    top: 97px !important;
  }
`;
const Container = styled.div`
  padding: 100px 0;
  max-width: 1232px;
  width: 80%;
  height: fit-content;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  row-gap: 4rem;
  overflow: hidden;
  @media ${device.laptop} {
    width: 90%;
  }
  @media ${device.tablet} {
    width: 95%;
    padding: 80px 0;
  }
  @media ${device.mobileL} {
    row-gap: 2rem;
  }
`;
const TopContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  & h3 {
    margin: 0;
    text-align: center;
    margin-bottom: 1rem;
  }
  & p {
    opacity: 0.8rem;
    color: ${({ theme }) => theme.color.secondary2};
  }
  @media ${device.tablet} {
    & h3 {
      font-size: 2rem;
    }
  }
  @media ${device.mobileL} {
    & h3 {
      font-size: 1.7rem;
      width: 90%;
      margin-bottom: 0.5rem;
    }
  }
`;
const MiddleContainer = styled.div`
  padding: 20px 10px;
  width: 100%;
  height: 780px;
  & .swiper {
    width: 100%;
    height: 100%;
    margin-left: auto;
    margin-right: auto;
    overflow: visible !important;
  }
  & .swiper-slide {
    text-align: center;
    font-size: 18px;
    background: #fff;
    height: calc((100% - 30px) / 2) !important;
    padding-bottom: 100px;
    width: fit-content !important;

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
  @media ${device.mobileL} {
    height: 900px;
  }
  & .swiper-slide {
    padding-bottom: 30px;
  }
`;

const BottomContainer = styled.div``;
