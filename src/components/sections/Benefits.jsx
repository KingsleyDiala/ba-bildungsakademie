import React from "react";
import styled from "styled-components";
import Image from "next/image";
import benefit from "../../../public/assets/benefit.jpg";
import { device } from "../../../public/breakpoints";

const Benefits = () => {
  return (
    <Benefit>
      <Container>
        <TopContainer>
          <h5> Warum Sie uns wählen sollten </h5>
          <h1> Ihre Vorteile </h1>
        </TopContainer>
        <BottomContainer>
          <p>
            {" "}
            Wir kommen zu Ihnen und halten Kurse in Ihrem Unternehmen ab,
            stellen aber auch einen geeigneten Raum für unsere Kunden außerhalb
            Ihres Unternehmens zur Verfügung. Wir organisieren Schulungen in
            Ihrem Unternehmen, um Ihnen den Stress der An- und Abreise zu
            ersparen. Wir bieten Ihnen auch die Möglichkeit, Ihr Arbeitsumfeld
            zu verlassen und sich in unserer Schulungseinrichtung
            weiterzubilden. Dies bleibt Ihnen überlassen, je nach Ihren
            Präferenzen. Wir freuen uns, den Prozess zu begleiten, wie
            erfolgreiche Kunden von unserem Programm profitieren können.{" "}
          </p>

          <ImageContainer>
            <Image
              src={benefit}
              alt={"climbing up a staircase"}
              layout="fill"
              objectFit="cover"
              placeholder="blur"
            />
          </ImageContainer>
        </BottomContainer>
      </Container>
    </Benefit>
  );
};

export default Benefits;

// ================== STYLED COMPONENTS =================
const Benefit = styled.section`
  width: 100%;
  height: fit-content;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  top: 130px;
  overflow: hidden;
  @media ${device.tablet} {
    top: 97px;
  }
`;
const Container = styled.div`
  padding: 100px 0;
  width: 90%;
  max-width: 1232px;
  height: fit-content;
  display: flex;
  justify-content: center;
  flex-direction: column;
  background-color: ${({ theme }) => theme.color.lightGray};
  @media ${device.tablet} {
    padding: 80px 0;
  }
  @media ${device.mobileL} {
    width: 100%;
  }
`;
const TopContainer = styled.div`
  display: flex;
  flex-direction: column;
  row-gap: 1.5rem;
  padding: 30px 100px;
  & h5 {
    margin-bottom: 0rem;
    opacity: 0.5;
    color: ${({ theme }) => theme.color.secondary};
    margin-top: 0;
  }
  & h1 {
    margin-bottom: 0;
    margin-top: 0;
    opacity: 0.9;
    color: ${({ theme }) => theme.color.secondary};
  }
  @media ${device.tablet} {
    row-gap: 0rem;
    & h1 {
      font-size: 3.5rem;
    }
    & h5 {
      font-size: 1.3rem;
    }
  }
  @media ${device.mobileL} {
    width: 100%;
    padding: 30px 5%;
    & h1 {
      font-size: 2.5rem;
    }
    & h5 {
      font-size: 1.2rem;
    }
  }
`;
const BottomContainer = styled.div`
  padding: 30px 100px;
  position: relative;
  height: fit-content;
  display: flex;
  align-items: flex-start;
  width: 100%;
  column-gap: 1rem;
  justify-content: space-between;
  & p {
    max-width: 500px;
    width: 48%;
    line-height: 1.6rem;
    font-size: 1.07rem;
    opacity: 0.7;
  }
  @media ${device.tablet} {
    padding: 0px 80px;
    flex-direction: column;
    row-gap: 2rem;
  }
  & p {
    width: 100%;
  }
  @media ${device.mobileL} {
    width: 100%;
    padding: 0 5%;
  }
`;

const ImageContainer = styled.div`
  position: relative;
  width: 46%;
  height: 320px;
  overflow: hidden;
  box-shadow: 10px 10px 30px 15px rgba(0, 0, 0, 0.1);
  transition: all 0.4s ease;

  @media ${device.tablet} {
    width: 100%;
  }
`;
