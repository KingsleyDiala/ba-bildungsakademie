import styled from "styled-components";
import React, { useRef, useState } from "react";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";
import { device } from "../../../public/breakpoints";

// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
import Rating from "@mui/material/Rating";
import Image from "next/image";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

// import required modules
import { Pagination, Navigation, Autoplay } from "swiper";

const Testimonial = ({ testimonies }) => {
  return (
    <TestimonialContainer>
      <Container>
        <TopContainer>
          <h4> Lesen Sie, was unsere Kunden sagen </h4>
          <p> Zeugnisse von einigen unserer registrierten Kunden </p>
        </TopContainer>

        <BottomContainer>
          <Swiper
            autoplay={{
              delay: 3000,
              disableOnInteraction: true,
            }}
            slidesPerView={3}
            spaceBetween={30}
            grabCursor={true}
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
                slidesPerView: 1,
                spaceBetween: 20,
                slidesPerGroup: 1,
              },
              1000: {
                slidesPerView: 2,
                spaceBetween: 2,
                slidesPerGroup: 2,
              },
              1300: {
                slidesPerView: 3,
                spaceBetween: 30,
                slidesPerGroup: 2,
              },
            }}
            pagination={{
              clickable: true,
            }}
            navigation={true}
            modules={[Pagination, Navigation, Autoplay]}
            className="mySwiper"
          >
            {testimonies.map((item, index) => (
              <SwiperSlide key={index}>
                <Item>
                  <ContainerTop>
                    <FormatQuoteIcon className="quote" />

                    <p> {item.content.raw.children[0].children[0].text} </p>
                    <div>
                      <Rating
                        className="rating"
                        name="read-only"
                        value={item.rating}
                        readOnly
                      />
                    </div>
                  </ContainerTop>
                  <ContainerBottom>
                    <ImageContainer>
                      <Image
                        blurDataURL={item.photo.url}
                        placeholder="blur"
                        layout="fill"
                        src={item.photo.url}
                        objectFit="cover"
                        alt="Picture of person"
                      />
                    </ImageContainer>
                    <h6> {item.name} </h6>
                    <p> {item.courseName[0].courseHeading} </p>
                  </ContainerBottom>
                </Item>
              </SwiperSlide>
            ))}
          </Swiper>
        </BottomContainer>
      </Container>
    </TestimonialContainer>
  );
};

export default Testimonial;

// ================== STYLED COMPONENTS ===================
const TestimonialContainer = styled.section`
  position: relative;
  top: 120px;
  width: 100%;
  height: fit-content;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  @media ${device.tablet} {
    top: 97px;
  }
`;
const Container = styled.div`
  width: 80%;
  max-width: 1232px;
  padding: 100px 0;
  display: flex;
  flex-direction: column;
  height: fit-content;
  row-gap: 4rem;
  align-items: center;
  @media ${device.tablet} {
    padding: 80px 0;
  }
  @media ${device.mobileL} {
    width: 100%;
    padding-top: 40px;
  }
`;
const TopContainer = styled.div`
  text-align: center;
  & p {
    opacity: 0.6;
  }
  & h4 {
    opacity: 0.9;
  }
  @media ${device.mobileL} {
    width: 95%;
  }
`;
const BottomContainer = styled.div`
  width: 75%;
  max-width: 1132px;
  height: fit-content;
  position: relative;
  & .mySwiper {
    height: fit-content;
  }
  & .swiper-slide {
    min-width: 350px;
    height: fit-content;
    text-align: center;
    font-size: 18px;
    padding-bottom: 80px;
    padding-top: 40px;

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
  @media ${device.tablet} {
    width: 100%;
  }
`;
const Item = styled.div`
  height: fit-content;
  width: 350px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;
const ContainerTop = styled.div`
  position: relative;
  display: flex !important;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  row-gap: 1rem;
  width: 100%;
  height: fit-content;
  padding: 40px 40px 60px 40px;
  border-radius: 10px;
  box-shadow: 3px 3px 8px 4px rgba(0, 0, 0, 0.1);
  & .quote {
    width: 70px;
    height: 70px;
    opacity: 0.9;
    color: ${({ theme }) => theme.color.secondary2};
  }
  & p {
    line-height: 1.4rem;
    opacity: 0.8;
  }
`;
const ContainerBottom = styled.div`
  display: flex !important;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: relative;
  height: fit-content;
  width: 100%;
  & h6 {
    margin-bottom: 0;
    margin-top: -1rem;
    opacity: 0.9;
  }
  & p {
    opacity: 0.6;
  }
`;
const ImageContainer = styled.div`
  background-color: gray;
  width: 80px !important;
  height: 80px !important;
  border-radius: 50%;
  position: relative;
  top: -2.3rem;
  overflow: hidden;
`;
