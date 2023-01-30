import React from "react";
import styled from "styled-components";
import BtnDarkOutline from "./Btn_Dark_Out";
import {
  UilComments,
  UilBookReader,
  UilUserArrows,
  UilUserMd,
} from "@iconscout/react-unicons";
import { device } from "../../../public/breakpoints";

const OurMethod = () => {
  return (
    <Method>
      <Container>
        <LeftContainer>
          <h3> Unsere Lehrmethode </h3>
          <p className="top">
            Wollen Sie voller Selbstbewusstsein Ihre eigenen Ideen in die Tat
            umsetzen und genau das tun, was Ihnen Spaß macht und dabei auch noch
            Geld verdienen?
          </p>
          <p className="bottom">
            Unsere Lehrmethoden gestalten sich individuell und Sie werden
            persönlich von unserem kompetenten Team auf Ihrem Weg begleitet.
            Egal, ob Sie sich beruflich weiterqualifizieren wollen oder eine
            Umschulung als Sprungbrett für Ihre berufliche Zukunft nutzen
            möchten.Besuchen Sie unsere Bildungsakademie und lassen Sie sich
            beraten.
          </p>

          <BtnDarkOutline link={"/uber-uns"} text={"Mehr Erfahren"} />
        </LeftContainer>
        <RightContainer>
          <Item className="margin-top">
            <UilComments size={70} />
            <p> Kommunikativer Ansatz </p>
          </Item>

          <Item className="hover2">
            <UilBookReader size={70} />
            <p> Authentische Lernmaterialien und Umgebung </p>
          </Item>

          <Item className="hover2">
            <UilUserArrows size={70} />
            <p> Studentenzentrierter Unterricht </p>
          </Item>

          <Item className="margin-bottom">
            <UilUserMd size={70} />
            <p> Integrated Grammar Instruction </p>
          </Item>
        </RightContainer>
      </Container>
    </Method>
  );
};

export default OurMethod;

// =================== STYLED COMPONENTS ===================
const Method = styled.div`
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
  max-width: 1232px;
  width: 80%;
  height: fit-content;
  padding: 100px 0;
  display: flex;
  column-gap: 3rem;
  justify-content: space-between;
  align-items: center;
  @media ${device.laptopM} {
    width: 90%;
  }
  @media ${device.tablet} {
    flex-direction: column;
    row-gap: 2rem;
    padding: 80px 0;
  }
`;
const LeftContainer = styled.div`
  height: fit-content;
  padding: 30px 0;
  width: 47%;
  & h3 {
    font-size: 2.6rem;
  }
  & p {
    line-height: 1.5rem;
    font-size: 1.08rem;
  }
  & .top {
    margin-bottom: 3rem;
    font-weight: 600;
    opacity: 0.7;
  }
  & .bottom {
    opacity: 0.7;
    margin-bottom: 3rem;
  }
  @media ${device.laptopM} {
    width: 45%;
  }
  @media ${device.tablet} {
    width: 100%;
    & .bottom {
      margin-bottom: 2rem;
    }
    & .top {
      margin-bottom: 2rem;
    }
  }
  @media ${device.mobileL} {
    padding: 0;
    & h3 {
      margin: 0;
    }
  }
  @media ${device.mobileS} {
    & h3 {
      font-size: 2rem;
    }
  }
`;
const RightContainer = styled.div`
  width: 48%;
  height: fit-content;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  position: relative;
  column-gap: 2rem;
  & .margin-top {
    margin-top: 4rem;
  }
  & .margin-bottom {
    margin-bottom: 4rem;
  }
  @media ${device.laptopM} {
    width: 55%;
  }
  @media ${device.tablet} {
    width: 100%;
  }
  @media ${device.mobileL} {
    row-gap: 1rem;
  }
`;
const Item = styled.div`
  height: 250px;
  width: 40%;
  max-width: 230px;
  background-color: ${({ theme }) => theme.color.secondary};
  border-radius: 5px;
  color: ${({ theme }) => theme.color.primary};
  padding: 40px;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  row-gap: 1.5rem;
  transition: all 0.4s ease;
  & p {
    font-size: 1.2rem;
    font-weight: 500;
    text-align: left !important;
  }
  &:hover {
    background-color: ${({ theme }) => theme.color.accent1};
    color: ${({ theme }) => theme.color.secondary};
  }
  &.hover2 {
    &:hover {
      background-color: ${({ theme }) => theme.color.accent2};
      color: ${({ theme }) => theme.color.secondary};
    }
  }
  @media ${device.laptopM} {
    & P {
      font-size: 1rem;
    }
  }
  @media ${device.tablet} {
    width: 45%;
  }
  @media ${device.mobileL} {
    width: 100%;
    max-width: 100%;
    align-items: center;
  }
  & p {
    text-align: center !important;
  }
`;
