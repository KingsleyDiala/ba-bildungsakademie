import React from "react";
import styled from "styled-components";
import { device } from "../../../public/breakpoints";
import Image from "next/image";
import ClassIcon from "@mui/icons-material/Class";
import { RichText } from "@graphcms/rich-text-react-renderer";
import { CallToAction, CourseFeatures, RegisterCTA } from "../widgets";
import Link from "next/link";

const CourseContentSection = ({ content }) => {
  console.log(content);
  return (
    <Section>
      <Container>
        <ContentContainer>
          <TopContainer>
            <h3>{content.courseHeading ? content.courseHeading : null}</h3>
            <div>
              <ClassIcon />
              <h6>Kategorie:</h6>
              <Link
                href={`/kategorie/${
                  content.categories[0].slug ? content.categories[0].slug : null
                }`}
              >
                <p>
                  {content.categories[0].name
                    ? content.categories[0].name
                    : null}
                </p>
              </Link>
            </div>
          </TopContainer>
          <ImageContainer>
            <Image
              alt={
                content.featuredImage.fileName
                  ? content.featuredImage.fileName
                  : null
              }
              src={content.featuredImage.url ? content.featuredImage.url : null}
              layout="fill"
              objectFit="cover"
            />
          </ImageContainer>
          <TextContainer>
            <RichText
              content={
                content.content[0].raw.children
                  ? content.content[0].raw.children
                  : null
              }
            />
          </TextContainer>
        </ContentContainer>
        <WidgetContainer>
          <CourseFeatures content={content ? content : null} />
          <RegisterCTA />
          <CallToAction />
        </WidgetContainer>
      </Container>
    </Section>
  );
};

export default CourseContentSection;

// =================== STYLED COMPONENTS ====================
const Section = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  top: 120px;
  width: 100%;
  height: fit-content;
  @media ${device.tablet} {
    top: 97px;
  }
`;
const Container = styled.div`
  padding: 100px 0;
  width: 85%;
  max-width: 1332px;
  height: fit-content;
  display: flex;
  column-gap: 3rem;
  justify-content: center;
  @media ${device.laptopM} {
    width: 90%;
    column-gap: 1rem;
  }
  @media screen and (max-width: 980px) {
    flex-direction: column;
    padding: 80px 0;
    row-gap: 2rem;
  }
  @media ${device.mobileL} {
    width: 95%;
    padding-top: 20px;
  }
`;
const ContentContainer = styled.div`
  width: 75%;
  height: fit-content;
  display: flex;
  flex-direction: column;
  row-gap: 2rem;
  @media screen and (max-width: 980px) {
    width: 100%;
  }
  @media ${device.tablet} {
    width: 100%;
  }
  @media ${device.tablet} {
    row-gap: 1rem;
  }
`;
const TopContainer = styled.div`
  width: 100%;
  height: fit-content;
  & h3 {
    opacity: 0.9;
    margin: 0;
    font-weight: 600;
    font-size: 2rem;
    border-radius: 5px;
    background-color: ${({ theme }) => theme.color.accent2};
    padding: 10px 20px;
    width: 100%;
    height: fit-content;
  }
  & div {
    display: flex;
    align-items: center;
    column-gap: 10px;
    opacity: 0.7;
    margin-top: 5px;
    & p {
      color: ${({ theme }) => theme.color.lightBlue};
      cursor: pointer;
    }
    & h6 {
      margin: 0 0 0 0;
    }
  }
  @media ${device.tablet} {
    & h3 {
      font-size: 1.4rem;
    }
  }
`;
const ImageContainer = styled.div`
  position: relative;
  width: 100%;
  overflow: hidden;
  border-radius: 5px;
  height: 550px;
  border-bottom: 3px solid rgba(40, 170, 225, 1);
  & img {
    transition: all 3s ease;
  }
  &:hover img {
    transform: scale(1.07);
  }
  @media ${device.laptopM} {
    height: 450px;
  }
  @media ${device.tablet} {
    height: 400px;
  }
  @media ${device.mobileL} {
    height: 300px;
  }
  @media ${device.mobileS} {
    height: 200px;
  }
`;
const TextContainer = styled.div`
  padding: 30px;
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 5px;
  background-color: ${({ theme }) => theme.color.primary};
  & h3 {
    margin: 0;
    background-color: ${({ theme }) => theme.color.accent2};
    padding: 10px 20px;
    width: 100%;
    height: fit-content;
    opacity: 0.9;
  }
  & h6 {
    margin: 30px 0 10px 0;
    padding: 10px 20px;
    background-color: ${({ theme }) => theme.color.accent1};
    width: 100%;
    border-radius: 5px;
    height: fit-content;
  }
  & h4 {
    margin: 0;
    opacity: 0.9;
    font-size: 1.5rem;
  }
  & p {
    margin: 0;
  }
  & .block {
    border: 1px solid rgba(0, 0, 0, 0.1);
    padding: 20px;
    border-radius: 5px;
    background-color: ${({ theme }) => theme.color.accent2};
    opacity: 0.7;
  }
  @media ${device.mobileL} {
    padding: 30px 5px;
    & h6 {
      font-size: 1.05rem;
    }
    & p {
      line-height: 1.6rem;
    }
  }
`;
const WidgetContainer = styled.div`
  width: 25%;
  height: fit-content;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  column-gap: 2rem;
  row-gap: 2rem;
  @media screen and (max-width: 980px) {
    width: 100%;
  }
`;
