import Image from "next/image";
import React from "react";
import styled from "styled-components";
import about from "../../../public/assets/about.jpg";
import { device } from "../../../public/breakpoints";

const AboutSection = () => {
  return (
    <About>
      <Container>
        <LeftContainer>
          <h3> Über uns </h3>
          <p className="top">
            BA English Communication Training GmbH has trainers all over
            Germany. Our network of competent language trainers makes us a
            strong and nationwide partner for you. Our priority is to make it as
            easy as possible for you to train in your company and to support you
            in how best to improve your language skills.{" "}
          </p>

          <p className="bottom">
            We have experience with people from all professions, and therefore
            have the right skills to navigate you professionally and
            individually through a particular course.
          </p>
        </LeftContainer>
        <RightContainer>
          <Image
            src={about}
            alt={"smiling business woman"}
            objectFit="cover"
            layout="fill"
          />
        </RightContainer>
      </Container>
    </About>
  );
};

export default AboutSection;

// =================== STYLED COMPONENTS ====================
const About = styled.section`
  position: relative;
  top: 130px;
  height: fit-content;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${({ theme }) => theme.color.secondary};
  @media ${device.tablet} {
    top: 97px;
  }
`;
const Container = styled.div`
  padding: 100px 0px;
  width: 80%;
  max-width: 1232px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  column-gap: 4rem;

  @media ${device.tablet} {
    flex-direction: column;
    row-gap: 3rem;
    width: 90%;
    padding: 80px 0;
  }
  @media ${device.mobileL} {
    row-gap: 1rem;
  }
`;
const LeftContainer = styled.div`
  color: ${({ theme }) => theme.color.primary};
  width: 55%;
  & h3 {
    font-size: 2.6rem;
    margin: 0;
  }
  & p {
    font-size: 1.1rem;
    line-height: 1.5rem;
  }
  & .top {
    margin-top: 2rem;
    margin-bottom: 1rem;
    opacity: 0.9;
  }
  & .bottom {
    opacity: 0.7;
  }

  @media ${device.tablet} {
    width: 100%;
  }

  @media ${device.mobileL} {
    & .top {
      margin-top: 1rem;
    }
    & h3 {
      font-size: 2.1rem;
    }
  }
`;
const RightContainer = styled.div`
  overflow: hidden;
  border-radius: 0.3rem;
  max-width: 489px;
  width: 39%;
  height: 312px;
  overflow: hidden;
  position: relative;

  @media ${device.tablet} {
    width: 100%;
  }
`;
