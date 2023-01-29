import React from "react";
import styled from "styled-components";
import BtnOutlinedDark from "../sections/Btn_Dark_Out";
import { device } from "../../../public/breakpoints";

const CallToAction = () => {
  return (
    <Section>
      <Container>
        <InnerContainer>
          <TextContainer>
            <h3> VERBESSERN SIE IHRE SPRACHKENNTNISSE MIT DEM BESTEN KURS </h3>
            <p> Lernen Sie mit uns </p>
          </TextContainer>
          <ButtonContainer>
            <BtnOutlinedDark link={"/kurse"} text={"JETZT LOSLEGEN"} />
          </ButtonContainer>
        </InnerContainer>
      </Container>
    </Section>
  );
};

export default CallToAction;

// =================== STYLED COMPONENTS ================
const Section = styled.section`
  position: relative;
  top: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 100px 100px 100px 100px;
  overflow: hidden;
  width: 100%;
  @media ${device.laptop} {
    padding: 100px 5%;
  }
  @media ${device.tablet} {
    padding: 100px 4%;
  }
`;
const Container = styled.div`
  position: relative;
  max-width: 1232px;
  width: 90%;
  height: fit-content;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 10px;
  background-color: #fafafa;
  box-shadow: 4px 4px 15px 7px rgba(0, 0, 0, 0.1);
  @media ${device.laptop} {
    width: 100%;
  }
  @media ${device.tablet} {
    padding: 5px;
  }
`;
const InnerContainer = styled.div`
  width: 100%;
  height: 100%;
  background-color: ${({ theme }) => theme.color.primary};
  padding: 9% 5%;
  display: flex;
  justify-content: space-between;
  column-gap: 2rem;
  align-items: center;
  border-left: 6px solid ${({ theme }) => theme.color.secondary};
  box-shadow: 10px 4px 15px 7px rgba(0, 0, 0, 0.1);
  @media ${device.mobileL} {
    flex-direction: column;
    row-gap: 2rem;
    padding: 25% 8%;
  }
`;
const TextContainer = styled.div`
  width: 70%;
  & h3 {
    margin-top: 0;
    margin-bottom: 1rem;
    font-size: 2.1rem;
  }
  & p {
    opacity: 0.6;
  }
  @media ${device.tablet} {
    & h3 {
      font-size: 1.8rem;
    }
  }
  @media ${device.mobileL} {
    width: 100%;
    & h3 {
      font-size: 1.5rem;
    }
  }
`;
const ButtonContainer = styled.div``;
