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
              alt="Smiliing woman in university"
              objectFit="cover"
              className="img"
              layout="fill"
              placeholder="blur"
              src={"/assets/slider-2.jpg"}
              blurDataURL={"/assets/slider-2.jpg"}
            />
            <TextBox>
              <h1>
                WEITERBILDUNG <br />
                <span>
                  BEGINNT <br /> HIER
                </span>
              </h1>
              <p>
                Die BA Bildungsakademie GmbH ist eine Einrichtung, die sich um
                die fachlichen Belange von Privat- und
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
                <span>Wir sind Ihr</span> <br /> Arbeitsvermittler
              </h1>
              <p>
                Suchen Sie einen neuen Job? Wir stellen den Kontakt zwischen
                Ihnen als Bewerber/in und den Arbeitgeber/innen her!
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
                <span>Wir sind Ihre</span> <br /> Pflege
              </h1>
              <p>
                Ob es sich um Hilfe bei der medizinischen und häuslichen
                Versorgung der Patienten handelt oder darum, für die Patienten
                da zu sein, unser Dienst wird mit größter Sorgfalt und
                Aufmerksamkeit für unsere Kunden erbracht.
              </p>
              <BtnOutlined link={"/uber-uns"} text={"Mehr Erfahren"} />
            </TextBox>
          </Slide>
        </SwiperSlide>
      </Swiper>
      <svg
        className="svg"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 320"
      >
        <path
          fill="#fff"
          fillOpacity="1"
          d="M0,224L48,208C96,192,192,160,288,154.7C384,149,480,171,576,192C672,213,768,235,864,213.3C960,192,1056,128,1152,96C1248,64,1344,64,1392,64L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
        ></path>
      </svg>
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
  top: 120px;
  z-index: 1;
  & .mySwiper {
    height: 100%;
    width: 100%;
  }
  & .svg {
    position: absolute;
    bottom: 0;
    left: 0;
    z-index: 2;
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
    margin-bottom: 3rem;
  }
  & h1 {
    text-transform: uppercase;
    margin-bottom: 2rem;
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
      font-size: 2rem;
    }
    & span {
      font-size: 3rem;
    }
  }
`;
