import React from "react";
import styled from 'styled-components';
import BtnContained from './Btn_Contained';
import courseImage from '../../../public/assests/course.jpg';
import CourseCard from '../component/Course-Card';
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/grid";
import "swiper/css/pagination";


// import required modules
import { Grid, Pagination } from "swiper";

const CourseGrid = () => {
  return (
    <CoursesContainer>
      <Container>


        <TopContainer>
          <h3> Stöbern Sie in den Top-Kursen </h3>
          <p> Unser Kursangebot </p>
        </TopContainer>


        <MiddleContainer>

          <Swiper
            autoplay={{ delay: 3000 }}
            slidesPerColumnFill="row"
            slidesPerView={3}
            grid={{
              rows: 2,
            }}
            spaceBetween={30}
            pagination={{
              clickable: true,
            }}
            modules={[Grid, Pagination]}
            className="mySwiper"
      >
        <SwiperSlide>Slide 1</SwiperSlide>
        <SwiperSlide>Slide 2</SwiperSlide>
        <SwiperSlide>Slide 3</SwiperSlide>
        <SwiperSlide>Slide 4</SwiperSlide>
        <SwiperSlide>Slide 5</SwiperSlide>
        <SwiperSlide>Slide 6</SwiperSlide>
        <SwiperSlide>Slide 7</SwiperSlide>
        <SwiperSlide>Slide 8</SwiperSlide>
        <SwiperSlide>Slide 9</SwiperSlide>
      </Swiper>

          {/* {[1, 2, 3, 4, 5, 6, 7, 8].map((item, index) => (
            <CourseCard index={index} title={'Motivational Coaching'} image={courseImage} category={'Coaching'} alt={'man signing documents'} />
          ) )} */}
        </MiddleContainer>


        <BottomContainer>
          <BtnContained text={'Alle Kurse ansehen'} />
        </BottomContainer>


      </Container>
    </CoursesContainer>
  )
}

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
`
const Container = styled.div`
  padding: 100px 0;
  max-width: 1132px;
  width: 85%;
  height: 85%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  row-gap: 5rem;
`
const TopContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  & p {
    opacity: .8rem;
    color: ${({ theme }) => theme.color.secondary2 };
  }
`
const MiddleContainer = styled.div`
  width: 100%;
  height: fit-content;
  background-color: aliceblue;
  & .swiper {
  width: 100%;
  height: 100%;
  margin-left: auto;
  margin-right: auto;
}
& .swiper-slide {
  text-align: center;
  font-size: 18px;
  background: #fff;
  height: calc((100% - 30px) / 2) !important;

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

`

const BottomContainer = styled.div``