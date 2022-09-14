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

const CourseGrid2 = ({ courses }) => {

  return (
    <CoursesContainer>
      <Container>
        <TopContainer>
          <h3> Stöbern Sie in den Top-Kursen </h3>
          <p> Unser Kursangebot </p>
        </TopContainer>

        <MiddleContainer>
          {
            courses.slice(0, 8).map((item, index) => (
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
            ))
          }
        </MiddleContainer>

        <BottomContainer>
          <BtnContained link={"/kurse"} text={"Alle Kurse ansehen"} />
        </BottomContainer>
      </Container>
    </CoursesContainer>
  );
};

export default CourseGrid2;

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
  @media ${device.mobileL} {
    top: 0px !important;
  }
`;
const Container = styled.div`
  padding-bottom: 100px;
  max-width: 1232px;
  width: 85%;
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
    padding-bottom: 20px;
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
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.5rem;
  justify-content: center;
  padding: 10px 0;
  width: 100%;
  height: fit-content;
`;

const BottomContainer = styled.div``;
