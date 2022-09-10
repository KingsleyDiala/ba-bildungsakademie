import React from "react";
import styled from "styled-components";
import {
  UilLocationPoint,
  UilPhoneVolume,
  UilEnvelopeAlt,
} from "@iconscout/react-unicons";
import { device } from "../../../public/breakpoints";




const ContactSection = () => {

  return (
    <ContactContainer>
      <Container>
        <TopContainer>
          <h3> Kontakt aufnehmen </h3>
          <p> Für weitere Fragen, kontaktieren Sie uns </p>
        </TopContainer>

        <BottomContainer>
          <LocationContainer>
            <UilLocationPoint className="icon" />
            <h4> Unser Standort </h4>
            <a
              rel="noreferrer"
              target={"_blank"}
              href="https://www.google.co.uk/maps/dir/50.8443316,10.9417014/ba+bildungsakademie+gmbh/@50.9398643,10.8294348,11z/data=!3m1!4b1!4m9!4m8!1m1!4e1!1m5!1m1!1s0x47a46d6350e2b001:0x2088472a8c05365c!2m2!1d11.0326089!2d51.0076065"
            >
              Stotternheimer str. 7, 99086 Erfurt
            </a>
          </LocationContainer>
          <PhoneContainer>
            <UilPhoneVolume className="icon" />
            <h4> Kontakt </h4>
            <a href="tel:+(+49-160%20944%20820%2049"> 0361/78988101 </a>
          </PhoneContainer>

          <EmailContainer>
            <UilEnvelopeAlt className="icon" />
            <h4> Schreiben Sie uns </h4>
            <a href="mailto:service@ba-bildungsakademie.de">
              service@ba-bildungsakademie.de
            </a>
          </EmailContainer>
        </BottomContainer>
      </Container>
    </ContactContainer>
  );
};

export default ContactSection;

// ==================== STYLED COMPONENTS ====================
const ContactContainer = styled.div`
  position: relative;
  width: 100%;
  height: fit-content;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: ${({ theme }) => theme.color.secondary};
  top: 130px;
  overflow: hidden;
  @media ${device.tablet} {
    top: 97px;
  }
`;
const Container = styled.section`
  color: ${({ theme }) => theme.color.primary};
  width: 70%;
  max-width: 1232px;
  height: fit-content;
  padding: 100px 0;
  display: flex;
  flex-direction: column;
  row-gap: 3rem;
  justify-content: center;
  align-items: center;
  @media ${device.tablet} {
    padding: 80px 0;
  }
  @media ${device.laptop} {
    width: 90%;
  }
  @media ${device.mobileL} {
    width: 95%;
  }
`;
const TopContainer = styled.div`
  width: 100%;
  height: fit-content;
  text-align: center;
  & h3 {
    opacity: 0.9;
    margin-top: 0;
  }
  & p {
    opacity: 0.7;
  }
  @media ${device.tablet} {
    & h3 {
      font-size: 2rem;
    }
  }
`;
const BottomContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  & h4 {
    margin-top: 2rem;
    font-weight: 500;
    font-size: 1.3rem;
  }
  & * {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }
  & .icon {
    width: 50px;
    height: 50px;
  }
  & p,
  a {
    opacity: 0.7;
    transition: all 0.4s ease;
    cursor: pointer;
    &:hover {
      color: ${({ theme }) => theme.color.accent1};
    }
    &:active {
      transform: scale(0.8);
    }
  }
  @media ${device.tablet} {
    flex-wrap: wrap;
    justify-content: space-around;
    align-items: flex-start;
    row-gap: 3rem;
    column-gap: 4rem;
    & .icon {
      width: 40px;
      height: 40px;
    }
    & h4 {
      font-size: 1.2rem;
      margin-top: 1rem;
    }
  }
`;
const LocationContainer = styled.div``;
const PhoneContainer = styled.div``;
const EmailContainer = styled.div``;
