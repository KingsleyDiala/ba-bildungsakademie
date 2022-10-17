import React from "react";
import { device } from "../../../public/breakpoints";
import styled from "styled-components";
import { RichText } from "@graphcms/rich-text-react-renderer";

const UmschulungSection = ({ content }) => {
  console.log(content);
  return (
    <Section>
      <Container>
        <RichText content={content.content.raw.children} />
      </Container>
    </Section>
  );
};

export default UmschulungSection;

// ============== STYLED COMPONENTS ===================
const Section = styled.section`
  position: relative;
  top: 120px;
  width: 100%;
  height: fit-content;
  display: flex;
  justify-content: center;
  align-items: center;
  @media ${device.mobileL} {
    top: 90px;
  }
`;
const Container = styled.div`
  width: 65%;
  max-width: 1232px;
  height: fit-content;
  padding: 100px 0px;
  & h6 {
    margin: 2.5rem 0 1rem 0;
    opacity: 0.9;
    background-color: ${({ theme }) => theme.color.accent2};
    padding: 10px 20px;
    border-radius: 10px;
  }
  & h3 {
    margin: 0 0 2rem 0;
    opacity: 0.9;
    font-size: 30px;
    background-color: ${({ theme }) => theme.color.accent2};
    padding: 10px 20px;
    border-radius: 10px;
  }
  & .block {
    border: 1px solid rgba(0, 0, 0, 0.1);
    padding: 20px;
    border-radius: 5px;
    opacity: 0.7;
    margin-bottom: 0.5rem;
  }
  & h4 {
    margin: 0;
    opacity: 0.9;
    font-size: 1.5rem;
  }
  & .bold {
    font-weight: 400;
    font-style: italic;
  }
  & p {
    opacity: 0.8;
  }
  @media ${device.laptop} {
    width: 80%;
    padding-top: 50px;
  }
  @media ${device.mobileL} {
    width: 90%;
  }
`;
const Box = styled.div`
  border: 1px solid rgba(0, 0, 0, 0.1);
  padding: 20px 20px;
  border-radius: 5px;
`;
