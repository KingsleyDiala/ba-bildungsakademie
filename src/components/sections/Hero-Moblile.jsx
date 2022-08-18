import React from "react";
import styled from "styled-components";
import Image from "next/image";
import BtnOutlined from "./Btn_Outlined";
import { device } from "../../../public/breakpoints";

// import swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// import required modules
import { Autoplay, Pagination, Navigation } from "swiper";

const HeroMobile = () => {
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
              <h1>
                WEITERBILDUNG <br />{" "}
                <span>
                  BEGINNT <br /> HIER
                </span>
              </h1>
              <p>
                Die BA Bildungsakademie GmbH ist eine Einrichtung, die sich um
                die fachlichen und kommunikativen Belange von Privat- und
                Geschäftsleuten kümmert.
              </p>
              <BtnOutlined
                link={"/weiterbildung"}
                color={"primary"}
                text={"Mehr Erfahren"}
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
              blurDataURL="/assets/hero mobile2.jpg"
              alt="professional-smiling-businesswoman-introduce-her"
              src={"/assets/hero mobile2.jpg"}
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
              src={"/assets/hero mobile3.jpg"}
              blurDataURL={"/assets/hero mobile3.jpg"}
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
              src={"/assets/hero mobile4.jpg"}
              blurDataURL={"/assets/hero mobile4.jpg"}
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
export default HeroMobile;

// ==================== STYLED COMPONENTS ===================
const HeroContainer = styled.div`
  overflow: hidden;
  height: 100vh;
  background-color: aliceblue;
  width: 100%;
  position: relative;
  top: 130px;
  z-index: 1;
  & .mySwiper {
    height: 100%;
    width: 100%;
  }
  @media ${device.tablet} {
    top: 0px;
    padding-top: 70px;
  }
  @media (min-width: 769px) {
    display: none;
  }
  @media ${device.mobileL} {
    height: 100vh;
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
  background: linear-gradient(270deg, rgba(28, 181, 224, 0) 0%, #000851 90%);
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
  width: 70%;
  height: fit-content;
  padding: 20px 0;
  position: absolute;
  color: ${({ theme }) => theme.color.primary};
  top: 40%;
  left: 5%;
  z-index: 1;
  & p {
    width: 100%;
    line-height: 25px;
    margin-bottom: 30px;
    opacity: 0.8;
    font-size: 1.3rem;
  }
  & h1 {
    text-transform: uppercase;
  }
  @media ${device.tablet} {
    top: 20%;
  }
  @media ${device.mobileL} {
    left: 4%;
    width: 100%;
    & p {
      width: 80%;
      opacity: 0.9;
      font-weight: 500;
      font-size: 1rem;
    }
    & h1 {
      width: 80%;
      font-size: 2.4rem;
    }
    & span {
      font-size: 3rem;
    }
  }
`;
