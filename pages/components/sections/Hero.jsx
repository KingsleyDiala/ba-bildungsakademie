import React, { Component } from "react";
import styled from 'styled-components';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import hero1 from '../../../public/assests/hero1.jpg';
import hero2 from '../../../public/assests/hero2.jpg';
import hero3 from '../../../public/assests/hero3.jpg';
import Image from "next/image";
import BtnOutlined from './Btn_Outlined';
import { device } from "../../../public/breakpoints";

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
          <Image objectFit="cover" className="img" layout="fill" placeholder="blur" height={800} width={'100vw'}
    src={hero1} alt={'Smiling woman'}
          />
          <Gradient></Gradient>
          <TextBox>
            <h1>WEITERBILDUNG <br /> BEGINNT HIER</h1>
            <p>Die BA Bildungsakademie GmbH ist eine Einrichtung, die sich um die fachlichen und kommunikativen Belange von Privat- und Geschäftsleuten kümmert.</p>
            <BtnOutlined color={'primary'} text={' Mehr Erfahren'} />
            </TextBox>
            <BtnOutlined text={' Mehr Erfahren'} />
        </Slide>
        </SwiperSlide>


        <SwiperSlide>
          <Slide> 
          <Image objectFit="cover" className="img" layout="fill" placeholder="blur"
    src={hero2}
          />
          <Gradient></Gradient>
          <TextBox>
            <h1>Wir Sind Ihre <br /> Arbeitsvermittler </h1>
            <p>Die BA Bildungsakademie GmbH ist eine Einrichtung, die sich um die fachlichen und kommunikativen Belange von Privat- und Geschäftsleuten kümmert.</p>
            </TextBox>
            <BtnOutlined text={'Mehr Erfahren'} />
        </Slide>
        </SwiperSlide>



        <SwiperSlide>
          <Slide>
          <Image objectFit="cover" className="img" layout="fill" placeholder="blur" height={800} width={'100vw'}
    src={hero3}
          />
          <Gradient></Gradient>
          <TextBox>
            <h1>Wir sind ihr <br /> Fahrleher</h1>
              <p>Die BA Bildungsakademie GmbH ist eine Einrichtung, die sich um die fachlichen und kommunikativen Belange von Privat- und Geschäftsleuten kümmert.</p>
            </TextBox>
            <BtnOutlined text={'Mehr Erfahren'} />
        </Slide>
        </SwiperSlide>
      </Swiper>
      
    </HeroContainer>
  )
}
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
  @media ${ device.tablet } {
    top: 0px;
  }
`
const Slide = styled.div`
`
const Gradient = styled.div`
  height: 100%;
  width: 100%;
  position: absolute;
  top: 0;
  left: 0;
  background: linear-gradient(270deg, rgba(6,27,87,0) 21%, rgba(6,27,87,1) 87%);
  z-index: 1;
`
const TextBox = styled.div`
  width: 40%;
  height: fit-content;
  padding: 20px 0;
  position: absolute;
  color: ${({ theme }) => theme.color.primary };
  top: 40%;
  left: 10%;
  z-index: 1;
  & p {
    width: 100%;
    line-height: 25px;
    margin-bottom: 30px;
    opacity: .8;
  }
  & h1 {
    text-transform: uppercase;
  }
  
`