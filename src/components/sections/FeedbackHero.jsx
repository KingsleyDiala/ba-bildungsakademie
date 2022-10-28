import Image from 'next/image';
import React from 'react'
import styled from 'styled-components';
import { device } from '../../../public/breakpoints';
import BtnContained from './Btn_Contained';


const FeedbackHero = () => {
  return (
    <Section>
      <Container>
        <TextContainer>
          <h2>
            Lass uns wissen, <br />
            wie wir abgeschnitten haben.
          </h2>
          <p>
            Dein Feedback ist für uns sehr wichtig. Wir verwenden es, um unsere
            Produkte und Dienstleistungen zu verbessern und dir ein besseres
            Kundenerlebnis zu bieten.
          </p>
          <BtnContained text={"Jetzt Bewerten"} link={"#feedback"} />
        </TextContainer>
        <Image
          className='img'
          width={'900px'}
          objectFit='cover'
          height={'800px'}
          alt="customer reiview"
          src={"/assets/customer-reviews.jpg"}
          blurDataURL={"/assets/Customer-review.jpg"}
          placeholder='blur'
        />
      </Container>
    </Section>
  );
}

export default FeedbackHero;


// ================== STYLED COMPONENT ===================
const Section = styled.section`
  top: 120px;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 800px;
  background-color: ${({ theme }) => theme.color.accent2};
  @media ${device.laptop} {
    top: 70px;
  }
  @media screen and (max-width: 572px) {
    height: fit-content;
    padding-bottom: 60px;
  }
`;
const Container = styled.div`
  width: 90%;
  max-width: 1440px;
  height: fit-content;
  display: flex;
  justify-content: space-between;
  position: relative;

  & .img {
    position: absolute;
  }
  @media screen and (max-width: 572px) {
    flex-direction: column-reverse;
  }
`;
const TextContainer = styled.div`
  margin-top: 8%;
  width: 50%;
  height: fit-content;
  & h2 {
    font-weight: 800;
    line-height: 1.3;
    margin-bottom: 2rem;
    margin-top: 0;
    color: ${({ theme }) => theme.color.secondary};
    opacity: 0.8;
  }
  & p {
    margin-bottom: 4rem;
    opacity: 0.7;
  }
  @media ${device.laptop} {
    width: 60%;
  }
  @media ${device.tablet} {
    & h2 {
      font-size: 2.6rem;
    }
  }
  @media screen and (max-width: 572px) {
    width: 100%;
  }
  @media ${device.mobileL} {
    & h2 {
      font-size: 2.2rem;
    }
    & p {
      margin-bottom: 3rem;
    }
  }
`;