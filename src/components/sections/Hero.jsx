import React from "react";
import styled from "styled-components";
import Image from "next/image";
import BtnOutlined from "./Btn_Outlined";
import { device } from "../../../public/breakpoints";
import { AnimatedOnScroll } from "react-animated-css-onscroll";
// import swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// import required modules
import { Autoplay, Pagination, Navigation } from "swiper";

const Hero = () => {
  return (
    <HeroContainer>
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 10000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          dynamicBullets: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
        <SwiperSlide>
          <Slide>
            <Image
              objectFit="cover"
              className="img"
              layout="fill"
              placeholder="blur"
              src={"/assets/slider-2.jpg"}
              blurDataURL={"/assets/slider-2.jpg"}
            />
            <TextBox>
              <AnimatedOnScroll
                animationIn="fadeInDown"
                animationInDuration="1000"
                animationInDelay="100"
              >
                <h1>
                  WEITERBILDUNG <br /> <span>BEGINNT HIER</span>
                </h1>
              </AnimatedOnScroll>

              <AnimatedOnScroll
                animationIn="fadeInDown"
                animationInDuration="1000"
                animationInDelay="100"
              >
                <p>
                  Die BA Bildungsakademie GmbH ist eine Einrichtung, die sich um
                  die fachlichen und kommunikativen Belange von Privat- und
                  Geschäftsleuten kümmert.
                </p>
              </AnimatedOnScroll>

              <AnimatedOnScroll
                animationIn="bounceInUp"
                animationInDuration="1000"
                animationInDelay="100"
              >
                <BtnOutlined
                  link={"/weiterbildung"}
                  color={"primary"}
                  text={"Mehr Erfahren"}
                />
              </AnimatedOnScroll>
            </TextBox>
          </Slide>
        </SwiperSlide>

        <SwiperSlide>
          <Slide>
            <Image
              objectFit="cover"
              className="img"
              layout="fill"
              placeholder="blur"
              blurDataURL="/assets/hero 2.jpg"
              alt="professional-smiling-businesswoman-introduce-her"
              src={"/assets/hero 2.jpg"}
            />
            <Gradient></Gradient>
            <TextBox>
              <h1>
                <span>Wir sind Ihre</span> <br /> Arbeitsvermittler
              </h1>
              <p>
                Die BA Bildungsakademie GmbH ist eine Einrichtung, die sich um
                die fachlichen
              </p>
              <BtnOutlined
                link={"/arbeitsvermittlung"}
                text={"Mehr Erfharen"}
              />
            </TextBox>
          </Slide>
        </SwiperSlide>

        <SwiperSlide>
          <Slide>
            <Image
              objectFit="cover"
              className="img"
              layout="fill"
              placeholder="blur"
              src={"/assets/hero3.jpeg"}
              blurDataURL={"/assets/hero3.jpeg"}
              alt={"happy-black-muslim-woman-in-hijab-sitting-in-car"}
            />
            <Gradient></Gradient>
            <TextBox>
              <h1>
                <span>Wir sind</span> ihr <br /> Fahrleher
              </h1>
              <p>
                Die BA Bildungsakademie GmbH ist eine Einrichtung, die sich um
                die fachlichen und kommunikativen Belange von Privat- und
                Geschäftsleuten kümmert.
              </p>
              <BtnOutlined link={"/uber-uns"} text={"Mehr Erfahren"} />
            </TextBox>
          </Slide>
        </SwiperSlide>

        <SwiperSlide>
          <Slide>
            <Image
              objectFit="cover"
              className="img"
              layout="fill"
              placeholder="blur"
              src={"/assets/hero4.jpg"}
              blurDataURL={"/assets/hero4.jpg"}
              alt={"happy-black-muslim-woman-in-hijab-sitting-in-car"}
            />
            <Gradient></Gradient>
            <TextBox>
              <h1>
                <span>Wir sind eine</span> <br /> Pflegeeinrichtung
              </h1>
              <p>
                Die BA Bildungsakademie GmbH ist eine Einrichtung, die sich um
                die fachlichen und kommunikativen Belange von Privat- und
                Geschäftsleuten kümmert.
              </p>
              <BtnOutlined link={"/uber-uns"} text={"Mehr Erfahren"} />
            </TextBox>
          </Slide>
        </SwiperSlide>
      </Swiper>
    </HeroContainer>
  );
};
export default Hero;

// ==================== STYLED COMPONENTS ===================
const HeroContainer = styled.div`
  overflow: hidden;
  height: 800px;
  background-color: aliceblue;
  width: 100%;
  position: relative;
  top: 130px;
  z-index: 1;
  & .mySwiper {
    height: 800px;
    width: 100%;
  }
  @media ${device.tablet} {
    display: none;
    top: 0px;
    padding-top: 70px;
  }
`;
const Slide = styled.div`
  width: 100%;
  height: 100%;
  position: relative;
`;
const Gradient = styled.div`
  height: 100%;
  width: 100%;
  position: absolute;
  top: 0;
  left: 0;
  background: linear-gradient(
    220deg,
    rgba(28, 181, 224, 0.4) 0%,
    rgba(0, 8, 81, 1) 100%
  );
  z-index: 1;
  @media ${device.tablet} {
    background-image: radial-gradient(
      circle,
      #0b3574,
      #004581,
      #00558c,
      #006596,
      #18759e
    );
    opacity: 0.7;
  }
`;
const TextBox = styled.div`
  position: relative;
  width: 40%;
  height: fit-content;
  padding: 20px 0;
  position: absolute;
  color: ${({ theme }) => theme.color.primary};
  top: 40%;
  left: 10%;
  z-index: 1;
  & p {
    width: 100%;
    line-height: 25px;
    margin-bottom: 30px;
    opacity: 0.8;
  }
  & h1 {
    text-transform: uppercase;
  }
  @media ${device.laptop} {
    top: 35%;
    & h1 {
      font-size: 3rem;
    }
  }
  @media ${device.tablet} {
    top: 20%;
  }
  @media ${device.mobileL} {
    width: 100%;
    & p {
      width: 90%;
      opacity: 0.9;
      font-weight: 500;
    }
    & h1 {
      width: 80%;
      font-size: 2rem;
    }
    & span {
      font-size: 3rem;
    }
  }
`;
